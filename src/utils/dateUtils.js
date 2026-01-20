import { format, isToday, startOfToday, endOfToday, startOfWeek, endOfWeek, isBefore, isAfter, parseISO } from 'date-fns';
import { ko } from 'date-fns/locale';

// 날짜를 ISO 문자열로 변환
export const formatDateToISO = (date) => {
  if (!date) return '';
  if (typeof date === 'string') return date;
  return format(date, 'yyyy-MM-dd');
};

// 표시용 날짜 포매팅
export const formatDateDisplay = (dateString, timeString = '') => {
  if (!dateString) return 'No date';
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;
    const dateFormatted = format(date, 'M월 d일', { locale: ko });
    return timeString ? `${dateFormatted} ${timeString}` : dateFormatted;
  } catch {
    return dateString;
  }
};

// 카테고리별 분류
export const categorizeByDate = (todos) => {
  const today = new Date();
  const todayStart = startOfToday();
  const todayEnd = endOfToday();
  const weekStart = startOfWeek(today, { weekStartsOn: 1 }); // 월요일 시작
  const weekEnd = endOfWeek(today, { weekStartsOn: 1 }); // 일요일 끝

  const result = {
    today: [],
    thisWeek: [],
    later: [],
  };

  todos.forEach((todo) => {
    try {
      const dueDate = parseISO(todo.dueDate);

      if (dueDate >= todayStart && dueDate <= todayEnd) {
        result.today.push(todo);
      } else if (dueDate > todayEnd && dueDate <= weekEnd) {
        result.thisWeek.push(todo);
      } else if (dueDate > weekEnd) {
        result.later.push(todo);
      }
    } catch {
      result.later.push(todo);
    }
  });

  // 각 카테고리별로 기한순 정렬
  Object.keys(result).forEach((key) => {
    result[key].sort((a, b) => {
      const aDate = parseISO(a.dueDate);
      const bDate = parseISO(b.dueDate);
      if (aDate.getTime() === bDate.getTime()) {
        return (a.dueTime || '').localeCompare(b.dueTime || '');
      }
      return aDate.getTime() - bDate.getTime();
    });
  });

  return result;
};

// 필터링 및 정렬
export const filterAndSortTodos = (todos, category = 'all', folderId = null) => {
  let filtered = todos;

  // 폴더별 필터링
  if (folderId) {
    filtered = filtered.filter((t) => t.folderId === folderId);
  }

  // 카테고리별 필터링
  if (category !== 'all') {
    const categorized = categorizeByDate(filtered);
    filtered = categorized[category] || [];
  } else {
    // 'all'인 경우 기한순 정렬
    filtered = [...filtered].sort((a, b) => {
      try {
        const aDate = parseISO(a.dueDate);
        const bDate = parseISO(b.dueDate);
        if (aDate.getTime() === bDate.getTime()) {
          return (a.dueTime || '').localeCompare(b.dueTime || '');
        }
        return aDate.getTime() - bDate.getTime();
      } catch {
        return 0;
      }
    });
  }

  return filtered;
};

// 오늘 날짜 받기
export const getTodayDate = () => {
  return format(new Date(), 'yyyy-MM-dd');
};

// 오늘 날짜 표시
export const getTodayDisplay = () => {
  return format(new Date(), 'yyyy년 M월 d일 (EEEE)', { locale: ko });
};

// 오늘 할일만 받기
export const getTodayTodos = (todos) => {
  const today = new Date();
  const todayStart = startOfToday();
  const todayEnd = endOfToday();

  return todos
    .filter((todo) => {
      try {
        const dueDate = parseISO(todo.dueDate);
        return dueDate >= todayStart && dueDate <= todayEnd;
      } catch {
        return false;
      }
    })
    .sort((a, b) => {
      return (a.dueTime || '').localeCompare(b.dueTime || '');
    });
};
