import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [isOpen, setIsOpen] = useState(true)
  const [isRegister, setIsRegister] = useState(false)
  const [isDashboard, setIsDashboard] = useState(false)
  

  return (
    <>
            <button onClick={() => setIsOpen(true)}>Open Login</button>
            <button onClick={() => setIsRegister(true)}>Register Login</button>
            {isOpen && (
        <div className="overlay">
          <div className="modal">
            <h2>Login</h2>
            <input type="text" placeholder="Username" /><br></br>
            <input type="password" placeholder="Password" />
            
            <div className="actions">
              <button onClick={() => setIsOpen(false)}>Cancel</button>
               <button onClick={() => setIsOpen(false)}>Login</button>
               <button onClick={() => setIsRegister(true)}>Register</button>
            </div>
          </div>
        </div>
      )}

      {isRegister && (
        <div className="overlay">
          <div className="modal">
            <h2>Register</h2>
            <input type="text" placeholder="Username" /><br></br>
            <input type="email" placeholder="Email" /><br></br>
            <input type="password" placeholder="Password" />
            
            <div className="actions">
              <button onClick={() => setIsRegister(false)}>Cancel</button>
               
              
              <button>Login</button>
            </div>
          </div>
        </div>

        
        
      )}
    </>
  )
}

export default App
