import React from 'react'
import './App.css'
import ComponentOne from './components/ComponentOne/ComponentOne'
import EventsDemo from './components/EventsDemo/EventsDemo'
import ListDemo from './components/ListDemo/ListDemo'
import ParentComponent from './components/Props/ParentComponent/ParentComponent'
import { Route, Routes } from 'react-router-dom'
import NavbarDemo from './components/NavbarDemo/NavbarDemo'
import HooksDemo from './components/HooksDemo/HooksDemo'
import PokemonDemo from './components/PokemonDemo/PokemonDemo'

// What is JSX?
// Javascript XML
// File format that allows us to write HTML and Javascript in the same file

// What is a component
// A snippet of HTML, CSS, and JS
// Building blocks of the React Page
// Two types
// Functional and Class Components

function App() {
  return (
    <>
      Hello React
      {/* <ComponentOne/>
      <EventsDemo/>
      <ListDemo/>
      <ParentComponent/> */}
      <NavbarDemo/>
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
