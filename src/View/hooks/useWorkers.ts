import { useCallback, useEffect, useState } from 'react'
import type { User } from '@/Domain/Entities/User'
import { GetWorkersUseCase } from '@/Application/UseCases/GetWorkersUseCase'
import { serviceRequestService } from '@/Infrastructure/Services/ServiceRequestService'

const getWorkersUseCase = new GetWorkersUseCase(serviceRequestService)

export function useWorkers() {
    const [workers, setWorkers] = useState<User[]>([])
    const [isLoadingWorkers, setIsLoading] = useState(true)

    const fetchWorkers = useCallback(async () => {
        setIsLoading(true)
        try {
            const result = await getWorkersUseCase.execute()
            setWorkers(result)
        } catch (error) {
            console.error('Unable to load workers', error)
        } finally {
            setIsLoading(false)
        }
    }, [])

    useEffect(() => {
        void fetchWorkers()
    }, [fetchWorkers]);

    return { workers, isLoadingWorkers }
}