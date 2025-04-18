import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../components/createQuiz.css';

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

export default function CreateQuiz() {
    const location = useLocation();
    const { name } = location.state || {};
    const navigate = useNavigate();
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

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
            try {
                const response = await fetch(`${process.env.REACT_APP_SERVER_URL}/auth/api/save/question-answer`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ name, finalAnswers })
                });
                const responseResult = await response.json();
                console.log("Response:", responseResult);

                navigate('/quizCreated', { state: { answers: finalAnswers, insertId: responseResult.InsertId } });
            } catch (error) {
                console.error("Error submitting quiz answers:", error);
            }
        }
    };
    const currentQuestion = questions[currentQuestionIndex];

    return (
        <main className='App'>
            <h3 className='create-'>{name && <p>Welcome, {name}!</p>} Please Create Your Quiz</h3>
            <hr />
            <div className="question">
                <h3 className='create'>{currentQuestion.question}</h3>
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
        </main>
    );
}
