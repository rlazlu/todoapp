// LocalStorage를 통한 데이터 관리
const TODOS_KEY = 'todos';
const FOLDERS_KEY = 'folders';

// 기본 폴더 생성
const DEFAULT_FOLDERS = [
  { id: crypto.randomUUID(), name: '업무', color: '#A8D5E2' },
  { id: crypto.randomUUID(), name: '개인', color: '#FFB6C1' },
  { id: crypto.randomUUID(), name: '공부', color: '#B4E7CE' },
];

export const storage = {
  // 할일 관련
  getTodos: () => {
    try {
      const todos = localStorage.getItem(TODOS_KEY);
      return todos ? JSON.parse(todos) : [];
    } catch (error) {
      console.error('할일 불러오기 실패:', error);
      return [];
    }
  },

  saveTodos: (todos) => {
    try {
      localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
    } catch (error) {
      console.error('할일 저장 실패:', error);
    }
  },

  addTodo: (todo) => {
    const todos = storage.getTodos();
    todos.push(todo);
    storage.saveTodos(todos);
    return todo;
  },

  updateTodo: (id, updatedTodo) => {
    const todos = storage.getTodos();
    const index = todos.findIndex((t) => t.id === id);
    if (index !== -1) {
      todos[index] = { ...todos[index], ...updatedTodo };
      storage.saveTodos(todos);
    }
    return todos[index];
  },

  deleteTodo: (id) => {
    const todos = storage.getTodos();
    const filtered = todos.filter((t) => t.id !== id);
    storage.saveTodos(filtered);
  },

  // 폴더 관련
  getFolders: () => {
    try {
      const folders = localStorage.getItem(FOLDERS_KEY);
      if (!folders) {
        // 첫 사용 시 기본 폴더 생성
        storage.saveFolders(DEFAULT_FOLDERS);
        return DEFAULT_FOLDERS;
      }
      return JSON.parse(folders);
    } catch (error) {
      console.error('폴더 불러오기 실패:', error);
      return DEFAULT_FOLDERS;
    }
  },

  saveFolders: (folders) => {
    try {
      localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
    } catch (error) {
      console.error('폴더 저장 실패:', error);
    }
  },

  addFolder: (folder) => {
    const folders = storage.getFolders();
    folders.push(folder);
    storage.saveFolders(folders);
    return folder;
  },

  updateFolder: (id, updatedFolder) => {
    const folders = storage.getFolders();
    const index = folders.findIndex((f) => f.id === id);
    if (index !== -1) {
      folders[index] = { ...folders[index], ...updatedFolder };
      storage.saveFolders(folders);
    }
    return folders[index];
  },

  deleteFolder: (id) => {
    const folders = storage.getFolders();
    const filtered = folders.filter((f) => f.id !== id);
    storage.saveFolders(filtered);

    // 해당 폴더의 모든 할일도 삭제
    const todos = storage.getTodos();
    const filteredTodos = todos.filter((t) => t.folderId !== id);
    storage.saveTodos(filteredTodos);
  },

  // 폴더별 할일 개수
  getTodoCountByFolder: (folderId) => {
    const todos = storage.getTodos();
    return todos.filter((t) => t.folderId === folderId).length;
  },
};
