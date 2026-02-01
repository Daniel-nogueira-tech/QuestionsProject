import { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, Edit } from 'lucide-react';

export default function Admin() {
    const [formData, setFormData] = useState({
        subject: '',
        subtopic: '',
        text: '',
        correct_answer: '',
        summary: '',
        resolution: ''
    });
    const [questions, setQuestions] = useState([]);
    const [message, setMessage] = useState('');

    // Edit logic
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState(null);

    useEffect(() => {
        fetchQuestions();
    }, []);

    const fetchQuestions = async () => {
        try {
            const res = await axios.get('http://localhost:8000/api/questions');
            setQuestions(res.data.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8000/api/questions', formData);
            setMessage('Questão adicionada com sucesso!');
            setFormData({
                subject: '',
                subtopic: '',
                text: '',
                correct_answer: '',
                summary: '',
                resolution: ''
            });
            fetchQuestions();
        } catch (err) {
            console.error(err);
            setMessage('Erro ao adicionar questão.');
        }
        setTimeout(() => setMessage(''), 3000);
    };

    const handleDelete = async (id, e) => {
        e.stopPropagation();
        if (!window.confirm('Tem certeza?')) return;
        try {
            await axios.delete(`http://localhost:8000/api/questions/${id}`);
            fetchQuestions();
        } catch (err) {
            console.error(err);
        }
    };

    // Edit Handlers
    const handleEditClick = (q) => {
        setEditingId(q.id);
        setEditForm(q);
    };

    const handleEditChange = (e) => {
        setEditForm({ ...editForm, [e.target.name]: e.target.value });
    };

    const saveEdit = async () => {
        try {
            await axios.put(`http://localhost:8000/api/questions/${editingId}`, editForm);
            setEditingId(null);
            setEditForm(null);
            fetchQuestions();
            setMessage('Questão atualizada!');
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            console.error(err);
            alert('Erro ao salvar atualização.');
        }
    };

    return (
        <div>
            <h1 className="mb-4">Cadastro de Questões</h1>

            {/* Create Form */}
            <div className="card mb-4">
                {message && <div style={{ color: 'white', background: 'var(--success)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>{message}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="grid">
                        <div className="form-group">
                            <label>Matéria</label>
                            <input name="subject" value={formData.subject} onChange={handleChange} required placeholder="Ex: Português" />
                        </div>
                        <div className="form-group">
                            <label>Subtópico</label>
                            <input name="subtopic" value={formData.subtopic} onChange={handleChange} required placeholder="Ex: Crase" />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Enunciado da Questão</label>
                        <textarea name="text" value={formData.text} onChange={handleChange} required rows={3} />
                    </div>

                    <div className="form-group">
                        <label>Resposta Correta (Alternativa completa ou letra)</label>
                        <input name="correct_answer" value={formData.correct_answer} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Resumo (Dica rápida)</label>
                        <input name="summary" value={formData.summary} onChange={handleChange} />
                    </div>

                    <div className="form-group">
                        <label>Resolução Completa</label>
                        <textarea name="resolution" value={formData.resolution} onChange={handleChange} rows={3} />
                    </div>

                    <button type="submit">Cadastrar Questão</button>
                </form>
            </div>

            <h2>Questões Cadastradas (Clique p/ Editar)</h2>
            <div style={{ marginTop: '1rem' }}>
                {questions.map(q => (
                    <div
                        key={q.id}
                        className="card mb-4 flex justify-between items-center"
                        style={{ cursor: 'pointer', borderLeft: '4px solid var(--primary)' }}
                        onClick={() => handleEditClick(q)}
                    >
                        <div>
                            <strong style={{ color: 'var(--primary)' }}>{q.subject}</strong> - <span style={{ color: 'var(--text-light)' }}>{q.subtopic}</span>
                            <p style={{ marginTop: '0.5rem', color: 'var(--text-light)' }}>{q.text.substring(0, 50)}...</p>
                        </div>
                        <div className="flex gap-2">
                            <button className="secondary" style={{ border: 'none' }}>
                                <Edit size={20} color="var(--secondary)" />
                            </button>
                            <button className="danger" onClick={(e) => handleDelete(q.id, e)} style={{ padding: '0.5rem' }}>
                                <Trash2 size={20} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Edit Modal */}
            {editingId && editForm && (
                <div className="modal-overlay" onClick={() => setEditingId(null)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <h2 className="mb-4">Editar Questão</h2>
                        <div className="form-group">
                            <label>Matéria</label>
                            <input name="subject" value={editForm.subject} onChange={handleEditChange} />
                        </div>
                        <div className="form-group">
                            <label>Subtópico</label>
                            <input name="subtopic" value={editForm.subtopic} onChange={handleEditChange} />
                        </div>
                        <div className="form-group">
                            <label>Enunciado</label>
                            <textarea name="text" value={editForm.text} onChange={handleEditChange} rows={5} />
                        </div>
                        <div className="form-group">
                            <label>Resposta Correta</label>
                            <input name="correct_answer" value={editForm.correct_answer} onChange={handleEditChange} />
                        </div>
                        <div className="form-group">
                            <label>Resumo</label>
                            <input name="summary" value={editForm.summary || ''} onChange={handleEditChange} />
                        </div>
                        <div className="form-group">
                            <label>Resolução</label>
                            <textarea name="resolution" value={editForm.resolution || ''} onChange={handleEditChange} rows={3} />
                        </div>
                        <div className="flex justify-between mt-4">
                            <button className="secondary" onClick={() => setEditingId(null)}>Cancelar</button>
                            <button onClick={saveEdit}>Salvar Alterações</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
