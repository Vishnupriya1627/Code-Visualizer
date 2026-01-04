import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isPlaying: false,
  speed: 1,
  currentLine: 0,
  breakpoints: [],
  highlightedLines: [],
  executionPath: [],
  dataStructures: {
    arrays: [],
    objects: [],
    linkedLists: [],
    trees: [],
  },
  memoryView: {
    heap: {},
    stack: [],
  },
  viewMode: 'split', // 'split', 'editor', 'visualizer'
  showVariables: true,
  showCallStack: true,
  showFlowChart: true,
};

export const visualizationSlice = createSlice({
  name: 'visualization',
  initialState,
  reducers: {
    play: (state) => {
      state.isPlaying = true;
    },
    pause: (state) => {
      state.isPlaying = false;
    },
    setSpeed: (state, action) => {
      state.speed = action.payload;
    },
    setCurrentLine: (state, action) => {
      state.currentLine = action.payload;
    },
    toggleBreakpoint: (state, action) => {
      const line = action.payload;
      const index = state.breakpoints.indexOf(line);
      if (index === -1) {
        state.breakpoints.push(line);
      } else {
        state.breakpoints.splice(index, 1);
      }
    },
    addToExecutionPath: (state, action) => {
      state.executionPath.push(action.payload);
    },
    clearExecutionPath: (state) => {
      state.executionPath = [];
    },
    highlightLine: (state, action) => {
      const line = action.payload;
      if (!state.highlightedLines.includes(line)) {
        state.highlightedLines.push(line);
      }
    },
    clearHighlights: (state) => {
      state.highlightedLines = [];
    },
    updateDataStructure: (state, action) => {
      const { type, id, data } = action.payload;
      const existingIndex = state.dataStructures[type].findIndex(ds => ds.id === id);
      if (existingIndex !== -1) {
        state.dataStructures[type][existingIndex] = { id, ...data };
      } else {
        state.dataStructures[type].push({ id, ...data });
      }
    },
    updateMemoryView: (state, action) => {
      state.memoryView = { ...state.memoryView, ...action.payload };
    },
    setViewMode: (state, action) => {
      state.viewMode = action.payload;
    },
    togglePanel: (state, action) => {
      const panel = action.payload;
      if (panel === 'variables') state.showVariables = !state.showVariables;
      if (panel === 'callStack') state.showCallStack = !state.showCallStack;
      if (panel === 'flowChart') state.showFlowChart = !state.showFlowChart;
    },
    resetVisualization: (state) => {
      state.isPlaying = false;
      state.currentLine = 0;
      state.highlightedLines = [];
      state.executionPath = [];
      state.dataStructures = {
        arrays: [],
        objects: [],
        linkedLists: [],
        trees: [],
      };
      state.memoryView = {
        heap: {},
        stack: [],
      };
    },
  },
});

export const {
  play,
  pause,
  setSpeed,
  setCurrentLine,
  toggleBreakpoint,
  addToExecutionPath,
  clearExecutionPath,
  highlightLine,
  clearHighlights,
  updateDataStructure,
  updateMemoryView,
  setViewMode,
  togglePanel,
  resetVisualization,
} = visualizationSlice.actions;

export default visualizationSlice.reducer;