import React, { useState } from 'react'
import PokemonDisplay from './PokemonDisplay'
import PokemonInput from './PokemonInput'


// Lifting State
// We are giving a function to a child component that can effect the parent components state
// This is effectively a way for a child to communicate with a parent component

function PokemonDemo() {

    let [pokemon, setPokemon] = useState(undefined);


  return (
    <>
    {
        pokemon && <PokemonDisplay pokemonData={pokemon}/> 
    }
        <PokemonInput setPokemon={setPokemon}/>
    </>
  )
}

export default PokemonDemo