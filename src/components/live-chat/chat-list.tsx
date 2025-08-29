import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageSquareIcon, ClockIcon } from "lucide-react"

interface Chat {
  id: string
  user: {
    name: string
    email: string
    avatar?: string
  }
  lastMessage: string
  timestamp: string
  status: 'active' | 'waiting' | 'resolved'
  unreadCount: number
}

interface ChatListProps {
  chats: Chat[]
  selectedChatId?: string
  onChatSelect: (chatId: string) => void
}

export function ChatList({ chats, selectedChatId, onChatSelect }: ChatListProps) {
  const getStatusColor = (status: Chat['status']) => {
    switch (status) {
      case 'active':
        return 'bg-green-500'
      case 'waiting':
        return 'bg-yellow-500'
      case 'resolved':
        return 'bg-gray-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getStatusText = (status: Chat['status']) => {
    switch (status) {
      case 'active':
        return 'Active'
      case 'waiting':
        return 'Waiting'
      case 'resolved':
        return 'Resolved'
      default:
        return 'Unknown'
    }
  }

  const handleKeyDown = (event: React.KeyboardEvent, chatId: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onChatSelect(chatId);
    }
  };

  return (
    <Card className="h-full border-0 rounded-none md:border md:rounded-lg" role="region" aria-label="Live chat conversations">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <MessageSquareIcon className="h-5 w-5" aria-hidden="true" />
          Live Chats
          <Badge variant="secondary" aria-label={`${chats.length} total chats`}>{chats.length}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[calc(100vh-8rem)] md:h-[600px]" aria-label="Chat list">
          <div className="space-y-2 p-4" role="list">
            {chats.map((chat) => (
              <div
                key={chat.id}
                className={`p-3 rounded-lg border cursor-pointer transition-colors hover:bg-muted/50 active:bg-muted focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                  selectedChatId === chat.id ? 'bg-muted border-primary' : ''
                }`}
                onClick={() => onChatSelect(chat.id)}
                onKeyDown={(e) => handleKeyDown(e, chat.id)}
                tabIndex={0}
                role="listitem button"
                aria-selected={selectedChatId === chat.id}
                aria-label={`Chat with ${chat.user.name}, ${getStatusText(chat.status)} status, ${chat.unreadCount > 0 ? `${chat.unreadCount} unread messages` : 'no unread messages'}`}
              >
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8" aria-hidden="true">
                    <AvatarImage src={chat.user.avatar} alt={`${chat.user.name}'s avatar`} />
                    <AvatarFallback>
                      {chat.user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium truncate">
                        {chat.user.name}
                      </p>
                      <div className="flex items-center gap-2">
                        {chat.unreadCount > 0 && (
                          <Badge 
                            variant="destructive" 
                            className="h-5 w-5 p-0 text-xs flex items-center justify-center"
                            aria-label={`${chat.unreadCount} unread messages`}
                          >
                            {chat.unreadCount}
                          </Badge>
                        )}
                        <div 
                          className={`w-2 h-2 rounded-full ${getStatusColor(chat.status)}`} 
                          aria-label={`Status: ${getStatusText(chat.status)}`}
                          role="status"
                        />
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {chat.user.email}
                    </p>
                    <p className="text-sm text-muted-foreground truncate mt-1">
                      {chat.lastMessage}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <Badge variant="outline" className="text-xs">
                        {getStatusText(chat.status)}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <ClockIcon className="h-3 w-3" aria-hidden="true" />
                        <time dateTime={chat.timestamp}>{chat.timestamp}</time>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}