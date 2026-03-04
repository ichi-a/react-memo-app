
import './App.css'
import MemoInput from './components/MemoInput'
import MemoList from './components/MemmoList'
import { useState } from 'react'

function App() {
  const [memos, setMemos] = useState([])

  const addMemo =(text) => {
    setMemos([...memos,text])
  }

  return (
    <div className='container'>
      <h1>Memo App</h1>
      <MemoInput onAdd={addMemo}/>
      <MemoList memos={memos}/>
    </div>
  )
}

export default App
