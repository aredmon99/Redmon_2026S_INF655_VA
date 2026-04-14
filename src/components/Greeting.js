import React, {useState} from "react";

function Greeting({username}) {

  const [greeting, setGreeting] = useState("Welcome");

  const changeGreeting = () => {
    setGreeting("Aloha");
  };

  const today = new Date().toLocaleDateString();

  return (
    <div>
      <h2>{greeting}, {username}!</h2>
      <p>Today's date: {today}</p>
      <button onClick={changeGreeting}>Change Greeting</button>
    </div>
  );
}

export default Greeting;