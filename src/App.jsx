import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Collection from './pages/Collection.jsx'
import RecordDetail from './pages/RecordDetail.jsx'
import AddRecord from './pages/AddRecord.jsx'
import EditRecord from './pages/EditRecord.jsx'
import NotFound from './pages/NotFound.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import './App.css'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/collection"
            element={
              <ProtectedRoute>
                <Collection />
              </ProtectedRoute>
            }
          />
          <Route
            path="/collection/new"
            element={
              <ProtectedRoute>
                <AddRecord />
              </ProtectedRoute>
            }
          />
          <Route
            path="/collection/:id"
            element={
              <ProtectedRoute>
                <RecordDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/collection/:id/edit"
            element={
              <ProtectedRoute>
                <EditRecord />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="foot">
        <span>Vinyl Shelf · keep spinning</span>
      </footer>
    </>
  )
}
