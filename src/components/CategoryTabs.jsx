import React from 'react';
import '../styles/categoryTabs.css';

export const CategoryTabs = ({ selectedCategory, onCategoryChange }) => {
  const categories = [
    { id: 'today', label: '오늘' },
    { id: 'thisWeek', label: '이번주' },
    { id: 'later', label: '나중에' },
    { id: 'all', label: '전체' },
  ];

  return (
    <div className="category-tabs">
      {categories.map((category) => (
        <button
          key={category.id}
          className={`tab ${selectedCategory === category.id ? 'active' : ''}`}
          onClick={() => onCategoryChange(category.id)}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
};
