import React from 'react'
import { useParams } from 'react-router-dom'

const User = () => {
    const {id}=useParams()
  return (
    <>
    <h1>User profile page</h1>
    <p>user id:{id}</p>
    </>
  )
}

export default User