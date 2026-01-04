import React from 'react';

const SplitPane = ({ left, right }) => {
  return (
    <div className="split-pane">
      <div className="split-pane-left">
        {left}
      </div>
      <div className="split-pane-right">
        {right}
      </div>
    </div>
  );
};

export default SplitPane;