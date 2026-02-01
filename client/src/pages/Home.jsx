import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { ChevronDown, BookOpen } from 'lucide-react';

export default function Home() {
    const [subjects, setSubjects] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSubjects();
    }, []);

    const fetchSubjects = async () => {
        try {
            const response = await axios.get('http://localhost:8000/api/subjects');
            // Group by subject
            const grouped = response.data.data.reduce((acc, curr) => {
                if (!acc[curr.subject]) {
                    acc[curr.subject] = [];
                }
                if (curr.subtopic && !acc[curr.subject].includes(curr.subtopic)) {
                    acc[curr.subject].push(curr.subtopic);
                }
                return acc;
            }, {});
            setSubjects(grouped);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching subjects", error);
            setLoading(false);
        }
    };

    if (loading) return <div>Carregando...</div>;

    return (
        <div>
            <h1 className="mb-4">Matérias</h1>
            {Object.keys(subjects).length === 0 ? (
                <div className="card text-center">
                    <p>Nenhuma matéria encontrada. Adicione questões no menu "Cadastro".</p>
                </div>
            ) : (
                <div className="grid">
                    {Object.entries(subjects).map(([subject, subtopics]) => (
                        <SubjectCard key={subject} subject={subject} subtopics={subtopics} />
                    ))}
                </div>
            )}
        </div>
    );
}

function SubjectCard({ subject, subtopics }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="card" style={{ position: 'relative' }}>
            <div
                className="flex justify-between items-center"
                style={{ cursor: 'pointer' }}
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex items-center gap-2">
                    <BookOpen size={24} color="var(--primary)" />
                    <h2>{subject}</h2>
                </div>
                <ChevronDown
                    size={20}
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
                />
            </div>

            {isOpen && (
                <div className="mt-4" style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                    <p className="mb-2" style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Selecione um tópico:</p>
                    <div className="flex" style={{ flexDirection: 'column', gap: '0.5rem' }}>
                        {subtopics.map(sub => (
                            <Link
                                key={sub}
                                to={`/question/${encodeURIComponent(subject)}/${encodeURIComponent(sub)}`}
                                style={{
                                    textDecoration: 'none',
                                    color: 'var(--text)',
                                    padding: '0.5rem',
                                    background: 'var(--background)',
                                    borderRadius: '6px',
                                    display: 'block'
                                }}
                            >
                                {sub}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
