import React, { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import './OutputPanel.css';

const OutputPanel = () => {
  const { executionHistory, currentStep } = useSelector(state => state.code);
  const outputRef = useRef(null);
  
  // Collect all output up to current step
  const getOutput = () => {
    const outputs = [];
    for (let i = 0; i < executionHistory.length; i++) {
      const step = executionHistory[i];
      if (step.step <= currentStep && step.output && step.output.length > 0) {
        step.output.forEach(log => {
          if (!outputs.includes(log)) {
            outputs.push(log);
          }
        });
      }
    }
    return outputs;
  };

  const output = getOutput();

  useEffect(() => {
    // Scroll to bottom when output updates
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [output]);

  return (
    <div className="output-panel card">
      <div className="card-header">
        <h3 className="card-title">📤 Output Console</h3>
        <span className="output-count">{output.length} lines</span>
      </div>
      
      <div className="output-container" ref={outputRef}>
        {output.length === 0 ? (
          <div className="empty-output">
            <div className="empty-icon">📭</div>
            <p>Output will appear here after running code</p>
            <p className="hint">Use console.log() to see results</p>
          </div>
        ) : (
          output.map((line, index) => (
            <div key={index} className="output-line">
              <span className="line-number">{index + 1}</span>
              <pre className="line-content">{line}</pre>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default OutputPanel;