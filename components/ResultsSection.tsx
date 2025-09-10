
import React from 'react';

interface ResultsSectionProps {
    score: number;
    totalQuestions: number;
    onRestart: () => void;
}

const ResultsSection: React.FC<ResultsSectionProps> = ({ score, totalQuestions, onRestart }) => {
    const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
    
    let feedbackMessage = "";
    if (percentage >= 90) {
        feedbackMessage = "Excellent work! You have a strong grasp of the concepts.";
    } else if (percentage >= 70) {
        feedbackMessage = "Good job! A little more review will make you an expert.";
    } else if (percentage >= 50) {
        feedbackMessage = "Solid effort. Identify your weak areas and revise them.";
    } else {
        feedbackMessage = "Keep practicing. Repetition is key to mastering these topics.";
    }

    return (
        <div className="text-center py-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Quiz Complete!</h2>
            <p className="text-gray-600 mb-6">Here's your final score:</p>
            <div className="text-5xl font-extrabold text-blue-600 mb-4">{score} / {totalQuestions}</div>
            <p className="text-lg font-medium text-gray-700 mb-8">{feedbackMessage}</p>
            <button
                onClick={onRestart}
                className="w-full max-w-xs mx-auto py-3 px-4 font-bold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
                Create New Quiz
            </button>
        </div>
    );
};

export default ResultsSection;
