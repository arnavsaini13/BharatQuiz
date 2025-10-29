import React from 'react';
import { Link } from 'react-router-dom';
import './Landing.css'; // Assuming you have a CSS file for landing styles

const Landing = () => {
    return (
        <div className="landing">
            <h1>Welcome to Bharat Quiz!</h1>
            <p>Test your knowledge with our fun quizzes.</p>
            <Link to="/quiz" className="start-button">Start Quiz</Link>
        </div>
    );
};

export default Landing;