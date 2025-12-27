import React from 'react';

export default function Home({ setPage }){
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Choose a visualizer</h2>
      <div className="flex gap-4">
        <button onClick={()=>setPage('array')} className="px-4 py-2 bg-blue-600 text-white rounded">Arrays</button>
        <button onClick={()=>setPage('stack')} className="px-4 py-2 bg-green-600 text-white rounded">Stack</button>
        <button onClick={()=>setPage('queue')} className="px-4 py-2 bg-purple-600 text-white rounded">Queue</button>
      </div>
      <p className="mt-4 text-sm">Features: animations, speed control, reset/replay, C++ snippet panel.</p>
    </div>
  )
}