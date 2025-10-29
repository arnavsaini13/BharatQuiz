import React from 'react';

const Results = ({ score, totalQuestions }) => {
    return (
        <div className="results">
            <h1>Quiz Results</h1>
            <p>
                You scored {score} out of {totalQuestions}!
            </p>
            <button onClick={() => window.location.reload()}>Try Again</button>
        </div>
    );
};

export default Results;