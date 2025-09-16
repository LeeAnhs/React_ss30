
import React, { useRef, useState } from 'react';
import type { Todo } from './TodoList';
import styles from '../style/TodoForm.module.css';

interface TodoFormProps {
  onAdd: (name: string) => void;
  todos?: Todo[];
}


const TodoForm: React.FC<TodoFormProps> = ({ onAdd, todos = [] }) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = name.trim();
    if (!value) {
      setError('Tên công việc không được để trống.');
      inputRef.current?.focus();
      return;
    }
    if (todos.some(todo => todo.name.toLowerCase() === value.toLowerCase())) {
      setError('Tên công việc không được phép trùng.');
      inputRef.current?.focus();
      return;
    }
    setError('');
    onAdd(value);
    setName('');
    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        ref={inputRef}
        type="text"
        placeholder="Nhập tên công việc"
        value={name}
        onChange={e => { setName(e.target.value); setError(''); }}
        className={error ? `${styles.input} ${styles.inputError}` : styles.input}
      />
      {error && <span className={styles.error}>{error}</span>}
      <button type="submit" className={styles.button}>
        Thêm công việc
      </button>
    </form>
  );
};

export default TodoForm;
