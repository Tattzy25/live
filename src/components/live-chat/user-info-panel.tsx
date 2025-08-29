import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { UserIcon, MailIcon, PhoneIcon, MapPinIcon, ClockIcon, MessageSquareIcon } from "lucide-react"

interface UserInfo {
  id: string
  name: string
  email: string
  phone?: string
  location?: string
  avatar?: string
  joinedAt: string
  totalChats: number
  lastSeen: string
  tags: string[]
  notes?: string
}

interface UserInfoPanelProps {
  userInfo?: UserInfo
  onAddNote?: (note: string) => void
  onAddTag?: (tag: string) => void
}

export function UserInfoPanel({ userInfo, onAddNote, onAddTag }: UserInfoPanelProps) {
  if (!userInfo) {
    return (
    <Card className="h-full border-0 rounded-none md:border md:rounded-lg" role="complementary" aria-label="User information panel">
      <CardContent className="flex items-center justify-center h-full">
        <div className="text-center text-muted-foreground" role="status" aria-live="polite">
          <UserIcon className="h-12 w-12 mx-auto mb-2" aria-hidden="true" />
          <p className="text-sm">No user selected</p>
        </div>
      </CardContent>
    </Card>
  )
  }

  return (
    <Card className="h-full border-0 rounded-none md:border md:rounded-lg" role="complementary" aria-label={`User information for ${userInfo.name}`}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <UserIcon className="h-5 w-5" aria-hidden="true" />
          User Info
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 max-h-[calc(100vh-8rem)] overflow-y-auto">
        {/* User Avatar and Basic Info */}
        <div className="text-center">
          <Avatar className="h-16 w-16 mx-auto mb-3">
            <AvatarImage src={userInfo.avatar} alt={`${userInfo.name}'s profile picture`} />
            <AvatarFallback className="text-lg">
              {userInfo.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <h3 className="font-semibold text-lg">{userInfo.name}</h3>
          <p className="text-sm text-muted-foreground">{userInfo.email}</p>
        </div>

        <Separator />

        {/* Contact Information */}
        <section className="space-y-3" aria-labelledby="contact-info-heading">
          <h4 id="contact-info-heading" className="font-medium text-sm">Contact Information</h4>
          <div className="space-y-2" role="list">
            <div className="flex items-center gap-2 text-sm" role="listitem">
              <MailIcon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <span className="truncate" aria-label={`Email: ${userInfo.email}`}>{userInfo.email}</span>
            </div>
            {userInfo.phone && (
              <div className="flex items-center gap-2 text-sm" role="listitem">
                <PhoneIcon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <span aria-label={`Phone: ${userInfo.phone}`}>{userInfo.phone}</span>
              </div>
            )}
            {userInfo.location && (
              <div className="flex items-center gap-2 text-sm" role="listitem">
                <MapPinIcon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <span aria-label={`Location: ${userInfo.location}`}>{userInfo.location}</span>
              </div>
            )}
          </div>
        </section>

        <Separator />

        {/* Activity Information */}
        <section className="space-y-3" aria-labelledby="activity-heading">
          <h4 id="activity-heading" className="font-medium text-sm">Activity</h4>
          <div className="space-y-2" role="list">
            <div className="flex items-center gap-2 text-sm" role="listitem">
              <ClockIcon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <span>Joined <time dateTime={userInfo.joinedAt}>{userInfo.joinedAt}</time></span>
            </div>
            <div className="flex items-center gap-2 text-sm" role="listitem">
              <MessageSquareIcon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <span aria-label={`${userInfo.totalChats} total conversations`}>{userInfo.totalChats} total chats</span>
            </div>
            <div className="flex items-center gap-2 text-sm" role="listitem">
              <UserIcon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <span>Last seen <time dateTime={userInfo.lastSeen}>{userInfo.lastSeen}</time></span>
            </div>
          </div>
        </section>

        <Separator />

        {/* Tags */}
        <section className="space-y-3" aria-labelledby="tags-heading">
          <div className="flex items-center justify-between">
            <h4 id="tags-heading" className="font-medium text-sm">Tags</h4>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => onAddTag?.('new-tag')}
              aria-label="Add new tag"
            >
              Add Tag
            </Button>
          </div>
          <div className="flex flex-wrap gap-2" role="list" aria-label="User tags">
            {userInfo.tags.map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs" role="listitem">
                {tag}
              </Badge>
            ))}
          </div>
        </section>

        <Separator />

        {/* Notes */}
        <section className="space-y-3" aria-labelledby="notes-heading">
          <div className="flex items-center justify-between">
            <h4 id="notes-heading" className="font-medium text-sm">Notes</h4>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => onAddNote?.('New note')}
              aria-label="Add new note"
            >
              Add Note
            </Button>
          </div>
          {userInfo.notes ? (
            <p className="text-sm text-muted-foreground bg-muted p-2 rounded" role="note">
              {userInfo.notes}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground italic" role="status">
              No notes added yet
            </p>
          )}
        </section>

        {/* Quick Actions */}
        <section className="space-y-2 pt-2" aria-labelledby="actions-heading">
          <h4 id="actions-heading" className="sr-only">Quick Actions</h4>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full"
            onClick={() => console.log('View chat history for:', userInfo.name)}
            aria-label={`View chat history for ${userInfo.name}`}
          >
            View Chat History
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full"
            onClick={() => console.log('Block user:', userInfo.name)}
            aria-label={`Block user ${userInfo.name}`}
          >
            Block User
          </Button>
        </section>
      </CardContent>
    </Card>
  )
}