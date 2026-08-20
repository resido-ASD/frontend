import { useCallback, useEffect, useRef, useState } from 'react'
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
  const [searchQuery, setSearchQuery] = useState('')
  const debounceRef = useRef<ReturnType<typeof setTimeout>>()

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

  useEffect(() => {
    if (!searchQuery.trim()) {
      void fetchContacts()
      return
    }

    setIsLoading(true)
    setError(null)

    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(async () => {
      try {
        const result = await contactService.search(searchQuery.trim())
        setContacts(result)
      } catch (err: unknown) {
        setError(getErrorMessage(err))
      } finally {
        setIsLoading(false)
      }
    }, 400)

    return () => clearTimeout(debounceRef.current)
  }, [searchQuery, fetchContacts])

  return {
    contacts,
    isLoading,
    error,
    refetch: fetchContacts,
    searchQuery,
    setSearchQuery,
  }
}
