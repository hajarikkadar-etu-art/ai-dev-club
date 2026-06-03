import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './Navbar.jsx'
import Acceuil from './Acceuil.jsx'
import Members from './Members.jsx'
import Events from './Events.jsx'
import Footer from './Footer.jsx'
import JoinButton from './Jbutton.jsx'
        
createRoot(document.getElementById('root')).render(
  <StrictMode>
      <Navbar/>
      <Acceuil/>
      <Members/>
      <Events/>
      <Footer/>
      <JoinButton/>

    <App />
  </StrictMode>,
)
