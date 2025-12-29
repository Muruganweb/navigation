import React from 'react'

const Contact = () => {
  const[username,setUsername]=React.useState("")
  const[password,setPassword]=React.useState("")
  function handleLogin(e){
      e.preventDefault();
      if(username==="admin" && password==="admin123"){
          alert("login successful")
      }else{
          alert("login failed")
      }
  }
  return (
    <div>Contact
  
            
      
        <form onSubmit={handleLogin}>
            <table>
                <tr>
    
             <label htmlFor="">name:</label>
            <input type="text" placeholder='enter your name' value={username} onChange={(e)=>setUsername(e.target.value)}  />
                </tr><br />
                <tr>
            <label htmlFor="">email:</label>
            <input type="password" placeholder='enter your password' value={password} onChange={(e)=>setPassword(e.target.value)} />
                </tr>
                <button type='submit'>login</button>
            </table>
        </form>
        </div>
        
      
      )
    }
    
export default Contact