import axios from 'axios';
import React, { useEffect } from 'react'

function PokemonInput(props : any) {


    let pokemonNumber = 0;
    
    // async function getPokemon(){
    //     let response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonNumber}`)
    //     let responseBody = await response.json();

    //     props.setPokemon(responseBody);
    // }
    async function getPokemon(){
        let response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonNumber}`)

        props.setPokemon(response);
    }
    // useEffect(() => {
    //     props.getPokemon();
    // }, [])
  return (
    <>
        <input onChange={(event: any) => pokemonNumber = event.target.value} type="number"></input>
        <button onClick={getPokemon}>Get Pokemon</button>
    </>
  )
}

export default PokemonInput