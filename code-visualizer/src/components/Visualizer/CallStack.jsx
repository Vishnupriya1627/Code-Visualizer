import React from 'react';
import { useSelector } from 'react-redux';
import './CallStack.css';

const CallStack = () => {
  const { callStack, executionHistory, currentStep } = useSelector(state => state.code);

  // Get call stack from current step
  const currentCallStack = executionHistory.find(step => step.step === currentStep)?.callStack || callStack;

  return (
    <div className="call-stack card">
      <div className="card-header">
        <h3 className="card-title">📚 Call Stack</h3>
        <span className="stack-size">
          Depth: {currentCallStack.length}
        </span>
      </div>
      
      <div className="stack-container">
        {currentCallStack.length === 0 ? (
          <div className="empty-state">
            Call stack is empty
          </div>
        ) : (
          [...currentCallStack].reverse().map((frame, index) => (
            <div 
              key={index} 
              className={`stack-frame ${index === 0 ? 'active-frame' : ''}`}
            >
              <div className="frame-header">
                <span className="frame-function">{frame.function}</span>
                <span className="frame-line">Line {frame.line}</span>
              </div>
              {frame.variables && Object.keys(frame.variables).length > 0 && (
                <div className="frame-variables">
                  {Object.entries(frame.variables).slice(0, 2).map(([key, value]) => (
                    <div key={key} className="frame-variable">
                      <span className="variable-name">{key}</span>
                      <span className="variable-value">{JSON.stringify(value)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CallStack;