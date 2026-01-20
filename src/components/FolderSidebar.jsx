import React, { useState } from 'react';
import { storage } from '../utils/storage';
import '../styles/folderSidebar.css';

export const FolderSidebar = ({ folders, selectedFolder, onFolderChange, onFoldersChange }) => {
  const [showAddFolder, setShowAddFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [newFolderColor, setNewFolderColor] = useState('#A8D5E2');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');

  const colors = ['#A8D5E2', '#FFB6C1', '#B4E7CE', '#FFE5B4', '#D4BBDD'];

  const handleAddFolder = () => {
    if (newFolderName.trim()) {
      const newFolder = {
        id: crypto.randomUUID(),
        name: newFolderName.trim(),
        color: newFolderColor,
      };
      storage.addFolder(newFolder);
      onFoldersChange([...folders, newFolder]);
      setNewFolderName('');
      setNewFolderColor('#A8D5E2');
      setShowAddFolder(false);
    }
  };

  const handleDeleteFolder = (id) => {
    if (confirm('정말 이 폴더를 삭제하시겠습니까? 폴더 내의 모든 할일도 삭제됩니다.')) {
      storage.deleteFolder(id);
      onFoldersChange(folders.filter((f) => f.id !== id));
      if (selectedFolder === id) {
        onFolderChange(null);
      }
    }
  };

  const handleEditFolder = (id, name) => {
    const updated = folders.map((f) => (f.id === id ? { ...f, name } : f));
    storage.updateFolder(id, { name });
    onFoldersChange(updated);
    setEditingId(null);
  };

  return (
    <div className="folder-sidebar">
      <div className="sidebar-header">
        <h2>📁 폴더</h2>
        <button className="add-folder-btn" onClick={() => setShowAddFolder(!showAddFolder)}>
          {showAddFolder ? '✕' : '+'}
        </button>
      </div>

      {showAddFolder && (
        <div className="add-folder-form">
          <input
            type="text"
            placeholder="폴더 이름"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddFolder()}
          />
          <div className="color-picker">
            {colors.map((color) => (
              <button
                key={color}
                className={`color-option ${newFolderColor === color ? 'selected' : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => setNewFolderColor(color)}
                title={color}
              />
            ))}
          </div>
          <button className="confirm-btn" onClick={handleAddFolder}>
            추가
          </button>
        </div>
      )}

      <ul className="folder-list">
        {folders.map((folder) => (
          <li key={folder.id}>
            <button
              className={`folder-item ${selectedFolder === folder.id ? 'active' : ''}`}
              onClick={() => onFolderChange(folder.id)}
              style={{ borderLeftColor: folder.color }}
            >
              <span
                className="folder-color"
                style={{ backgroundColor: folder.color }}
              ></span>
              {editingId === folder.id ? (
                <input
                  autoFocus
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  onBlur={() => handleEditFolder(folder.id, editingName)}
                  onKeyPress={(e) => e.key === 'Enter' && handleEditFolder(folder.id, editingName)}
                  onClick={(e) => e.stopPropagation()}
                  className="edit-input"
                />
              ) : (
                <span className="folder-name">{folder.name}</span>
              )}
              <span className="folder-count">{storage.getTodoCountByFolder(folder.id)}</span>
            </button>
            <div className="folder-actions">
              <button
                className="edit-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setEditingId(folder.id);
                  setEditingName(folder.name);
                }}
                title="수정"
              >
                ✏️
              </button>
              <button
                className="delete-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteFolder(folder.id);
                }}
                title="삭제"
              >
                🗑️
              </button>
            </div>
          </li>
        ))}
      </ul>

      <button
        className={`clear-filter-btn ${selectedFolder ? 'active' : ''}`}
        onClick={() => onFolderChange(null)}
      >
        모든 폴더 보기
      </button>
    </div>
  );
};
