import { useState ,useEffect } from 'react';
import axios from 'axios';
import DeleteModal from './DeleteModal';
import TodoForm from './TodoForm';

function TodoItem({ todo, onRefresh }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    if (showDeleteModal) {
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
  }, [showDeleteModal]);

  const API = 'http://localhost:5000/api/todos';

  async function toggleComplete() {
    try {
      await axios.patch(`${API}/${todo._id}`);
      onRefresh();
    } catch (err) {
      console.error(err);
    }
  }

  async function saveEdit() {
    if (!editText.trim()) return;
    try {
      await axios.put(`${API}/${todo._id}`, { text: editText });
      setIsEditing(false);
      onRefresh();
    } catch (err) {
      console.error(err);
    }
  }

  async function handleDelete() {
    try {
      await axios.delete(`${API}/${todo._id}`);
      onRefresh();
    } catch (err) {
      console.error(err);
    }
  }

  const isSubtask = !!todo.parent;

  return (
    <div className={`todo-item ${isSubtask ? 'subtask' : ''}`}>
      <div className="todo-main-row">
        <div className="checkbox-wrapper">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={toggleComplete}
          />
        </div>

        {isEditing ? (
          <input
            className="edit-input inline-edit"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter') saveEdit();
              if (e.key === 'Escape') {
                setEditText(todo.text);
                setIsEditing(false);
              }
            }}
          />
        ) : (
          <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
            {todo.text}
          </span>
        )}

        <div className="actions">
          {isEditing ? (
            <>
              <button className="save" onClick={saveEdit}>Save</button>
              <button className="cancel" onClick={() => {
                setEditText(todo.text);
                setIsEditing(false);
              }}>Cancel</button>
            </>
          ) : (
            <>
              <button className="edit" onClick={() => setIsEditing(true)}>
                Edit
              </button>
              <button className="delete" onClick={() => setShowDeleteModal(true)}>
                Delete
              </button>
            </>
          )}
        </div>
      </div>

      {!isSubtask && (
        <div className="subtask-form-wrapper">
          <TodoForm onTodoAdded={onRefresh} parent={todo._id} placeholder="Add subtask..." />
        </div>
      )}

      {todo.children?.length > 0 && (
        <div className="subtasks-container">
          {todo.children.map((child) => (
            <TodoItem key={child._id} todo={child} onRefresh={onRefresh} />
          ))}
        </div>
      )}

      {showDeleteModal && (
        <DeleteModal
          todoText={todo.text}
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteModal(false)}
        />
      )}
    </div>
  );
}

export default TodoItem;