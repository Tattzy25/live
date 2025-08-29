import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { SendIcon, MoreVerticalIcon, PhoneIcon, VideoIcon } from "lucide-react"
import { useState } from "react"

interface Message {
  id: string
  content: string
  timestamp: string
  sender: 'user' | 'agent'
  senderName?: string
}

interface ChatWindowProps {
  chatId?: string
  userName?: string
  userEmail?: string
  userAvatar?: string
  messages: Message[]
  onSendMessage: (message: string) => void
  onEndChat?: () => void
  onPhoneCall?: () => void
  onVideoCall?: () => void
  onMoreOptions?: () => void
}

export function ChatWindow({ 
  chatId, 
  userName, 
  userEmail, 
  userAvatar, 
  messages, 
  onSendMessage,
  onEndChat,
  onPhoneCall,
  onVideoCall,
  onMoreOptions
}: ChatWindowProps) {
  const [newMessage, setNewMessage] = useState('')

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim())
      setNewMessage('')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (!chatId) {
    return (
      <Card className="h-full" role="main" aria-label="Chat window">
        <CardContent className="flex items-center justify-center h-full">
          <div className="text-center text-muted-foreground" role="status" aria-live="polite">
            <p className="text-lg font-medium">No chat selected</p>
            <p className="text-sm">Select a chat from the list to start messaging</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="h-full flex flex-col" role="main" aria-label={`Chat with ${userName || 'Unknown User'}`}>
      {/* Chat Header */}
      <CardHeader className="pb-3 border-b" role="banner">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={userAvatar} alt={`${userName || 'User'}'s avatar`} />
              <AvatarFallback>
                {userName?.split(' ').map(n => n[0]).join('') || 'U'}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-base">{userName || 'Unknown User'}</CardTitle>
              <p className="text-sm text-muted-foreground">{userEmail}</p>
            </div>
            <Badge variant="outline" className="ml-2" role="status" aria-label="Chat status: Active">
              Active
            </Badge>
          </div>
          <div className="flex items-center gap-2" role="toolbar" aria-label="Chat actions">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onPhoneCall}
              aria-label="Start phone call"
              title="Start phone call"
            >
              <PhoneIcon className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onVideoCall}
              aria-label="Start video call"
              title="Start video call"
            >
              <VideoIcon className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onMoreOptions}
              aria-label="More options"
              title="More options"
            >
              <MoreVerticalIcon className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </CardHeader>

      {/* Messages Area */}
      <CardContent className="flex-1 p-0">
        <ScrollArea className="flex-1 min-h-0 p-4" aria-label="Chat messages" role="log" aria-live="polite">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'agent' ? 'justify-start' : 'justify-end'}`}
                role="article"
                aria-label={`Message from ${message.sender === 'agent' ? 'agent' : userName || 'user'} at ${message.timestamp}`}
              >
                <div
                  className={`max-w-[70%] rounded-lg px-3 py-2 ${
                    message.sender === 'agent'
                      ? 'bg-muted text-foreground'
                      : 'bg-primary text-primary-foreground'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p className="text-xs opacity-70 mt-1">
                    <time dateTime={message.timestamp}>{message.timestamp}</time>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>

      {/* Message Input */}
      <div className="p-4 border-t" role="form" aria-label="Send message">
        <div className="flex gap-2">
          <Input
            placeholder="Type your message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
            aria-label="Message input"
            aria-describedby="send-help"
          />
          <Button 
            onClick={handleSendMessage} 
            disabled={!newMessage.trim()}
            aria-label="Send message"
            title="Send message"
          >
            <SendIcon className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
        <div id="send-help" className="sr-only">
          Press Enter to send message or click the send button
        </div>
        {onEndChat && (
          <div className="mt-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onEndChat}
              aria-label="End current chat session"
            >
              End Chat
            </Button>
          </div>
        )}
      </div>
    </Card>
  )
}