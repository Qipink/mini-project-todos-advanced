import React from 'react';
import { Trash2, Check } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { deleteTodo, toggleTodo } from '../redux/TodoSlice';


const TodoItem = ({ item }) => {
    const dispatch = useDispatch();

    return (
        <div className={`
        flex items-start gap-3 p-4 rounded-lg mb-3 shadow-sm border transition-colors duration-200
        dark:bg-gray-500 dark:border-gray-400
        ${item.completed
                ? 'bg-gray-200 border-gray-100' 
                : 'bg-gray-100 border-gray-500'  
            }
      `}>
            {/* CHECKBOX */}
            <button
                onClick={() => dispatch(toggleTodo(item))}
                className={`
          w-5 h-5 rounded-full border-2 flex items-center justify-center mt-1 transition-all cursor-pointer
          ${item.completed
                        ? 'bg-purple-dark border-purple-dark hover:bg-purple'
                        : 'border-blue hover:bg-blue-dark/20'
                    }
        `}
            >
                {item.completed && <Check size={12} className="text-gray-100" />}
            </button>

            <p className={`
        flex-1 text-sm transition-colors duration-200 break-all
        ${item.completed
                    ? 'text-gray-500 dark:text-gray-300 line-through'
                    : 'text-gray-500 dark:text-gray-100'
                }
      `}>
                {item.title}
            </p>

            <button
                onClick={() => dispatch(deleteTodo(item.id))}
                className="text-gray-300 hover:text-danger hover:bg-gray-400 p-1 rounded transition-colors cursor-pointer"
            >
                <Trash2 size={18} />
            </button>
        </div>
    );
}

export default React.memo(TodoItem);