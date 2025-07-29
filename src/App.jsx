import { Routes, Route, Link } from 'react-router-dom'

import RoutersComponents from './AppRouter'
import Navbar from './pages/navbar/Navbar'
function App() {
  return (
    <>
      <Navbar />
      <RoutersComponents />
    </>
  )
}

export default App
