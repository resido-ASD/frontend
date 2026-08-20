import { useCallback, useEffect, useState } from 'react'
import type { User } from '@/Domain/Entities/User'
import { GetContactsUseCase } from '@/Application/UseCases/GetContactsUseCase'
import { contactService } from '@/Infrastructure/Services/ContactService'

const getContactsUseCase = new GetContactsUseCase(contactService)

const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error && error.message) {
    return error.message
  }

  return 'Unable to load contacts.'
}

export function useContacts() {
  const [contacts, setContacts] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchContacts = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await getContactsUseCase.execute()
      setContacts(result)
    } catch (err: unknown) {
      setError(getErrorMessage(err))
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchContacts()
  }, [fetchContacts])

  return {
    contacts,
    isLoading,
    error,
    refetch: fetchContacts,
  }
}
