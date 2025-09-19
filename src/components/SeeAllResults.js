import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../components/SeeAllResults.css';

export default function SeeAllResults() {
    const location = useLocation();
    const navigate = useNavigate();
    const { insertId } = location.state || { insertId: "No ID Available" };
    const [seeAllResults, setSeeAllResults] = useState([]);
    const [creatorName, setCreatorName] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const resultsRes = await fetch(`${process.env.REACT_APP_SERVER_URL}/auth/api/see/results/${insertId}`);
                if (!resultsRes.ok) {
                    throw new Error('Failed to fetch results');
                }
                const resultsData = await resultsRes.json();
                console.log("Fetched results data:", resultsData);

                if (resultsData.length > 0) {
                    const firstName = resultsData[0].created_quiz_user_name;
                    const allMatch = resultsData.every(r => r.created_quiz_user_name === firstName);
                    if (allMatch) {
                        setCreatorName(firstName);
                    }
                }

                setSeeAllResults(resultsData);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchData();
    }, [insertId]);

    const handleGoBack = () => {
        navigate('/quizCreated', { state: { insertId } });
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className='see-all-results-container'>
            <button className='go-back-button' onClick={handleGoBack}>Go Back</button>
            <h2 className='quiz-creater'>Results for quiz created by: {creatorName}</h2>
            {seeAllResults.length === 0 ? (
                <p>No results yet.</p>
            ) : (
                <table className='all-results-table'>
                    <thead>
                        <tr className='table-header'>
                            <th>Player Name</th>
                            <th>Score</th>
                        </tr>
                    </thead>
                    <tbody className='table-body'>
                        {seeAllResults.map((result, index) => (
                            <tr key={index}>
                                <td>{result.player_name}</td>
                                <td>{result.score}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}