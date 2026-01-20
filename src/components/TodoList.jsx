import React from 'react';
import { TodoItem } from './TodoItem';
import '../styles/todoList.css';

export const TodoList = ({
  todos,
  folders,
  onEdit,
  onDelete,
  onToggle,
}) => {
  if (todos.length === 0) {
    return (
      <div className="todo-list empty">
        <p className="empty-message">할 일이 없습니다. 새로운 할 일을 추가해보세요! ✨</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          folders={folders}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
};
