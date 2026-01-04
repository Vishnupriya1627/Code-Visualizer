import React, { useState } from 'react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import CodeEditor from './components/Editor/CodeEditor';
import ExecutionVisualizer from './components/Visualizer/ExecutionVisualizer';
import VariablePanel from './components/Visualizer/VariablePanel';
import CallStack from './components/Visualizer/CallStack';
import OutputPanel from './components/Visualizer/OutputPanel';
import VisualizationControls from './components/Visualizer/VisualizationControls';
import './App.css';

function App() {
  const [mode, setMode] = useState('visualize');

  return (
    <Provider store={store}>
      <div className="app">
        <header className="app-header">
          <h1>Code Visualizer</h1>
          <div className="mode-selector">
            <button 
              className={`mode-btn ${mode === 'visualize' ? 'active' : ''}`}
              onClick={() => setMode('visualize')}
            >
              Visualize Code
            </button>
          </div>
        </header>
        
        <main className="main-container">
          <div className="controls-section">
            <VisualizationControls />
          </div>
          
          <div className="content-grid">
            <div className="editor-column">
              <CodeEditor />
            </div>
            
            <div className="visualization-column">
              <ExecutionVisualizer />
              
              <div className="panels-grid">
                <VariablePanel />
                <CallStack />
              </div>
              
              <OutputPanel />
            </div>
          </div>
        </main>
        
        <footer className="app-footer">
          <p>Code Visualizer • See your code execute line by line</p>
        </footer>
      </div>
    </Provider>
  );
}

export default App;