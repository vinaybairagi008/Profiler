import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../components/createQuiz.css';

export default function CreateQuiz() {
    const location = useLocation();
    const { name } = location.state || {};
    const navigate = useNavigate();
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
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
                console.log('Data:', data.Result);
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
    console.log('===Questions:', questions);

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
            <h3 className='create-'>{name && `Welcome, ${name}! `}Please Create Your Quiz</h3>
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
        </div>
    );
}