### Phase 1: Build the image locally

**1. Install Docker Desktop** from docker.com (Windows, macOS) or Docker Engine (Linux). Confirm it works:

bash

```bash
docker --version
docker run hello-world
```

**2. Check the project layout.** `Dockerfile` and `.dockerignore` should sit in the project root next to `pom.xml`:

```
my-app/
¿¿¿ Dockerfile
¿¿¿ .dockerignore
¿¿¿ pom.xml
¿¿¿ src/
```

`Dockerfile`

```jsx
# ---- Build stage ----
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace

# Cache dependencies in their own layer so rebuilds are fast
COPY pom.xml .
RUN mvn -B -q dependency:go-offline

COPY src ./src
RUN mvn -B -q clean package -DskipTests

# ---- Runtime stage ----
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Run as a non-root user
RUN addgroup -S spring && adduser -S spring -G spring
USER spring

COPY --from=build /workspace/target/*.jar app.jar

EXPOSE 8080

# Size the heap from the container's memory limit instead of hardcoding -Xmx
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75.0", "-jar", "app.jar"]
```

`.dockerignore`

```jsx
target/
build/
.gradle/
.git/
.idea/
.vscode/
*.iml
.env
Dockerfile
docker-compose.yml
```

**4. Build the image:**

bash

```bash
docker buildx build --platform linux/amd64 -t youruser/student-api:latest --load .
```

The first build is slow because it downloads Maven dependencies. Later builds reuse cached layers. `--load` makes the image available to your local Docker so you can test it.

**5. (Optional) Smoke test it.** Create a throwaway env file and run the container:

bash

```bash
docker run --rm -p 8080:8080 \
  -e DB_URL="jdbc:postgresql://<rds-endpoint>:5432/<db>?sslmode=require" \
  -e DB_USER=postgres -e DB_PASSWORD=yourpassword \
  youruser/student-api:latest
```

### Phase 2: Push to Docker Hub

**6. Create an account** at hub.docker.com. Then create an access token under Account settings ¿ Personal access tokens, with Read & Write permission. Copy it right away, because it's shown only once.

**7. Log in from the terminal**, using the token as the password:

bash

```bash
docker login -u youruser
```

**8. Push the image.** Because you built with `--load`, a normal push works:

bash

```bash
docker push youruser/student-api:latest
```

Open hub.docker.com and check that the repository shows up. A free account includes one private repository. A public image is simplest, but don't bake secrets into the image. Yours doesn't, because credentials come from `.env` at runtime.

### Phase 3: Run it on EC2

**9. Launch the instance** in the EC2 console. Use Amazon Linux 2023 and a free-tier-eligible type that matches step 3. Create or select a key pair and download the `.pem` file. In the security group, allow SSH (22) from **My IP** and Custom TCP 8080 from anywhere (or from your IP while testing).

**10. Let the instance reach RDS.** In the RDS instance's security group, add an inbound rule for PostgreSQL (5432) with the source set to the EC2 instance's security group.

**11. SSH in:**

bash

```bash
chmod 400 your-key.pem
ssh -i your-key.pem ec2-user@<ec2-public-ip>
```

**12. Add swap** so the JVM doesn't get killed on a 1 GB instance:

bash

```bash
sudo dd if=/dev/zero of=/swapfile bs=128M count=16
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

**13. Install Docker and the Compose plugin:**

bash

```bash
sudo dnf update -y
sudo dnf install -y docker
sudo systemctl enable --now docker
sudo usermod -aG docker ec2-user

sudo mkdir -p /usr/local/lib/docker/cli-plugins
sudo curl -SL "https://github.com/docker/compose/releases/latest/download/docker-compose-linux-$(uname -m)" \
  -o /usr/local/lib/docker/cli-plugins/docker-compose
sudo chmod +x /usr/local/lib/docker/cli-plugins/docker-compose
```

Log out and SSH back in, then check:

bash

```bash
docker ps
docker compose version
```

**14. Create the app folder and the env file:**

bash

```bash
mkdir ~/student-api && cd ~/student-api
vim .env
```

properties

```
DB_URL=jdbc:postgresql://<rds-endpoint>:5432/<db>?sslmode=require
DB_USER=postgres
DB_PASSWORD=your-real-password
DB_POOL_MAX_SIZE=5
DB_POOL_MIN_IDLE=2
```

Then lock it down with `chmod 600 .env`.

**15. Create `docker-compose.yml`.** This is the earlier file with `image:` in place of `build:`, plus the memory cap:

bash

```bash
nano docker-compose.yml
```

yaml

```yaml
services:
  app:
    image: youruser/student-api:latest
    container_name: student-api
    restart: unless-stopped
    ports:
      - "8080:8080"
    environment:
      DB_URL: ${DB_URL}
      DB_USER: ${DB_USER}
      DB_PASSWORD: ${DB_PASSWORD}
      DB_POOL_MAX_SIZE: ${DB_POOL_MAX_SIZE:-10}
      DB_POOL_MIN_IDLE: ${DB_POOL_MIN_IDLE:-5}
      JAVA_TOOL_OPTIONS: "-Xmx320m -Xss512k"
      SERVER_ERROR_INCLUDE_MESSAGE: always
      SERVER_ERROR_INCLUDE_BINDING_ERRORS: always
```

**16. (Only if the repository is private)** run `docker login -u youruser` on the instance and use the access token as the password.

**17. Pull and start:**

bash

```bash
docker compose pull
docker compose up -d
docker compose logs -f app
```

Wait for the "Started ... Application" line, then press Ctrl+C. The container keeps running in the background.

**18. Test it from your laptop:**

bash

```bash
curl http://<ec2-public-ip>:8080/api/v1/students/1
```

A JSON student record or a 404 from your API both mean the app is up and talking to the database. A timeout means the 8080 security group rule is missing. A connection error in the logs usually means the RDS security group rule from step 10 is missing. If it's a schema validation error, the tables don't exist yet. See the `ddl-auto: validate` note from earlier.
