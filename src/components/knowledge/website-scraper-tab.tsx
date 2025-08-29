import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { LinkIcon, GlobeIcon, TrashIcon, EditIcon, Loader2Icon, AlertCircleIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Website {
  id: number;
  url: string;
  status: string;
  pages: number;
}

interface WebsiteScraperTabProps {
  websites: Website[];
}

export default function WebsiteScraperTab({ websites }: WebsiteScraperTabProps) {
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);
  const [deletingIds, setDeletingIds] = useState<Set<number>>(new Set());

  const validateUrl = (url: string): boolean => {
    try {
      new URL(url);
      return url.startsWith('http://') || url.startsWith('https://');
    } catch {
      return false;
    }
  };

  const handleAddWebsite = async () => {
    if (!websiteUrl.trim()) {
      setAddError("Please enter a website URL");
      return;
    }

    if (!validateUrl(websiteUrl)) {
      setAddError("Please enter a valid URL (must start with http:// or https://)");
      return;
    }

    setIsAdding(true);
    setAddError(null);
    
    try {
      // Simulate website connection
      await new Promise(resolve => setTimeout(resolve, 3000));
      toast.success("Website connected successfully!");
      setWebsiteUrl("");
    } catch (error) {
      const errorMessage = "Failed to connect website. Please check the URL and try again.";
      setAddError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsAdding(false);
    }
  };

  const handleDeleteWebsite = async (websiteId: number) => {
    setDeletingIds(prev => new Set(prev).add(websiteId));
    
    try {
      // Simulate website deletion
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success("Website disconnected successfully!");
    } catch (error) {
      toast.error("Failed to disconnect website. Please try again.");
    } finally {
      setDeletingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(websiteId);
        return newSet;
      });
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Website Scraper</CardTitle>
          <CardDescription>
            Connect websites to automatically sync content
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="flex-1">
              <Label htmlFor="website-url">Website URL</Label>
              <Input
                id="website-url"
                placeholder="https://example.com"
                className="mt-1"
                value={websiteUrl}
                onChange={(e) => {
                  setWebsiteUrl(e.target.value);
                  setAddError(null);
                }}
                disabled={isAdding}
              />
            </div>
            <div className="flex items-end">
              <Button 
                onClick={handleAddWebsite}
                disabled={isAdding || !websiteUrl.trim()}
                className="w-full sm:w-auto"
              >
                {isAdding ? (
                  <>
                    <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <LinkIcon className="mr-2 h-4 w-4" />
                    Add Website
                  </>
                )}
              </Button>
            </div>
          </div>
          {addError && (
            <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
              <AlertCircleIcon className="h-4 w-4" />
              {addError}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Connected Websites</CardTitle>
          <CardDescription>
            Manage your connected websites
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {websites.map((website) => (
              <div key={website.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <GlobeIcon className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{website.url}</p>
                    <p className="text-sm text-muted-foreground">
                      {website.pages} pages indexed
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={website.status === 'Synced' ? 'default' : 'secondary'}>
                    {website.status}
                  </Badge>
                  <Button variant="ghost" size="sm" disabled={deletingIds.has(website.id)}>
                    <EditIcon className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleDeleteWebsite(website.id)}
                    disabled={deletingIds.has(website.id)}
                  >
                    {deletingIds.has(website.id) ? (
                      <Loader2Icon className="h-4 w-4 animate-spin" />
                    ) : (
                      <TrashIcon className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}