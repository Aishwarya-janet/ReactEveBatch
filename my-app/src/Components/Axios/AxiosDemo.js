import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AxiosDemo() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        console.log(response.data);
        setUsers(response.data);
      })
      .catch((error) => {
        console.log('Error fetching users:', error);
      });
  }, []);

  return (
    <div>
      <h1>User Details (Axios GET)</h1>
      <hr />

      {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default AxiosDemo;