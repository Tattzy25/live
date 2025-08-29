import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useSettings } from "@/contexts/settings-context"
import { toast } from "sonner"
import { useState } from "react"

function NotificationsTab() {
  const { notificationSettings, updateNotificationSettings } = useSettings();
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    // Validate phone number if SMS notifications are enabled
    if (notificationSettings.sms && !notificationSettings.phoneNumber.trim()) {
      toast.error('Phone number is required for SMS notifications');
      return;
    }

    // Basic phone number validation
    if (notificationSettings.phoneNumber && !/^\+?[1-9]\d{1,14}$/.test(notificationSettings.phoneNumber.replace(/[\s\-\(\)]/g, ''))) {
      toast.error('Please enter a valid phone number');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success('Notification settings saved successfully!');
    } catch (error) {
      toast.error('Failed to save notification settings');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Notification Settings</CardTitle>
          <CardDescription>
            Configure how and when you receive notifications.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Email Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Receive notifications via email
              </p>
            </div>
            <Switch 
              checked={notificationSettings.email}
              onCheckedChange={(checked) => updateNotificationSettings({ email: checked })}
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Push Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Receive push notifications in your browser
              </p>
            </div>
            <Switch 
              checked={notificationSettings.push}
              onCheckedChange={(checked) => updateNotificationSettings({ push: checked })}
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>SMS Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Receive notifications via SMS
              </p>
            </div>
            <Switch 
              checked={notificationSettings.sms}
              onCheckedChange={(checked) => updateNotificationSettings({ sms: checked })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number {notificationSettings.sms && '*'}</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+1 (555) 123-4567"
              value={notificationSettings.phoneNumber}
              onChange={(e) => updateNotificationSettings({ phoneNumber: e.target.value })}
              disabled={!notificationSettings.sms}
            />
          </div>
          <Button onClick={handleSave} disabled={isLoading}>
            {isLoading ? 'Saving...' : 'Save Notification Settings'}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default NotificationsTab