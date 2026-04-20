import React from 'react'
import "./App.css"
const App = () => {
  return (
    <div>
      <nav>
        <h1 className='txt'>Notitanic</h1>
        <div className="ota">
          <h1 className='text'>Home</h1>
          <h1 className='text'>About me</h1>
          <h1 className='text'>Portfolio</h1>
          <h1 className='text'>Contact</h1>
        </div>
      </nav>
      <main>
        <div className='main-ota'>
          <div className="text-ota">
            <h1 className='v'>HELLO <br />Im GLEB <br />KOSTRUBOV</h1>
            <p>I've been doing web design, front-end  <br />and back-end development for a year now. Do you  <br />need a website design, site layout, or maybe a <br />4 turnkey website? Then contact me</p>
            <button>CONTACT ME</button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
