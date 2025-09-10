
import React, { useState } from 'react';
import { GenerateIcon } from './icons';

interface InputSectionProps {
    onGenerate: (text: string) => void;
}

const InputSection: React.FC<InputSectionProps> = ({ onGenerate }) => {
    const [text, setText] = useState('');

    const handleSubmit = () => {
        onGenerate(text);
    };

    return (
        <div>
            <h2 className="text-lg font-semibold text-gray-700 mb-2">Paste your NCERT text here:</h2>
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full h-64 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                placeholder="Paste a paragraph or a chapter section from your biology textbook..."
            />
            <button
                onClick={handleSubmit}
                className="w-full mt-4 py-3 px-4 font-bold rounded-lg bg-blue-600 text-white flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
                <GenerateIcon />
                Generate Comprehensive Quiz
            </button>
        </div>
    );
};

export default InputSection;
