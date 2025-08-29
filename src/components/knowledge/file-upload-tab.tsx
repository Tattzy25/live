import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UploadIcon, FileTextIcon, TrashIcon, EditIcon, Loader2Icon, AlertCircleIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface UploadedFile {
  id: number;
  name: string;
  size: string;
  type: string;
  status: string;
}

interface FileUploadTabProps {
  uploadedFiles: UploadedFile[];
}

export default function FileUploadTab({ uploadedFiles }: FileUploadTabProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [deletingIds, setDeletingIds] = useState<Set<number>>(new Set());

  const handleFileUpload = async () => {
    setIsUploading(true);
    setUploadError(null);
    
    try {
      // Simulate file upload
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success("Files uploaded successfully!");
    } catch (error) {
      const errorMessage = "Failed to upload files. Please try again.";
      setUploadError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteFile = async (fileId: number) => {
    setDeletingIds(prev => new Set(prev).add(fileId));
    
    try {
      // Simulate file deletion
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success("File deleted successfully!");
    } catch (error) {
      toast.error("Failed to delete file. Please try again.");
    } finally {
      setDeletingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(fileId);
        return newSet;
      });
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Upload Documents</CardTitle>
          <CardDescription>
            Upload PDF, DOCX, TXT files to add to your knowledge base
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
            {isUploading ? (
              <Loader2Icon className="mx-auto h-12 w-12 text-muted-foreground animate-spin" />
            ) : (
              <UploadIcon className="mx-auto h-12 w-12 text-muted-foreground" />
            )}
            <div className="mt-4">
              <Button 
                variant="outline" 
                onClick={handleFileUpload}
                disabled={isUploading}
              >
                {isUploading ? (
                  <>
                    <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  "Choose Files"
                )}
              </Button>
              <p className="mt-2 text-sm text-muted-foreground">
                {isUploading ? "Processing your files..." : "Drag and drop files here, or click to select"}
              </p>
              <p className="text-xs text-muted-foreground">
                Supports PDF, DOCX, TXT (Max 10MB per file)
              </p>
            </div>
          </div>
          {uploadError && (
            <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
              <AlertCircleIcon className="h-4 w-4" />
              {uploadError}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Uploaded Files</CardTitle>
          <CardDescription>
            Manage your uploaded documents
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {uploadedFiles.map((file) => (
              <div key={file.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileTextIcon className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {file.size} • {file.type}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={file.status === 'Processed' ? 'default' : 'secondary'}>
                    {file.status}
                  </Badge>
                  <Button variant="ghost" size="sm" disabled={deletingIds.has(file.id)}>
                    <EditIcon className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleDeleteFile(file.id)}
                    disabled={deletingIds.has(file.id)}
                  >
                    {deletingIds.has(file.id) ? (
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