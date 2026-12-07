import React from 'react'

type nameGroup = {
    firstName: string;
    lastName: string
}

let names: nameGroup[] = [
    {
        firstName: "Mike",
        lastName: "Jones"
    },
    {
        firstName: "Mildred",
        lastName: "Jones"
    },
    {
        firstName: "Marceline",
        lastName: "Jones"
    },
]

/*
    To display each item in an array to the DOM, we use the map function
    the map function iterates over each element of the array and then transforms into a JSX element
*/

function ListDemo() {
  return (
    <>
        {
            names.map((obj: nameGroup, index) => {
                return(
                    <div key={index}>
                        <div>{obj.firstName}</div>
                        <div>{obj.lastName}</div>
                    </div>
                )
            })
        }
    </>
  )
}

export default ListDemo