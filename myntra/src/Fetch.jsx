import { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import React from 'react'

const Fetch = () => {
    const [data, setData] = useState(null);
    
    useEffect(() => {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data) => setData(data));
    }, []);
  return (
    <div>
        {data &&
          data.map((man) => {
            
            return <p key={man.id}>city: {man.address.city}<br/>zipcode: {man.address.zipcode} </p>;
            
          })}

    </div>
  )
}

export default Fetch

