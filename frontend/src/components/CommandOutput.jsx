import React, { useState } from 'react';

const CommandOutput = ({ commandHistory }) => {
  const [copiedIndex, setCopiedIndex] = useState(-1);

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(-1), 2000);
  };

  if (commandHistory.length === 0) {
    return (
      <div className="card">
        <h2>Command Output</h2>
        <div className="info">No commands executed yet.</div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Command Output</h2>
      
      {commandHistory.map((item, index) => (
        <div key={index} className="command-output">
          <div className="command-header">
            <span className="command-text">$ {item.command}</span>
            <button
              onClick={() => handleCopy(item.output, index)}
              className="btn btn-small"
            >
              {copiedIndex === index ? '✓' : 'Copy'}
            </button>
          </div>
          <pre className="output-pre">
            {item.output}
          </pre>
        </div>
      ))}
    </div>
  );
};

export default CommandOutput;