import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { CategoryTabs } from './components/CategoryTabs';
import { FolderSidebar } from './components/FolderSidebar';
import { TodoList } from './components/TodoList';
import { TodoModal } from './components/TodoModal';
import { storage } from './utils/storage';
import { filterAndSortTodos } from './utils/dateUtils';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [folders, setFolders] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('today');
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // 초기 데이터 로드
  useEffect(() => {
    const loadedTodos = storage.getTodos();
    const loadedFolders = storage.getFolders();
    setTodos(loadedTodos);
    setFolders(loadedFolders);
  }, []);

  // 할일 추가/수정
  const handleSaveTodo = (todoData) => {
    if (editingTodo) {
      // 수정
      const updated = todos.map((t) =>
        t.id === editingTodo.id ? { ...t, ...todoData } : t
      );
      setTodos(updated);
      storage.updateTodo(editingTodo.id, todoData);
    } else {
      // 추가
      const newTodo = {
        id: crypto.randomUUID(),
        ...todoData,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTodos([...todos, newTodo]);
      storage.addTodo(newTodo);
    }
    setIsModalOpen(false);
    setEditingTodo(null);
  };

  // 할일 삭제
  const handleDeleteTodo = (id) => {
    if (confirm('정말 이 할일을 삭제하시겠습니까?')) {
      const updated = todos.filter((t) => t.id !== id);
      setTodos(updated);
      storage.deleteTodo(id);
    }
  };

  // 할일 완료 토글
  const handleToggleTodo = (id) => {
    const updated = todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    setTodos(updated);
    const todo = updated.find((t) => t.id === id);
    storage.updateTodo(id, { completed: todo.completed });
  };

  // 할일 수정 시작
  const handleEditTodo = (todo) => {
    setEditingTodo(todo);
    setIsModalOpen(true);
  };

  // 모달 닫기
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTodo(null);
  };

  // 새 할일 추가 모달 열기
  const handleOpenNewTodoModal = () => {
    setEditingTodo(null);
    setIsModalOpen(true);
  };

  // 필터링된 할일 가져오기
  const filteredTodos = filterAndSortTodos(todos, selectedCategory, selectedFolder);

  return (
    <div className="app">
      {/* 모바일 헤더 */}
      <header className="mobile-header">
        <h1>📝 할일 관리</h1>
        <button
          className="menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>
      </header>

      <div className="app-layout">
        {/* 사이드바 */}
        <aside className={`sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
          <FolderSidebar
            folders={folders}
            selectedFolder={selectedFolder}
            onFolderChange={setSelectedFolder}
            onFoldersChange={setFolders}
          />
        </aside>

        {/* 메인 콘텐츠 */}
        <main className="main-content">
          <div className="content-header">
            <div className="header-left">
              <h1>📋 할일 목록</h1>
            </div>
            <button className="add-todo-btn" onClick={handleOpenNewTodoModal}>
              ➕ 새 할일 추가
            </button>
          </div>

          <CategoryTabs
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          <TodoList
            todos={filteredTodos}
            folders={folders}
            onEdit={handleEditTodo}
            onDelete={handleDeleteTodo}
            onToggle={handleToggleTodo}
          />
        </main>

        {/* 대시보드 */}
        <aside className="dashboard-section">
          <Dashboard todos={todos} folders={folders} />
        </aside>
      </div>

      {/* 할일 추가/수정 모달 */}
      <TodoModal
        isOpen={isModalOpen}
        todo={editingTodo}
        folders={folders}
        onSave={handleSaveTodo}
        onClose={handleCloseModal}
      />

      {/* 모바일 메뉴 배경 클릭 처리 */}
      {isMobileMenuOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
