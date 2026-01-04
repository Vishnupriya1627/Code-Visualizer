import React from 'react';
import { useSelector } from 'react-redux';
import './VariablePanel.css';

const VariablePanel = () => {
  const { executionHistory, currentStep } = useSelector(state => state.code);

  // Get current and previous step data
  const currentStepData = executionHistory.find(step => step.step === currentStep);
  const prevStepData = executionHistory.find(step => step.step === currentStep - 1);
  
  const currentVariables = currentStepData?.variables || {};
  const prevVariables = prevStepData?.variables || {};

  // Check which variables changed
  const changedVariables = {};
  Object.keys(currentVariables).forEach(key => {
    const currentVal = JSON.stringify(currentVariables[key]);
    const prevVal = JSON.stringify(prevVariables[key]);
    if (prevVal !== currentVal) {
      changedVariables[key] = true;
    }
  });

  // Get loop context
  const getLoopContext = () => {
    const i = currentVariables.i;
    const j = currentVariables.j;
    
    if (i !== undefined && j !== undefined) {
      return `Loop: i=${i}, j=${j}`;
    } else if (i !== undefined) {
      return `Outer loop: i=${i}`;
    }
    return null;
  };

  const loopContext = getLoopContext();

  return (
    <div className="variable-panel card">
      <div className="card-header">
        <h3 className="card-title">📊 Variables</h3>
        <div className="header-info">
          {loopContext && (
            <span className="loop-context">{loopContext}</span>
          )}
          <span className="variables-count">
            {Object.keys(currentVariables).length} variables
          </span>
        </div>
      </div>
      
      <div className="variables-list">
        {Object.keys(currentVariables).length === 0 ? (
          <div className="empty-state">
            <p>No variables defined yet</p>
            <p className="hint">Run the code to see variables</p>
          </div>
        ) : (
          Object.entries(currentVariables).map(([name, value]) => {
            const hasChanged = changedVariables[name];
            const valueType = typeof value;
            
            return (
              <div 
                key={name} 
                className={`variable-item ${hasChanged ? 'changed' : ''}`}
              >
                <div className="variable-header">
                  <span className="variable-name">{name}</span>
                  <div className="variable-meta">
                    {hasChanged && (
                      <span className="change-dot">●</span>
                    )}
                    <span className={`variable-type ${valueType}`}>
                      {valueType === 'object' && Array.isArray(value) ? 'array' : valueType}
                    </span>
                  </div>
                </div>
                
                <div className="variable-value-display">
                  {typeof value === 'object' && value !== null ? (
                    Array.isArray(value) ? (
                      <div className="detailed-array">
                        <div className="array-stats">
                          <span>Length: {value.length}</span>
                          {name === 'numbers' || name === 'arr' ? (
                            <span>Sorted: {isSorted(value) ? '✓' : '✗'}</span>
                          ) : null}
                        </div>
                        <div className="array-visual">
                          {value.map((item, index) => (
                            <div 
                              key={index} 
                              className={`array-element ${
                                index === currentVariables.j ? 'comparing' : 
                                index === currentVariables.j + 1 ? 'comparing-next' : ''
                              }`}
                              style={{ 
                                height: `${(item / 90) * 40}px`,
                                backgroundColor: getArrayElementColor(name, index, currentVariables)
                              }}
                              title={`[${index}]: ${item}`}
                            >
                              <span className="element-value">{item}</span>
                            </div>
                          ))}
                        </div>
                        <div className="array-indices">
                          {value.map((_, index) => (
                            <span 
                              key={index} 
                              className={`array-index ${
                                index === currentVariables.j ? 'current-j' : 
                                index === currentVariables.j + 1 ? 'current-j-plus' : ''
                              }`}
                            >
                              {index}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : value.type === 'function' ? (
                      <div className="function-display">
                        <span className="function-icon">ƒ</span>
                        <span className="function-name">{name}</span>
                      </div>
                    ) : (
                      <span className="object-value">{JSON.stringify(value)}</span>
                    )
                  ) : (
                    <span className="primitive-value">
                      {String(value)}
                      {hasChanged && prevVariables[name] !== undefined && (
                        <span className="value-change">
                          (was {String(prevVariables[name])})
                        </span>
                      )}
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

// Helper functions
const isSorted = (arr) => {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i - 1] > arr[i]) return false;
  }
  return true;
};

const getArrayElementColor = (name, index, variables) => {
  if (name !== 'numbers' && name !== 'arr') return 'var(--primary)';
  
  const j = variables.j;
  const jPlus = j + 1;
  
  if (index === j) return '#fbbf24'; // Yellow for arr[j]
  if (index === jPlus) return '#10b981'; // Green for arr[j+1]
  
  // Check if element is in sorted position
  const arr = variables[name] || [];
  const sortedArr = [...arr].sort((a, b) => a - b);
  if (arr[index] === sortedArr[index]) return '#10b981'; // Green if in correct position
  
  return '#6366f1'; // Blue otherwise
};

export default VariablePanel;