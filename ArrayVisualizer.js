import React, { useState } from 'react';
import { motion } from 'framer-motion';
import CodeSnippet from './CodeSnippet';

const ArrayVisualizer = () => {
  const [array, setArray] = useState([10, 20, 30, 40, 50]);
  const [size, setSize] = useState(5);
  const [capacity] = useState(10);
  const [inputValue, setInputValue] = useState('');
  const [indexValue, setIndexValue] = useState('');
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const [operation, setOperation] = useState('');
  const [animationSpeed, setAnimationSpeed] = useState(500);

  const animateOperation = async (op, value, index) => {
    setOperation(op);
    
    switch (op) {
      case 'insert':
        if (size >= capacity) {
          alert('Array is full!');
          return;
        }
        if (index < 0 || index > size) {
          alert('Invalid index!');
          return;
        }
        
        setHighlightIndex(index);
        await new Promise(resolve => setTimeout(resolve, animationSpeed));
        
        const newArray = [...array];
        newArray.splice(index, 0, parseInt(value));
        setArray(newArray);
        setSize(size + 1);
        break;

      case 'delete':
        if (size <= 0 || index >= size) {
          alert('Invalid index!');
          return;
        }
        
        setHighlightIndex(index);
        await new Promise(resolve => setTimeout(resolve, animationSpeed));
        
        const updatedArray = [...array];
        updatedArray.splice(index, 1);
        setArray(updatedArray);
        setSize(size - 1);
        break;

      case 'search':
        const searchValue = parseInt(value);
        for (let i = 0; i < size; i++) {
          setHighlightIndex(i);
          await new Promise(resolve => setTimeout(resolve, animationSpeed / 2));
          if (array[i] === searchValue) {
            await new Promise(resolve => setTimeout(resolve, animationSpeed));
            break;
          }
        }
        break;
    }
    
    await new Promise(resolve => setTimeout(resolve, animationSpeed));
    setHighlightIndex(-1);
  };

  const resetArray = () => {
    setArray([10, 20, 30, 40, 50]);
    setSize(5);
    setHighlightIndex(-1);
    setOperation('');
  };

  return (
    <div className="visualizer-container">
      <h2>Array Visualization</h2>
      
      <div className="controls">
        <div className="control-group">
          <input
            type="number"
            placeholder="Value"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <input
            type="number"
            placeholder="Index"
            value={indexValue}
            onChange={(e) => setIndexValue(e.target.value)}
          />
          <button onClick={() => animateOperation('insert', inputValue, parseInt(indexValue))}>
            Insert at Index
          </button>
          <button onClick={() => animateOperation('delete', null, parseInt(indexValue))}>
            Delete at Index
          </button>
          <button onClick={() => animateOperation('search', inputValue, null)}>
            Search Value
          </button>
        </div>
        
        <button onClick={resetArray}>Reset Array</button>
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
        <h3>Array Elements (Size: {size}, Capacity: {capacity})</h3>
        <div className="array-container">
          {array.map((element, index) => (
            <motion.div
              key={index}
              className={`array-element ${highlightIndex === index ? 'highlight' : ''}`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              {element}
              <div className="index">[{index}]</div>
            </motion.div>
          ))}
          {Array(capacity - size).fill().map((_, index) => (
            <motion.div
              key={index + size}
              className="array-element"
              style={{ background: '#ccc', color: '#666' }}
            >
              ∅
              <div className="index">[{index + size}]</div>
            </motion.div>
          ))}
        </div>
      </div>

      <CodeSnippet 
        dataStructure="array"
        operation={operation}
        value={inputValue}
        index={indexValue}
      />
    </div>
  );
};

export default ArrayVisualizer;
