
import React from 'react';
import { QuizQuestion } from '../types';
import { InfoIcon } from './icons';

interface QuizSectionProps {
    questionData: QuizQuestion;
    questionNumber: number;
    totalQuestions: number;
    score: number;
    selectedAnswer: number | null;
    onAnswerSelect: (selectedIndex: number) => void;
    onNext: () => void;
}

const QuizSection: React.FC<QuizSectionProps> = ({
    questionData,
    questionNumber,
    totalQuestions,
    score,
    selectedAnswer,
    onAnswerSelect,
    onNext
}) => {
    const isAnswered = selectedAnswer !== null;

    const getButtonClass = (index: number) => {
        let baseClass = 'w-full p-3 text-left rounded-lg border transition-all duration-200 ease-in-out disabled:cursor-not-allowed';
        if (!isAnswered) {
            return `${baseClass} border-gray-300 hover:border-blue-500 hover:bg-blue-50`;
        }
        if (index === questionData.correctOptionIndex) {
            return `${baseClass} bg-green-500 border-green-600 text-white`;
        }
        if (index === selectedAnswer) {
            return `${baseClass} bg-red-500 border-red-600 text-white`;
        }
        return `${baseClass} border-gray-300 bg-gray-100 text-gray-500`;
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <p className="text-sm text-gray-500 font-medium">Question {questionNumber} of {totalQuestions}</p>
                <p className="text-sm font-bold text-blue-600">Score: {score}</p>
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-6">{questionData.question}</h2>
            <div className="space-y-3">
                {questionData.options.map((option, index) => (
                    <button
                        key={index}
                        onClick={() => onAnswerSelect(index)}
                        disabled={isAnswered}
                        className={getButtonClass(index)}
                    >
                        {option}
                    </button>
                ))}
            </div>
            
            {isAnswered && selectedAnswer !== questionData.correctOptionIndex && (
                 <div className="mt-4 p-4 rounded-lg bg-blue-50 border border-blue-200">
                    <h4 className="font-bold text-blue-800 mb-1 flex items-center gap-2">
                        <InfoIcon />
                        Explanation
                    </h4>
                    <p className="text-gray-700 text-sm">{questionData.explanation}</p>
                </div>
            )}

            {isAnswered && (
                <button
                    onClick={onNext}
                    className="w-full mt-6 py-3 px-4 font-bold rounded-lg bg-gray-700 text-white hover:bg-gray-800 transition-colors"
                >
                    {questionNumber === totalQuestions ? 'Finish Quiz' : 'Next Question'}
                </button>
            )}
        </div>
    );
};

export default QuizSection;
