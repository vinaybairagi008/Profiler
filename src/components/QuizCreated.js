import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import "../components/quizCreated.css";
import { Link } from 'react-router-dom';

export default function QuizCreated() {

    const location = useLocation();
    const navigate = useNavigate();
    const { insertId } = location.state || {};
    const [isCopied, setIsCopied] = useState(false);
    const copyText = `${process.env.REACT_APP_URL}/pre-play-quiz/${insertId}`;

    // const handleCopyClick = () => {
    //     const textarea = document.createElement('textarea');
    //     textarea.value = copyText;
    //     document.body.appendChild(textarea);
    //     textarea.select();
    //     textarea.setSelectionRange(0, 99999);
    //     document.execCommand('copy');
    //     document.body.removeChild(textarea);
    //     setIsCopied(true);
    //     setTimeout(() => setIsCopied(false), 2000);
    // };

    const handleCopyClick = async () => {
        try {
            await navigator.clipboard.writeText(copyText);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        } catch (error) {
            console.error("Failed to copy text: ", error);
        }
    };

    const handleDeleteClick = async () => {
        try {
            await fetch(`${process.env.REACT_APP_SERVER_URL}/auth/api/delete/quiz/${insertId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                }
            });
            navigate('/');
        } catch (error) {
            console.error("Error to Deleting this Quiz:", error);
        }
    }

    // Pending
    const handleSeeAllresults = async () => {
        console.log("handleSeeAllresults:", insertId);
        navigate('/seeAllResults', { state: { insertId: insertId } });
    }

    return (
        <div className="quiz-created">
            <h3>Quiz Created Successfully!</h3>
            <br />
            <h3>Please share with your friends and know who know you better...</h3>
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
                        <h4><b><u>Your Friend's Result Will Show Here</u></b>👇</h4>
                    </center>
                </div>
                <Link className="normal-button pink-rounded" onClick={handleSeeAllresults} href="#">
                    <i className="glyphicon glyphicon-list"></i>
                    See All Results
                </Link>
            </div>
            <br />
            <Link className="delete-quiz" onClick={handleDeleteClick} href="#"><h5>
                Delete this Quiz and Create New Quiz</h5>
            </Link>
        </div>
    );
}
