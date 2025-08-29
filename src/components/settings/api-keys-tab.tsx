import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye, EyeOff } from "lucide-react"
import { useSettings } from "@/contexts/settings-context"
import { toast } from "sonner"
import { useState } from "react"

function APIKeysTab() {
  const { apiKeys, updateAPIKeys } = useSettings();
  const [isLoading, setIsLoading] = useState(false);
  const [showKeys, setShowKeys] = useState({
    openai: false,
    anthropic: false,
    google: false
  });

  const handleSave = async () => {
    // Validate at least one API key is provided
    if (!apiKeys.openai && !apiKeys.anthropic && !apiKeys.google) {
      toast.error('Please provide at least one API key');
      return;
    }

    // Validate API key formats
    if (apiKeys.openai && !apiKeys.openai.startsWith('sk-')) {
      toast.error('OpenAI API key should start with "sk-"');
      return;
    }

    if (apiKeys.anthropic && !apiKeys.anthropic.startsWith('sk-ant-')) {
      toast.error('Anthropic API key should start with "sk-ant-"');
      return;
    }

    if (apiKeys.google && !apiKeys.google.startsWith('AIza')) {
      toast.error('Google AI API key should start with "AIza"');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success('API keys saved successfully!');
    } catch (error) {
      toast.error('Failed to save API keys');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleKeyVisibility = (key: 'openai' | 'anthropic' | 'google') => {
    setShowKeys(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>API Keys</CardTitle>
          <CardDescription>
            Manage your API keys for various services. Keys are encrypted and stored securely.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="openai-key">OpenAI API Key</Label>
            <div className="relative">
              <Input
                id="openai-key"
                type={showKeys.openai ? "text" : "password"}
                placeholder="sk-..."
                className="pr-10"
                value={apiKeys.openai}
                onChange={(e) => updateAPIKeys({ openai: e.target.value })}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => toggleKeyVisibility('openai')}
              >
                {showKeys.openai ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="anthropic-key">Anthropic API Key</Label>
            <div className="relative">
              <Input
                id="anthropic-key"
                type={showKeys.anthropic ? "text" : "password"}
                placeholder="sk-ant-..."
                className="pr-10"
                value={apiKeys.anthropic}
                onChange={(e) => updateAPIKeys({ anthropic: e.target.value })}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => toggleKeyVisibility('anthropic')}
              >
                {showKeys.anthropic ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="google-key">Google AI API Key</Label>
            <div className="relative">
              <Input
                id="google-key"
                type={showKeys.google ? "text" : "password"}
                placeholder="AIza..."
                className="pr-10"
                value={apiKeys.google}
                onChange={(e) => updateAPIKeys({ google: e.target.value })}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => toggleKeyVisibility('google')}
              >
                {showKeys.google ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          <Button onClick={handleSave} disabled={isLoading}>
            {isLoading ? 'Saving...' : 'Save API Keys'}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default APIKeysTab