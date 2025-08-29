import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { LayoutIcon } from "lucide-react"

export function LayoutSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <LayoutIcon className="h-5 w-5" />
          Layout & Positioning
        </CardTitle>
        <CardDescription>
          Configure how your chatbot appears on your website
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="position">Chat Widget Position</Label>
          <Select defaultValue="bottom-right">
            <SelectTrigger>
              <SelectValue placeholder="Select position" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="bottom-right">Bottom Right</SelectItem>
              <SelectItem value="bottom-left">Bottom Left</SelectItem>
              <SelectItem value="top-right">Top Right</SelectItem>
              <SelectItem value="top-left">Top Left</SelectItem>
              <SelectItem value="center">Center</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="size">Widget Size</Label>
          <Select defaultValue="medium">
            <SelectTrigger>
              <SelectValue placeholder="Select size" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="small">Small (320x400)</SelectItem>
              <SelectItem value="medium">Medium (400x500)</SelectItem>
              <SelectItem value="large">Large (500x600)</SelectItem>
              <SelectItem value="fullscreen">Fullscreen</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <Label>Border Radius: 12px</Label>
          <Slider
            defaultValue={[12]}
            max={24}
            min={0}
            step={2}
            className="w-full"
          />
          <p className="text-sm text-muted-foreground">
            Adjust the roundness of the chat widget corners
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="auto-open">Auto-open Chat</Label>
              <p className="text-sm text-muted-foreground">
                Automatically open chat after page load
              </p>
            </div>
            <Switch id="auto-open" />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="minimize">Allow Minimize</Label>
              <p className="text-sm text-muted-foreground">
                Let users minimize the chat widget
              </p>
            </div>
            <Switch id="minimize" defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="sound">Sound Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Play sound for new messages
              </p>
            </div>
            <Switch id="sound" defaultChecked />
          </div>
        </div>

        <Button className="w-full">Apply Layout Settings</Button>
      </CardContent>
    </Card>
  )
}