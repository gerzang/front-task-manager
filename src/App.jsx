import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Circle, 
  ListTodo, 
  CheckSquare, 
  Clock, 
  AlertCircle, 
  RefreshCw,
  Search,
  Sparkles
} from 'lucide-react';

const API_URL = 'http://localhost:3001/tasks';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all'); // 'all', 'pending', 'completed'
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch tasks from API
  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('No se pudieron obtener las tareas.');
      }
      const data = await response.json();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError('No se pudo establecer conexión con el servidor en http://localhost:3001. Asegúrate de iniciar tu API REST.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add new task
  const addTask = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: newTitle.trim(),
          completed: false
        }),
      });

      if (!response.ok) {
        throw new Error('Error al guardar la tarea.');
      }

      const newTask = await response.json();
      setTasks((prev) => [newTask, ...prev]);
      setNewTitle('');
    } catch (err) {
      console.error(err);
      alert('Error: No se pudo agregar la tarea.');
    }
  };

  // Toggle completed status
  const toggleTask = async (task) => {
    const updatedTask = { ...task, completed: !task.completed };
    try {
      const response = await fetch(`${API_URL}/${task.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedTask),
      });

      if (!response.ok) {
        throw new Error('Error al actualizar la tarea.');
      }

      const data = await response.json();
      
      // Update local state, fallback to manual update if response does not return the object
      setTasks((prev) =>
        prev.map((t) => (t.id === task.id ? { ...t, ...data } : t))
      );
    } catch (err) {
      console.error(err);
      alert('Error: No se pudo actualizar la tarea.');
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Error al eliminar la tarea.');
      }

      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error(err);
      alert('Error: No se pudo eliminar la tarea.');
    }
  };

  // Calculate statistics
  const totalTasks = tasks.length;
  const completedTasksCount = tasks.filter((t) => t.completed).length;
  const pendingTasksCount = totalTasks - completedTasksCount;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasksCount / totalTasks) * 100) : 0;

  // Filter and search tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'completed' && task.completed) ||
      (filter === 'pending' && !task.completed);
    
    const matchesSearch = (task.title || '').toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-10 px-4">
      {/* Decorative gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-80 bg-gradient-to-b from-indigo-500/10 via-transparent to-transparent blur-3xl pointer-events-none rounded-full" />

      <main className="w-full max-w-2xl z-10">
        
        {/* Header */}
        <header className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-full text-indigo-400 text-xs font-semibold mb-4 backdrop-blur-sm animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Productividad al Máximo</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Gestor de Tareas
          </h1>
          <p className="text-slate-400 mt-2 text-sm md:text-base font-light">
            Organiza tus pendientes diarios con una interfaz moderna y fluida
          </p>
        </header>

        {/* Stats Dashboard */}
        <section className="grid grid-cols-3 gap-3 mb-8">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col items-center justify-center text-center backdrop-blur-sm">
            <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl mb-2">
              <ListTodo className="w-5 h-5" />
            </div>
            <span className="text-2xl font-bold">{totalTasks}</span>
            <span className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-0.5">Total</span>
          </div>
          
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col items-center justify-center text-center backdrop-blur-sm">
            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl mb-2">
              <CheckSquare className="w-5 h-5" />
            </div>
            <span className="text-2xl font-bold text-emerald-400">{completedTasksCount}</span>
            <span className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-0.5">Completas</span>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col items-center justify-center text-center backdrop-blur-sm">
            <div className="p-2 bg-amber-500/10 text-amber-400 rounded-xl mb-2">
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-2xl font-bold text-amber-400">{pendingTasksCount}</span>
            <span className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-0.5">Pendientes</span>
          </div>
        </section>

        {/* Progress Bar */}
        {totalTasks > 0 && (
          <section className="bg-slate-900/40 border border-slate-800/50 rounded-2xl p-4 mb-8 backdrop-blur-sm">
            <div className="flex justify-between items-center text-xs text-slate-400 font-semibold mb-2">
              <span>PROGRESO DE COMPLETADAS</span>
              <span className="text-indigo-400">{completionPercentage}%</span>
            </div>
            <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-indigo-500 to-violet-600 h-full rounded-full transition-all duration-500 ease-out" 
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </section>
        )}

        {/* Task Form Container */}
        <section className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 mb-6 backdrop-blur-sm shadow-xl">
          <form onSubmit={addTask} className="flex gap-2">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="¿Qué necesitas hacer hoy?"
              className="flex-1 bg-slate-950/80 border border-slate-800 focus:border-indigo-500 text-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:text-slate-600"
            />
            <button
              type="submit"
              disabled={!newTitle.trim()}
              className="bg-indigo-600 hover:bg-indigo-500 active:scale-95 disabled:opacity-50 disabled:pointer-events-none text-white font-medium rounded-xl px-5 py-3 text-sm flex items-center justify-center gap-1.5 transition-all shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span className="hidden sm:inline">Añadir</span>
            </button>
          </form>
        </section>

        {/* Toolbar (Search & Filters) */}
        <section className="flex flex-col sm:flex-row gap-3 items-center justify-between mb-6 bg-slate-900/30 border border-slate-800/50 p-3 rounded-2xl backdrop-blur-sm">
          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar tarea..."
              className="w-full bg-slate-950/60 border border-slate-800/60 focus:border-slate-700 text-xs text-slate-300 rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-slate-700 transition-all placeholder:text-slate-600"
            />
          </div>

          {/* Filters */}
          <div className="flex bg-slate-950/80 border border-slate-800/80 p-1 rounded-xl w-full sm:w-auto">
            {['all', 'pending', 'completed'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex-1 sm:flex-initial text-[11px] font-semibold tracking-wide uppercase px-3 py-1.5 rounded-lg transition-all ${
                  filter === f
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
                }`}
              >
                {f === 'all' && 'Todas'}
                {f === 'pending' && 'Pendientes'}
                {f === 'completed' && 'Completas'}
              </button>
            ))}
          </div>
        </section>

        {/* Task List */}
        <section className="space-y-3 min-h-[200px]">
          {loading ? (
            /* Loading State */
            <div className="flex flex-col items-center justify-center py-16 text-slate-400">
              <RefreshCw className="w-8 h-8 animate-spin text-indigo-500 mb-3" />
              <p className="text-sm font-medium">Cargando tus tareas...</p>
            </div>
          ) : error ? (
            /* Error State */
            <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 text-center text-red-400">
              <AlertCircle className="w-8 h-8 mx-auto mb-2 text-red-500" />
              <p className="text-sm font-medium mb-4">{error}</p>
              <button
                onClick={fetchTasks}
                className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-slate-700 active:scale-95 text-slate-200 px-4 py-2 rounded-xl text-xs font-semibold transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reintentar
              </button>
            </div>
          ) : filteredTasks.length === 0 ? (
            /* Empty State */
            <div className="bg-slate-900/20 border border-dashed border-slate-850 rounded-2xl py-14 px-4 text-center text-slate-500 flex flex-col items-center justify-center">
              <div className="p-3.5 bg-slate-900/60 rounded-full border border-slate-800 text-slate-400 mb-4">
                <ListTodo className="w-7 h-7" />
              </div>
              <h3 className="text-slate-300 font-semibold text-sm">No se encontraron tareas</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                {searchQuery || filter !== 'all' 
                  ? 'Intenta cambiando los filtros o la búsqueda actual.'
                  : 'Crea tu primera tarea usando el formulario de arriba para empezar.'}
              </p>
            </div>
          ) : (
            /* Tasks Render */
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className="animate-fade-in flex items-center justify-between bg-slate-900/50 hover:bg-slate-900 border border-slate-800/80 hover:border-slate-800 rounded-2xl p-4 transition-all duration-200 group"
              >
                {/* Left Side: Checkbox + Title */}
                <div className="flex items-center gap-3.5 flex-1 min-w-0">
                  <button
                    onClick={() => toggleTask(task)}
                    className="focus:outline-none focus:ring-2 focus:ring-indigo-500/30 rounded-full transition-transform active:scale-90"
                    aria-label={task.completed ? "Marcar como pendiente" : "Marcar como completada"}
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5.5 h-5.5 text-indigo-500 fill-indigo-500/10 stroke-[2.25]" />
                    ) : (
                      <Circle className="w-5.5 h-5.5 text-slate-600 hover:text-slate-400 stroke-[2]" />
                    )}
                  </button>
                  <span
                    className={`text-sm truncate select-none transition-all duration-300 ${
                      task.completed
                        ? 'line-through text-slate-500 italic'
                        : 'text-slate-200 font-medium'
                    }`}
                  >
                    {task.title}
                  </span>
                </div>

                {/* Right Side: Delete Button */}
                <button
                  onClick={() => deleteTask(task.id)}
                  className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200 ml-2"
                  aria-label="Eliminar tarea"
                >
                  <Trash2 className="w-4 h-4 stroke-[2]" />
                </button>
              </div>
            ))
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-20 text-slate-600 text-xs font-medium z-10">
        <p>&copy; {new Date().getFullYear()} Gestor de Tareas &bull; Conexión local a API REST</p>
      </footer>
    </div>
  );
}
