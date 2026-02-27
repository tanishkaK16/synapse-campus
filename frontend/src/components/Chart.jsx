import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const defaultOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: true,
            position: 'top',
            labels: {
                color: '#94a3b8',
                font: { size: 11, family: 'Inter' },
                padding: 16,
                usePointStyle: true,
                pointStyleWidth: 8,
            },
        },
        tooltip: {
            backgroundColor: '#1e293b',
            titleColor: '#f1f5f9',
            bodyColor: '#94a3b8',
            borderColor: '#334155',
            borderWidth: 1,
            cornerRadius: 8,
            padding: 12,
            titleFont: { family: 'Inter', weight: 600 },
            bodyFont: { family: 'Inter' },
        },
    },
    scales: {
        x: {
            grid: { color: 'rgba(148, 163, 184, 0.08)' },
            ticks: { color: '#64748b', font: { size: 11, family: 'Inter' } },
        },
        y: {
            grid: { color: 'rgba(148, 163, 184, 0.08)' },
            ticks: { color: '#64748b', font: { size: 11, family: 'Inter' } },
        },
    },
};

export function LineChart({ data, options = {}, height = 300 }) {
    return (
        <div style={{ height: `${height}px`, position: 'relative' }}>
            <Line data={data} options={{ ...defaultOptions, ...options }} />
        </div>
    );
}

export function BarChart({ data, options = {}, height = 300 }) {
    return (
        <div style={{ height: `${height}px`, position: 'relative' }}>
            <Bar data={data} options={{ ...defaultOptions, ...options }} />
        </div>
    );
}

export function DoughnutChart({ data, options = {}, height = 250 }) {
    const doughnutOptions = {
        ...defaultOptions,
        ...options,
        scales: undefined,
        cutout: '65%',
    };
    return (
        <div style={{ height: `${height}px`, position: 'relative' }}>
            <Doughnut data={data} options={doughnutOptions} />
        </div>
    );
}
