import React from 'react';
import { useRete } from 'rete-react-plugin';
import logo from './logo.svg';
import './common.css'
import './App.css';
import './rete.css';
import { createEditor } from './rete';

function App() {
  const [ref, editor] = useRete(createEditor);

  const handleExport = () => {
    const data = editor?.exportJSON();
    if (data) {
      const json = JSON.stringify(data, null, 2);
      console.log(json);
    }
  };

  const handleImport = () => {
    const json = prompt('Paste graph JSON');
    if (json) {
      editor?.importJSON(JSON.parse(json));
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" style={{ animation: 'none' }} />
        <a
          className="App-link"
          href="https://rete.js.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn Rete.js
        </a>
        <div>
          <button onClick={handleExport}>Export</button>
          <button onClick={handleImport}>Import</button>
        </div>
        <div ref={ref} className="rete"></div>
      </header>
    </div>
  );
}

export default App
