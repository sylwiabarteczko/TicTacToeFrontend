import { useEffect, useState } from 'react'
import axios from 'axios'
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts'
import './App.css'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

interface Summary {
    users: number
    gamesCreated: number
    gamesFinished: number
    abandoned: number
    aiPercentage: number
}

const COLORS = ['#646cff', '#e0e0e0']

function App() {
    const [summary, setSummary] = useState<Summary | null>(null)
    const [ageHistogram, setAgeHistogram] = useState<{ age: string, count: number }[]>([])
    const [registrationsByDay, setRegistrationsByDay] = useState<{ day: string, count: number }[]>([])
    const [averageMoves, setAverageMoves] = useState<number>(0)

    useEffect(() => {
        const fetchData = () => {
            axios.get(`${API_BASE_URL}/api/reports/summary`)
                .then(res => setSummary(res.data))
                .catch(err => console.error('Error fetching summary:', err))

            axios.get(`${API_BASE_URL}/api/reports/age-histogram`)
                .then(res => {
                    const data = Object.entries(res.data).map(([age, count]) => ({
                        age,
                        count: count as number
                    }))
                    setAgeHistogram(data)
                })
                .catch(err => console.error('Error fetching histogram:', err))

            axios.get(`${API_BASE_URL}/api/reports/registrations-by-day`)
                .then(res => {
                    const data = Object.entries(res.data).map(([day, count]) => ({
                        day,
                        count: count as number
                    }))
                    setRegistrationsByDay(data)
                })
                .catch(err => console.error('Error fetching registrations:', err))

            axios.get(`${API_BASE_URL}/api/reports/average-moves`)
                .then(res => setAverageMoves(res.data))
                .catch(err => console.error('Error fetching average moves:', err))
        }

        fetchData()
        const interval = setInterval(fetchData, 10000)
        return () => clearInterval(interval)
    }, [])

    if (!summary) return <p>Loading...</p>

    const aiPieData = [
        { name: 'AI Games', value: parseFloat(summary.aiPercentage.toFixed(1)) },
        { name: 'Human Games', value: parseFloat((100 - summary.aiPercentage).toFixed(1)) }
    ]

    const gamesPieData = [
        { name: 'Finished', value: summary.gamesFinished },
        { name: 'Abandoned', value: summary.abandoned }
    ]

    return (
        <div className="dashboard">
            <h1>📊 Admin Dashboard</h1>

            <div className="cards-container">
                <StatCard title="Registered Users" value={summary.users} />
                <StatCard title="Games Created" value={summary.gamesCreated} />
                <StatCard title="Games Finished" value={summary.gamesFinished} />
                <StatCard title="Abandoned Games" value={summary.abandoned} />
                <StatCard title="AI Games %" value={`${Math.round(summary.aiPercentage)}%`} />
                <StatCard title="Avg Moves per Game" value={averageMoves.toFixed(1)} />
            </div>

            <div className="charts-row">
                {ageHistogram.length > 0 && (
                    <div className="chart-container">
                        <h2>Age Distribution</h2>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={ageHistogram} barSize={30}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="age" label={{ value: 'Age', position: 'insideBottom', offset: -2 }} />
                                <YAxis allowDecimals={false} />
                                <Tooltip />
                                <Bar dataKey="count" fill="#646cff" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                )}

                <div className="chart-container">
                    <h2>AI vs Human Games</h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={aiPieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                {aiPieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                            </Pie>
                            <Legend />
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-container">
                    <h2>Finished vs Abandoned</h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={gamesPieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                {gamesPieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                            </Pie>
                            <Legend />
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                <div className="chart-container">
                    <h2>Registrations by Day of Week</h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={registrationsByDay} barSize={30}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="day" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Bar dataKey="count" fill="#646cff" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    )
}

function StatCard({ title, value }: { title: string, value: number | string }) {
    return (
        <div className="stat-card">
            <div className="stat-card__value">{value}</div>
            <div className="stat-card__title">{title}</div>
        </div>
    )
}

export default App