
import React, { useState, useCallback } from 'react';
import { AppState, QuizQuestion } from './types';
import { generateQuizFromText } from './services/geminiService';
import InputSection from './components/InputSection';
import QuizSection from './components/QuizSection';
import ResultsSection from './components/ResultsSection';
import ErrorSection from './components/ErrorSection';
import LoadingSpinner from './components/LoadingSpinner';
import { SparklesIcon } from './components/icons';

const App: React.FC = () => {
    const [appState, setAppState] = useState<AppState>(AppState.Input);
    const [quizData, setQuizData] = useState<QuizQuestion[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [errorMessage, setErrorMessage] = useState('');

    const handleGenerateQuiz = useCallback(async (text: string) => {
        if (text.trim().length < 50) {
            alert('Please paste a larger block of text (at least 50 characters).');
            return;
        }
        setAppState(AppState.Loading);
        try {
            const questions = await generateQuizFromText(text);
            if (questions && questions.length > 0) {
                setQuizData(questions);
                setCurrentQuestionIndex(0);
                setScore(0);
                setSelectedAnswer(null);
                setAppState(AppState.Quiz);
            } else {
                setErrorMessage('The AI did not generate any questions. The text might be too short or unclear. Please try again with a different text excerpt.');
                setAppState(AppState.Error);
            }
        } catch (error) {
            console.error(error);
            const message = error instanceof Error ? error.message : 'An unknown error occurred.';
            setErrorMessage(`Failed to generate quiz. ${message}`);
            setAppState(AppState.Error);
        }
    }, []);

    const handleAnswerSelect = useCallback((selectedIndex: number) => {
        if (selectedAnswer !== null) return;

        setSelectedAnswer(selectedIndex);
        if (selectedIndex === quizData[currentQuestionIndex].correctOptionIndex) {
            setScore(prevScore => prevScore + 1);
        }
    }, [currentQuestionIndex, quizData, selectedAnswer]);

    const handleNextQuestion = useCallback(() => {
        if (currentQuestionIndex < quizData.length - 1) {
            setCurrentQuestionIndex(prevIndex => prevIndex + 1);
            setSelectedAnswer(null);
        } else {
            setAppState(AppState.Results);
        }
    }, [currentQuestionIndex, quizData.length]);

    const handleRestart = useCallback(() => {
        setAppState(AppState.Input);
        setQuizData([]);
        setCurrentQuestionIndex(0);
        setScore(0);
        setSelectedAnswer(null);
        setErrorMessage('');
    }, []);

    const renderContent = () => {
        switch (appState) {
            case AppState.Input:
                return <InputSection onGenerate={handleGenerateQuiz} />;
            case AppState.Loading:
                return (
                    <div className="text-center py-10">
                        <LoadingSpinner />
                        <p className="text-gray-600 mt-4">Analyzing text and generating your quiz...</p>
                    </div>
                );
            case AppState.Quiz:
                if (quizData.length === 0) return null;
                return (
                    <QuizSection
                        questionData={quizData[currentQuestionIndex]}
                        questionNumber={currentQuestionIndex + 1}
                        totalQuestions={quizData.length}
                        score={score}
                        selectedAnswer={selectedAnswer}
                        onAnswerSelect={handleAnswerSelect}
                        onNext={handleNextQuestion}
                    />
                );
            case AppState.Results:
                return <ResultsSection score={score} totalQuestions={quizData.length} onRestart={handleRestart} />;
            case AppState.Error:
                return <ErrorSection message={errorMessage} onTryAgain={handleRestart} />;
            default:
                return <InputSection onGenerate={handleGenerateQuiz} />;
        }
    };

    return (
        <div className="gradient-bg min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50">
            <main className="w-full max-w-2xl mx-auto">
                <header className="text-center mb-6">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 flex items-center justify-center gap-3">
                        <SparklesIcon />
                        BioQuest AI
                    </h1>
                    <p className="text-gray-600 mt-2">Your Personal NEET Biology Quiz Generator</p>
                </header>

                <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 transition-all duration-300">
                    {renderContent()}
                </div>

                <footer className="text-center mt-6">
                    <p className="text-sm text-gray-500">Powered by Gemini AI</p>
                </footer>
            </main>
        </div>
    );
};

export default App;
