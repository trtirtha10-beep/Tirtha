
import React from 'react';

interface ErrorSectionProps {
    message: string;
    onTryAgain: () => void;
}

const ErrorSection: React.FC<ErrorSectionProps> = ({ message, onTryAgain }) => {
    return (
        <div className="text-center py-8">
            <h2 className="text-2xl font-bold text-red-600 mb-2">An Error Occurred</h2>
            <p className="text-gray-600 mb-6">{message}</p>
            <button
                onClick={onTryAgain}
                className="w-full max-w-xs mx-auto py-3 px-4 font-bold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
                Try Again
            </button>
        </div>
    );
};

export default ErrorSection;
