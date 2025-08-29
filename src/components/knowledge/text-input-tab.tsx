import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2Icon, AlertCircleIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function TextInputTab() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const handleSaveKnowledge = async () => {
    if (!title.trim()) {
      setSaveError("Please enter a title for the knowledge");
      return;
    }

    if (!content.trim()) {
      setSaveError("Please enter some content");
      return;
    }

    if (content.trim().length < 10) {
      setSaveError("Content must be at least 10 characters long");
      return;
    }

    setIsSaving(true);
    setSaveError(null);
    
    try {
      // Simulate knowledge saving
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success("Knowledge saved successfully!");
      setTitle("");
      setContent("");
    } catch (error) {
      const errorMessage = "Failed to save knowledge. Please try again.";
      setSaveError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Direct Text Input</CardTitle>
          <CardDescription>
            Add knowledge directly by typing or pasting text
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="knowledge-title">Title</Label>
            <Input
              id="knowledge-title"
              placeholder="Enter a title for this knowledge"
              className="mt-1"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setSaveError(null);
              }}
              disabled={isSaving}
            />
          </div>
          <div>
            <Label htmlFor="knowledge-content">Content</Label>
            <textarea
              id="knowledge-content"
              className="mt-1 w-full min-h-[200px] p-3 border border-input bg-background text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 rounded-md"
              placeholder="Enter your knowledge content here..."
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                setSaveError(null);
              }}
              disabled={isSaving}
            />
          </div>
          {saveError && (
            <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
              <AlertCircleIcon className="h-4 w-4" />
              {saveError}
            </div>
          )}
          <Button 
            onClick={handleSaveKnowledge}
            disabled={isSaving || !title.trim() || !content.trim()}
          >
            {isSaving ? (
              <>
                <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Knowledge"
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}