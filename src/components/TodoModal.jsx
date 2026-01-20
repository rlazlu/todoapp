import React, { useState, useEffect } from 'react';
import { formatDateToISO } from '../utils/dateUtils';
import '../styles/todoModal.css';

export const TodoModal = ({ isOpen, todo, folders, onSave, onClose }) => {
  const [title, setTitle] = useState('');
  const [memo, setMemo] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [folderId, setFolderId] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
      setMemo(todo.memo);
      setDueDate(todo.dueDate);
      setDueTime(todo.dueTime);
      setFolderId(todo.folderId);
    } else {
      setTitle('');
      setMemo('');
      setDueDate('');
      setDueTime('');
      setFolderId(folders[0]?.id || '');
    }
    setErrors({});
  }, [todo, isOpen, folders]);

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = '제목을 입력해주세요.';
    }
    if (!dueDate) {
      newErrors.dueDate = '날짜를 선택해주세요.';
    }
    if (!folderId) {
      newErrors.folderId = '폴더를 선택해주세요.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSave({
        title: title.trim(),
        memo: memo.trim(),
        dueDate,
        dueTime,
        folderId,
      });
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">
          <h2>{todo ? '할일 수정' : '새 할일 추가'}</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="title">
              제목 <span className="required">*</span>
            </label>
            <input
              id="title"
              type="text"
              placeholder="할일 제목을 입력해주세요"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={errors.title ? 'error' : ''}
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="memo">메모</label>
            <textarea
              id="memo"
              placeholder="추가 메모를 입력해주세요 (선택사항)"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="dueDate">
                기한 <span className="required">*</span>
              </label>
              <input
                id="dueDate"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className={errors.dueDate ? 'error' : ''}
              />
              {errors.dueDate && <span className="error-message">{errors.dueDate}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="dueTime">시간</label>
              <input
                id="dueTime"
                type="time"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="folderId">
              폴더 <span className="required">*</span>
            </label>
            <select
              id="folderId"
              value={folderId}
              onChange={(e) => setFolderId(e.target.value)}
              className={errors.folderId ? 'error' : ''}
            >
              <option value="">폴더를 선택해주세요</option>
              {folders.map((folder) => (
                <option key={folder.id} value={folder.id}>
                  {folder.name}
                </option>
              ))}
            </select>
            {errors.folderId && <span className="error-message">{errors.folderId}</span>}
          </div>

          <div className="modal-footer">
            <button type="button" className="cancel-btn" onClick={onClose}>
              취소
            </button>
            <button type="submit" className="save-btn">
              {todo ? '수정' : '추가'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
