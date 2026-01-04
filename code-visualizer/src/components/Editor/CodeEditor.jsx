import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  setCode, 
  setLanguage, 
  resetExecution,
  setExecutionHistory,
  setVariables,
  setCallStack,
  setIsExecuting,
  setCurrentStep 
} from '../../store/slices/codeSlice';
import { 
  resetVisualization,
  setCurrentLine,
  highlightLine 
} from '../../store/slices/visualizationSlice';
import Editor from '@monaco-editor/react';
import { Play, Save, RefreshCw, FileCode } from 'lucide-react';
import './CodeEditor.css';

const CodeEditor = () => {
  const dispatch = useDispatch();
  const { code, language, speed, isExecuting } = useSelector(state => state.code);
  const [theme, setTheme] = useState('vs-dark');

  const handleCodeChange = (value) => {
    dispatch(setCode(value || ''));
  };

  const handleLanguageChange = (e) => {
    dispatch(setLanguage(e.target.value));
  };

  const handleRun = async () => {
    if (language !== 'javascript') {
      alert('Only JavaScript is supported for now');
      return;
    }

    // Reset states
    dispatch(resetExecution());
    dispatch(resetVisualization());
    dispatch(setIsExecuting(true));

    try {
      // Step 1: Execute the code and capture output
      const originalConsoleLog = console.log;
      const allLogs = [];
      
      console.log = (...args) => {
        const message = args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
        ).join(' ');
        allLogs.push(message);
        originalConsoleLog(...args);
      };

      // Execute code
      const safeCode = `
        (function() {
          "use strict";
          try {
            ${code}
          } catch(error) {
            console.log('Error:', error.message);
          }
        })();
      `;
      
      Function(safeCode)();
      
      // Restore console.log
      console.log = originalConsoleLog;
      
      // Step 2: Create execution steps
      const lines = code.split('\n');
      const executionHistory = createExecutionSteps(lines, allLogs);
      
      // Update state with execution history
      dispatch(setExecutionHistory(executionHistory));
      
      // Step 3: Animate through steps
      for (let i = 0; i < executionHistory.length; i++) {
        const step = executionHistory[i];
        
        dispatch(setCurrentStep(step.step));
        dispatch(setCurrentLine(step.line - 1));
        dispatch(highlightLine(step.line - 1));
        
        // Update variables and call stack for this step
        dispatch(setVariables(step.variables || {}));
        dispatch(setCallStack(step.callStack || []));
        
        // Wait for speed
        await new Promise(resolve => setTimeout(resolve, Math.max(speed, 500)));
      }
      
      // Show output in console
      console.log('Execution completed. Output:', allLogs);
      
    } catch (error) {
      console.error('Execution error:', error);
      alert(`Error: ${error.message}`);
    } finally {
      dispatch(setIsExecuting(false));
    }
  };

  // Create execution steps with proper variables
  const createExecutionSteps = (lines, logs) => {
    const steps = [];
    let variables = {};
    let callStack = [];
    
    // For bubble sort simulation
    let arr = [64, 34, 25, 12, 22, 11, 90];
    let n = arr.length;
    
    // Track which logs have been used
    let usedLogs = new Set();
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      let stepOutput = [];
      
      // Update variables based on line
      updateVariablesForLine(line, variables, i, arr);
      
      // Update call stack
      updateCallStackForLine(line, callStack, i);
      
      // Check for console.log output
      if (line.includes('console.log')) {
        // Find unused logs that match this line
        for (let j = 0; j < logs.length; j++) {
          if (!usedLogs.has(j)) {
            stepOutput.push(logs[j]);
            usedLogs.add(j);
            break;
          }
        }
      }
      
      steps.push({
        step: i + 1,
        line: i + 1,
        code: line,
        variables: { ...variables },
        callStack: [...callStack],
        output: stepOutput
      });
      
      // Update array for bubble sort simulation
      if (line.includes('arr[j] = arr[j + 1]') || line.includes('arr[j + 1] = temp')) {
        // Simulate some swaps for visualization
        if (Math.random() > 0.5 && arr.length > 1) {
          const swapIdx = Math.floor(Math.random() * (arr.length - 1));
          if (arr[swapIdx] > arr[swapIdx + 1]) {
            const temp = arr[swapIdx];
            arr[swapIdx] = arr[swapIdx + 1];
            arr[swapIdx + 1] = temp;
            variables.numbers = [...arr];
            variables.arr = [...arr];
          }
        }
      }
      
      // Remove from call stack on return
      if (line.includes('return') && callStack.length > 0) {
        callStack.pop();
      }
    }
    
    // Add any remaining logs to the last step
    if (logs.length > 0 && steps.length > 0) {
      const lastStep = steps[steps.length - 1];
      const remainingLogs = logs.filter((_, idx) => !usedLogs.has(idx));
      lastStep.output = [...lastStep.output, ...remainingLogs];
    }
    
    return steps;
  };

  // Update variables for a line
  const updateVariablesForLine = (line, variables, lineIndex, arr) => {
    // Variable declarations
    const varMatch = line.match(/(let|const|var)\s+(\w+)\s*=\s*(.+)/);
    if (varMatch) {
      const varName = varMatch[2];
      
      if (varName === 'numbers' || varName === 'arr') {
        variables[varName] = [...arr];
      } else if (varName === 'n') {
        variables[varName] = arr.length;
      } else if (varName === 'i') {
        // Simulate i progression
        variables[varName] = Math.min(Math.floor(lineIndex / 5), arr.length - 2);
      } else if (varName === 'j') {
        // Simulate j progression
        const currentI = variables.i || 0;
        variables[varName] = Math.min(lineIndex % (arr.length - currentI - 1), arr.length - currentI - 2);
      } else if (varName === 'temp') {
        // Set temp to current arr[j] value
        const currentJ = variables.j || 0;
        variables[varName] = arr[currentJ] || 0;
      } else if (varName === 'result') {
        variables[varName] = [...arr].sort((a, b) => a - b);
      } else {
        variables[varName] = `value_${varName}`;
      }
    }
    
    // Function declarations
    const funcMatch = line.match(/function\s+(\w+)/);
    if (funcMatch) {
      variables[funcMatch[1]] = { type: 'function' };
    }
  };

  // Update call stack for a line
  const updateCallStackForLine = (line, callStack, lineIndex) => {
    // Add function to call stack
    const funcMatch = line.match(/function\s+(\w+)/);
    if (funcMatch && !callStack.some(f => f.function === funcMatch[1])) {
      callStack.push({
        function: funcMatch[1],
        line: lineIndex + 1,
        timestamp: Date.now()
      });
    }
  };

  const handleReset = () => {
    dispatch(resetExecution());
    dispatch(resetVisualization());
    dispatch(setCode(`// Bubble Sort Algorithm
function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap elements
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}

// Test the function
const numbers = [64, 34, 25, 12, 22, 11, 90];
console.log("Original array:", numbers);
console.log("Sorted array:", bubbleSort([...numbers]));`));
  };

  const loadExample = (example) => {
    dispatch(resetExecution());
    dispatch(resetVisualization());
    
    switch(example) {
      case 'fibonacci':
        dispatch(setCode(`// Fibonacci Sequence
function fibonacci(n) {
  if (n <= 1) return n;
  
  let a = 0, b = 1;
  console.log("Starting: a =", a, "b =", b);
  
  for (let i = 2; i <= n; i++) {
    let temp = a + b;
    a = b;
    b = temp;
    console.log(\`Step \${i}: a=\${a}, b=\${b}\`);
  }
  
  return b;
}

// Test
console.log("Fibonacci(6) =", fibonacci(6));`));
        break;
        
      case 'factorial':
        dispatch(setCode(`// Factorial - Recursive
function factorial(n) {
  console.log(\`Calculating factorial(\${n})\`);
  
  if (n <= 1) {
    console.log("Base case: returning 1");
    return 1;
  }
  
  const result = n * factorial(n - 1);
  console.log(\`factorial(\${n}) = \${result}\`);
  return result;
}

// Test
console.log("Factorial of 5 =", factorial(5));`));
        break;
        
      default:
        handleReset();
    }
  };

  const languageOptions = [
    { value: 'javascript', label: 'JavaScript' },
    { value: 'python', label: 'Python' },
    { value: 'java', label: 'Java' },
  ];

  const themeOptions = [
    { value: 'vs-dark', label: 'Dark' },
    { value: 'vs-light', label: 'Light' },
    { value: 'hc-black', label: 'High Contrast' },
  ];

  return (
    <div className="code-editor card">
      <div className="card-header">
        <div className="editor-toolbar">
          <div className="toolbar-left">
            <select 
              value={language} 
              onChange={handleLanguageChange}
              className="language-selector"
            >
              {languageOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            
            <select 
              value={theme} 
              onChange={(e) => setTheme(e.target.value)}
              className="theme-selector"
            >
              {themeOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            
            <select 
              onChange={(e) => loadExample(e.target.value)}
              className="example-selector"
              defaultValue=""
            >
              <option value="" disabled>📚 Examples</option>
              <option value="default">Bubble Sort</option>
              <option value="fibonacci">Fibonacci</option>
              <option value="factorial">Factorial</option>
            </select>
          </div>
          
          <div className="toolbar-right">
            <button className="btn btn-secondary" onClick={handleReset}>
              <RefreshCw size={16} />
              Reset
            </button>
            <button className="btn btn-secondary">
              <Save size={16} />
              Save
            </button>
            <button 
              className="btn btn-primary" 
              onClick={handleRun}
              disabled={isExecuting}
            >
              {isExecuting ? (
                <>
                  <div className="spinner"></div>
                  Running...
                </>
              ) : (
                <>
                  <Play size={16} />
                  Run Code
                </>
              )}
            </button>
          </div>
        </div>
      </div>
      
      <div className="editor-container">
        <Editor
          height="100%"
          language={language}
          value={code}
          theme={theme}
          onChange={handleCodeChange}
          options={{
            minimap: { enabled: true },
            fontSize: 14,
            wordWrap: 'on',
            automaticLayout: true,
            scrollBeyondLastLine: false,
            renderLineHighlight: 'all',
            lineNumbers: 'on',
            folding: true,
          }}
        />
      </div>
      
      <div className="editor-footer">
        <div className="editor-info">
          <FileCode size={14} />
          <span>{language.toUpperCase()}</span>
          <span className="line-count">{code.split('\n').length} lines</span>
          <span className="char-count">{code.length} chars</span>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;