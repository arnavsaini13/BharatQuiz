import React, { useState, useEffect } from 'react';
import Question from './Question';
import Results from './Results';

const Quiz = () => {
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState([]);
    const [quizCompleted, setQuizCompleted] = useState(false);

    useEffect(() => {
        // Fetch questions from an API or local source
        const fetchQuestions = async () => {
            const response = await fetch('/api/questions'); // Adjust the API endpoint as needed
            const data = await response.json();
            setQuestions(data);
        };

        fetchQuestions();
    }, []);

    const handleAnswer = (answer) => {
        setUserAnswers([...userAnswers, answer]);
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            setQuizCompleted(true);
        }
    };

    if (quizCompleted) {
        return <Results userAnswers={userAnswers} questions={questions} />;
    }

    return (
        <div>
            {questions.length > 0 && (
                <Question 
                    question={questions[currentQuestionIndex]} 
                    onAnswer={handleAnswer} 
                />
            )}
        </div>
    );
};

export default Quiz;