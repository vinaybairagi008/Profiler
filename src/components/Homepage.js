import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import "../components/homepage.css";

export default function Homepage({ onNameSubmit }) {
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        sessionStorage.clear();
    }, []);

    const handleChange = (event) => {
        setName(event.target.value);
    };

    const validateName = (name) => {
        const regex = /^[A-Za-z\s]+$/;
        return regex.test(name);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (name.trim() === '') {
            setError('Name cannot be empty');
        } else if (!validateName(name)) {
            setError('Invalid name: only letters and spaces are allowed');
        } else {
            setError('');
            onNameSubmit(name);
            navigate('/createQuiz', { state: { name } });
            setName('');
        }
    };

    return (
        <main className='App'>
            <form onSubmit={handleSubmit}>
                <h1 className='whoare'>Who are your Friends share them</h1>
                <h2>Create Quiz and Check Who can Pass it</h2>
                <input
                    type="text"
                    name='name'
                    placeholder='Enter Your Name...'
                    value={name}
                    onChange={handleChange}
                    className="text-input"
                />
                <br />
                <button type='submit' className='normal-button'>Start</button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}

            <h3 className='how-to'>How to Create Quiz</h3>
            <div className='play-rule-div'>
                <ul className='play-rule'>
                    <li>Enter Your Name</li>
                    <li>Create the given 10 Questions about yourself</li>
                    <li>Share your quiz-link with your friends</li>
                    <li>Your friends will try to guess the right answers</li>
                    <li>Check the score of your friends at your quiz-link!</li>
                </ul>
            </div>
        </main>
    );
}
