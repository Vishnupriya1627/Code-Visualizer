// src/store/slices/codeSlice.js - UPDATED
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  code: `// Example: Bubble Sort in JavaScript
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
console.log("Sorted array:", bubbleSort(numbers));`,
  language: 'javascript',
  currentStep: 0,
  totalSteps: 0,
  executionHistory: [],
  variables: {},
  callStack: [],
  isExecuting: false,
  speed: 500, // ms per step
};

export const codeSlice = createSlice({
  name: 'code',
  initialState,
  reducers: {
    setCode: (state, action) => {
      state.code = action.payload;
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
    },
    setCurrentStep: (state, action) => {
      state.currentStep = action.payload;
    },
    setExecutionHistory: (state, action) => {
      state.executionHistory = action.payload;
    },
    setVariables: (state, action) => {
      state.variables = action.payload;
    },
    setCallStack: (state, action) => {
      state.callStack = action.payload;
    },
    setIsExecuting: (state, action) => {
      state.isExecuting = action.payload;
    },
    setSpeed: (state, action) => {
      state.speed = action.payload;
    },
    resetExecution: (state) => {
      state.currentStep = 0;
      state.executionHistory = [];
      state.variables = {};
      state.callStack = [];
      state.isExecuting = false;
    },
  },
});

export const {
  setCode,
  setLanguage,
  setCurrentStep,
  setExecutionHistory,
  setVariables,
  setCallStack,
  setIsExecuting,
  setSpeed,
  resetExecution,
} = codeSlice.actions;

export default codeSlice.reducer;