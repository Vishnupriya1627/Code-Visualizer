export const generateQuizQuestions = (code, language) => {
  const questions = [];

  // Analyze code for loops
  const hasLoops = code.includes('for ') || code.includes('while ') || code.includes('do ');
  if (hasLoops) {
    questions.push({
      id: 1,
      type: 'multiple_choice',
      question: 'What is the purpose of the loop in this code?',
      options: [
        'To iterate through elements',
        'To declare variables',
        'To define functions',
        'To handle errors',
      ],
      correctAnswer: 'To iterate through elements',
      explanation: 'Loops are used to repeatedly execute a block of code.',
    });
  }

  // Analyze for conditionals
  const hasConditionals = code.includes('if ') || code.includes('else ') || code.includes('switch ');
  if (hasConditionals) {
    questions.push({
      id: 2,
      type: 'true_false',
      question: 'This code contains conditional statements.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'Conditional statements allow different execution paths based on conditions.',
    });
  }

  // Analyze for functions
  const hasFunctions = code.includes('function ') || code.match(/\w+\(.*\)\s*{/);
  if (hasFunctions) {
    questions.push({
      id: 3,
      type: 'code_completion',
      question: 'Complete the function definition:',
      code: `function calculateSum(a, b) {
  // Complete this function
  return 
}`,
      correctAnswer: `function calculateSum(a, b) {
  return a + b;
}`,
    });
  }

  // Complexity question
  questions.push({
    id: 4,
    type: 'multiple_choice',
    question: 'What is the time complexity of this code?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correctAnswer: hasLoops && code.includes('for ') && code.includes('for ') ? 'O(n²)' : 'O(n)',
    explanation: 'Time complexity depends on the number of nested loops and operations.',
  });

  return questions;
};

export const validateCodeSolution = (userCode, correctCode) => {
  // Simple validation - in real app, use AST comparison or execution
  const normalizedUser = userCode.replace(/\s+/g, ' ').trim();
  const normalizedCorrect = correctCode.replace(/\s+/g, ' ').trim();
  
  return normalizedUser === normalizedCorrect;
};

export const calculateQuizScore = (questions, userAnswers) => {
  let correct = 0;
  questions.forEach(question => {
    if (userAnswers[question.id] === question.correctAnswer) {
      correct++;
    }
  });
  return Math.round((correct / questions.length) * 100);
};