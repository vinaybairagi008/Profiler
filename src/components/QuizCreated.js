import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import "../components/quizCreated.css";

export default function QuizCreated() {

    const location = useLocation();
    const navigate = useNavigate();

    const { answers, insertId } = location.state || {};
    console.log("Saved Answers:", answers, "InsertId", insertId);

    const [isCopied, setIsCopied] = useState(false);
    const copyText = `http://localhost:5000/play/quiz/${insertId}`;

    const handleCopyClick = () => {

        const textarea = document.createElement('textarea');
        textarea.value = copyText;
        document.body.appendChild(textarea);
        textarea.select();
        textarea.setSelectionRange(0, 99999);
        document.execCommand('copy');
        document.body.removeChild(textarea);

        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    const handleDeleteClick = async () => {
        alert("HandleDeleteClick::DeleteId", insertId);

        try {
            const response = await fetch(`http://localhost:5000/auth/api/delete/quiz/${insertId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                }
            });
            console.log("Response:", response.json());
            navigate('/');
        } catch (error) {
            console.error("Error to Deleting this Quiz:", error);
        }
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
                <a className="normal-button pink-rounded" href="#">
                    <i className="glyphicon glyphicon-list"></i>
                    See All Results
                </a>
            </div>

            <br />
            <a className="delete-quiz" onClick={handleDeleteClick} href="#"><h5>Delete this Quiz and Create New Quiz</h5></a>

            {/* <div>
                <h4>Your Answers:</h4>
                <ul>
                    {answers && answers.map((item, index) => (
                        <li key={index}>
                            <strong>Question:</strong> {item.question} <br />
                            <strong>Your Answer:</strong> {item.answer || 'Not answered'}
                        </li>
                    ))}
                </ul>
            </div> */}
        </div>
    );
}
