import React, { useEffect, useState } from 'react'

/*
    What is a hook?
     -Extra methods added to functional components to provide the same functionality as class components
    
     - State
        - Variables that are directly tied to this component
*/

function HooksDemo() {

    // let [visibility, setVisibility] = useState(false);

    // let [counter, setCounter] = useState(0);

    let [state, setState] = useState({
        visibility: false,
        counter: 0
    })

    function toggleDisplay(){
        console.log(state.visibility);
        // setVisibility(!visibility);
        setState({...state, visibility: !state.visibility})
    }

    function increment(){
        // setCounter(counter + 1);
        setState({...state, counter: state.counter + 1})
    }
    function decrement(){
        // setCounter(counter - 1);
        setState({...state, counter: state.counter - 1})
    }


    // useEffect, typically used when you want something to happen as soon as the component loads (mounts)
    useEffect(() => {
        async function getPokemon(){
            let response = await fetch("https://pokeapi.co/api/v2/pokemon/898");
            let responseBody = await response.json();

            console.log(responseBody)
        }

        getPokemon()
    }, [])

  return (
    <>
        <button onClick={toggleDisplay}>Toggle</button>

        {
            state.visibility ? <h2>Am I Visible</h2> : <></>
        }

        <h3>{state.counter}</h3>

        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
    </>
  )
}

export default HooksDemo