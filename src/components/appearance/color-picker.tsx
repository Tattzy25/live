import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { PaletteIcon } from "lucide-react"

const colorOptions = [
  { name: "Blue", value: "#3b82f6", bg: "bg-blue-500" },
  { name: "Green", value: "#10b981", bg: "bg-emerald-500" },
  { name: "Purple", value: "#8b5cf6", bg: "bg-violet-500" },
  { name: "Pink", value: "#ec4899", bg: "bg-pink-500" },
  { name: "Orange", value: "#f97316", bg: "bg-orange-500" },
  { name: "Red", value: "#ef4444", bg: "bg-red-500" },
]

export function ColorPicker() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <PaletteIcon className="h-5 w-5" />
          Color Theme
        </CardTitle>
        <CardDescription>
          Choose your brand colors for the chatbot interface
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label>Primary Color</Label>
          <div className="grid grid-cols-6 gap-2">
            {colorOptions.map((color) => (
              <button
                key={color.value}
                className={`w-10 h-10 rounded-lg ${color.bg} border-2 border-transparent hover:border-gray-300 transition-colors`}
                title={color.name}
                onClick={() => console.log(`Selected color: ${color.value}`)}
              />
            ))}
          </div>
        </div>
        
        <div className="space-y-3">
          <Label>Secondary Color</Label>
          <div className="grid grid-cols-6 gap-2">
            {colorOptions.map((color) => (
              <button
                key={`secondary-${color.value}`}
                className={`w-10 h-10 rounded-lg ${color.bg} opacity-60 border-2 border-transparent hover:border-gray-300 transition-colors`}
                title={`${color.name} (Secondary)`}
                onClick={() => console.log(`Selected secondary color: ${color.value}`)}
              />
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label>Accent Color</Label>
          <div className="grid grid-cols-6 gap-2">
            {colorOptions.map((color) => (
              <button
                key={`accent-${color.value}`}
                className={`w-10 h-10 rounded-lg ${color.bg} opacity-80 border-2 border-transparent hover:border-gray-300 transition-colors`}
                title={`${color.name} (Accent)`}
                onClick={() => console.log(`Selected accent color: ${color.value}`)}
              />
            ))}
          </div>
        </div>

        <Button className="w-full">Apply Color Theme</Button>
      </CardContent>
    </Card>
  )
}