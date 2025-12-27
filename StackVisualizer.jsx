import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StackVisualizer({ setPage }){
  const [stack, setStack] = useState([]);
  const [value, setValue] = useState('');
  const [speed, setSpeed] = useState(300);

  const push = async () => {
    if(value === '') return;
    const v = Number(value);
    await new Promise(r=>setTimeout(r, speed));
    setStack(prev=>[...prev, v]);
    setValue('');
  };

  const pop = async () => {
    if(stack.length===0) return;
    await new Promise(r=>setTimeout(r, speed));
    setStack(prev=>prev.slice(0,-1));
  };

  const reset = ()=> setStack([]);

  const cpp = `void push(stack<int>&st,int x){ st.push(x); }
void pop(stack<int>&st){ if(!st.empty()) st.pop(); }`;

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
      <button className="underline mb-3" onClick={()=>setPage('home')}>← Back</button>
      <h3 className="text-lg font-semibold mb-3">Stack Visualizer</h3>

      <div className="flex gap-2 mb-4">
        <input value={value} onChange={e=>setValue(e.target.value)} placeholder="number" className="border p-2 rounded bg-gray-50 dark:bg-gray-700"/>
        <button onClick={push} className="px-3 py-2 bg-green-600 text-white rounded">Push</button>
        <button onClick={pop} className="px-3 py-2 bg-red-600 text-white rounded">Pop</button>
        <button onClick={reset} className="px-3 py-2 border rounded">Reset</button>
      </div>

      <div className="flex flex-col items-center">
        <AnimatePresence>
        {stack.map((v,i)=>(
          <motion.div key={i}
            initial={{ scale:0.8, opacity:0 }}
            animate={{ scale:1, opacity:1 }}
            exit={{ scale:0.8, opacity:0 }}
            transition={{ duration: 0.25 }}
            className="w-36 h-12 flex items-center justify-center border rounded bg-blue-100 dark:bg-gray-700 mb-2"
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