import SectionWrapper from "./SectionWrapper";
import { db } from '../firebase.config'
import { useEffect, useState } from 'react';
import { getDocs, collection, addDoc, deleteDoc, doc, updateDoc } from "firebase/firestore";

export default function Todo() {
    const [todos, setTodos] = useState([])
    const [newTask, setNewTask] = useState('')
    const [editingId, setEditingId] = useState(null)
    const [editValue, setEditValue] = useState('')
    const [editCompleted, setEditCompleted] = useState(false)

    const todoListRef = collection(db, 'personal-todo-notes')

    const getTodoList = async () => {
        try {
            const data = await getDocs(todoListRef)
            const filteredData = data.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
            setTodos(filteredData)
        } catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        getTodoList()
    }, [])

    const addTask = async () => {
        try {
            if (!newTask.trim()) return
            await addDoc(todoListRef, { task: newTask, completed: false })
            setNewTask('')
            getTodoList()
        } catch (err) {
            console.error(err);
        }
    }

    const deleteTask = async (id) => {
        try {
            const todoDoc = doc(db, 'personal-todo-notes', id)
            await deleteDoc(todoDoc)
            getTodoList()
        } catch (err) {
            console.error(err);
        }
    }

    const startEdit = (todo) => {
        setEditingId(todo.id)
        setEditValue(todo.task)
        setEditCompleted(!!todo.completed)
    }

    const cancelEdit = () => {
        setEditingId(null)
        setEditValue('')
        setEditCompleted(false)
    }

    const saveEdit = async (id) => {
        try {
            const todoDoc = doc(db, 'personal-todo-notes', id)
            await updateDoc(todoDoc, { task: editValue, completed: editCompleted })
            setEditingId(null)
            setEditValue('')
            setEditCompleted(false)
            getTodoList()
        } catch (err) {
            console.error(err);
        }
    }

    const toggleCompleted = async (todo) => {
        try {
            const todoDoc = doc(db, 'personal-todo-notes', todo.id)
            await updateDoc(todoDoc, { completed: !todo.completed })
            getTodoList()
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <SectionWrapper id={'todo'} header={""} title={['Personal', 'Workout', 'Notes']}>
            <div className="flex flex-col gap-6 items-center w-full max-w-lg mx-auto bg-slate-950/80 rounded-xl shadow-2xl p-6 border border-slate-800">
                <div className="flex w-full gap-2">
                    <input
                        placeholder="Enter new task..."
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        className="flex-1 p-3 rounded-lg bg-slate-900 text-slate-200 border-2 border-slate-800 focus:outline-none focus:border-blue-500 transition placeholder:text-slate-500"
                    />
                    <button
                        onClick={addTask}
                        className="px-5 py-2 bg-gradient-to-r from-blue-700 to-blue-500 hover:from-blue-600 hover:to-blue-400 text-white font-semibold rounded-lg shadow transition"
                    >
                        Add
                    </button>
                </div>
                <ul className="w-full mt-2 flex flex-col gap-3">
                    {todos.length === 0 && (
                        <li className="text-slate-500 text-center italic py-6 bg-slate-900/60 rounded-lg">
                            No notes yet. Add your first workout note!
                        </li>
                    )}
                    {todos.map((todo, idx) => (
                        <li
                            key={todo.id}
                            className="flex items-center justify-between bg-gradient-to-r from-slate-800 to-slate-900 rounded-lg px-5 py-3 text-slate-200 shadow-lg group transition hover:scale-[1.02]"
                        >
                            {editingId === todo.id ? (
                                <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-2">
                                    <input
                                        value={editValue}
                                        onChange={e => setEditValue(e.target.value)}
                                        className="flex-1 p-2 rounded bg-slate-900 text-slate-200 border border-slate-700 focus:outline-none focus:border-blue-500"
                                    />
                                    <label className="flex items-center gap-1 text-xs text-slate-400">
                                        <input
                                            type="checkbox"
                                            checked={editCompleted}
                                            onChange={e => setEditCompleted(e.target.checked)}
                                            className="accent-blue-500"
                                        />
                                        Completed
                                    </label>
                                    <button
                                        onClick={() => saveEdit(todo.id)}
                                        className="px-3 py-1 bg-green-700 hover:bg-green-600 text-white rounded-full text-xs font-semibold shadow transition"
                                    >
                                        Save
                                    </button>
                                    <button
                                        onClick={cancelEdit}
                                        className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-white rounded-full text-xs font-semibold shadow transition"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <span
                                        className={`truncate max-w-xs sm:max-w-md text-base font-medium tracking-wide ${todo.completed ? 'line-through text-slate-500' : ''}`}
                                    >
                                        {idx + 1}. {todo.task}
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => toggleCompleted(todo)}
                                            className={`px-3 py-1 rounded-full text-xs font-semibold shadow transition ${
                                                todo.completed
                                                    ? 'bg-green-700 hover:bg-green-600 text-white'
                                                    : 'bg-slate-700 hover:bg-blue-600 text-slate-200'
                                            }`}
                                            title={todo.completed ? "Mark as incomplete" : "Mark as completed"}
                                        >
                                            {todo.completed ? "✓" : "✔"}
                                        </button>
                                        <button
                                            onClick={() => startEdit(todo)}
                                            className="px-3 py-1 bg-yellow-600 hover:bg-yellow-500 text-white rounded-full text-xs font-semibold shadow transition"
                                            title="Edit"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => deleteTask(todo.id)}
                                            className="px-3 py-1 bg-red-700 hover:bg-red-600 text-white rounded-full text-xs font-semibold shadow transition"
                                            title="Delete"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </SectionWrapper>
    );
}