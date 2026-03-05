import { useEffect, useState } from "react";

function Welcome() {

  const [username, setUsername] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("username");
    if (savedUser) {
      setUsername(savedUser);
    }
  }, []);

  return (
    <div className="container">

      <div className="welcome-card">

        <h1>Welcome {username}</h1>

        <p>You have successfully logged in.</p>

      </div>

    </div>
  );
}

export default Welcome;