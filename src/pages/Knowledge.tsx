import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import FileUploadTab from "@/components/knowledge/file-upload-tab";
import WebsiteScraperTab from "@/components/knowledge/website-scraper-tab";
import TextInputTab from "@/components/knowledge/text-input-tab";

export default function Knowledge() {
  const [uploadedFiles, setUploadedFiles] = useState([
    { id: 1, name: "Product Manual.pdf", size: "2.4 MB", type: "PDF", status: "Processed" },
    { id: 2, name: "FAQ Document.docx", size: "1.2 MB", type: "DOCX", status: "Processing" },
  ]);

  const [websites, setWebsites] = useState([
    { id: 1, url: "https://company.com/help", status: "Synced", pages: 45 },
    { id: 2, url: "https://docs.company.com", status: "Syncing", pages: 23 },
  ]);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <h1 className="text-lg font-semibold">Knowledge Base</h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
        <div className="space-y-4 sm:space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Knowledge Sources</h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Upload documents and connect websites to train your AI chatbot.
            </p>
          </div>

          <Tabs defaultValue="files" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="files" className="text-xs sm:text-sm">File Upload</TabsTrigger>
              <TabsTrigger value="websites" className="text-xs sm:text-sm">Website Scraper</TabsTrigger>
              <TabsTrigger value="text" className="text-xs sm:text-sm">Direct Text</TabsTrigger>
            </TabsList>

            <TabsContent value="files" className="space-y-4">
              <FileUploadTab uploadedFiles={uploadedFiles} />
            </TabsContent>

            <TabsContent value="websites" className="space-y-4">
              <WebsiteScraperTab websites={websites} />
            </TabsContent>

            <TabsContent value="text" className="space-y-4">
              <TextInputTab />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}