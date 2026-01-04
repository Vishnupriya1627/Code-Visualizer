import { configureStore } from '@reduxjs/toolkit';
import codeReducer from './slices/codeSlice';
import visualizationReducer from './slices/visualizationSlice';
import quizReducer from './slices/quizSlice';

export const store = configureStore({
  reducer: {
    code: codeReducer,
    visualization: visualizationReducer,
    quiz: quizReducer,
  },
});