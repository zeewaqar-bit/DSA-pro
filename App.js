import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ArrayVisualizer from './components/ArrayVisualizer';
import StackVisualizer from './components/StackVisualizer';
import QueueVisualizer from './components/QueueVisualizer';

const Homepage = () => {
  return (
    <div className="homepage">
      <h1>Data Structures Visualizer</h1>
      <p>Interactive learning platform for understanding fundamental data structures through visual animations</p>
      
      <div className="ds-grid">
        <a href="/array" className="ds-card">
          <h3>📊 Array</h3>
          <p>Visualize insertion, deletion, and searching in arrays</p>
        </a>
        
        <a href="/stack" className="ds-card">
          <h3>📚 Stack</h3>
          <p>Understand LIFO principle with push and pop operations</p>
        </a>
        
        <a href="/queue" className="ds-card">
          <h3>🎯 Queue</h3>
          <p>Learn FIFO principle with enqueue and dequeue operations</p>
        </a>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="container">
        <Navbar />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/array" element={<ArrayVisualizer />} />
          <Route path="/stack" element={<StackVisualizer />} />
          <Route path="/queue" element={<QueueVisualizer />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
