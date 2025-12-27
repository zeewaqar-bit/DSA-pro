import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ArrayVisualizer({ setPage }){
  const [arr, setArr] = useState([]);
  const [value, setValue] = useState('');
  const [speed, setSpeed] = useState(300);
  const [playing, setPlaying] = useState(false);
  const stepsRef = useRef([]);

  const add = async () => {
    if(value === '') return;
    const v = Number(value);
    // animate: push step
    stepsRef.current = [...arr];
    setPlaying(true);
    await new Promise(r => setTimeout(r, speed));
    setArr(prev => [...prev, v]);
    setValue('');
    setPlaying(false);
  };

  const deleteLast = async () => {
    if(arr.length === 0) return;
    setPlaying(true);
    await new Promise(r => setTimeout(r, speed));
    setArr(prev => prev.slice(0,-1));
    setPlaying(false);
  };

  const reset = () => setArr([]);
  const replay = async () => {
    const history = stepsRef.current || [];
    setArr([]);
    setPlaying(true);
    for(const x of history){
      await new Promise(r => setTimeout(r, speed));
      setArr(prev => [...prev, x]);
    }
    setPlaying(false);
  };

  const cppCode = `void insertAtEnd(int arr[], int &n, int value) {
    arr[n++] = value;
}

void deleteLast(int arr[], int &n) {
    if(n>0) n--;
}`;

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
      <button className="underline mb-3" onClick={()=>setPage('home')}>← Back</button>
      <h3 className="text-lg font-semibold mb-3">Array Visualizer</h3>

      <div className="flex gap-2 mb-4">
        <input value={value} onChange={e=>setValue(e.target.value)} placeholder="number" className="border p-2 rounded bg-gray-50 dark:bg-gray-700"/>
        <button onClick={add} className="px-3 py-2 bg-blue-600 text-white rounded">Insert</button>
        <button onClick={deleteLast} className="px-3 py-2 bg-red-600 text-white rounded">Delete Last</button>
        <button onClick={reset} className="px-3 py-2 border rounded">Reset</button>
        <button onClick={replay} className="px-3 py-2 border rounded">Replay</button>
      </div>

      <div className="flex items-end gap-3 min-h-[120px]">
        <AnimatePresence>
        {arr.map((v,i)=>(
          <motion.div key={i}
            initial={{ opacity:0, y: -20 }}
            animate={{ opacity:1, y:0 }}
            exit={{ opacity:0, y:20 }}
            transition={{ duration: 0.25 }}
            className="w-20 h-20 flex items-center justify-center border rounded bg-gray-100 dark:bg-gray-700"
          >
            {v}
          </motion.div>
        ))}
        </AnimatePresence>
      </div>

      <div className="mt-4 flex gap-4 items-center">
        <label className="text-sm">Speed:</label>
        <input type="range" min="100" max="1000" value={speed} onChange={e=>setSpeed(Number(e.target.value))} />
        <span className="text-sm">{speed}ms</span>
      </div>

      <h4 className="mt-6 font-semibold">C++ snippet</h4>
      <pre className="bg-black text-green-300 p-3 rounded mt-2">{cppCode}</pre>
    </div>
  )
}