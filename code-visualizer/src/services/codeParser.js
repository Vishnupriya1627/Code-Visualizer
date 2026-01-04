export const parseJavaScriptCode = (code) => {
  // Simple parser for demonstration
  // In a real app, you would use Babel parser or similar
  const lines = code.split('\n');
  const ast = {
    type: 'Program',
    body: [],
    variables: [],
    functions: [],
    loops: [],
    conditionals: [],
  };

  lines.forEach((line, index) => {
    // Detect variable declarations
    if (line.includes('let ') || line.includes('const ') || line.includes('var ')) {
      const varMatch = line.match(/(let|const|var)\s+(\w+)/);
      if (varMatch) {
        ast.variables.push({
          name: varMatch[2],
          line: index + 1,
          type: 'variable',
        });
      }
    }

    // Detect function declarations
    if (line.includes('function ')) {
      const funcMatch = line.match(/function\s+(\w+)/);
      if (funcMatch) {
        ast.functions.push({
          name: funcMatch[1],
          line: index + 1,
          type: 'function',
        });
      }
    }

    // Detect loops
    if (line.includes('for ') || line.includes('while ') || line.includes('do ')) {
      ast.loops.push({
        type: line.includes('for') ? 'for' : 'while',
        line: index + 1,
      });
    }

    // Detect conditionals
    if (line.includes('if ') || line.includes('else ') || line.includes('switch ')) {
      ast.conditionals.push({
        type: 'conditional',
        line: index + 1,
      });
    }
  });

  return ast;
};

export const simulateExecution = (code) => {
  const lines = code.split('\n');
  const executionSteps = [];
  let variables = {};
  let callStack = [];

  // Simple simulation for demonstration
  lines.forEach((line, index) => {
    const step = {
      step: index + 1,
      line: index + 1,
      code: line,
      variables: { ...variables },
      callStack: [...callStack],
    };

    // Simulate variable assignments (very basic)
    const varAssignment = line.match(/(let|const|var)\s+(\w+)\s*=\s*(.+)/);
    if (varAssignment) {
      const varName = varAssignment[2];
      const varValue = varAssignment[3].replace(/;$/, '');
      try {
        variables[varName] = eval(varValue);
      } catch {
        variables[varName] = varValue;
      }
      step.variables = { ...variables };
    }

    // Simulate reassignments
    const reassignment = line.match(/^(\w+)\s*=\s*(.+)/);
    if (reassignment && !line.includes('function') && !line.includes('if') && !line.includes('for')) {
      const varName = reassignment[1];
      const varValue = reassignment[2].replace(/;$/, '');
      if (variables[varName] !== undefined) {
        try {
          variables[varName] = eval(varValue);
        } catch {
          variables[varName] = varValue;
        }
        step.variables = { ...variables };
      }
    }

    // Simulate function calls
    const functionCall = line.match(/(\w+)\(/);
    if (functionCall && line.includes('console.log')) {
      callStack.push({
        function: 'console.log',
        line: index + 1,
        variables: { ...variables },
      });
      step.callStack = [...callStack];
    }

    executionSteps.push(step);
  });

  return executionSteps;
};

export const generateFlowChart = (ast) => {
  const nodes = [];
  const edges = [];

  // Start node
  nodes.push({ id: 'start', label: 'Start', type: 'start' });

  // Variable declarations
  ast.variables.forEach((variable, index) => {
    nodes.push({
      id: `var_${index}`,
      label: `Declare ${variable.name}`,
      type: 'variable',
    });
    edges.push({ from: index === 0 ? 'start' : `var_${index - 1}`, to: `var_${index}` });
  });

  // Functions
  ast.functions.forEach((func, index) => {
    nodes.push({
      id: `func_${index}`,
      label: `Function: ${func.name}`,
      type: 'function',
    });
    edges.push({ from: `var_${ast.variables.length - 1}`, to: `func_${index}` });
  });

  // End node
  nodes.push({ id: 'end', label: 'End', type: 'end' });
  edges.push({ from: `func_${ast.functions.length - 1}`, to: 'end' });

  return { nodes, edges };
};