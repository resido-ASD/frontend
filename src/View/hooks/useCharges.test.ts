import { describe, expect, it, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { PaymentMethod } from '@/Domain/Enums/ServiceRequestEnums'
import type { ChargeItem } from '@/Domain/Entities/Charge'

const { listForCurrentUnitMock, payChargeMock } = vi.hoisted(() => ({
  listForCurrentUnitMock: vi.fn(),
  payChargeMock: vi.fn(),
}))

vi.mock('@/Infrastructure/Services/ChargeService', () => ({
  chargeService: {
    listForCurrentUnit: listForCurrentUnitMock,
    payCharge: payChargeMock,
  },
}))

const { useCharges } = await import('./useCharges')

const mockCharge: ChargeItem = {
  id: 1,
  title: 'Plumbing repair',
  amount: 100000,
  payment_method: PaymentMethod.SPLIT_EQUALLY,
  service_request_id: 1,
  period_label: 'August 2026',
  period_status: 'active',
  unit_id: 4,
  unit_number: '4B',
  status: 'unpaid',
  paid_at: null,
  created_at: '2026-08-01T00:00:00Z',
}

describe('useCharges', () => {
  beforeEach(() => {
    listForCurrentUnitMock.mockReset()
    payChargeMock.mockReset()
  })

  it('loads charges successfully', async () => {
    listForCurrentUnitMock.mockResolvedValueOnce([mockCharge])

    const { result } = renderHook(() => useCharges())
    expect(result.current.isLoading).toBe(true)

    await waitFor(() => expect(result.current.isLoading).toBe(false))

    expect(result.current.charges).toEqual([mockCharge])
    expect(result.current.error).toBeNull()
  })

  it('sets an error message when loading fails', async () => {
    listForCurrentUnitMock.mockRejectedValueOnce(new Error('Network down'))

    const { result } = renderHook(() => useCharges())

    await waitFor(() => expect(result.current.isLoading).toBe(false))

    expect(result.current.charges).toEqual([])
    expect(result.current.error).toBe('Network down')
  })

  it('refetches charges when refetch is called', async () => {
    listForCurrentUnitMock.mockResolvedValueOnce([mockCharge])

    const { result } = renderHook(() => useCharges())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    listForCurrentUnitMock.mockResolvedValueOnce([])
    await result.current.refetch()

    await waitFor(() => expect(result.current.charges).toEqual([]))
    expect(listForCurrentUnitMock).toHaveBeenCalledTimes(2)
  })

  it('calls payCharge and refetches', async () => {
    listForCurrentUnitMock.mockResolvedValueOnce([mockCharge])
    payChargeMock.mockResolvedValueOnce(undefined)
    listForCurrentUnitMock.mockResolvedValueOnce([{ ...mockCharge, status: 'paid' }])

    const { result } = renderHook(() => useCharges())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    await result.current.payCharge(1)

    expect(payChargeMock).toHaveBeenCalledWith(1, true)
    await waitFor(() => expect(listForCurrentUnitMock).toHaveBeenCalledTimes(2))
  })
})
