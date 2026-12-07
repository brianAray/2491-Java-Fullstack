import React from 'react'

function PokemonDisplay(props: any) {

  return (
    <>
        <h1>{props.pokemonData.name}</h1>
        <img src={props.pokemonData.sprites.front_default}/>
    </>
  )
}

export default PokemonDisplay