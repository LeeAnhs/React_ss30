
import React, { useEffect, useState } from 'react';
import TodoForm from './compoonent/TodoForm';
import TodoList from './compoonent/TodoList';
import EditModal from './compoonent/EditModal';
import type { Todo } from './compoonent/TodoList';

import TodoFilter from './compoonent/TodoFilter';
import TodoActions from './compoonent/TodoActions';
import ConfirmModal from './compoonent/ConfirmModal';



import { getTodos, addTodo, updateTodo, deleteTodo, deleteCompletedTodos, deleteAllTodos } from './compoonent/todoApi';
import LoadingSpinner from './compoonent/LoadingSpinner';
import CompleteModal from './compoonent/CompleteModal';



type Filter = 'all' | 'completed' | 'active';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState<Todo | null>(null);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [editModal, setEditModal] = useState<{ open: boolean; todo: Todo | null }>({ open: false, todo: null });

  const fetchTodos = async () => {
    setLoading(true);
    const data = await getTodos();
    setTodos(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAdd = async (name: string) => {
    await addTodo(name);
    fetchTodos();
  };

  const handleToggle = async (id: number) => {
    const todo = todos.find(t => t.id === id);
    if (todo) {
      await updateTodo(id, { completed: !todo.completed });
      await fetchTodos();
      // Nếu tất cả đều completed sau khi toggle thì show modal
      const afterTodos = await getTodos();
      if (afterTodos.length > 0 && afterTodos.every(t => t.completed)) {
        setShowCompleteModal(true);
        setTimeout(() => setShowCompleteModal(false), 1500);
      }
    }
  };

  const handleDelete = (id: number) => {
    const todo = todos.find(t => t.id === id);
    if (todo) {
      setTodoToDelete(todo);
      setModalOpen(true);
    }
  };

  const handleConfirmDelete = async () => {
    if (todoToDelete) {
      await deleteTodo(todoToDelete.id);
      setModalOpen(false);
      setTodoToDelete(null);
      fetchTodos();
    }
  };

  const handleCancelDelete = () => {
    setModalOpen(false);
    setTodoToDelete(null);
  };

  // Khi nhấn icon sửa
  const handleEdit = (id: number, _name: string) => {
    const todo = todos.find(t => t.id === id);
    if (todo) setEditModal({ open: true, todo });
  };

  // Khi xác nhận cập nhật trong modal
  const handleUpdate = async (newName: string) => {
    if (editModal.todo) {
      await updateTodo(editModal.todo.id, { name: newName });
      setEditModal({ open: false, todo: null });
      fetchTodos();
    }
  };

  const handleDeleteCompleted = async () => {
    await deleteCompletedTodos();
    fetchTodos();
  };

  const handleDeleteAll = async () => {
    await deleteAllTodos();
    fetchTodos();
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'all') return true;
    if (filter === 'completed') return todo.completed;
    if (filter === 'active') return !todo.completed;
    return true;
  });

  return (
    <div
      style={{
        maxWidth: 420,
        margin: '40px auto',
        padding: 28,
        background: '#fff',
        borderRadius: 14,
        boxShadow: '0 4px 24px #e0e7ef',
        fontFamily: 'Segoe UI, Arial, sans-serif',
        minHeight: 520,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {loading && <LoadingSpinner />}
      <h2 style={{ textAlign: 'center', fontWeight: 700, fontSize: 24, marginBottom: 18, letterSpacing: 1 }}>Quản lý công việc</h2>
      <TodoForm onAdd={handleAdd} todos={todos} />
      <TodoFilter filter={filter} setFilter={setFilter} />
      <TodoList todos={filteredTodos} onToggle={handleToggle} onDelete={handleDelete} onEdit={handleEdit} />
      <EditModal
        open={editModal.open}
        value={editModal.todo ? editModal.todo.name : ''}
        todos={todos}
        onClose={() => setEditModal({ open: false, todo: null })}
        onUpdate={handleUpdate}
      />
      <ConfirmModal
        open={modalOpen}
        todoName={todoToDelete ? todoToDelete.name : ''}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
      />
  <TodoActions onDeleteCompleted={handleDeleteCompleted} onDeleteAll={handleDeleteAll} />
  <CompleteModal open={showCompleteModal} onClose={() => setShowCompleteModal(false)} />
    </div>
  );
};

export default App
