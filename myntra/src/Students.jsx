import React from 'react'
import './index.css'

const Students = (props) => {
  return (
    <div>
        <h1>Welcome,{props.clg.name}!</h1>
        <h2>Your age is:{props.clg.id}</h2>
        <h2>your rollno is :{props.clg.rollno}</h2>
        <h2>your native:{props.clg.native}</h2>
        
        <table border={1}>  
            <tr>
                <th>name</th>
                <th>age</th>
                <th>rollno</th>
                <th>native</th> 
                
            </tr>
            <tr>
                 <td>{props.clg.name}</td>
                  <td>{props.clg.age}</td>
                   <td>{props.clg.rollno}</td>
                    <td>{props.clg.native}</td>
            </tr>
        </table>
    </div>
  )
}

export default Students