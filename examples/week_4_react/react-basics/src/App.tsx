import React, { useEffect, useState } from 'react'
import './App.css'
import ComponentOne from './components/ComponentOne/ComponentOne'
import EventsDemo from './components/EventsDemo/EventsDemo'
import ListDemo from './components/ListDemo/ListDemo'
import ParentComponent from './components/Props/ParentComponent/ParentComponent'
import { Route, Routes } from 'react-router-dom'
import NavbarDemo from './components/NavbarDemo/NavbarDemo'
import HooksDemo from './components/HooksDemo/HooksDemo'
import PokemonDemo from './components/PokemonDemo/PokemonDemo'
import Dashboard from './components/useContextDemo/Dashboard'
import { DashboardContext } from './components/useContextDemo/context'
import axios from 'axios'

// What is JSX?
// Javascript XML
// File format that allows us to write HTML and Javascript in the same file

// What is a component
// A snippet of HTML, CSS, and JS
// Building blocks of the React Page
// Two types
// Functional and Class Components

export interface User {
    isSubscribed: boolean;
    name: string;
}

function App() {
    const [user] = useState<User>({
        isSubscribed: true,
        name: 'User'
    })


    useEffect(() => {
      let data = JSON.stringify({
          title: 'foo',
          body: 'bar',
          userId: 1,
        })
      axios.post('https://jsonplaceholder.typicode.com/posts', data)
        .then((response) => {
          console.log(response)
        })
        .catch((error) => {
          console.error(error);
        })
    },[])
  return (
    <>
      Hello React
      {/* <ComponentOne/>
      <EventsDemo/>
      <ListDemo/>
      <ParentComponent/> */}

      <NavbarDemo/>
      <DashboardContext.Provider value = {user}>
        <Dashboard/>
      </DashboardContext.Provider>
      <Routes>
        <Route path="/" element={<ComponentOne/>}></Route>
        <Route path="/events" element={<EventsDemo/>}></Route>
        <Route path="/list" element={<ListDemo/>}></Route>
        <Route path="/prop" element={<ParentComponent/>}></Route>
        <Route path="/hook" element={<HooksDemo/>}></Route>
        <Route path="/pokemon" element={<PokemonDemo/>}></Route>
      </Routes>
    </>
  )  
}

// class App extends React.Component {
//   render(): React.ReactNode {
//     return(
//       <>
//         Hello Again Class Component
//       </>
//     )
//   }
// }

export default App
