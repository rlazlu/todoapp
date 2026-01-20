import React from 'react';
import { formatDateDisplay } from '../utils/dateUtils';
import '../styles/todoItem.css';

export const TodoItem = ({
  todo,
  folders,
  onEdit,
  onDelete,
  onToggle,
}) => {
  const folder = folders.find((f) => f.id === todo.folderId);
  const folderColor = folder?.color || '#E0E0E0';
  const folderName = folder?.name || 'Unknown';

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-item-content">
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <div className="todo-text">
          <div className="todo-title">{todo.title}</div>
          {todo.memo && <div className="todo-memo">📝 {todo.memo}</div>}
          <div className="todo-meta">
            <span className="todo-date">
              📅 {formatDateDisplay(todo.dueDate, todo.dueTime)}
            </span>
            <span className="todo-folder" style={{ backgroundColor: folderColor }}>
              {folderName}
            </span>
          </div>
        </div>
      </div>
      <div className="todo-actions">
        <button className="edit-btn" onClick={() => onEdit(todo)} title="수정">
          ✏️
        </button>
        <button className="delete-btn" onClick={() => onDelete(todo.id)} title="삭제">
          🗑️
        </button>
      </div>
    </li>
  );
};
