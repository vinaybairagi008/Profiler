import { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, useParams } from 'react-router-dom';
import Header from "./components/Header";
import Homepage from './components/Homepage';
import CreateQuiz from './components/CreateQuiz';
import Footer from "./components/Footer";
import QuizCreated from './components/QuizCreated';
import SeeAllResults from './components/SeeAllResults';
import PlayQuiz from './components/QuizPlayer/PlayQuiz';
import PrePlayQuiz from './components/QuizPlayer/PrePlayQuiz';
import './App.css';

function App() {
  const [name, setName] = useState(sessionStorage.getItem("name") || '');

  const handleNameSubmit = (newName) => {
    setName(newName);
    sessionStorage.setItem("name", newName);
  };

  return (
    <main className='App'>
      <div className="containt">
        <Router>
          <Header name={name} />
          <Routes>
            {/* Create Quiz Routes */}
            <Route path="/" element={<Homepage onNameSubmit={handleNameSubmit} />} />
            <Route path="/createQuiz" element={<CreateQuiz name={name} />} />
            <Route path="/quizCreated" element={<QuizCreated />} />
            <Route path='/seeAllResults' element={<SeeAllResults />} />

            {/* Play Quiz Routes */}
            <Route path='/pre-play-quiz/:insertId' element={<PlayQuizWrapper />} />
            <Route path='/play-quiz' element={<PlayQuiz />} />
          </Routes>
        </Router>
        <Footer />
      </div>
    </main>
  );
}

function PlayQuizWrapper() {
  const { insertId } = useParams();
  return <PrePlayQuiz insertId={insertId} />
}

window.initCheckScroll = function () {
  function checkScroll() {
    const footer = document.querySelector("footer");
    if (!footer) return; // exit early if footer doesn't exist

    const hasScroll = document.body.scrollHeight > window.innerHeight;
    footer.classList.toggle("noscroll", !hasScroll);
  }
  checkScroll();
  window.addEventListener("resize", checkScroll);
};
window.initCheckScroll();


export default App;
