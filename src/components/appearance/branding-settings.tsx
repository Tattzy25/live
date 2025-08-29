import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { ImageIcon } from "lucide-react"

export function BrandingSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ImageIcon className="h-5 w-5" />
          Branding
        </CardTitle>
        <CardDescription>
          Customize your chatbot's branding and visual identity
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="bot-name">Chatbot Name</Label>
          <Input
            id="bot-name"
            placeholder="Assistant"
            defaultValue="Customer Support Bot"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="welcome-message">Welcome Message</Label>
          <Textarea
            id="welcome-message"
            placeholder="Hello! How can I help you today?"
            defaultValue="Hi there! I'm here to help you with any questions you might have. How can I assist you today?"
            className="min-h-[80px]"
          />
        </div>

        <div className="space-y-4">
          <Label>Logo & Avatar</Label>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
              <ImageIcon className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <Button variant="outline" size="sm">
                Upload Logo
              </Button>
              <p className="text-xs text-muted-foreground">
                Recommended: 64x64px, PNG or SVG
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="show-branding">Show Company Branding</Label>
              <p className="text-sm text-muted-foreground">
                Display your company logo and colors
              </p>
            </div>
            <Switch id="show-branding" defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="powered-by">Show "Powered by" Badge</Label>
              <p className="text-sm text-muted-foreground">
                Display attribution in the chat widget
              </p>
            </div>
            <Switch id="powered-by" />
          </div>
        </div>

        <Button className="w-full">Save Branding Settings</Button>
      </CardContent>
    </Card>
  )
}