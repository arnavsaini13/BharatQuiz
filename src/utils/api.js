export const fetchQuizData = async () => {
    try {
        const response = await fetch('https://api.example.com/quiz');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching quiz data:', error);
        throw error;
    }
};

export const submitQuizResults = async (results) => {
    try {
        const response = await fetch('https://api.example.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(results),
        });
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error submitting quiz results:', error);
        throw error;
    }
};