import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CodeSnippet from './CodeSnippet';

const StackVisualizer = () => {
  const [stack, setStack] = useState([50, 40, 30, 20, 10]);
  const [top, setTop] = useState(4);
  const [capacity] = useState(10);
  const [inputValue, setInputValue] = useState('');
  const [operation, setOperation] = useState('');
  const [animationSpeed, setAnimationSpeed] = useState(500);

  const push = async () => {
    if (top >= capacity - 1) {
      alert('Stack Overflow!');
      return;
    }
    
    setOperation('push');
    const value = parseInt(inputValue);
    
    setTop(top + 1);
    setStack([...stack, value]);
    
    await new Promise(resolve => setTimeout(resolve, animationSpeed));
    setInputValue('');
  };

  const pop = async () => {
    if (top < 0) {
      alert('Stack Underflow!');
      return;
    }
    
    setOperation('pop');
    
    setStack(stack.slice(0, -1));
    setTop(top - 1);
    
    await new Promise(resolve => setTimeout(resolve, animationSpeed));
  };

  const peek = () => {
    if (top < 0) {
      alert('Stack is empty!');
      return;
    }
    setOperation('peek');
    alert(`Top element is: ${stack[top]}`);
  };

  const resetStack = () => {
    setStack([50, 40, 30, 20, 10]);
    setTop(4);
    setOperation('');
  };

  return (
    <div className="visualizer-container">
      <h2>Stack Visualization (LIFO)</h2>
      
      <div className="controls">
        <div className="control-group">
          <input
            type="number"
            placeholder="Value to push"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button onClick={push}>Push</button>
          <button onClick={pop}>Pop</button>
          <button onClick={peek}>Peek</button>
        </div>
        
        <button onClick={resetStack}>Reset Stack</button>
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
        <h3>Stack Elements (Top: {top})</h3>
        <div className="stack-container">
          <AnimatePresence>
            {stack.slice().reverse().map((element, index) => (
              <motion.div
                key={stack.length - 1 - index}
                className={`stack-element ${operation === 'push' && index === 0 ? 'highlight' : ''}`}
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 50, opacity: 0 }}
                transition={{ duration: animationSpeed / 1000 }}
              >
                {element} {index === 0 ? '← Top' : ''}
              </motion.div>
            ))}
          </AnimatePresence>
          {stack.length === 0 && (
            <p>Stack is empty.</p>
          )}
        </div>
      </div>

      <CodeSnippet 
        dataStructure="stack"
        operation={operation}
        value={inputValue}
        index={null}
      />
    </div>
  );
};

export default StackVisualizer;
