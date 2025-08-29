import { ColorPicker } from "@/components/appearance/color-picker"
import { BrandingSettings } from "@/components/appearance/branding-settings"
import { LayoutSettings } from "@/components/appearance/layout-settings"
import { LivePreview } from "@/components/appearance/live-preview"

export default function Appearance() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Appearance</h1>
        <p className="text-muted-foreground">
          Customize the look and feel of your chatbot
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ColorPicker />
        <BrandingSettings />
        <LayoutSettings />
        <LivePreview />
      </div>
    </div>
  )
}