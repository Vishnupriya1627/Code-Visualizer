// Simple JavaScript code executor with step-by-step simulation
export const executeJavaScript = async (code, speed, dispatch) => {
  const lines = code.split('\n');
  const history = [];
  const variables = {};
  const callStack = [];
  const outputs = [];
  
  // Capture console.log
  const originalConsoleLog = console.log;
  const logs = [];
  
  console.log = (...args) => {
    const message = args.map(arg => 
      typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
    ).join(' ');
    logs.push(message);
    originalConsoleLog(...args);
  };
  
  try {
    // Execute step by step (simulated)
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      // Update visualization
      dispatch({ 
        type: 'visualization/setCurrentLine', 
        payload: i 
      });
      dispatch({ 
        type: 'visualization/highlightLine', 
        payload: i 
      });
      dispatch({ 
        type: 'code/setCurrentStep', 
        payload: i 
      });
      
      // Wait for visualization speed
      await new Promise(resolve => setTimeout(resolve, speed));
      
      // Parse and execute line (simplified)
      await executeLine(line, variables, callStack);
      
      // Record history
      history.push({
        step: i + 1,
        line: i + 1,
        code: line,
        variables: { ...variables },
        callStack: [...callStack],
        output: [...logs]
      });
      
      // Update state after each step
      dispatch({
        type: 'code/setVariables',
        payload: { ...variables }
      });
      dispatch({
        type: 'code/setCallStack',
        payload: [...callStack]
      });
    }
    
    // Return execution results
    return {
      success: true,
      history,
      variables,
      callStack,
      output: logs
    };
    
  } catch (error) {
    return {
      success: false,
      error: error.message,
      history,
      variables,
      callStack,
      output: logs
    };
  } finally {
    // Restore original console.log
    console.log = originalConsoleLog;
  }
};

// Execute a single line of code
const executeLine = async (line, variables, callStack) => {
  line = line.trim();
  
  // Skip empty lines and comments
  if (!line || line.startsWith('//') || line.startsWith('/*')) {
    return;
  }
  
  // Variable declarations
  const varRegex = /(let|const|var)\s+(\w+)\s*=\s*(.+)/;
  const varMatch = line.match(varRegex);
  
  if (varMatch) {
    const varName = varMatch[2];
    let varValue = varMatch[3].replace(/;$/, '');
    
    // Try to evaluate the value
    try {
      // Create a safe context for evaluation
      const context = { ...variables };
      const evalCode = `(() => { return ${varValue}; })()`;
      const result = Function('"use strict"; return ' + evalCode)();
      variables[varName] = result;
    } catch (error) {
      // If evaluation fails, store as string
      variables[varName] = varValue;
    }
    return;
  }
  
  // Function declarations
  const funcRegex = /function\s+(\w+)\s*\(([^)]*)\)\s*{/;
  const funcMatch = line.match(funcRegex);
  
  if (funcMatch) {
    const funcName = funcMatch[1];
    const params = funcMatch[2].split(',').map(p => p.trim()).filter(p => p);
    variables[funcName] = { type: 'function', params };
    return;
  }
  
  // Function calls
  const callRegex = /(\w+)\(([^)]*)\)/;
  const callMatch = line.match(callRegex);
  
  if (callMatch && !line.includes('console.log')) {
    const funcName = callMatch[1];
    const args = callMatch[2].split(',').map(arg => {
      try {
        return Function('"use strict"; return ' + arg.trim())();
      } catch {
        return arg.trim();
      }
    });
    
    if (variables[funcName] && variables[funcName].type === 'function') {
      callStack.push({
        function: funcName,
        arguments: args,
        line: line
      });
    }
    return;
  }
  
  // Return statements
  if (line.includes('return')) {
    if (callStack.length > 0) {
      callStack.pop();
    }
    return;
  }
  
  // Try to execute other JavaScript
  try {
    // Create a safe execution context
    const context = { 
      ...variables,
      console: {
        log: (...args) => {
          console.log(...args);
        }
      }
    };
    
    // Wrap in try-catch for safety
    Function('"use strict"; ' + line).call(context);
    
    // Update variables from context (for assignments)
    Object.keys(context).forEach(key => {
      if (key !== 'console' && context[key] !== undefined) {
        variables[key] = context[key];
      }
    });
    
  } catch (error) {
    // Ignore execution errors for visualization
    console.warn('Line execution failed:', line, error.message);
  }
};

// Simple evaluator for expressions
const evaluateExpression = (expr, variables) => {
  try {
    // Create safe evaluation function
    const evalFunc = new Function(...Object.keys(variables), `return ${expr}`);
    return evalFunc(...Object.values(variables));
  } catch (error) {
    // Return the expression as-is if evaluation fails
    return expr;
  }
};