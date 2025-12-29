import { useState } from "react";

const Greeting = ({ info = [] }) => {
  const [color, setColor] = useState("blue");

  const handleChange = () => {
    setColor(color === "blue" ? "red" : "blue");
  };

  return (
    <>
      <ul>
        {info.map((user) => (
          <li key={user.user} style={{ color }}>
            Hello, {user.name} | Age: {user.age}, Address: {user.address}
          </li>
        ))}
      </ul>

      <button onClick={handleChange}>Change Color</button>
    </>
  );
};

export default Greeting;
