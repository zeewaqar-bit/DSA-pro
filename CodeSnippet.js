import React from 'react';

const codeSamples = {
  array: {
    insert: `// Insert at index
function insertAtIndex(arr, value, index) {
  arr.splice(index, 0, value);
}`,
    delete: `// Delete at index
function deleteAtIndex(arr, index) {
  arr.splice(index, 1);
}`,
    search: `// Search value
function searchValue(arr, value) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) {
      return i;
    }
  }
  return -1;
}`,
  },
  stack: {
    push: `// Push operation
function push(stack, value) {
  stack.push(value);
}`,
    pop: `// Pop operation
function pop(stack) {
  if (stack.length === 0) return null;
  return stack.pop();
}`,
    peek: `// Peek operation
function peek(stack) {
  if (stack.length === 0) return null;
  return stack[stack.length - 1];
}`,
  },
  queue: {
    enqueue: `// Enqueue operation
function enqueue(queue, value) {
  queue.push(value);
}`,
    dequeue: `// Dequeue operation
function dequeue(queue) {
  if (queue.length === 0) return null;
  return queue.shift();
}`,
    peek: `// Peek operation
function peek(queue) {
  if (queue.length === 0) return null;
  return queue[0];
}`,
  }
};

const CodeSnippet = ({ dataStructure, operation }) => {
  if (!operation) return null;

  const snippet = codeSamples[dataStructure]?.[operation] || '';

  return (
    <div className="code-snippet">
      <pre><code>{snippet}</code></pre>
    </div>
  );
};

export default CodeSnippet;