import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function PrePlayQuiz({ insertId }) {
    const [playerName, setPlayerName] = useState("");
    const [quizCreatedData, setQuizCreaterData] = useState();
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUserInfo = async () => {
            try {
                if (!insertId) {
                    throw new Error("Insert ID is missing");
                }
                const response = await fetch(`${process.env.REACT_APP_SERVER_URL}/auth/api/play/quiz/${insertId}`);
                if (!response.ok) {
                    throw new Error("Failed to fetch data");
                }
                const data = await response.json();
                console.log("Data:", data);
                setQuizCreaterData(data);
            } catch (err) {
                setError(err.message);
            }
        };
        fetchUserInfo();
    }, [insertId]);


    useEffect(() => {
        sessionStorage.clear();
    }, []);

    const handleChange = (event) => {
        setPlayerName(event.target.value);
    };

    const validateName = (playerName) => {
        const regex = /^[A-Za-z\s]+$/;
        return regex.test(playerName);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (playerName.trim() === '') {
            setError('Name cannot be empty');
        } else if (!validateName(playerName)) {
            setError('Invalid name: only letters and spaces are allowed');
        } else {
            setError('');
            // playerName(name);
            navigate('/play-quiz', {
                state: { playerName, quizCreatedData }
            });
            setPlayerName('');
        }
    };

    return (
        <main className='App'>
            <form onSubmit={handleSubmit}>
                <h1 className='whoare'>
                    Play Quiz Created by your Friend - {quizCreatedData && quizCreatedData.Result[0].user_name}
                </h1>
                <h2>Let them know how much you know them</h2>
                <input
                    type="text"
                    name='name'
                    placeholder='Enter Your Name...'
                    value={playerName}
                    onChange={handleChange}
                    className="text-input"
                />
                <br />
                <button type='submit' className='normal-button'>Play</button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <h3 className='how-to'>How to Play</h3>
            <div className='play-rule-div'>
                <ul className='play-rule'>
                    <li>Enter Your Name</li>
                    <li>Answer the 10 Questions about your friend</li>
                    <li>Submit your quiz</li>
                    <li>Check your score of the Quiz of your friend after submission!</li>
                </ul>
            </div>
        </main>
    )
}
