
import React from 'react';
import styles from '../style/TodoList.module.css';

export interface Todo {
  id: number;
  name: string;
  completed: boolean;
  editing: boolean;
}

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, name: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete, onEdit }) => {
  const handleEdit = (todo: Todo) => {
    onEdit(todo.id, todo.name);
  };

  const isScrollable = todos.length > 5;

  return (
    <div className={isScrollable ? styles.scrollable : ''}>
      <ul className={styles.list}>
        {todos.map(todo => (
          <li key={todo.id} className={styles.item}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo.id)}
              className={styles.checkbox}
            />
            <>
              <span className={todo.completed ? `${styles.text} ${styles.textCompleted}` : styles.text}>
                {todo.name}
              </span>
              <button onClick={() => handleEdit(todo)} className={styles.buttonEdit}>
                <span aria-label="edit">Sửa</span>
              </button>
              <button onClick={() => onDelete(todo.id)} className={styles.buttonDelete}>
                <span aria-label="delete">Xóa</span>
              </button>
            </>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
