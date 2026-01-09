import { useState, useEffect } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, CheckCircle, Circle, LogOut } from 'lucide-react';

interface Todo {
    id: number;
    title: string;
    completed: boolean;
}

export default function Dashboard() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [newTodo, setNewTodo] = useState('');
    const { logout, user } = useAuth();

    useEffect(() => {
        fetchTodos();
    }, []);

    const fetchTodos = async () => {
        const response = await api.get('/todos/');
        setTodos(response.data);
    };

    const addTodo = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTodo.trim()) return;
        await api.post('/todos/', { title: newTodo });
        setNewTodo('');
        fetchTodos();
    };

    const toggleTodo = async (todo: Todo) => {
        await api.put(`/todos/${todo.id}`, { ...todo, completed: !todo.completed, title: todo.title });
        fetchTodos();
    };

    const deleteTodo = async (id: number) => {
        await api.delete(`/todos/${id}`);
        fetchTodos();
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex-shrink-0 flex items-center">
                            <h1 className="text-2xl font-bold text-indigo-600">To-Do App</h1>
                        </div>
                        <div className="flex items-center">
                            <span className="mr-4 text-gray-700">Welcome, {user?.email}</span>
                            <button
                                onClick={logout}
                                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            >
                                <LogOut className="h-4 w-4 mr-2" />
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-3xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
                <form onSubmit={addTodo} className="flex gap-4 mb-8">
                    <input
                        type="text"
                        className="flex-1 rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 px-4 py-3"
                        placeholder="Add a new task..."
                        value={newTodo}
                        onChange={(e) => setNewTodo(e.target.value)}
                    />
                    <button
                        type="submit"
                        className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700"
                    >
                        <Plus className="h-5 w-5 mr-2" />
                        Add
                    </button>
                </form>

                <div className="bg-white shadow overflow-hidden rounded-md">
                    <ul className="divide-y divide-gray-200">
                        {todos.map((todo) => (
                            <li key={todo.id} className="block hover:bg-gray-50">
                                <div className="flex items-center px-4 py-4 sm:px-6">
                                    <div className="min-w-0 flex-1 flex items-center">
                                        <button onClick={() => toggleTodo(todo)} className="mr-4">
                                            {todo.completed ? (
                                                <CheckCircle className="h-6 w-6 text-green-500" />
                                            ) : (
                                                <Circle className="h-6 w-6 text-gray-400" />
                                            )}
                                        </button>
                                        <p className={`truncate font-medium text-lg ${todo.completed ? 'text-gray-400 line-through' : 'text-indigo-600'}`}>
                                            {todo.title}
                                        </p>
                                    </div>
                                    <div>
                                        <button
                                            onClick={() => deleteTodo(todo.id)}
                                            className="inline-flex items-center p-2 border border-transparent rounded-full text-red-600 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    </div>
                                </div>
                            </li>
                        ))}
                        {todos.length === 0 && (
                            <div className="p-8 text-center text-gray-500">
                                No tasks yet. Add one above!
                            </div>
                        )}
                    </ul>
                </div>
            </div>
        </div>
    );
}
