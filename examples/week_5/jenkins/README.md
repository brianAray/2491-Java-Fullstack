# Jenkins Guide

## Infrastructure Preparation

### 1 - S3 Bucket

1. Go to the S3 Console and create a bucket.
2. Give it a unique name and save it somewhere.
3. Uncheck `Block all public access`.
4. Go to `Properties` -> `Static website hosting` -> Enable.
    - Index document: `index.html`
5. Go to `Permissions` -> `Bucket policy`:

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::<YOUR_BUCKET_NAME>/*"
        }
    ]
}
```

### 2 - Launch Application EC2

1. Launch an EC2 instance (Amazon Linux 2023) and choose free tier.
2. Name: `app-server`
3. Security group: name it `app-server-sg` and allow `SSH (22)` and `HTTP (8080)` from everywhere.
4. Key Pair: create one and save it somewhere.
5. Wait for it to launch and save the public IP.
6. Connect to the instance using the AWS Console.

```bash
sudo yum update -y
sudo yum install docker -y
sudo systemctl enable --now docker
sudo usermod -a -G docker ec2-user
```

`enable --now` starts Docker and also makes it start again after a reboot.

### 3 - Launch Jenkins EC2

1. Launch an EC2 instance (Amazon Linux 2023) and choose free tier.
2. Name: `jenkins-server`
3. Security group: name it `jenkins-server-sg` and allow:
    - `SSH (22)` from everywhere
    - `Custom TCP (8080)` from everywhere (Jenkins web UI)
4. Wait for it to launch and save its public IP.
5. Connect to the instance using the AWS Console.

Install Java 21 and Jenkins:

```bash
sudo dnf update -y
sudo dnf install java-21-amazon-corretto -y
java -version   # must report 21.x

sudo wget -O /etc/yum.repos.d/jenkins.repo https://pkg.jenkins.io/redhat-stable/jenkins.repo
sudo rpm --import https://pkg.jenkins.io/redhat-stable/jenkins.io-2023.key
sudo dnf install jenkins -y
sudo dnf install git -y
sudo systemctl enable jenkins
```

If `java -version` shows a different version, run `sudo alternatives --config java` and choose the Corretto 21 entry. If Java 17 is installed, you can remove it with `sudo dnf remove java-17-amazon-corretto -y`.

### Jenkins Port

Make sure the security group allows TCP 8080, as in the previous step. You will reach Jenkins at `http://<JENKINS_IP>:8080`.

### Swap Setup (do this before starting Jenkins)

Free-tier instances have little memory, so add swap first:

```bash
# Create 2GB swap file
sudo dd if=/dev/zero of=/swapfile bs=1M count=2048
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab

# Resize /tmp to use swap (prevents "No space left on device" errors)
sudo mount -o remount,size=2G,noatime /tmp
```

### Start Jenkins

```bash
sudo systemctl start jenkins
sudo systemctl status jenkins   # should say "active (running)"
```

## Github Configuration

The repository that will be used by Jenkins to build and deploy the frontend and backend will have two folders, `/backend` containing the spring boot app and Dockerfile, and `/frontend` containing the React app.

As Jenkins will be building the spring boot app on the server before deploying, the `Dockerfile` can be updated to only include how to run the container.

```jsx
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Run as a non root user
RUN addgroup -S spring && adduser -S spring -G spring
USER spring

# The jar is built by Jenkins and copied to the server as target/app.jar
COPY --chown=spring:spring target/app.jar app.jar

EXPOSE 8080

# Size the heap from the container's memory limit instead of hardcoding -Xmx
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75.0", "-jar", "app.jar"]
```

The `Jenkinsfile` will insert the app-server IP to the react app through an environment variable `VITE_API_URL`. This needs to be updated in the React app.

```jsx
// const BASE = "http://32.200.154.148:8080/api/v1/students";
const API_URL = import.meta.env.VITE_API_URL

export default function App() {
  const [student, setStudent] = useState<StudentResponse | null>(null);

  // lookup form
  const [id, setId] = useState<Number>();

  async function getStudent(id: number){
    let response = await fetch(`${API_URL}/${id}`);
```

`Jenkinsfile`

```jsx
pipeline {
    agent any

    environment {
        // AWS setup
        AWS_DEFAULT_REGION = 'us-east-1'
        S3_BUCKET = '<BUCKET NAME>'

        // App Server setup
        APP_SERVER_IP = '<APP_SERVER_PUBLIC_IP>' // e.g. 3.91.10.20 (just the IP, no port)
        APP_SERVER_USER = 'ec2-user'
        SSH_CREDENTIAL_ID = 'app-server-ssh-key' // ID of the credential in Jenkins

        // Frontend -> backend URL, baked into the React build by Vite
        VITE_API_URL = "http://${APP_SERVER_IP}:8080/api/v1/students"
    }

    tools {
        // defined in Jenkins global tool configuration
        maven 'Maven 3.9.12'
        nodejs 'NodeJS 24'
    }

    stages {
        stage('Build Backend') {
            steps {
                dir('backend') {
                    // Tests skipped so the build does not need database access
                    sh 'mvn clean package -DskipTests'
                }
            }
        }

        stage('Build Frontend') {
            steps {
                dir('frontend') {
                    sh 'npm install'
                    // VITE_API_URL is already set in the environment block above,
                    // so Vite picks it up and bakes it into dist/
                    sh 'npm run build'
                }
            }
        }

        stage('Deploy Backend (EC2)') {
            steps {
                withCredentials([
                    string(credentialsId: 'db-url', variable: 'DB_URL'),
                    string(credentialsId: 'db-username', variable: 'DB_USER'),
                    string(credentialsId: 'db-password', variable: 'DB_PASS')
                ]) {
                    sshagent([SSH_CREDENTIAL_ID]) {
                        // Prepare directory
                        sh "ssh -o StrictHostKeyChecking=no ${APP_SERVER_USER}@${APP_SERVER_IP} 'mkdir -p target'"

                        // Copy jar and Dockerfile
                        sh "scp -o StrictHostKeyChecking=no backend/target/*.jar ${APP_SERVER_USER}@${APP_SERVER_IP}:/home/${APP_SERVER_USER}/target/app.jar"
                        sh "scp -o StrictHostKeyChecking=no backend/Dockerfile ${APP_SERVER_USER}@${APP_SERVER_IP}:/home/${APP_SERVER_USER}/Dockerfile"

                        // Write the RDS settings to an env file on the app server.
                        // Single-quoted so Groovy never interpolates the secrets;
                        // the local shell expands them and pipes them over SSH.
                        sh '''
                            {
                                echo "DB_URL=$DB_URL"
                                echo "DB_USER=$DB_USER"
                                echo "DB_PASSWORD=$DB_PASS"
                            } | ssh -o StrictHostKeyChecking=no $APP_SERVER_USER@$APP_SERVER_IP \
                                'cat > backend.env && chmod 600 backend.env'
                        '''

                        // Build and run the backend container
                        sh """
                            ssh -o StrictHostKeyChecking=no ${APP_SERVER_USER}@${APP_SERVER_IP} '
                                docker build -t spring-backend .
                                docker stop spring-backend || true
                                docker rm spring-backend || true
                                docker run -d --name spring-backend \\
                                    --restart unless-stopped \\
                                    -p 8080:8080 \\
                                    --env-file backend.env \\
                                    spring-backend
                                docker image prune -f || true
                            '
                        """
                    }
                }
            }
        }

        stage('Deploy Frontend (S3)') {
            steps {
                dir('frontend') {
                    withAWS(credentials: 'aws-credentials', region: AWS_DEFAULT_REGION) {
                        sh "aws s3 sync dist/ s3://${S3_BUCKET} --delete"
                    }
                }
            }
        }
    }
}
```

## Jenkins Configuration

1. After Jenkins has started, run this in the Jenkins EC2 and save the output: `sudo cat /var/lib/jenkins/secrets/initialAdminPassword`
2. Open `http://<JENKINS_IP>:8080` in your browser.
3. Install Suggested Plugins.
4. Install additional plugins:
    - Go to `Manage Jenkins` -> `Plugins`
    - Install:
        - `NodeJS Plugin`
        - `Pipeline: AWS Steps`
        - `SSH Agent`
5. Configure Tools:
    - Go to `Manage Jenkins` -> `Tools`
    - Maven
        - Add Maven
        - Name it `Maven 3.9.12`
        - Check install automatically
        - Choose the version of Maven that matches the name
    - NodeJS
        - Add NodeJS
        - Name it `NodeJS 24`
        - Check install automatically
        - Choose the version of NodeJS that matches the name
6. Configure Credentials (`Manage Jenkins` -> `Credentials`):
    - AWS Credentials
        - ID: `aws-credentials`
        - Add your AWS Access Key and Secret Key
    - SSH Key
        - ID: `app-server-ssh-key`
        - Kind: SSH Username with private key
        - Username: `ec2-user`
        - Paste in the contents of the `.pem` file for the `app-server`
    - Database (three **Secret text** credentials)
        - ID `db-url`: `jdbc:postgresql://<RDS_ENDPOINT>:5432/appdb`
        - ID `db-username`: your RDS master username
        - ID `db-password`: your RDS master password

## Running the Pipeline

1. Create a new job
    - Type: `Pipeline`
2. Pipeline Config
    - Github Project
    - Pipeline script from SCM
    - SCM: `Git`
        - Repository URL
        - Script Path
3. Update the `Jenkinsfile` in your repo:
    - Match the variables for your services (bucket name, app-server IP, image name).
    - Remove any stage that installs or starts PostgreSQL or runs `CREATE DATABASE` against localhost.
    - Pass the RDS credentials to the container at deploy time (example below).
4. Build now.
