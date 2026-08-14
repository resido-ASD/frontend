import {describe, expect, it, vi, beforeEach} from 'vitest'
import {render, screen, fireEvent} from '@testing-library/react'
import '@testing-library/jest-dom'
import {CustomSelect} from './CustomSelect'

describe('CustomSelect', () => {
    const mockOptions = [
        {value: 'option1', label: 'Option 1'},
        {value: 'option2', label: 'Option 2'},
    ]
    const mockOnChange = vi.fn()

    beforeEach(() => {
        mockOnChange.mockReset()
    })

    it('renders correct label and options', () => {
        render(
            <CustomSelect
                label="Status Select"
                value=""
                options={mockOptions}
                onChange={mockOnChange}
            />
        )

        expect(screen.getByText('Status Select')).toBeInTheDocument()
        expect(screen.getByText('Option 1')).toBeInTheDocument()
        expect(screen.getByText('Option 2')).toBeInTheDocument()
    })

    it('triggers onChange with selected option value', () => {
        render(
            <CustomSelect
                label="Status Select"
                value=""
                options={mockOptions}
                onChange={mockOnChange}
            />
        )

        const select = screen.getByRole('combobox')
        fireEvent.change(select, {target: {value: 'option1'}})

        expect(mockOnChange).toHaveBeenCalledWith('option1')
    })

    it('disables the select element when disabled prop is true', () => {
        render(
            <CustomSelect
                label="Status Select"
                value=""
                options={mockOptions}
                disabled={true}
                onChange={mockOnChange}
            />
        )

        const select = screen.getByRole('combobox')
        expect(select).toBeDisabled()
    })
})