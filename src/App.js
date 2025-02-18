import { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from "./components/Header";
import Homepage from './components/Homepage';
import CreateQuiz from './components/CreateQuiz';
import Footer from "./components/Footer";
import QuizCreated from './components/QuizCreated';
import './App.css';

function App() {
  const [name, setName] = useState(sessionStorage.getItem("name") || '');

  const handleNameSubmit = (newName) => {
    setName(newName);
    sessionStorage.setItem("name", newName); // Update sessionStorage
  };

  return (
    <div className='App'>
      <div className="containt">
        <Router>
          <Header name={name} />
          <Routes>
            <Route path="/" element={<Homepage onNameSubmit={handleNameSubmit} />} />
            <Route path="/createQuiz" element={<CreateQuiz name={name} />} />
            <Route path="/quizCreated" element={<QuizCreated />} />
          </Routes>
        </Router>
        <Footer />
      </div>
    </div>
  );
}

export default App;
