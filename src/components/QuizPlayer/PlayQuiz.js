import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

const questions = [
    { id: 1, question: "What was your first Toy in childhood?", options: ["Toy Car", "Toy Truck", "Toy Bus", "Toy Tracter"] },
    { id: 2, question: "Which fruit you really likes?", options: ["Apple", "Mango", "Banana", "Orange"] },
    { id: 3, question: "What is your favorite colour?", options: ["Red", "Blue", "Green", "Black"] },
    { id: 4, question: "What is your car's colour?", options: ["White", "Black", "Grey", "Other"] },
    { id: 5, question: "What do you like to have in the morning?", options: ["Tea", "Cofee", "Beer", "Vodka"] },
    { id: 6, question: "What is the thing you reallyl like to do to make your day good?", options: ["Play Chess", "Working all time", "Chill with friends/family", "Sleeping"] },
    { id: 7, question: "What is your hobby?", options: ["Cooking", "Indoor Games", "Outdoor Games", "Car Driving"] },
    { id: 8, question: "What is your happies part of life?", options: ["Husband", "Family", "Friends", "Work Area"] },
    { id: 9, question: "Do you Smoke?", options: ["Yes", "No"] },
    { id: 10, question: "Do you Drink?", options: ["Yes", "No"] }
];

export default function PlayQuiz() {
    const location = useLocation();
    const { playerName, quizCreatedData } = location.state || {};
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const navigate = useNavigate();

    const handlePlayAgain = () => {
        setSelectedAnswers({});
        setCurrentQuestionIndex(0);
        setScore(null);
        setIsSubmitted(false);

        navigate(`/pre-play-quiz/${quizCreatedData.Result[0].id}`);
    };

    const handleOptionChange = (event) => {
        const { value } = event.target;
        const questionId = questions[currentQuestionIndex].id;
        setSelectedAnswers({
            ...selectedAnswers,
            [questionId]: value
        });
    };

    const handleNext = async () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            const finalAnswers = questions.map(question => ({
                question: question.question,
                answer: selectedAnswers[question.id] || null
            }));
            const correctAnswers = JSON.parse(quizCreatedData.Result[0].created_quiz_data);
            const calculatedScore = calculateScore(finalAnswers, correctAnswers);
            setScore(calculatedScore);

            const createdQuizUserId = quizCreatedData.Result[0].id;
            const createdQuizUserName = quizCreatedData.Result[0].user_name;

            try {
                const response = await fetch(`${process.env.REACT_APP_SERVER_URL}/auth/api/save/quiz-score`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ playerName, score: calculatedScore, createdQuizUserId, createdQuizUserName })
                });

                const result = await response.json();
                if (result.Result.affectedRows === 1) {
                    setIsSubmitted(true);
                }
            } catch (error) {
                console.error("Error submitting quiz answers:", error);
            }
        }
    };
    const currentQuestion = questions[currentQuestionIndex];

    return (
        <div className="App">
            {!isSubmitted ? (
                <>
                    <h3 className="create-">{playerName && <p>Welcome, {playerName}!</p>} Please Create Your Quiz</h3>
                    <hr />
                    <div className="question">
                        <h3 className="create">{currentQuestion.question}</h3>
                        <div className="radio-container">
                            {currentQuestion.options.map((option, index) => (
                                <div key={index}>
                                    <input
                                        type="radio"
                                        id={`option${index}`}
                                        name={`quizOption${currentQuestion.id}`}
                                        value={option}
                                        checked={selectedAnswers[currentQuestion.id] === option}
                                        onChange={handleOptionChange}
                                    />
                                    <label className="radio-label" htmlFor={`option${index}`}>{option}</label>
                                </div>
                            ))}
                        </div>
                    </div>
                    <button onClick={handleNext} disabled={!selectedAnswers[currentQuestion.id]}>
                        Next
                    </button>
                </>
            ) : (
                <div className="result-container">
                    <h3>We have stored your result</h3>
                    <hr />
                    <div className="player-result">
                        <h3>Please find your result here</h3>
                        <div className="result-content">
                            <p><strong>Your Name:</strong> {playerName}</p>
                            <p><strong>Score:</strong> {score}</p>
                        </div>
                    </div>
                    <hr />
                    <div className='play-again'>
                        <h6><strong>Do you wanna play again ?</strong></h6>
                        <button className='play-again-button' onClick={handlePlayAgain}>Play Again</button>
                    </div>
                    <hr />
                    <div className='create-your-quiz'>
                        <h6><strong>Do you wanna create your quiz ?</strong></h6>
                        <button className='create-your-quiz-button' onClick={() => navigate('/create-quiz')}>Create Quiz</button>
                    </div>
                </div>
            )}
        </div>
    );
}

function calculateScore(finalAnswers, correctAnswers) {
    let score = 0;
    finalAnswers.forEach((inputItem, index) => {
        if (inputItem.answer === correctAnswers[index].answer) {
            score++;
        }
    });
    return score;
}
