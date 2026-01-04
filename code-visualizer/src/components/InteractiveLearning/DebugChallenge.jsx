import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrentChallenge } from '../../store/slices/quizSlice';
import { setCode, setLanguage } from '../../store/slices/codeSlice';
import { Bug, Lightbulb, CheckCircle } from 'lucide-react';
import './DebugChallenge.css';

const DebugChallenge = () => {
  const dispatch = useDispatch();
  const { debugChallenges } = useSelector(state => state.quiz);
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [userSolution, setUserSolution] = useState('');

  const currentChallenge = debugChallenges[currentChallengeIndex];

  const handleChallengeSelect = (challenge) => {
    dispatch(setCurrentChallenge(challenge));
    dispatch(setCode(challenge.code));
    dispatch(setLanguage(challenge.language));
    setUserSolution(challenge.code);
    setShowHints(false);
    setShowSolution(false);
  };

  const handleNextChallenge = () => {
    const nextIndex = (currentChallengeIndex + 1) % debugChallenges.length;
    setCurrentChallengeIndex(nextIndex);
    handleChallengeSelect(debugChallenges[nextIndex]);
  };

  const handleSubmitSolution = () => {
    // Simple check for debugging purposes
    const isCorrect = userSolution.includes('n--') || userSolution.includes('i = 0');
    alert(isCorrect ? 'Correct! Well done!' : 'Not quite right. Check the hints!');
  };

  return (
    <div className="debug-challenge">
      <div className="challenge-header">
        <h2>
          <Bug className="icon" />
          Debugging Challenge
        </h2>
        <div className="challenge-progress">
          Challenge {currentChallengeIndex + 1} of {debugChallenges.length}
        </div>
      </div>

      <div className="challenges-list">
        <h3>Select a Challenge:</h3>
        <div className="challenge-cards">
          {debugChallenges.map((challenge, index) => (
            <div
              key={challenge.id}
              className={`challenge-card ${index === currentChallengeIndex ? 'active' : ''}`}
              onClick={() => {
                setCurrentChallengeIndex(index);
                handleChallengeSelect(challenge);
              }}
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
            <p>The code below has a bug. Find and fix it!</p>
          </div>

          <div className="code-editor-section">
            <div className="editor-header">
              <span>Buggy Code:</span>
              <div className="editor-actions">
                <button 
                  className="btn btn-secondary"
                  onClick={() => setShowHints(!showHints)}
                >
                  <Lightbulb size={16} />
                  {showHints ? 'Hide Hints' : 'Show Hints'}
                </button>
                <button 
                  className="btn btn-secondary"
                  onClick={() => setShowSolution(!showSolution)}
                >
                  <CheckCircle size={16} />
                  {showSolution ? 'Hide Solution' : 'Show Solution'}
                </button>
              </div>
            </div>

            <pre className="buggy-code">{currentChallenge.code}</pre>

            {showHints && (
              <div className="hints-section">
                <h4>Hints:</h4>
                <ul>
                  {currentChallenge.hints.map((hint, index) => (
                    <li key={index}>{hint}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="solution-section">
              <h4>Your Solution:</h4>
              <textarea
                className="solution-editor"
                value={userSolution}
                onChange={(e) => setUserSolution(e.target.value)}
                rows={10}
                placeholder="Write your fixed code here..."
              />
              <button className="btn btn-primary" onClick={handleSubmitSolution}>
                Submit Solution
              </button>
            </div>

            {showSolution && (
              <div className="correct-solution">
                <h4>Correct Solution:</h4>
                <pre className="solution-code">{currentChallenge.solution}</pre>
              </div>
            )}
          </div>

          <div className="challenge-navigation">
            <button className="btn btn-secondary" onClick={handleNextChallenge}>
              Next Challenge →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DebugChallenge;