import React, { useEffect, useState } from 'react'

export default function App() {
  const [now, setNow] = useState(new Date())
  const [count, setCount] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="app">
      <h1>Test Simple Git</h1>
      <div className="card">
        <p><strong>Current date:</strong> {now.toLocaleDateString()}</p>
        <p><strong>Current time:</strong> {now.toLocaleTimeString()}</p>
        <button onClick={() => setCount(c => c + 1)}>Increase counter</button>
        <p>Counter: {count}</p>
      </div>
    </div>
  )
}
