import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Puzzle, CheckCircle } from 'lucide-react';
import './CodeFillChallenge.css';

const CodeFillChallenge = () => {
  const { fillChallenges } = useSelector(state => state.quiz);
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  const [userCode, setUserCode] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentChallenge = fillChallenges[currentChallengeIndex];

  const handleChallengeSelect = (index) => {
    setCurrentChallengeIndex(index);
    setUserCode(fillChallenges[index].code);
    setIsSubmitted(false);
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    // In a real app, you would validate the code here
    alert('Submitted! Check if your solution is correct.');
  };

  const handleNext = () => {
    const nextIndex = (currentChallengeIndex + 1) % fillChallenges.length;
    handleChallengeSelect(nextIndex);
  };

  return (
    <div className="code-fill-challenge">
      <div className="challenge-header">
        <h2>
          <Puzzle className="icon" />
          Fill in the Code Challenge
        </h2>
        <div className="challenge-progress">
          Challenge {currentChallengeIndex + 1} of {fillChallenges.length}
        </div>
      </div>

      <div className="challenges-list">
        <h3>Available Challenges:</h3>
        <div className="challenge-cards">
          {fillChallenges.map((challenge, index) => (
            <div
              key={challenge.id}
              className={`challenge-card ${index === currentChallengeIndex ? 'active' : ''}`}
              onClick={() => handleChallengeSelect(index)}
            >
              <div className="card-title">{challenge.title}</div>
              <div className="card-language">{challenge.language}</div>
            </div>
          ))}
        </div>
      </div>

      {currentChallenge && (
        <div className="current-challenge">
          <div className="challenge-description">
            <h3>{currentChallenge.title}</h3>
            <p>Complete the missing parts of the code below:</p>
          </div>

          <div className="code-editor-section">
            <div className="editor-header">
              <span>Complete this code:</span>
              <button 
                className="btn btn-secondary"
                onClick={() => setUserCode(currentChallenge.code)}
              >
                Reset Code
              </button>
            </div>

            <textarea
              className="code-editor"
              value={userCode}
              onChange={(e) => setUserCode(e.target.value)}
              rows={15}
              spellCheck="false"
            />

            <div className="challenge-actions">
              <button className="btn btn-primary" onClick={handleSubmit}>
                <CheckCircle size={16} />
                Submit Solution
              </button>
              <button className="btn btn-secondary" onClick={handleNext}>
                Next Challenge
              </button>
            </div>

            {isSubmitted && (
              <div className="solution-section">
                <h4>Sample Solution:</h4>
                <pre className="sample-solution">{currentChallenge.solution}</pre>
                <p className="hint">
                  Note: There might be multiple correct solutions. This is one possible approach.
                </p>
              </div>
            )}
          </div>

          <div className="hints">
            <h4>Tips:</h4>
            <ul>
              <li>Read the code carefully to understand what it's trying to do</li>
              <li>Look for comments that indicate where code is missing</li>
              <li>Check the function name and parameters for clues</li>
              <li>Test your solution with different inputs</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default CodeFillChallenge;