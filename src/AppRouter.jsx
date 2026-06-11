import React from 'react'
import { Routes, Route} from 'react-router-dom'

import Basic from './pages/basic/basic'
import Game from './pages/game/game'
// import {Record, Login } from './pages/user/userUI'

export default function AppRouter() {
  return <Routes>
        <Route path="/Basic" element={<Basic />} />
        <Route path="/Game" element={<Game />} />
        {/* <Route path="/login" element={<Login />} /> */}
      </Routes>
}
