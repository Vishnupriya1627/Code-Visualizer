import React, { useState } from 'react';
import { useSelector } from 'react-redux'; 
import { Brain, Sparkles, Loader } from 'lucide-react';
import './AIExplainer.css';

const AIExplainer = () => {
  const { code } = useSelector(state => state.code);
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const generateExplanation = async () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      const mockExplanation = `
This code implements the Bubble Sort algorithm:

**Algorithm Overview:**
1. Bubble sort repeatedly steps through the list
2. Compares adjacent elements and swaps them if they're in the wrong order
3. The process continues until no swaps are needed

**Key Points:**
- Time Complexity: O(n²) in worst and average cases
- Space Complexity: O(1) - sorts in place
- Stable: Preserves relative order of equal elements

**Step-by-step for [64, 34, 25, 12, 22, 11, 90]:**
1. First pass: Largest element (90) bubbles to end
2. Second pass: Second largest bubbles to second last
3. Continues until sorted

**Improvements:**
- Add early termination if no swaps in a pass
- Can be optimized for nearly sorted arrays
      `;
      setExplanation(mockExplanation);
      setIsLoading(false);
      setShowExplanation(true);
    }, 1500);
  };

  const analyzeComplexity = () => {
    // Simple complexity analysis based on code patterns
    const lines = code.split('\n');
    let complexity = 'O(1)';
    
    if (code.includes('for') && code.includes('for')) {
      complexity = 'O(n²) - Nested loops detected';
    } else if (code.includes('for') || code.includes('while')) {
      complexity = 'O(n) - Single loop detected';
    }
    
    return complexity;
  };

  return (
    <div className="ai-explainer card">
      <div className="card-header">
        <h3 className="card-title">
          <Brain className="icon" />
          AI Code Explainer
        </h3>
        <button 
          className="btn btn-secondary"
          onClick={generateExplanation}
          disabled={isLoading}
        >
          <Sparkles size={16} />
          {isLoading ? 'Generating...' : 'Explain Code'}
        </button>
      </div>

      {isLoading ? (
        <div className="loading-state">
          <Loader className="spinner" />
          <p>AI is analyzing your code...</p>
        </div>
      ) : showExplanation ? (
        <div className="explanation-content">
          <div className="complexity-analysis">
            <h4>Complexity Analysis:</h4>
            <div className="complexity-badge">{analyzeComplexity()}</div>
          </div>
          
          <div className="explanation-text">
            <h4>Code Explanation:</h4>
            <div className="explanation-markdown">
              {explanation.split('\n').map((line, index) => {
                if (line.startsWith('**') && line.endsWith('**')) {
                  return <strong key={index}>{line.replace(/\*\*/g, '')}</strong>;
                }
                return <p key={index}>{line}</p>;
              })}
            </div>
          </div>

          <div className="suggestions">
            <h4>Learning Suggestions:</h4>
            <ul>
              <li>Learn about other sorting algorithms: Quick Sort, Merge Sort</li>
              <li>Understand time and space complexity concepts</li>
              <li>Practice implementing this algorithm in different languages</li>
              <li>Try optimizing the algorithm for best-case scenarios</li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <p>Click "Explain Code" to get an AI-powered explanation of your code.</p>
          <p className="hint">The AI will analyze complexity, explain logic, and suggest improvements.</p>
        </div>
      )}
    </div>
  );
};

export default AIExplainer;