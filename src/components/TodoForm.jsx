import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../redux/TodoSlice';
import { PlusCircle } from 'lucide-react';

export default function TodoForm() {
    const [text, setText] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return; // Validasi: Jangan kirim kalau kosong

        dispatch(addTodo(text)); // Kirim ke Redux
        setText(''); // Reset input
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-2xl -mt-8 relative z-10">
            <input
                type="text"
                id="input"
                placeholder="Tambah tugas baru" // Sesuaikan dengan desain Figma
                aria-label="Tambah tugas baru" // Pengganti <label> visual
                className="
            flex-1 p-4 rounded-lg
            bg-gray-100 
            dark:bg-gray-500 text-gray-100 
            border border-gray-300 dark:border-gray-700 
            placeholder-gray-300 
            focus:outline-none focus:border-purple-dark 
            focus:ring-1 focus:ring-purple-dark
            transition-all duration-200
        "
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <button
                type="submit"
                className="
            bg-blue dark:bg-blue-dark hover:bg-blue 
            text-white font-bold 
            p-4 rounded-lg 
            flex items-center gap-2 
            transition-colors duration-200
        "
            >
                Tambah <PlusCircle size={20} />
            </button>
        </form>
    );
}