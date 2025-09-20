import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Datasets from './pages/Datasets';
import API from './pages/API';
import Reports from './pages/Reports';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Datasets />} />
        <Route path="/api" element={<API />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </Router>
  );
}
export default App;
