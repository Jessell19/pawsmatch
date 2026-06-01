import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'

describe('PawsMatch App', () => {
  it('renders the app', () => { render(<App />); expect(screen.getByTestId('app')).toBeInTheDocument() })
  it('displays the PawsMatch title', () => { render(<App />); expect(screen.getByText('PawsMatch')).toBeInTheDocument() })
  it('renders pet catalog with pets', () => { render(<App />); expect(screen.getByTestId('pet-catalog')).toBeInTheDocument(); expect(screen.getAllByTestId('pet-card').length).toBeGreaterThan(0) })
  it('renders filters', () => { render(<App />); expect(screen.getByTestId('filters')).toBeInTheDocument() })
  it('filters pets by type', () => { render(<App />); fireEvent.click(screen.getByTestId('filter-type-dog')); screen.getAllByTestId('pet-card').forEach((c) => expect(c.getAttribute('data-pet-type')).toBe('dog')) })
  it('filters pets by city via select', () => { render(<App />); fireEvent.change(screen.getByTestId('filter-city'), { target: { value: 'Antigua' } }); screen.getAllByTestId('pet-card').forEach((c) => expect(c.getAttribute('data-pet-city')).toBe('Antigua')) })
  it('like button increments liked count', () => { render(<App />); fireEvent.click(screen.getAllByTestId('like-button')[0]); expect(screen.getByTestId('liked-count').textContent).toContain('1') })
  it('pass button removes card from visible list', () => { render(<App />); const n = screen.getAllByTestId('pet-card').length; fireEvent.click(screen.getAllByTestId('pass-button')[0]); expect(screen.getAllByTestId('pet-card').length).toBe(n - 1) })
  it('shows all pets when All filter is selected', () => { render(<App />); fireEvent.click(screen.getByTestId('filter-type-all')); expect(screen.getAllByTestId('pet-card').length).toBeGreaterThan(1) })
  it('empty state shows when no pets match filters', () => { render(<App />); fireEvent.click(screen.getByTestId('filter-type-hamster')); fireEvent.change(screen.getByTestId('filter-city'), { target: { value: 'Antigua' } }); expect(screen.getByTestId('empty-catalog')).toBeInTheDocument() })
})