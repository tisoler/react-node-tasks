import Image from "next/image";
import { useState } from "react";

type Task = {
  title: string,
  completed: boolean,
}

const TASKS = [{ title: 'task1', completed: true }, { title: 'task2', completed: false }];

export default function Home() {
  const [newTask, setNewTask] = useState<Task>({
    title: '',
    completed: false,
  })
  return (
    <div className="h-[80vh] w-screen grid grid-cols-3">
      <div>
        <input value={newTask.title} onChange={e => { setNewTask(prevState => ({ ...prevState, title: e.target.value })) }} />
        <input type="checkbox"  />
      </div>
      {
        TASKS?.map((t, idx) => (
          <div key={idx}>
            <h2>{t.title}</h2>
            <input type="checkbox" checked={t.completed || false} />
          </div>
        ))
      }
    </div>
  );
}
