import { useEffect, useState } from 'react';
import User from './User';
import './Users.css';

const fetchUsers = async () => {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!res.ok) {
      throw new Error('HTTP Error ! Status: ' + res.status);
    }
    return await res.json();
  } catch (error) {
    console.error('Failed to fetch Users: ', error.message);
    return [];
  }
};

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const loadUsers = async () => {
      const data = await fetchUsers();
      setUsers(data);
    };
    loadUsers();
  }, []);

  return (
    <>
      <h2 style={{ textDecoration: 'underline', textUnderlineOffset: '8px' }}>
        Task - 03: Users
      </h2>
      <div className="totalUsers">
        <h3>Total Users: </h3>
        <span className="usersNumber">
          {users.length.toString().padStart(2, '0')}
        </span>
      </div>
      <div className='users'>
          {users.map((user) => (
            <User key={user.id} user={user}></User>
          ))}
      </div>
    </>
  );
}
