import { useState, useEffect } from "react";

type Task = {
  id: number;
  title: string;
  completed: boolean; 
  pomodoros: number;
}

export default function Tasks() {
  const [title, setTitle] = useState("")
  const [pomodoros, setPomodoros] = useState(1)
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem("focusthen-tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  }); 
  useEffect(() => {
    localStorage.setItem("focusthen-tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {
    if (title.trim()) {
      const task = {
        id: Date.now(),
        title: title,
        completed: false,
        pomodoros: pomodoros,
      }

      setTasks((prev) => [...prev, task])
    }
    setTitle("")
    setPomodoros(1)
  }

  function toggleTask(id: number) {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          return {
            ...task,
            completed: !task.completed
          }
        }
        return task
      }
      )
    );
  } 

  function removeTask(id: number) {
    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );
  }

  return (
    <section className="min-w-0 w-full mx-auto max-w-lg px-1">
      <div className="bg-surface rounded-xl p-5 text-lg">
        <h2>
          <b>Tasks</b>
        </h2>
        <p className="text-text-muted mb-4 text-base">
          What are today's tasks?
        </p>

        <div className="md:flex md:gap-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)} 
            placeholder="Add a task..."
            className="h-11 w-full rounded-full border border-white/10 px-4 text-sm text-white placeholder:text-[#635e70] outline-none transition focus:border-[#8b7cf6] focus:ring-2 focus:ring-[#8b7cf6]/30"
          />

          <div className="mt-2 flex gap-2 md:mt-0">
            <div className="flex h-10 flex-1 items-center rounded-full border border-white/10 px-4">
              <button onClick={() => {setPomodoros((prev) => Math.max(0, prev - 1));}} className="text-white/80 cursor-pointer" >−</button>
              <span className="mx-4 text-sm text-white">{pomodoros}</span>
              <button onClick={() => {setPomodoros((prev) => Math.max(0, prev + 1));}} className="text-white/80 cursor-pointer">+</button>
            </div>

            <button 
            onClick={() => addTask()}
            className="h-10 w-10 shrink-0 rounded-full bg-secondary text-xl text-zinc-950 cursor-pointer hover:bg-purple-400 transition-colors">
              +
            </button>
          </div>
        </div>
        {tasks.length === 0 && (
          <p className="text-sm text-white/60 p-14 mt-6 rounded-3xl border border-dashed border-white/10 text-center">
            No tasks yet. Add one to focus on.
          </p>
        )}
          <ul className="mt-6 space-y-3">
              {[...tasks]
              .sort((a, b) => b.pomodoros - a.pomodoros)
              .map((task) => (
                <li 
                key={task.id}
                className="group flex items-center gap-3 px-3 mt-6 mt-6">
                  <button
                  onClick={() => toggleTask(task.id)}
                  className={`w-5 h-5 mr-2 rounded-full bg-surface border border-gray-500 flex items-center justify-center transition-colors peer-checked:bg-violet-600 peer-checked:border-violet-600 ${task.completed ? "bg-secondary" : ""}`}>
                    <svg
                      className={`w-3.5 h-3.5 text-white transition-opacity ${
                        task.completed ? "opacity-100" : "opacity-0"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      {task.completed && (
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      )}
                    </svg>
                  </button>

                  <p className={`flex-1 min-w-0 text-sm text-wrap ${task.completed ? "line-through decoration-text-text-muted decoration-1 text-text-muted" : ""}`}>
                    {task.title}
                  </p>

                  <span className="text-xs">
                    {task.pomodoros}🍅
                  </span>

                  <button 
                  onClick={() => removeTask(task.id)}
                  className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg
                      xmlns="http://w3.org"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4"
                    >
                      <path d="M10 11v6" />
                      <path d="M14 11v6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                      <path d="M3 6h18" />
                      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </li>
              ))}
          </ul>  
      </div>
    </section>
  );
}
