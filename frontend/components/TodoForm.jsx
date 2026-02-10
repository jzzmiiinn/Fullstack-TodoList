import { useState } from 'react';
import axios from 'axios';

function TodoForm({ onTodoAdded, parent = null, placeholder = "What needs to be done?" }) {
  const [text, setText] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      await axios.post('http://localhost:5000/api/todos', { text, parent });
      setText('');
      onTodoAdded();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ margin: parent ? '0.8rem 0' : '1.5rem 0' }}>
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder={placeholder}
      />
      <button type="submit">Add {parent ? 'Subtask' : 'Task'}</button>
    </form>
  );
}

export default TodoForm;