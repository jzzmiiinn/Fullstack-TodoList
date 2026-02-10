import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import TodoItem from '../components/TodoItem';
import TodoForm from '../components/TodoForm';
import LogoutModal from '../components/LogoutModal';  

function Home() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { logout } = useContext(AuthContext);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    if (showLogoutModal) {
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100vh';
    } else {
      document.body.style.overflow = '';
      document.body.style.height = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.height = '';
    };
  }, [showLogoutModal]);

  const handleLogout = () => {
    logout();
  };

  const API = 'http://localhost:5000/api/todos';

  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setTodos(res.data);
    } catch (err) {
      setError('Failed to load todos');
    } finally {
      setLoading(false);
    }
  }

  function buildTree(items) {
    const map = {};
    const roots = [];

    items.forEach(item => {
      map[item._id] = { ...item, children: [] };
    });

    items.forEach(item => {
      if (item.parent) {
        if (map[item.parent]) {
          map[item.parent].children.push(map[item._id]);
        }
      } else {
        roots.push(map[item._id]);
      }
    });

    return roots;
  }

  const tree = buildTree(todos);

  return (
    <>
      <header>
        <h1>My Todos</h1>
        <button 
          className="logout-btn"
          onClick={() => setShowLogoutModal(true)}
        >
          Logout
        </button>
      </header>

      <TodoForm onTodoAdded={fetchTodos} parent={null} />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: '#ff3b30' }}>{error}</p>}

      {!loading && todos.length === 0 && <p>No tasks yet. Add one above!</p>}

      <div className="todo-list">
        {tree.map(todo => (
          <TodoItem
            key={todo._id}
            todo={todo}
            onRefresh={fetchTodos}
          />
        ))}
      </div>
      {showLogoutModal && (
        <LogoutModal
          onConfirm={handleLogout}
          onCancel={() => setShowLogoutModal(false)}
        />
      )}
    </>
  );
}

export default Home;