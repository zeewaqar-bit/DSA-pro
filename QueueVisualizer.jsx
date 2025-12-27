import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function QueueVisualizer({ setPage }){
  const [queue, setQueue] = useState([]);
  const [value, setValue] = useState('');
  const [speed, setSpeed] = useState(300);

  const enqueue = async () => {
    if(value === '') return;
    const v = Number(value);
    await new Promise(r=>setTimeout(r, speed));
    setQueue(prev=>[...prev, v]);
    setValue('');
  };

  const dequeue = async () => {
    if(queue.length===0) return;
    await new Promise(r=>setTimeout(r, speed));
    setQueue(prev=>prev.slice(1));
  };

  const reset = ()=> setQueue([]);

  const cpp = `void enqueue(queue<int>&q,int x){ q.push(x); }
void dequeue(queue<int>&q){ if(!q.empty()) q.pop(); }`;

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
      <button className="underline mb-3" onClick={()=>setPage('home')}>← Back</button>
      <h3 className="text-lg font-semibold mb-3">Queue Visualizer</h3>

      <div className="flex gap-2 mb-4">
        <input value={value} onChange={e=>setValue(e.target.value)} placeholder="number" className="border p-2 rounded bg-gray-50 dark:bg-gray-700"/>
        <button onClick={enqueue} className="px-3 py-2 bg-purple-600 text-white rounded">Enqueue</button>
        <button onClick={dequeue} className="px-3 py-2 bg-red-600 text-white rounded">Dequeue</button>
        <button onClick={reset} className="px-3 py-2 border rounded">Reset</button>
      </div>

      <div className="flex gap-3 min-h-[80px]">
        <AnimatePresence>
        {queue.map((v,i)=>(
          <motion.div key={i}
            initial={{ x: -20, opacity:0 }}
            animate={{ x:0, opacity:1 }}
            exit={{ x:20, opacity:0 }}
            transition={{ duration: 0.25 }}
            className="w-16 h-16 flex items-center justify-center border rounded bg-yellow-100 dark:bg-gray-700"
          >
            {v}
          </motion.div>
        ))}
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center gap-4">
        <label className="text-sm">Speed:</label>
        <input type="range" min="100" max="1000" value={speed} onChange={e=>setSpeed(Number(e.target.value))} />
        <span className="text-sm">{speed}ms</span>
      </div>

      <h4 className="mt-4 font-semibold">C++ snippet</h4>
      <pre className="bg-black text-green-300 p-3 rounded mt-2">{cpp}</pre>
    </div>
  )
}