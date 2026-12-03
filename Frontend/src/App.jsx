import './App.css'

import {BrowserRouter, Routes, Route} from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute';
import Home from './components/Home';
import History from './components/History';
import Profile from './components/Profile';
import Weather from './components/Weather';
import MyFarm from './components/Farm';

import Login from './components/Login';
import Register from './components/Register';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/farm" element={<MyFarm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
