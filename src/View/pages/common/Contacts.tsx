import { Search, Users } from 'lucide-react'
import { useContacts } from '@/View/hooks/useContacts'
import { useMessenger } from '@/View/hooks/useMessenger'
import { useAuth } from '@/View/hooks/useAuth'
import { useUnreadMessagesStore } from '@/stores/unreadMessages'
import { ChatBox } from '@/View/components/feature/chat/ChatBox'

const roleLabel: Record<string, string> = {
  manager: 'Manager',
  resident: 'Resident',
  service_worker: 'Worker',
}

export function Contacts() {
  const { contacts, isLoading, error, refetch, searchQuery, setSearchQuery } =
    useContacts()
  const { user: currentUser } = useAuth()
  const {
    activeContact,
    messages,
    isLoading: chatLoading,
    error: chatError,
    openChat,
    closeChat,
    send,
  } = useMessenger(currentUser)
  const unreadConversations = useUnreadMessagesStore((s) => s.conversations)
  const getUnreadForContact = (contactId: number) =>
    unreadConversations.find((c) => c.otherUserId === contactId)?.unreadCount ?? 0

  const isSearching = searchQuery.trim().length > 0

  return (
    <div className="px-4 md:px-6 pb-28 md:pb-6 md:ml-24 pt-2 md:py-8">
      <div className="max-w-5xl mx-auto md:flex md:gap-4 md:h-[calc(100vh-8rem)]">
        <div className={`md:flex-1 md:min-w-0 ${activeContact ? 'hidden md:block md:max-w-sm' : ''}`}>
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-slate-800">Contacts</h1>

            {!isLoading && !error && (
              <span className="text-sm text-slate-500">
                {contacts.length} items
              </span>
            )}
          </div>

          <div className="relative mb-5">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search users..."
              className="w-full rounded-xl border border-slate-200 bg-white/60 backdrop-blur-md py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
            />
          </div>

          {isLoading && (
            <div className="flex flex-col gap-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-20 animate-pulse rounded-2xl border border-white/50 bg-white/40"
                />
              ))}
            </div>
          )}

          {!isLoading && error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-center">
              <p className="mb-3 text-sm text-red-700">{error}</p>

              <button
                type="button"
                onClick={() => void refetch()}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
              >
                Try again
              </button>
            </div>
          )}

          {!isLoading && !error && contacts.length === 0 && isSearching && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/40 p-8 text-center">
              <Search size={22} className="mx-auto mb-2 text-slate-400" />
              <p className="text-sm font-medium text-slate-600">
                No users found for "{searchQuery}"
              </p>
            </div>
          )}

          {!isLoading && !error && contacts.length === 0 && !isSearching && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/40 p-8 text-center">
              <Users size={22} className="mx-auto mb-2 text-slate-400" />
              <p className="text-sm font-medium text-slate-600">
                No contacts found.
              </p>
            </div>
          )}

          {!isLoading && !error && contacts.length > 0 && (
            <div className="flex flex-col gap-3">
              {contacts.map((contact) => (
                <div
                  key={contact.id}
                  onClick={() => void openChat(contact)}
                  className={`flex items-center gap-4 rounded-2xl border bg-white/40 backdrop-blur-md p-4 cursor-pointer transition ${
                    activeContact?.id === contact.id
                      ? 'border-blue-300 bg-blue-50/60'
                      : 'border-white/50 hover:bg-white/60'
                  }`}
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-200 text-slate-600 font-bold text-lg flex-shrink-0">
                    {contact.firstName?.[0] ?? contact.username[0].toUpperCase()}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-800 truncate">
                      {contact.firstName} {contact.lastName}
                    </p>
                    <p className="text-sm text-slate-500 truncate">
                      {contact.email}
                    </p>
                  </div>

                  {getUnreadForContact(contact.id) > 0 && (
                    <span className="min-w-[20px] h-[20px] flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold flex-shrink-0 px-1">
                      {getUnreadForContact(contact.id)}
                    </span>
                  )}

                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 flex-shrink-0">
                    {roleLabel[contact.role] ?? contact.role}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {activeContact && (
          <div className="fixed inset-0 z-50 md:relative md:inset-auto md:flex-1 md:min-w-0">
            <ChatBox
              contact={activeContact}
              currentUser={currentUser}
              messages={messages}
              isLoading={chatLoading}
              error={chatError}
              onSend={send}
              onClose={closeChat}
            />
          </div>
        )}
      </div>
    </div>
  )
}
