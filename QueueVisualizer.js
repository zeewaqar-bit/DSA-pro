import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CodeSnippet from './CodeSnippet';

const QueueVisualizer = () => {
  const [queue, setQueue] = useState([10, 20, 30, 40, 50]);
  const [front, setFront] = useState(0);
  const [rear, setRear] = useState(4);
  const [capacity] = useState(10);
  const [inputValue, setInputValue] = useState('');
  const [operation, setOperation] = useState('');
  const [animationSpeed, setAnimationSpeed] = useState(500);

  const enqueue = async () => {
    if (rear >= capacity - 1) {
      alert('Queue Overflow!');
      return;
    }
    
    setOperation('enqueue');
    const value = parseInt(inputValue);

    setQueue([...queue, value]);
    setRear(rear + 1);

    await new Promise(resolve => setTimeout(resolve, animationSpeed));
    setInputValue('');
  };

  const dequeue = async () => {
    if (front > rear) {
      alert('Queue Underflow!');
      return;
    }

    setOperation('dequeue');
    setQueue(queue.slice(1));
    setRear(rear - 1);

    await new Promise(resolve => setTimeout(resolve, animationSpeed));
  };

  const peek = () => {
    if (front > rear) {
      alert('Queue is empty!');
      return;
    }
    setOperation('peek');
    alert(`Front element is: ${queue[0]}`);
  };

  const resetQueue = () => {
    setQueue([10, 20, 30, 40, 50]);
    setFront(0);
    setRear(4);
    setOperation('');
  };

  return (
    <div className="visualizer-container">
      <h2>Queue Visualization (FIFO)</h2>
      
      <div className="controls">
        <div className="control-group">
          <input
            type="number"
            placeholder="Value to enqueue"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button onClick={enqueue}>Enqueue</button>
          <button onClick={dequeue}>Dequeue</button>
          <button onClick={peek}>Peek</button>
        </div>
        
        <button onClick={resetQueue}>Reset Queue</button>
      </div>

      <div className="speed-control">
        <label>Animation Speed:</label>
        <select 
          value={animationSpeed} 
          onChange={(e) => setAnimationSpeed(parseInt(e.target.value))}
        >
          <option value={1000}>Slow</option>
          <option value={500}>Medium</option>
          <option value={250}>Fast</option>
        </select>
      </div>

      <div className="visualization">
        <h3>Queue Elements (Front: {front}, Rear: {rear})</h3>
        <div className="queue-container">
          <AnimatePresence>
            {queue.map((element, index) => (
              <motion.div
                key={index}
                className={`queue-element ${operation === 'enqueue' && index === queue.length - 1 ? 'highlight' : ''}`}
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -100, opacity: 0 }}
                transition={{ duration: animationSpeed / 1000 }}
              >
                {element}
              </motion.div>
            ))}
          </AnimatePresence>
          {queue.length === 0 && (
            <p>Queue is empty.</p>
          )}
        </div>
        <div className="queue-pointers">
          <div>Front: {queue.length > 0 ? queue[0] : '-'}</div>
          <div>Rear: {queue.length > 0 ? queue[queue.length - 1] : '-'}</div>
        </div>
      </div>

      <CodeSnippet 
        dataStructure="queue"
        operation={operation}
        value={inputValue}
        index={null}
      />
    </div>
  );
};

export default QueueVisualizer;
