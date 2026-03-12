# TicTacToe – Admin Dashboard

Admin panel for monitoring game statistics in real time. Built with React + TypeScript + Vite.

## Requirements

- Node.js 18+
- npm
- [TicTacToeReportingService](../TicTacToeReportingService) running on port `8081`

## Setup
```bash
npm install
npm run dev
```

Available at: `http://localhost:5173`

## Configuration

The ReportingService address is configured via an environment variable in a `.env` file:
```
VITE_API_BASE_URL=http://localhost:8081
```

The `.env` file is not committed to the repository. Create it manually on first run.

## Features

- Registered users count
- Games created / finished / abandoned
- AI games percentage
- Age distribution bar chart
- AI vs Human pie chart
- Finished vs Abandoned pie chart
- Auto-refresh every 10 seconds

## Tech stack

- React 18, TypeScript, Vite
- Axios
- Recharts