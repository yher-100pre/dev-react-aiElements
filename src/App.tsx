import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { GraphCard } from './components/graph-card/GraphCard'
import Plotly from 'plotly.js-dist-min'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const data: Plotly.Data[] = [
    {
      type: 'scatter',
      mode: 'lines+markers',
      x: [1, 2, 3],
      y: [10, 20, 15],
      name: 'Revenue',
    },
  ];

  return (
    <>
      <div>
        <p>Hello Testing Plotly</p>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
       <GraphCard
      id="campaign-performance-123"
      title="Campaign Revenue over Time"
      data={data}
      layout={{ title: { text: '' } }}
    />
    </>
  )
}

export default App
