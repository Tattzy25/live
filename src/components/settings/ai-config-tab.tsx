import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { useSettings } from "@/contexts/settings-context"
import { toast } from "sonner"
import { useState } from "react"

function AIConfigTab() {
  const { aiConfig, updateAIConfig } = useSettings();
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    if (!aiConfig.model) {
      toast.error('Please select an AI model');
      return;
    }

    if (aiConfig.maxTokens < 1 || aiConfig.maxTokens > 8192) {
      toast.error('Max tokens must be between 1 and 8192');
      return;
    }

    if (!aiConfig.systemPrompt.trim()) {
      toast.error('System prompt is required');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success('AI configuration saved successfully!');
    } catch (error) {
      toast.error('Failed to save AI configuration');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>AI Model Configuration</CardTitle>
          <CardDescription>
            Configure the AI model settings for your chatbot.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="model">AI Model *</Label>
            <Select 
              value={aiConfig.model} 
              onValueChange={(value) => updateAIConfig({ model: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select AI model" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gpt-4">GPT-4</SelectItem>
                <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                <SelectItem value="claude-3">Claude 3</SelectItem>
                <SelectItem value="gemini-pro">Gemini Pro</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="temperature">Temperature: {aiConfig.temperature}</Label>
            <Slider
              id="temperature"
              min={0}
              max={2}
              step={0.1}
              value={[aiConfig.temperature]}
              onValueChange={(value) => updateAIConfig({ temperature: value[0] })}
              className="w-full"
            />
            <p className="text-sm text-muted-foreground">
              Controls randomness: 0 is focused, 2 is creative
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="max-tokens">Max Tokens *</Label>
            <Input 
              id="max-tokens" 
              type="number" 
              placeholder="2048" 
              min="1"
              max="8192"
              value={aiConfig.maxTokens}
              onChange={(e) => updateAIConfig({ maxTokens: parseInt(e.target.value) || 0 })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="system-prompt">System Prompt *</Label>
            <Textarea
              id="system-prompt"
              placeholder="You are a helpful AI assistant for our company..."
              className="min-h-[120px]"
              value={aiConfig.systemPrompt}
              onChange={(e) => updateAIConfig({ systemPrompt: e.target.value })}
            />
          </div>
          <Button onClick={handleSave} disabled={isLoading}>
            {isLoading ? 'Saving...' : 'Save AI Configuration'}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default AIConfigTab