import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, MessageSquare, Settings, BarChart3 } from "lucide-react"
import { useNavigate } from "react-router-dom"

interface QuickActionsProps {
  className?: string
}

export function QuickActions({ className }: QuickActionsProps) {
  const navigate = useNavigate()
  
  const actions = [
    {
      title: "New Knowledge Base",
      description: "Add new content to train your AI",
      icon: Plus,
      action: () => navigate('/knowledge')
    },
    {
      title: "Live Chat",
      description: "Monitor active conversations",
      icon: MessageSquare,
      action: () => navigate('/live-chat')
    },
    {
      title: "Settings",
      description: "Configure your chatbot",
      icon: Settings,
      action: () => navigate('/settings')
    },
    {
      title: "Analytics",
      description: "View performance metrics",
      icon: BarChart3,
      action: () => navigate('/analytics')
    }
  ]

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Frequently used features</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {actions.map((action, index) => {
          const Icon = action.icon
          return (
            <Button
              key={index}
              variant="ghost"
              className="justify-start h-auto p-4"
              onClick={action.action}
            >
              <Icon className="mr-3 h-5 w-5" />
              <div className="text-left">
                <div className="font-medium">{action.title}</div>
                <div className="text-sm text-muted-foreground">{action.description}</div>
              </div>
            </Button>
          )
        })}
      </CardContent>
    </Card>
  )
}