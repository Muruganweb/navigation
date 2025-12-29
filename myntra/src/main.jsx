import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter, Form} from 'react-router-dom'
import Fetch from './Fetch.jsx'
import Students from './Students.jsx'





createRoot(document.getElementById('root')).render(
  <StrictMode>
   
    <App />
  
  
   
  </StrictMode>
  
)

