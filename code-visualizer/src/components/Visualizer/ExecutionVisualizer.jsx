import React from 'react';
import { useSelector } from 'react-redux';
import './ExecutionVisualizer.css';

const ExecutionVisualizer = () => {
  const { code, currentStep, executionHistory } = useSelector(state => state.code);
  const { highlightedLines } = useSelector(state => state.visualization);
  
  const lines = code.split('\n');

  // Get current step data
  const currentStepData = executionHistory.find(step => step.step === currentStep);
  const currentVariables = currentStepData?.variables || {};

  return (
    <div className="execution-visualizer card">
      <div className="card-header">
        <h3 className="card-title">📝 Code Execution</h3>
        <div className="execution-info">
          <span className="step-counter">Step: {currentStep}</span>
          <span className="line-counter">Line: {currentStepData?.line || 0}</span>
        </div>
      </div>
      
      <div className="code-display">
        <div className="line-numbers">
          {lines.map((_, index) => (
            <div 
              key={index} 
              className={`line-number ${
                highlightedLines.includes(index) ? 'current-line-number' : ''
              }`}
            >
              {index + 1}
            </div>
          ))}
        </div>
        
        <div className="code-content">
          {lines.map((line, index) => {
            const isHighlighted = highlightedLines.includes(index);
            const stepInfo = executionHistory.find(step => step.line === index + 1);
            
            return (
              <div 
                key={index} 
                className={`code-line ${isHighlighted ? 'highlighted-line' : ''}`}
              >
                <div className="line-indicator">
                  {isHighlighted && (
                    <div className="execution-pointer">▶</div>
                  )}
                </div>
                
                <pre className="line-content">{line}</pre>
                
                {/* Show relevant variables for this line */}
                {isHighlighted && Object.keys(currentVariables).length > 0 && (
                  <div className="line-variables">
                    {Object.entries(currentVariables).map(([key, value]) => {
                      // Show variables that are relevant to this line
                      if (line.includes(key) || 
                          (key === 'i' && line.includes('i++')) ||
                          (key === 'j' && line.includes('j++')) ||
                          (key === 'temp' && line.includes('temp'))) {
                        return (
                          <div key={key} className="variable-badge">
                            <span className="var-name">{key}</span>
                            <span className="var-value">
                              {typeof value === 'object' && Array.isArray(value) 
                                ? `[${value.slice(0, 3).join(',')}...]` 
                                : String(value)}
                            </span>
                          </div>
                        );
                      }
                      return null;
                    }).filter(Boolean)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ExecutionVisualizer;