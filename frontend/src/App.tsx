import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import "./App.css";
import IssuePage from './issue/page';
import VerifyPage from './verify/page';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">

        <main className="max-w-7xl mx-auto py-8 px-4">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/issue" element={<IssuePage />} />
            <Route path="/verify" element={<VerifyPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

// Home Page Component
function HomePage() {
  return (
    <div className="text-center py-16">
      <h2 className="text-4xl font-bold text-gray-900 mb-8">
        Kube Credentials
      </h2>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <Link
            to="/issue"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Issue Credentials
          </Link>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md">
          <Link
            to="/verify"
            className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Verify Credentials
          </Link>
        </div>
      </div>
    </div>
  );
}

export default App;
