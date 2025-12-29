// import Students from './Students.jsx'
// import Greeting from './Greeting.jsx'
// import Form from './Form.jsx'
import Fetch from './Fetch.jsx'
import React from 'react' 
import Home from './Components/Home.jsx'
import About from './Components/About.jsx'
import Contact from './Components/Contact.jsx'
import Service from './Components/Service.jsx'
import User from './Components/User.jsx'
import {Routes, Route, BrowserRouter, Form} from 'react-router-dom'
import { Link } from 'react-router-dom'


// import { useNavigate } from 'react-router-dom';
 


function App() {
  
  return (
    <>
     <BrowserRouter>
  


<nav className='nav-link'>


           <Link to='/'>Home</Link>        
           <Link to="/about"style={{ textDecoration: "none" }}>About</Link>         
           <Link to="/contact"style={{ textDecoration: "none" }}>Contact</Link>         
         <Link to="/service"style={{ textDecoration: "none" }}>Service</Link>         
           <Link to="/user/1"style={{ textDecoration: "none" }}>User 1</Link>         
           <Link to="/user/2"style={{ textDecoration: "none" }}>User 2</Link>          
           <Link to="/user/3"style={{ textDecoration: "none" }}>User 3</Link>          
           <Link to="/Fetch"style={{ textDecoration: "none" }}>fetch</Link>       

</nav>


  




  
  <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/contact' element={<Contact/>}/>
    <Route path='/service' element={<Service/>}/>
    <Route path='/user/:id' element={<User/>}/>
    <Route path='/Fetch' element={<Fetch/>}/>



  </Routes>
   </BrowserRouter>
  
    

   
    
    </>
    
  
  )
}

export default App
