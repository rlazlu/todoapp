import React from 'react';
import { getTodayDisplay, getTodayTodos } from '../utils/dateUtils';
import '../styles/dashboard.css';

export const Dashboard = ({ todos, folders }) => {
  const todayTodos = getTodayTodos(todos);
  const completedCount = todayTodos.filter((t) => t.completed).length;
  const completionRate = todayTodos.length === 0 ? 0 : Math.round((completedCount / todayTodos.length) * 100);

  const getFolderColor = (folderId) => {
    const folder = folders.find((f) => f.id === folderId);
    return folder ? folder.color : '#E0E0E0';
  };

  const getFolderName = (folderId) => {
    const folder = folders.find((f) => f.id === folderId);
    return folder ? folder.name : 'Unknown';
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>📅 오늘의 일정</h1>
        <p className="date-display">{getTodayDisplay()}</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-label">오늘 할일</div>
          <div className="stat-value">{todayTodos.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">완료</div>
          <div className="stat-value">{completedCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">완료율</div>
          <div className="stat-value">{completionRate}%</div>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-label">
          <span>오늘의 진행률</span>
          <span>{completionRate}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${completionRate}%` }}></div>
        </div>
      </div>

      <div className="today-todos">
        <h3>오늘 할 일</h3>
        {todayTodos.length === 0 ? (
          <p className="empty-message">오늘 할 일이 없습니다. 휴식을 취하세요! 😊</p>
        ) : (
          <ul className="todo-list">
            {todayTodos.map((todo) => (
              <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <div className="todo-checkbox">
                  <input type="checkbox" checked={todo.completed} disabled />
                </div>
                <div className="todo-content">
                  <div className="todo-title">{todo.title}</div>
                  <div className="todo-meta">
                    {todo.dueTime && <span className="todo-time">⏰ {todo.dueTime}</span>}
                    <span className="todo-folder" style={{ backgroundColor: getFolderColor(todo.folderId) }}>
                      {getFolderName(todo.folderId)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
