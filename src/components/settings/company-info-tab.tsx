import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { useSettings } from "@/contexts/settings-context"
import { toast } from "sonner"
import { useState } from "react"

function CompanyInfoTab() {
  const { companyInfo, updateCompanyInfo } = useSettings();
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    if (!companyInfo.name.trim()) {
      toast.error('Company name is required');
      return;
    }

    if (companyInfo.website && !isValidUrl(companyInfo.website)) {
      toast.error('Please enter a valid website URL');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success('Company information saved successfully!');
    } catch (error) {
      toast.error('Failed to save company information');
    } finally {
      setIsLoading(false);
    }
  };

  const isValidUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Company Information</CardTitle>
          <CardDescription>
            Basic information about your company that will be used by the AI chatbot.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="company-name">Company Name *</Label>
              <Input 
                id="company-name" 
                placeholder="Enter company name" 
                value={companyInfo.name}
                onChange={(e) => updateCompanyInfo({ name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="industry">Industry</Label>
              <Select 
                value={companyInfo.industry} 
                onValueChange={(value) => updateCompanyInfo({ industry: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="retail">Retail</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="website">Website URL</Label>
            <Input 
              id="website" 
              placeholder="https://example.com" 
              type="url" 
              value={companyInfo.website}
              onChange={(e) => updateCompanyInfo({ website: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Company Description</Label>
            <Textarea
              id="description"
              placeholder="Brief description of your company and services"
              className="min-h-[100px]"
              value={companyInfo.description}
              onChange={(e) => updateCompanyInfo({ description: e.target.value })}
            />
          </div>
          <Button onClick={handleSave} disabled={isLoading}>
            {isLoading ? 'Saving...' : 'Save Company Information'}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default CompanyInfoTab