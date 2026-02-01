import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, XCircle, ArrowRight, HelpCircle, BookOpen, Play, Pause, RotateCcw } from 'lucide-react';

export default function QuestionPage() {
    const { subject, subtopic } = useParams();
    const navigate = useNavigate();
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);

    // Question State
    const [showSummary, setShowSummary] = useState(false);
    const [showResolution, setShowResolution] = useState(false);
    const [answerState, setAnswerState] = useState(null); // null, 'correct', 'incorrect'
    const [userAnswer, setUserAnswer] = useState('');

    // Timer State
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        fetchQuestions();
    }, [subject, subtopic]);

    useEffect(() => {
        let interval;
        if (isRunning) {
            interval = setInterval(() => {
                setTime((prevTime) => prevTime + 1);
            }, 1000);
        } else if (!isRunning) {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isRunning]);

    const fetchQuestions = async () => {
        try {
            const res = await axios.get(`http://localhost:8000/api/questions?subtopic=${encodeURIComponent(subtopic)}`);
            setQuestions(res.data.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleAnswer = async (isCorrect) => {
        setAnswerState(isCorrect ? 'correct' : 'incorrect');
        setIsRunning(false); // Stop timer

        // Save to history
        if (questions[currentIndex]) {
            try {
                await axios.post('http://localhost:8000/api/history', {
                    question_id: questions[currentIndex].id,
                    is_correct: isCorrect
                });
            } catch (err) {
                console.error("Error saving history", err);
            }
        }
    };

    const checkAnswer = () => {
        if (!userAnswer) return;
        const currentQ = questions[currentIndex];
        // Simple string comparison for now (insensitive)
        const isCorrect = userAnswer.trim().toLowerCase() === currentQ.correct_answer.trim().toLowerCase();
        handleAnswer(isCorrect);
    };

    const nextQuestion = () => {
        setCurrentIndex(prev => prev + 1);
        setAnswerState(null);
        setShowResolution(false);
        setShowSummary(false);
        setUserAnswer('');
        setTime(0);
        setIsRunning(false);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    if (loading) return <div className="text-center mt-4">Carregando questões...</div>;
    if (questions.length === 0) return (
        <div className="card text-center mt-4">
            <h2>Sem questões para este tópico.</h2>
            <button className="mt-4" onClick={() => navigate('/')}>Voltar</button>
        </div>
    );

    const currentQ = questions[currentIndex];
    if (!currentQ) return (
        <div className="card text-center mt-4">
            <h2>Você finalizou todas as questões deste tópico!</h2>
            <button className="mt-4" onClick={() => navigate('/dashboard')}>Ver desempenho</button>
        </div>
    );

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="mb-4 flex justify-between items-center">
                <span>{subject} &gt; {subtopic}</span>

                {/* Timer UI */}
                <div className="flex items-center gap-2" style={{ background: 'var(--surface)', padding: '0.5rem 1rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                    <span style={{ fontFamily: 'monospace', fontSize: '1.2rem', fontWeight: 'bold' }}>{formatTime(time)}</span>
                    <button className="secondary" style={{ padding: '0.25rem', border: 'none' }} onClick={() => setIsRunning(!isRunning)} title={isRunning ? "Pausar" : "Iniciar"}>
                        {isRunning ? <Pause size={20} /> : <Play size={20} />}
                    </button>
                    <button className="secondary" style={{ padding: '0.25rem', border: 'none' }} onClick={() => { setIsRunning(false); setTime(0); }} title="Reiniciar">
                        <RotateCcw size={20} />
                    </button>
                </div>

                <span>Questão {currentIndex + 1} de {questions.length}</span>
            </div>

            <div className="card">
                <p className="mb-4" style={{ fontSize: '1.2rem', whiteSpace: 'pre-wrap' }}>{currentQ.text}</p>

                {/* Input Area */}
                {!answerState && (
                    <div className="mb-4">
                        <input
                            placeholder="Sua resposta..."
                            className="mb-2"
                            value={userAnswer}
                            onChange={(e) => setUserAnswer(e.target.value)}
                        />
                        <button onClick={checkAnswer} className="w-full">Responder</button>
                    </div>
                )}

                {/* Feedback Area */}
                {answerState && (
                    <div
                        className={`mb-4 p-4 rounded flex items-center gap-2 ${answerState === 'correct' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                        style={{ background: answerState === 'correct' ? '#dcfce7' : '#f7f7f7ff', color: answerState === 'correct' ? '#166534' : '#991b1b', borderRadius: '8px' }}
                    >
                        {answerState === 'correct' ? <CheckCircle /> : <XCircle />}
                        <strong>{answerState === 'correct' ? 'Resposta Correta!' : `Incorreto. A resposta correta é: ${currentQ.correct_answer}`}</strong>
                    </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
                    <button className="secondary flex items-center gap-2" onClick={() => setShowSummary(!showSummary)}>
                        <HelpCircle size={18} /> {showSummary ? 'Ocultar Resumo' : 'Ver Resumo'}
                    </button>
                    <button className="secondary flex items-center gap-2" onClick={() => setShowResolution(!showResolution)}>
                        <BookOpen size={18} /> {showResolution ? 'Ocultar Resolução' : 'Ver Resolução'}
                    </button>
                </div>

                {/* Hints/Resolution */}
                {showSummary && currentQ.summary && (
                    <div className="mb-4 p-4" style={{ background: '#334155', borderLeft: '4px solid var(--primary)', padding: '10px' }}>
                        <strong>Resumo:</strong> {currentQ.summary}
                    </div>
                )}

                {showResolution && currentQ.resolution && (
                    <div className="mb-4 p-4" style={{ background: '#334155', borderLeft: '4px solid var(--success)', padding: '10px' }}>
                        <strong>Resolução:</strong> {currentQ.resolution}
                    </div>
                )}

                {/* Next Button */}
                {answerState && (
                    <div className="text-center mt-4 pt-4 border-t">
                        <button onClick={nextQuestion} className="flex items-center gap-2 mx-auto">
                            Próxima Questão <ArrowRight size={18} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
