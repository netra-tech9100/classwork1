import { useState } from 'react'
import Person from './Components/Person'
import Header from './Components/Header'
import Footer from './Components/Footer'

function App(){
  return(
    <div>
      <Header/>
      <main>
        <h1>Hello ,React!</h1>
        <p>This is my very first react application</p>
        <hr/>
        <Person/>
      </main>
      <Footer/>
    </div>
  )
}
export default App
