import React from 'react'

function Button(props: {bgColor: string, isRound: boolean}) {
    console.log(props.bgColor);
  return (
    <button style={{
        backgroundColor: props.bgColor,
        color: "white",
        border: "none",
        borderRadius: props.isRound ? "6px" : "0px",
        padding: "0px",
        fontSize: "20px"
    }}>
        Click Me
    </button>
  )
}

export default Button