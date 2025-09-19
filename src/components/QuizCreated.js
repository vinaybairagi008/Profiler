import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import "../components/quizCreated.css";

export default function QuizCreated() {
    const location = useLocation();
    const navigate = useNavigate();
    const { insertId } = location.state || {};
    const [isCopied, setIsCopied] = useState(false);
    const [error, setError] = useState(null);
    const copyText = `${process.env.REACT_APP_URL}/pre-play-quiz/${insertId}`;

    if (!insertId) {
        return <div className="quiz-created">Error: No quiz ID provided.</div>;
    }

    const handleCopyClick = async () => {
        try {
            await navigator.clipboard.writeText(copyText);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy text: ", err);
            setError('Failed to copy the link. Please try again.');
        }
    };

    const handleDeleteClick = async () => {
        try {
            const response = await fetch(`${process.env.REACT_APP_SERVER_URL}/auth/api/delete/quiz/${insertId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                }
            });
            if (!response.ok) {
                throw new Error('Failed to delete quiz');
            }
            navigate('/');
        } catch (err) {
            console.error("Error deleting this Quiz:", err);
            setError('Failed to delete quiz. Please try again.');
        }
    };

    const handleSeeAllresults = () => {
        console.log("handleSeeAllresults:", insertId);
        navigate('/seeAllResults', { state: { insertId } });
    };

    return (
        <div className="quiz-created">
            <h3>Quiz Created Successfully!</h3>
            <br />
            <h3>Please share with your friends and know who knows you better...</h3>
            <hr />
            <div className="quiz-share">
                <input className="copyableText" id="copylink" type="text" value={copyText} readOnly />
                <button id="cctocopy" className="normal-button pink-rounded" onClick={handleCopyClick}>
                    {isCopied ? 'Copied!' : 'Copy'}
                </button>
            </div>
            <div className='quiz-results'>
                <div className="bluetext ng-binding">
                    <center>
                        <h4><b><u>Your Friends' Results Will Show Here</u></b>👇</h4>
                    </center>
                </div>
                <button className="normal-button pink-rounded" onClick={handleSeeAllresults}>
                    <i className="glyphicon glyphicon-list"></i>
                    See All Results
                </button>
            </div>
            <br />
            <button className="delete-quiz" onClick={handleDeleteClick}>
                Delete this Quiz and Create New Quiz
            </button>
            {error && <div className="error-message">{error}</div>}
        </div>
    );
}