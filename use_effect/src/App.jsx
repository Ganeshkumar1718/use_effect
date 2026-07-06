import { useEffect, useState } from "react";

function App() {
  // Task 2 & Task 3
  const [count, setCount] = useState(0);

  // Task 4
  const [users, setUsers] = useState([]);

  // Task 5
  const [timer, setTimer] = useState(0);

  // Task 6
  const [clock, setClock] = useState(new Date());
 
  // Task 1 - Page Load Message
  
  useEffect(() => {
    console.log("Component Loaded");
  }, []);
 
  // Task 2 - Counter  update
  useEffect(() => {
    console.log("Count Updated");
  }, [count]);
 
  // Task 3 - Dynamic Page Title 
  useEffect(() => {
    document.title = `Count : ${count}`;
  }, [count]);
 
  // Task 4 - Fetch Users
   
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.log(error));
  }, []);
 
  // Task 5 - Timer 
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);
 
  // Task 6 - Digital Clock
  useEffect(() => {
    const interval = setInterval(() => {
      setClock(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>React useEffect Tasks</h1>

      <hr />

      {/* Task 2 */}
      <h2>Task 2 - Counter Update</h2>
      <h3>Count : {count}</h3>
      <button onClick={() => setCount(count + 1)}>Increment</button>

      <hr />

      {/* Task 5 */}
      <h2>Task 5 - Timer</h2>
      <h3>{timer}</h3>

      <hr />

      {/* Task 6 */}
      <h2>Task 6 - Digital Clock</h2>
      <h2>{clock.toLocaleTimeString()}</h2>

      <hr />

      {/* Task 4 */}
      <h2>Task 4 - User Data Fetch</h2>

      {users.map((user) => (
        <div
          key={user.id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "5px",
          }}
        >
          <h3>{user.name}</h3>
          <p>Email : {user.email}</p>
          <p>Phone : {user.phone}</p>
          <p>City : {user.address.city}</p>
        </div>
      ))}
    </div>
  );
}

export default App;