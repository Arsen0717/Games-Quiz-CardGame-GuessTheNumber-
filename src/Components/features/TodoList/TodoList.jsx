import './TodoList.css';
import { useState } from 'react';

const TodoList = ({ searchTerm }) => {
  if (
    searchTerm &&
    !['todo', 'առաջադրանք', 'task'].some(word => word.includes(searchTerm.toLowerCase()))
  ) {
    return null;
  }

  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  const addTask = () => {
    if (task.trim()) {
      setTodos([...todos, { id: Date.now(), text: task.trim(), completed: false }]);
      setTask('');
    }
  };

  const toggleCompleted = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTask = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const startEditing = (id, currentText) => {
    setEditingId(id);
    setEditingText(currentText);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingText('');
  };

  const saveEditing = (id) => {
    if (editingText.trim() === '') {

      cancelEditing();
      return;
    }
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, text: editingText.trim() } : todo
      )
    );
    cancelEditing();
  };

  const filteredTodos = todos.filter(todo =>
    todo.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="todo-container">
      <h2>📝 Առաջադրանքների ցանկ</h2>
      <div className="todo-input">
        <input
          type="text"
          placeholder="Ավելացրու առաջադրանք"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Ավելացնել</button>
      </div>
      <ul className="todo-list">
        {filteredTodos.map(todo => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            {editingId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') saveEditing(todo.id);
                    else if (e.key === 'Escape') cancelEditing();
                  }}
                  autoFocus
                />
                <button onClick={() => saveEditing(todo.id)}>Պահպանել</button>
                <button onClick={cancelEditing}>Չեղարկել</button>
              </>
            ) : (
              <>
                <span onClick={() => toggleCompleted(todo.id)}>{todo.text}</span>
                <button onClick={() => startEditing(todo.id, todo.text)}>✏️</button>
                <button onClick={() => deleteTask(todo.id)}>✕</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
