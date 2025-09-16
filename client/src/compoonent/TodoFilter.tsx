import React from 'react';
import styles from '../style/TodoFilter.module.css';

type Filter = 'all' | 'completed' | 'active';

interface TodoFilterProps {
  filter: Filter;
  setFilter: (filter: Filter) => void;
}

const TodoFilter: React.FC<TodoFilterProps> = ({ filter, setFilter }) => {
  return (
    <div className={styles.filter}>
      <button
        onClick={() => setFilter('all')}
        className={filter === 'all' ? `${styles.tab} ${styles.tabActive}` : styles.tab}
      >Tất cả</button>
      <button
        onClick={() => setFilter('completed')}
        className={filter === 'completed' ? `${styles.tab} ${styles.tabActive}` : styles.tab}
      >Hoàn thành</button>
      <button
        onClick={() => setFilter('active')}
        className={filter === 'active' ? `${styles.tab} ${styles.tabActive}` : styles.tab}
      >Đang thực hiện</button>
    </div>
  );
};

export default TodoFilter;
