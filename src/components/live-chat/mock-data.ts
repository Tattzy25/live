export const activeChats = [
  {
    id: "1",
    user: {
      name: "Sarah Johnson",
      email: "sarah@example.com",
      avatar: "/avatars/sarah.jpg"
    },
    lastMessage: "Hi, I need help with my order",
    timestamp: "2 min ago",
    status: "active" as const,
    unreadCount: 2
  },
  {
    id: "2",
    user: {
      name: "Mike Chen",
      email: "mike@example.com",
      avatar: "/avatars/mike.jpg"
    },
    lastMessage: "Thank you for your help!",
    timestamp: "5 min ago",
    status: "resolved" as const,
    unreadCount: 0
  },
  {
    id: "3",
    user: {
      name: "Emma Davis",
      email: "emma@example.com",
      avatar: "/avatars/emma.jpg"
    },
    lastMessage: "Is anyone there?",
    timestamp: "10 min ago",
    status: "waiting" as const,
    unreadCount: 3
  }
]

export const messages = [
  {
    id: "1",
    content: "Hi, I need help with my order",
    timestamp: "2:30 PM",
    sender: "user" as const,
    senderName: "Sarah Johnson"
  },
  {
    id: "2",
    content: "Hello Sarah! I'd be happy to help you with your order. Can you please provide me with your order number?",
    timestamp: "2:31 PM",
    sender: "agent" as const,
    senderName: "Support Agent"
  },
  {
    id: "3",
    content: "Sure, it's #12345",
    timestamp: "2:32 PM",
    sender: "user" as const,
    senderName: "Sarah Johnson"
  }
]

export const userInfo = {
  id: "1",
  name: "Sarah Johnson",
  email: "sarah@example.com",
  phone: "+1 (555) 123-4567",
  location: "New York, NY",
  avatar: "/avatars/sarah.jpg",
  joinedAt: "Jan 15, 2024",
  totalChats: 5,
  lastSeen: "2 min ago",
  tags: ["VIP", "Frequent Customer", "Premium Support"],
  notes: "Customer has been very satisfied with our service. Prefers email communication for follow-ups."
}