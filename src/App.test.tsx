import { render, screen, waitFor } from '@testing-library/react'
import { vi, describe, it, expect, beforeEach, type Mock } from 'vitest'
import axios from 'axios'
import App from './App'

vi.mock('axios')

const mockGet = axios.get as Mock

const mockSummary = {
    users: 10,
    gamesCreated: 25,
    gamesFinished: 20,
    abandoned: 5,
    aiPercentage: 40.0
}

const setupMocks = () => {
    mockGet.mockImplementation((url: string) => {
        if (url.includes('/summary')) return Promise.resolve({ data: mockSummary })
        if (url.includes('/age-histogram')) return Promise.resolve({ data: {} })
        if (url.includes('/registrations-by-day')) return Promise.resolve({ data: {} })
        if (url.includes('/average-moves')) return Promise.resolve({ data: 6.5 })
        return Promise.reject(new Error('unknown url'))
    })
}

describe('App', () => {

    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('shows loading before data arrives', () => {
        mockGet.mockReturnValue(new Promise(() => {}))

        render(<App />)

        expect(screen.getByText('Loading...')).toBeInTheDocument()
    })

    it('renders stat cards after data loads', async () => {
        setupMocks()
        render(<App />)

        await waitFor(() => {
            expect(screen.getByText('Registered Users')).toBeInTheDocument()
            expect(screen.getByText('10')).toBeInTheDocument()
            expect(screen.getByText('Games Created')).toBeInTheDocument()
            expect(screen.getByText('25')).toBeInTheDocument()
            expect(screen.getByText('Games Finished')).toBeInTheDocument()
            expect(screen.getByText('Abandoned Games')).toBeInTheDocument()
            expect(screen.getByText('AI Games %')).toBeInTheDocument()
            expect(screen.getByText('Avg Moves per Game')).toBeInTheDocument()
            expect(screen.getByText('6.5')).toBeInTheDocument()
        })
    })

    it('renders dashboard heading', async () => {
        setupMocks()
        render(<App />)

        await waitFor(() => {
            expect(screen.getByText('📊 Admin Dashboard')).toBeInTheDocument()
        })
    })

    it('renders pie charts', async () => {
        setupMocks()
        render(<App />)

        await waitFor(() => {
            expect(screen.getByText('AI vs Human Games')).toBeInTheDocument()
            expect(screen.getByText('Finished vs Abandoned')).toBeInTheDocument()
        })
    })

    it('renders AI percentage rounded', async () => {
        setupMocks()
        render(<App />)

        await waitFor(() => {
            expect(screen.getByText('40%')).toBeInTheDocument()
        })
    })
})