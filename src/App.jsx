import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './pages/Dashboard';
import FormsList from './pages/FormsList';
import FormDetail from './pages/FormDetail';
import About from './pages/About';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 w-full min-w-0">
            <Routes>
              <Route path="/About" element={<About />} />
              <Route path="/" element={<Dashboard />} />
              <Route path="/forms" element={<FormsList />} />
              <Route path="/forms/:id" element={<FormDetail />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
