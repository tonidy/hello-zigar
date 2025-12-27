import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { hello } from '../zig/hello.zig'
import { sha1 } from '../zig/sha1.zig'
import { useCallback } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [digests, setDigests] = useState([])

  const onChange = useCallback(async (evt) => {
    const files = evt.target.files;
    if (files && files.length > 0) {
      const results = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const buffer = await file.arrayBuffer();
        results.push({ name: file.name, sha1: sha1(buffer) });
      }
      setDigests(results);
    } else {
      setDigests([]);
    }
  }, [])

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <input type="file" multiple onChange={onChange} />
        {digests.length > 0 && (
          <>
            <h2>SHA1 Digests:</h2>
            <table className="digest-table">
              <thead>
                <tr>
                  <th>File Name</th>
                  <th>SHA1</th>
                </tr>
              </thead>
              <tbody>
                {digests.map((d, i) => (
                  <tr key={i}>
                    <td>{d.name}</td>
                    <td>{d.sha1}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
      <div className="card">
        <button onClick={() => hello()}>
          Say hello!
        </button>
      </div>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
