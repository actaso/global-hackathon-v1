import './App.css'
import { ChatScreen } from './pages/ChatScreen/ChatScreen'
import { Routes, Route, Link } from 'react-router-dom'
import { MemoriesScreen } from './pages/MemoriesScreen/MemoriesScreen'

function App() {

  return (
    <>
      <div>
       {/* <ChatScreen/> */}
       <Routes>
        <Route path="/" element={<ChatScreen />} />
        <Route path="/memory" element={<MemoriesScreen />} />
      </Routes>
      </div>
    </>
  )
}

export default App
