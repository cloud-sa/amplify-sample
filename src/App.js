import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 AWS Amplify Sample</h1>
        <p>Deploy with just a Git push!</p>
        <div className="features">
          <div className="feature">
            <h3>⚡ Fast Deploy</h3>
            <p>Git push → Auto deploy</p>
          </div>
          <div className="feature">
            <h3>🌐 Global CDN</h3>
            <p>CloudFront powered</p>
          </div>
          <div className="feature">
            <h3>🔒 Auto SSL</h3>
            <p>HTTPS by default</p>
          </div>
        </div>
        <button onClick={() => alert('Hello from Amplify!')}>
          Click Me!
        </button>
      </header>
    </div>
  );
}

export default App;
