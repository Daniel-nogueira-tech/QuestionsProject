import { useState, useEffect } from 'react';
import axios from 'axios';
import { ArrowLeft, ArrowRight, RotateCw } from 'lucide-react';

export default function Flashcards() {
    const [cards, setCards] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFlashcards();
    }, []);

    const fetchFlashcards = async () => {
        try {
            const res = await axios.get('http://localhost:8000/api/flashcards');
            setCards(res.data.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const nextCard = () => {
        if (currentIndex < cards.length - 1) {
            setIsFlipped(false);
            setCurrentIndex(prev => prev + 1);
        }
    };

    const prevCard = () => {
        if (currentIndex > 0) {
            setIsFlipped(false);
            setCurrentIndex(prev => prev - 1);
        }
    };

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };

    if (loading) return <div className="text-center mt-4" style={{ color: 'var(--text-light)' }}>Carregando flashcards...</div>;

    if (cards.length === 0) return (
        <div className="card text-center mt-4">
            <h2>Tudo em dia! 🎉</h2>
            <p className="mt-4" style={{ color: 'var(--text-light)' }}>Você não tem questões erradas de ontem para revisar.</p>
        </div>
    );

    const currentCard = cards[currentIndex];

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <h1 className="mb-4">Revisão Diária (24h)</h1>
            <p className="mb-4" style={{ color: 'var(--text-light)' }}>
                Card {currentIndex + 1} de {cards.length}
            </p>

            {/* Flashcard Container */}
            <div
                className="card"
                style={{
                    height: '400px',
                    perspective: '1000px',
                    cursor: 'pointer',
                    padding: 0,
                    background: 'transparent',
                    border: 'none',
                    boxShadow: 'none'
                }}
                onClick={handleFlip}
            >
                <div style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    textAlign: 'center',
                    transition: 'transform 0.6s',
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}>

                    {/* FRONT */}
                    <div style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        backfaceVisibility: 'hidden',
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        padding: '2rem',
                        boxShadow: 'var(--shadow)'
                    }}>
                        <span className="mb-4" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>PERGUNTA</span>
                        <p style={{ fontSize: '1.2rem' }}>{currentCard.text}</p>
                        <div style={{ marginTop: 'auto', color: 'var(--text-light)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <RotateCw size={16} /> Clique para ver o resumo
                        </div>
                    </div>

                    {/* BACK */}
                    <div style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        backfaceVisibility: 'hidden',
                        background: 'var(--surface)', // Could be a different color like '#334155'
                        border: '1px solid var(--border)', // or 'var(--primary)'
                        borderRadius: 'var(--radius)',
                        transform: 'rotateY(180deg)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        padding: '2rem',
                        boxShadow: 'var(--shadow)'
                    }}>
                        <span className="mb-4" style={{ color: 'var(--success)', fontWeight: 'bold' }}>RESUMO (FLASHCARD)</span>
                        <p style={{ fontSize: '1.2rem', whiteSpace: 'pre-wrap' }}>{currentCard.summary || "Sem resumo disponível."}</p>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="flex justify-between mt-4 items-center" style={{ maxWidth: '400px', margin: '1rem auto' }}>
                <button className="secondary" onClick={prevCard} disabled={currentIndex === 0}>
                    <ArrowLeft /> Anterior
                </button>
                <button className="secondary" onClick={nextCard} disabled={currentIndex === cards.length - 1}>
                    Próxima <ArrowRight />
                </button>
            </div>
        </div>
    );
}
