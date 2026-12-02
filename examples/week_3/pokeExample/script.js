// Fetch API

// Fetch is a modern JS interface for making network requests (fetching data from a server). It provides a few different ways that we can use HTTP methods with a server.

// fetch("https://pokeapi.co/api/v2/pokemon/740")
//     .then(response => {
//         return response.json();
//     })
//     .then(data => {
//         console.log(data);
//     })
//     .catch(error => {
//         console.error('Fetch error: ', error);
//     });

// async function fetchData(){
//     // asynchronous operations can go here
//     try{
//         const response = await fetch("https://pokeapi.co/api/v2/pokemon/740");

//         const data = await response.json();

//         console.log(data);
//     }catch(error){
//         console.error(error);
//     }
// }

// fetchData();

// Input
// Img
// Name
// Search option

const searchPokemonInput = document.createElement("input");
searchPokemon.type = "number";

const imagePokemon = document.createElement("img");
const pokemonName = document.createElement("h1");
const searchButton = document.createElement("button");
searchButton.textContent = "Search Pokemon"

const pokemonDiv = document.createElement("div");

pokemonDiv.appendChild(imagePokemon);
pokemonDiv.appendChild(pokemonName);
pokemonDiv.appendChild(searchPokemonInput);
pokemonDiv.appendChild(searchButton)

document.body.appendChild(pokemonDiv);


searchButton.addEventListener("click", searchPokemon);

async function searchPokemon(event){
    console.log(searchPokemonInput.value);

    try{
        let response = await fetch(`https://pokeapi.co/api/v2/pokemon/${searchPokemonInput.value}`);

        let data = await response.json();
        displayNewPokeData(data);

    }catch(error){
        console.error(error)
    }
}

function displayNewPokeData(data){
    pokemonName.textContent = data.name;
    imagePokemon.src = data.sprites.front_default;
}