import { useEffect, useState } from 'react';
import axios from 'axios';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function Dashboard() {
    const [chartData, setChartData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await axios.get('http://localhost:8000/api/dashboard');
            processData(res.data.data);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const processData = (data) => {
        const labels = data.map(item => `${item.subject} - ${item.subtopic}`);

        const correctData = data.map(item => item.correct);
        const incorrectData = data.map(item => item.incorrect);

        setChartData({
            labels,
            datasets: [
                {
                    label: 'Acertos',
                    data: correctData,
                    backgroundColor: '#22c55e',
                },
                {
                    label: 'Erros',
                    data: incorrectData,
                    backgroundColor: '#ef4444',
                },
            ],
        });
        setLoading(false);
    };

    if (loading) return <div>Carregando estatísticas...</div>;

    return (
        <div>
            <h1 className="mb-4">Seu Desempenho</h1>

            {(!chartData || chartData.labels.length === 0) ? (
                <div className="card text-center">
                    <p>Ainda não há dados suficientes. Responda algumas questões!</p>
                </div>
            ) : (
                <div className="card" style={{ height: '500px' }}>
                    <Bar
                        options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: { position: 'top' },
                                title: { display: true, text: 'Acertos vs Erros por Tópico' },
                            },
                        }}
                        data={chartData}
                    />
                </div>
            )}
        </div>
    );
}
