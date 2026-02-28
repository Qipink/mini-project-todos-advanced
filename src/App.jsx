import { useEffect, useMemo, lazy, Suspense } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getTodos } from './redux/TodoSlice';
import TodoItem from './components/TodoItem';
import Logo from './components/ui/Logo';
import { ClipboardList } from 'lucide-react';

// 1. LAZY LOADING: Memisahkan bundle TodoForm agar tidak menahan render pertama halaman
const TodoForm = lazy(() => import('./components/TodoForm'));

export default function App() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.todos);

  useEffect(() => {
    dispatch(getTodos());
  }, [dispatch]);

  const taskCount = items.length;
  
  const completedCount = useMemo(() => {
    return items.filter((i) => i.completed).length;
  }, [items]);

  const uncompletedCount = taskCount - completedCount;
  
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-600 text-gray-100 flex flex-col items-center transition-colors duration-300">

      {/* HEADER */}
      <div className="w-full h-48 bg-gray-700 flex items-center justify-center relative">
        <div className="z-10 relative">
          <Logo className="h-12 w-auto" />
        </div>
        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700"></div>
      </div>

      <div className="w-full max-w-2xl px-4 relative z-10">
        
        {/* 3. SUSPENSE: Menampilkan placeholder sejenak saat TodoForm sedang diload */}
        <Suspense fallback={<div className="h-14 w-full bg-gray-300 dark:bg-gray-500 animate-pulse rounded-lg -mt-8 relative z-10"></div>}>
          <TodoForm />
        </Suspense>

        {/* INFO COUNTER */}
        <div className="flex justify-between mt-16 mb-6 font-bold text-sm">
          <div className="flex items-center gap-2 text-blue">
            <span>Belum Selesai</span>
            <span className="bg-blue text-gray-200 dark:bg-gray-400 px-2 py-0.5 rounded-full text-xs">
              {uncompletedCount}
            </span>
          </div>

          <div className="flex items-center gap-2 text-purple">
            <span>Selesai</span>
            <span className="bg-purple text-gray-200 dark:bg-gray-400 px-2 py-0.5 rounded-full text-xs">
              {completedCount} dari {taskCount}
            </span>
          </div>
        </div>

        {/* LIST TUGAS */}
        {loading ? (
          <p className="text-center text-gray-300 mt-10">Loading data...</p>
        ) : items.length === 0 ? (
          <div className="text-center py-16 text-gray-300 border-t border-gray-400 rounded-lg flex flex-col items-center mt-4">
            <ClipboardList size={56} className="text-gray-300 mb-4 opacity-50" />
            <p className="font-bold">Belum ada tugas untuk saat ini</p>
            <p className="text-sm opacity-70">Silahkan tambah tugas baru pada form di atas.</p>
          </div>
        ) : (
          <div>
            {items.map((item) => (
              <TodoItem key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
} 