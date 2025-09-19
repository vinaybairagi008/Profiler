import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function PlayQuiz() {
    const location = useLocation();
    const { playerName, quizCreatedData } = location.state || {};
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const navigate = useNavigate();
    const [questions, setQuestions] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    const formatQuestions = (rawData) => {
        return rawData.map(item => ({
            id: item.id,
            question: item.question.replace(/^"|"$/g, '').replace(/\\"/g, '"').trim(),
            options: (() => {
                try {
                    // Convert the stringified options array into a real array
                    const parsedOptions = JSON.parse(`[${item.options}]`);
                    return parsedOptions.map(opt => opt.trim());
                } catch (err) {
                    console.error('Error parsing options:', item.options, err);
                    return [];
                }
            })()
        }));
    };

    useEffect(() => {
        fetch(`${process.env.REACT_APP_SERVER_URL}/auth/api/create/questions`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to fetch questions');
                }
                return response.json();
            })
            .then(data => {
                const formattedQuestions = formatQuestions(data.Result);
                setQuestions(formattedQuestions);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching questions:', error);
                setError('Error fetching questions');
                setLoading(false);
            });
    }, []);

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
                setError('Error submitting quiz answers');
            }
        }
    };

    if (loading) {
        return <div className='quiz-container'>Loading questions...</div>;
    }

    if (error) {
        return <div className='quiz-container'>{error}</div>;
    }

    if (questions.length === 0) {
        return <div className='quiz-container'>No questions available.</div>;
    }

    const currentQuestion = questions[currentQuestionIndex];

    return (
        <div className='quiz-container'>
            {!isSubmitted ? (
                <>
                    <h3 className="create-">{playerName && `Welcome, ${playerName}!`} Please Play the Quiz</h3>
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
    finalAnswers.forEach((inputItem) => {
        const correct = correctAnswers.find(c => c.question === inputItem.question);
        if (correct && inputItem.answer === correct.answer) {
            score++;
        }
    });
    return score;
}