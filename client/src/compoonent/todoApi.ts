import axios from 'axios';
import type { Todo } from './TodoList';

const API_URL = 'http://localhost:8000/todos';

export const getTodos = async () => {
  const res = await axios.get<Todo[]>(API_URL);
  return res.data;
};

export const addTodo = async (name: string) => {
  const res = await axios.post<Todo>(API_URL, { name, completed: false, editing: false });
  return res.data;
};

export const updateTodo = async (id: number, data: Partial<Todo>) => {
  const res = await axios.patch<Todo>(`${API_URL}/${id}`, data);
  return res.data;
};

export const deleteTodo = async (id: number) => {
  await axios.delete(`${API_URL}/${id}`);
};

export const deleteCompletedTodos = async () => {
  const todos = await getTodos();
  const completed = todos.filter(t => t.completed);
  await Promise.all(completed.map(t => deleteTodo(t.id)));
};

export const deleteAllTodos = async () => {
  const todos = await getTodos();
  await Promise.all(todos.map(t => deleteTodo(t.id)));
};
