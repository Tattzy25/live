import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Loader2Icon, AlertCircleIcon, RefreshCwIcon } from "lucide-react"
import { useState, useEffect } from "react"

interface RecentActivityProps {
  className?: string
}

export function RecentActivity({ className }: RecentActivityProps) {
  const [activities, setActivities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const mockActivities = [
    {
      id: 1,
      user: "John Doe",
      avatar: "/avatars/01.png",
      action: "Started a conversation",
      time: "2 minutes ago",
      status: "active"
    },
    {
      id: 2,
      user: "Sarah Wilson",
      avatar: "/avatars/02.png",
      action: "Resolved support ticket",
      time: "5 minutes ago",
      status: "resolved"
    },
    {
      id: 3,
      user: "Mike Johnson",
      avatar: "/avatars/03.png",
      action: "Asked about pricing",
      time: "10 minutes ago",
      status: "waiting"
    },
    {
      id: 4,
      user: "Emily Davis",
      avatar: "/avatars/04.png",
      action: "Completed onboarding",
      time: "15 minutes ago",
      status: "completed"
    },
    {
      id: 5,
      user: "Alex Brown",
      avatar: "/avatars/05.png",
      action: "Requested demo",
      time: "20 minutes ago",
      status: "pending"
    }
  ];

  const fetchActivities = async (isRefresh = false) => {
    if (isRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setError(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate occasional errors
      if (Math.random() < 0.1) {
        throw new Error("Failed to fetch activities");
      }
      
      setActivities(mockActivities);
    } catch (error) {
      setError("Failed to load recent activities. Please try again.");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  const handleRefresh = () => {
    fetchActivities(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500'
      case 'resolved': return 'bg-blue-500'
      case 'waiting': return 'bg-yellow-500'
      case 'completed': return 'bg-purple-500'
      case 'pending': return 'bg-orange-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest user interactions</CardDescription>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRefresh}
            disabled={isLoading || isRefreshing}
          >
            <RefreshCwIcon className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2Icon className="h-6 w-6 animate-spin" />
            <span className="ml-2 text-sm text-muted-foreground">Loading activities...</span>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-8 space-y-3">
            <div className="flex items-center gap-2 text-sm text-red-600">
              <AlertCircleIcon className="h-4 w-4" />
              {error}
            </div>
            <Button variant="outline" size="sm" onClick={handleRefresh}>
              Try Again
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-4">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={activity.avatar} alt={activity.user} />
                  <AvatarFallback>{activity.user.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">{activity.user}</p>
                  <p className="text-sm text-muted-foreground">{activity.action}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className={`${getStatusColor(activity.status)} text-white`}>
                    {activity.status}
                  </Badge>
                  <div className="text-xs text-muted-foreground">{activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}