import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  setCurrentStep, 
  setIsExecuting, 
  setSpeed,
  resetExecution 
} from '../../store/slices/codeSlice';
import { resetVisualization } from '../../store/slices/visualizationSlice';
import { Play, Pause, StepForward, SkipForward, SkipBack, RefreshCw } from 'lucide-react';
import './VisualizationControls.css';

const VisualizationControls = () => {
  const dispatch = useDispatch();
  const { isExecuting, speed, currentStep, executionHistory } = useSelector(state => state.code);
  const totalSteps = executionHistory.length;

  const handlePlayPause = () => {
    dispatch(setIsExecuting(!isExecuting));
  };

  const handleStepForward = () => {
    if (currentStep < totalSteps) {
      dispatch(setCurrentStep(currentStep + 1));
    }
  };

  const handleStepBackward = () => {
    if (currentStep > 0) {
      dispatch(setCurrentStep(currentStep - 1));
    }
  };

  const handleSpeedChange = (e) => {
    dispatch(setSpeed(Number(e.target.value)));
  };

  const handleReset = () => {
    dispatch(resetExecution());
    dispatch(resetVisualization());
  };

  const handleSkipToEnd = () => {
    dispatch(setCurrentStep(totalSteps));
  };

  return (
    <div className="visualization-controls">
      <div className="controls-group">
        <button 
          className="control-btn"
          onClick={handleReset}
          title="Reset"
        >
          <SkipBack size={20} />
        </button>
        
        <button 
          className="control-btn"
          onClick={handleStepBackward}
          disabled={currentStep === 0}
          title="Step Backward"
        >
          <StepForward size={20} className="rotate-180" />
        </button>
        
        <button 
          className={`control-btn ${isExecuting ? 'active' : ''}`}
          onClick={handlePlayPause}
          title={isExecuting ? 'Pause' : 'Play'}
        >
          {isExecuting ? <Pause size={20} /> : <Play size={20} />}
        </button>
        
        <button 
          className="control-btn"
          onClick={handleStepForward}
          disabled={currentStep >= totalSteps}
          title="Step Forward"
        >
          <StepForward size={20} />
        </button>
        
        <button 
          className="control-btn"
          onClick={handleSkipToEnd}
          disabled={currentStep >= totalSteps}
          title="Skip to End"
        >
          <SkipForward size={20} />
        </button>
        
        <button 
          className="control-btn"
          onClick={handleReset}
          title="Reset"
        >
          <RefreshCw size={20} />
        </button>
      </div>
      
      <div className="speed-control">
        <label>Speed:</label>
        <input 
          type="range" 
          min="100" 
          max="2000" 
          step="100"
          value={speed}
          onChange={handleSpeedChange}
        />
        <span className="speed-value">{speed}ms</span>
      </div>
      
      <div className="step-info">
        <span>Step: {currentStep}/{totalSteps}</span>
      </div>
    </div>
  );
};

export default VisualizationControls;