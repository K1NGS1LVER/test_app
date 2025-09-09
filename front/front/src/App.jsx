import React , {useState , useEffect} from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App(){
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        // Use the full URL with the /api path
        const response = await axios.get(`${API_URL}/api/users`);
        setUsers(response.data);
      } catch (err) {
        setError('Failed to fetch users from the server.');
        console.error(err);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div>
      <h1>users retrieved</h1>
      <ul>
        {users.map((user)=> {
           <li key={user.id}>{user.name} - {user.email}</li>
        } )}
      </ul>
    </div>
  );
}

export default App;