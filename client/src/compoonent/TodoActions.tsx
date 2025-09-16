import React from 'react';
import styles from '../style/TodoActions.module.css';

interface TodoActionsProps {
  onDeleteCompleted: () => void;
  onDeleteAll: () => void;
}

const TodoActions: React.FC<TodoActionsProps> = ({ onDeleteCompleted, onDeleteAll }) => {
  return (
    <div className={styles.actions}>
      <button className={styles.button} onClick={onDeleteCompleted}>
        Xóa công việc hoàn thành
      </button>
      <button className={styles.button} onClick={onDeleteAll}>
        Xóa tất cả công việc
      </button>
    </div>
  );
};

export default TodoActions;