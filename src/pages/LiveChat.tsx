import { useState } from "react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ChatList } from "@/components/live-chat/chat-list"
import { ChatWindow } from "@/components/live-chat/chat-window"
import { UserInfoPanel } from "@/components/live-chat/user-info-panel"
import { activeChats, messages, userInfo } from "@/components/live-chat/mock-data"
import { useIsMobile } from "@/hooks/use-mobile"
import { UsersIcon, MessageSquareIcon } from "lucide-react"







export default function LiveChat() {
  const [selectedChat, setSelectedChat] = useState(activeChats[0])
  const [message, setMessage] = useState("")
  const [showUserPanel, setShowUserPanel] = useState(false)
  const [showChatList, setShowChatList] = useState(false)
  const isMobile = useIsMobile()

  const handleSendMessage = () => {
    if (message.trim()) {
      console.log("Sending message:", message)
      setMessage("")
    }
  }

  const handleChatSelect = (chatId: string) => {
    const chat = activeChats.find(c => c.id === chatId)
    if (chat) {
      setSelectedChat(chat)
      if (isMobile) {
        setShowChatList(false)
      }
    }
  }

  const handlePhoneCall = () => {
    console.log("Initiating phone call to:", selectedChat.user.name)
    // In a real app, this would integrate with a calling service
  }

  const handleVideoCall = () => {
    console.log("Initiating video call to:", selectedChat.user.name)
    // In a real app, this would integrate with a video calling service
  }

  const handleMoreOptions = () => {
    setShowUserPanel(true)
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="flex flex-col w-full">
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12 border-b bg-white">
          <div className="flex items-center justify-between w-full px-4">
            <div className="flex items-center gap-2">
              <SidebarTrigger className="-ml-1" />
              <Separator orientation="vertical" className="mr-2 h-4" />
              <h1 className="text-lg font-semibold">Live Chat</h1>
            </div>
            {isMobile && (
              <div className="flex items-center gap-2">
                <Sheet open={showChatList} onOpenChange={setShowChatList}>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm">
                      <MessageSquareIcon className="h-4 w-4" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 p-0">
                    <ChatList 
                      chats={activeChats}
                      selectedChatId={selectedChat.id}
                      onChatSelect={handleChatSelect}
                    />
                  </SheetContent>
                </Sheet>
                <Sheet open={showUserPanel} onOpenChange={setShowUserPanel}>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm">
                      <UsersIcon className="h-4 w-4" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-80 p-0">
                    <UserInfoPanel userInfo={userInfo} />
                  </SheetContent>
                </Sheet>
              </div>
            )}
          </div>
        </header>
        <div className="flex flex-1 overflow-hidden">
          {!isMobile && (
            <div className="w-80 border-r bg-white">
              <ChatList 
                chats={activeChats}
                selectedChatId={selectedChat.id}
                onChatSelect={handleChatSelect}
              />
            </div>
          )}
          <div className="flex-1 flex flex-col">
            <ChatWindow 
              chatId={selectedChat.id}
              userName={selectedChat.user.name}
              userEmail={selectedChat.user.email}
              userAvatar={selectedChat.user.avatar}
              messages={messages}
              onSendMessage={handleSendMessage}
              onPhoneCall={handlePhoneCall}
              onVideoCall={handleVideoCall}
              onMoreOptions={handleMoreOptions}
            />
          </div>
          {!isMobile && (
            <div className="w-80 border-l bg-white">
              <UserInfoPanel userInfo={userInfo} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}