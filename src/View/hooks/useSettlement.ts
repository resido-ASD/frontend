import { useCallback, useState } from 'react'
import { financialService } from '@/Infrastructure/Services/FinancialService'
import { PreviewSettlementUseCase } from '@/Application/UseCases/PreviewSettlementUseCase'
import { SettleServiceCostUseCase } from '@/Application/UseCases/SettleServiceCostUseCase'
import { getApiErrorMessage, getApiErrorStatus } from '@/utils/errorMessage'
import type { SettlementPreview, SettlementResult } from '@/Domain/Entities/Settlement'

const previewSettlementUseCase = new PreviewSettlementUseCase(financialService)
const settleServiceCostUseCase = new SettleServiceCostUseCase(financialService)

export function useSettlement() {
  const [preview, setPreview] = useState<SettlementPreview | null>(null)
  const [isPreviewing, setIsPreviewing] = useState(false)
  const [previewError, setPreviewError] = useState<string | null>(null)
  const [previewErrorStatus, setPreviewErrorStatus] = useState<number | undefined>(undefined)

  const [isSettling, setIsSettling] = useState(false)
  const [settleError, setSettleError] = useState<string | null>(null)
  const [settleErrorStatus, setSettleErrorStatus] = useState<number | undefined>(undefined)

  const fetchPreview = useCallback(
    async (serviceRequestId: number, amount: number, paymentMethod: string) => {
      setIsPreviewing(true)
      setPreviewError(null)
      setPreviewErrorStatus(undefined)
      try {
        const result = await previewSettlementUseCase.execute(
          serviceRequestId,
          amount,
          paymentMethod
        )
        setPreview(result)
        return result
      } catch (requestError: unknown) {
        setPreview(null)
        setPreviewError(
          getApiErrorMessage(requestError, 'Unable to calculate the settlement preview.')
        )
        setPreviewErrorStatus(getApiErrorStatus(requestError))
        return null
      } finally {
        setIsPreviewing(false)
      }
    },
    []
  )

  const confirmSettlement = useCallback(
    async (
      serviceRequestId: number,
      amount: number,
      paymentMethod: string
    ): Promise<SettlementResult> => {
      setIsSettling(true)
      setSettleError(null)
      setSettleErrorStatus(undefined)
      try {
        return await settleServiceCostUseCase.execute(serviceRequestId, amount, paymentMethod)
      } catch (requestError: unknown) {
        setSettleError(
          getApiErrorMessage(requestError, 'Failed to settle this service request.')
        )
        setSettleErrorStatus(getApiErrorStatus(requestError))
        throw requestError
      } finally {
        setIsSettling(false)
      }
    },
    []
  )

  const reset = useCallback(() => {
    setPreview(null)
    setPreviewError(null)
    setPreviewErrorStatus(undefined)
    setSettleError(null)
    setSettleErrorStatus(undefined)
    setIsPreviewing(false)
    setIsSettling(false)
  }, [])

  return {
    preview,
    isPreviewing,
    previewError,
    previewErrorStatus,
    isSettling,
    settleError,
    settleErrorStatus,
    fetchPreview,
    confirmSettlement,
    reset,
  }
}