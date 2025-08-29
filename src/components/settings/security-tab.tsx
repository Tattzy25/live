import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useSettings } from "@/contexts/settings-context"
import { toast } from "sonner"
import { useState } from "react"

function SecurityTab() {
  const { securitySettings, updateSecuritySettings } = useSettings();
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    if (!securitySettings.sessionTimeout) {
      toast.error('Please select a session timeout duration');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success('Security settings saved successfully!');
    } catch (error) {
      toast.error('Failed to save security settings');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Security Settings</CardTitle>
          <CardDescription>
            Configure security and privacy settings for your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Two-Factor Authentication</Label>
              <p className="text-sm text-muted-foreground">
                Add an extra layer of security to your account
              </p>
            </div>
            <Switch 
              checked={securitySettings.twoFactorAuth}
              onCheckedChange={(checked) => updateSecuritySettings({ twoFactorAuth: checked })}
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Login Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Get notified when someone logs into your account
              </p>
            </div>
            <Switch 
              checked={securitySettings.loginNotifications}
              onCheckedChange={(checked) => updateSecuritySettings({ loginNotifications: checked })}
            />
          </div>
          <div className="space-y-2">
            <Label>Session Timeout *</Label>
            <Select 
              value={securitySettings.sessionTimeout}
              onValueChange={(value) => updateSecuritySettings({ sessionTimeout: value })}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select timeout duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15m">15 minutes</SelectItem>
                <SelectItem value="30m">30 minutes</SelectItem>
                <SelectItem value="1h">1 hour</SelectItem>
                <SelectItem value="4h">4 hours</SelectItem>
                <SelectItem value="8h">8 hours</SelectItem>
                <SelectItem value="never">Never</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Data Encryption</Label>
              <p className="text-sm text-muted-foreground">
                Encrypt sensitive data at rest
              </p>
            </div>
            <Switch 
              checked={securitySettings.dataEncryption}
              onCheckedChange={(checked) => updateSecuritySettings({ dataEncryption: checked })}
            />
          </div>
          <Button onClick={handleSave} disabled={isLoading}>
            {isLoading ? 'Saving...' : 'Save Security Settings'}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default SecurityTab