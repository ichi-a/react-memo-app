
import './App.css'
import MemoList from './components/MemmoList'
import MemoInput from './components/MemoInput'
import { useState } from 'react'

function App() {
  const [memos, setMemos] = useState([])

  const addMemo =(title, text) => {
    const aaa = {title, text}

    setMemos(prev => [...prev,aaa])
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
