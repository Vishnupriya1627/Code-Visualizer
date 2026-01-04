// Simple executor for visualization demonstration
export const simulateCodeExecution = (code, dispatch) => {
  const lines = code.split('\n');
  let variables = {};
  let callStack = [];
  const output = [];
  
  // Mock execution for visualization
  lines.forEach((line, index) => {
    setTimeout(() => {
      // Update current line
      dispatch({
        type: 'visualization/setCurrentLine',
        payload: index
      });
      
      dispatch({
        type: 'visualization/highlightLine',
        payload: index
      });
      
      dispatch({
        type: 'code/setCurrentStep',
        payload: index
      });
      
      // Parse line for variables
      parseLineForVariables(line, variables);
      
      // Parse for function calls
      parseLineForFunctionCalls(line, callStack);
      
      // Check for console.log
      if (line.includes('console.log')) {
        const logMatch = line.match(/console\.log\((.+)\)/);
        if (logMatch) {
          try {
            const logContent = evaluateMockExpression(logMatch[1], variables);
            output.push(logContent);
            console.log(logContent);
          } catch (error) {
            output.push(`[Log output]`);
          }
        }
      }
      
      // Update state
      dispatch({
        type: 'code/setVariables',
        payload: { ...variables }
      });
      
      dispatch({
        type: 'code/setCallStack',
        payload: [...callStack]
      });
      
    }, index * 1000); // 1 second per line for visualization
  });
};

const parseLineForVariables = (line, variables) => {
  // Simple variable assignment detection
  const varPatterns = [
    /(let|const|var)\s+(\w+)\s*=\s*([^;]+)/,
    /^(\w+)\s*=\s*([^;]+)/
  ];
  
  for (const pattern of varPatterns) {
    const match = line.match(pattern);
    if (match) {
      const varName = match[2] || match[1];
      const varValue = (match[3] || match[2]).trim();
      
      // Try to evaluate or store as is
      try {
        if (varValue.includes('[')) {
          variables[varName] = JSON.parse(varValue.replace(/'/g, '"'));
        } else if (!isNaN(varValue)) {
          variables[varName] = Number(varValue);
        } else if (varValue === 'true' || varValue === 'false') {
          variables[varName] = varValue === 'true';
        } else if (varValue.startsWith('"') || varValue.startsWith("'")) {
          variables[varName] = varValue.slice(1, -1);
        } else {
          variables[varName] = varValue;
        }
      } catch {
        variables[varName] = varValue;
      }
    }
  }
};

const parseLineForFunctionCalls = (line, callStack) => {
  // Detect function calls (excluding console.log)
  const funcCallMatch = line.match(/(\w+)\(([^)]*)\)/);
  if (funcCallMatch && !line.includes('console.log')) {
    const funcName = funcCallMatch[1];
    callStack.push({
      function: funcName,
      line: line.trim(),
      timestamp: Date.now()
    });
  }
  
  // Detect return statements
  if (line.includes('return') && callStack.length > 0) {
    callStack.pop();
  }
};

const evaluateMockExpression = (expr, variables) => {
  // Simple expression evaluation for mock output
  try {
    // Replace variable names with their values
    let evaluatedExpr = expr;
    Object.keys(variables).forEach(varName => {
      const value = variables[varName];
      const regex = new RegExp(`\\b${varName}\\b`, 'g');
      evaluatedExpr = evaluatedExpr.replace(regex, JSON.stringify(value));
    });
    
    // Try to evaluate
    return Function(`"use strict"; return ${evaluatedExpr}`)();
  } catch (error) {
    return expr;
  }
};

// Quick execution for output only
export const quickExecute = (code) => {
  const output = [];
  const originalConsoleLog = console.log;
  
  console.log = (...args) => {
    const message = args.map(arg => 
      typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
    ).join(' ');
    output.push(message);
    originalConsoleLog(...args);
  };
  
  try {
    // Create a safe execution context
    const safeCode = `
      (function() {
        "use strict";
        ${code}
      })();
    `;
    
    Function(safeCode)();
    return { success: true, output };
  } catch (error) {
    return { success: false, error: error.message, output };
  } finally {
    console.log = originalConsoleLog;
  }
};