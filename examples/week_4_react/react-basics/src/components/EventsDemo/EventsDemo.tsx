import React from 'react'

function EventsDemo() {

    function clickEventTriggered(){
        console.log("click button triggered")
    }

    function hoverEventTriggered(){
        console.log("hover event triggered")
    }

    function inputChanged(event: any){
        console.log("Input Changed")
        console.log(event.target.value);
    }

  return (
    <>
        <button onClick={clickEventTriggered}>Click Event</button>
        <button onMouseOver={hoverEventTriggered}>Hover Event</button>
        <input type="text" placeholder="username" onChange={inputChanged}/>
    </>
  )
}

export default EventsDemo