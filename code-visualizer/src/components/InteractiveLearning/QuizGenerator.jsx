import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { generateQuizFromCode } from '../../store/slices/quizSlice';
import { CheckCircle, XCircle, HelpCircle } from 'lucide-react';
import './QuizGenerator.css';

const QuizGenerator = () => {
  const dispatch = useDispatch();
  const { currentQuiz, score } = useSelector(state => state.quiz);
  const { code } = useSelector(state => state.code);
  const [userAnswers, setUserAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const handleGenerateQuiz = () => {
    dispatch(generateQuizFromCode(code));
    setUserAnswers({});
    setShowResults(false);
  };

  const handleAnswerSelect = (questionId, answer) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const calculateScore = () => {
    if (!currentQuiz) return 0;
    let correct = 0;
    currentQuiz.questions.forEach(question => {
      if (userAnswers[question.id] === question.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / currentQuiz.questions.length) * 100);
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  return (
    <div className="quiz-generator">
      <div className="quiz-header">
        <h2>Interactive Quiz</h2>
        <div className="quiz-actions">
          <button className="btn btn-primary" onClick={handleGenerateQuiz}>
            Generate Quiz from Code
          </button>
          <button className="btn btn-secondary" onClick={handleSubmit}>
            Submit Answers
          </button>
        </div>
      </div>

      {currentQuiz ? (
        <div className="quiz-content">
          <div className="quiz-stats">
            <span>Questions: {currentQuiz.questions.length}</span>
            <span>Score: {showResults ? calculateScore() : '--'}%</span>
          </div>

          {currentQuiz.questions.map((question, index) => (
            <div key={question.id} className="quiz-question">
              <h3>Question {index + 1}: {question.question}</h3>
              
              {question.type === 'multiple_choice' && (
                <div className="quiz-options">
                  {question.options.map((option, idx) => {
                    const isSelected = userAnswers[question.id] === option;
                    const isCorrect = option === question.correctAnswer;
                    const showCorrect = showResults && isCorrect;
                    const showIncorrect = showResults && isSelected && !isCorrect;
                    
                    return (
                      <div
                        key={idx}
                        className={`quiz-option ${isSelected ? 'selected' : ''} ${
                          showCorrect ? 'correct' : showIncorrect ? 'incorrect' : ''
                        }`}
                        onClick={() => !showResults && handleAnswerSelect(question.id, option)}
                      >
                        <div className="option-content">
                          {showCorrect && <CheckCircle className="icon correct-icon" />}
                          {showIncorrect && <XCircle className="icon incorrect-icon" />}
                          <span>{option}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {question.type === 'true_false' && (
                <div className="quiz-options">
                  {question.options.map((option, idx) => {
                    const isSelected = userAnswers[question.id] === option;
                    const isCorrect = option === question.correctAnswer;
                    const showCorrect = showResults && isCorrect;
                    const showIncorrect = showResults && isSelected && !isCorrect;
                    
                    return (
                      <div
                        key={idx}
                        className={`quiz-option ${isSelected ? 'selected' : ''} ${
                          showCorrect ? 'correct' : showIncorrect ? 'incorrect' : ''
                        }`}
                        onClick={() => !showResults && handleAnswerSelect(question.id, option)}
                      >
                        <div className="option-content">
                          {showCorrect && <CheckCircle className="icon correct-icon" />}
                          {showIncorrect && <XCircle className="icon incorrect-icon" />}
                          <span>{option}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {question.type === 'code_completion' && (
                <div className="code-completion">
                  <pre className="code-snippet">{question.code}</pre>
                  <textarea
                    className="code-answer"
                    placeholder="Write your code here..."
                    value={userAnswers[question.id] || ''}
                    onChange={(e) => handleAnswerSelect(question.id, e.target.value)}
                    disabled={showResults}
                  />
                  {showResults && (
                    <div className="solution">
                      <h4>Correct Solution:</h4>
                      <pre className="correct-solution">{question.correctAnswer}</pre>
                    </div>
                  )}
                </div>
              )}

              {showResults && question.explanation && (
                <div className="explanation">
                  <h4>Explanation:</h4>
                  <p>{question.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-quiz">
          <HelpCircle size={64} />
          <h3>No quiz generated yet</h3>
          <p>Click "Generate Quiz from Code" to create a quiz based on your current code.</p>
        </div>
      )}
    </div>
  );
};

export default QuizGenerator;