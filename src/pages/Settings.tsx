import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import CompanyInfoTab from "@/components/settings/company-info-tab";
import AiConfigTab from "@/components/settings/ai-config-tab";
import ApiKeysTab from "@/components/settings/api-keys-tab";
import SecurityTab from "@/components/settings/security-tab";
import NotificationsTab from "@/components/settings/notifications-tab";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { useSettings } from "@/contexts/settings-context";
import { Loader2 } from "lucide-react";

export default function Settings() {
  const { saveAllSettings, resetToDefaults, isLoading } = useSettings();

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <h1 className="text-lg font-semibold">Settings</h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
            <p className="text-muted-foreground">
              Configure your chatbot settings and company information.
            </p>
          </div>

          <Tabs defaultValue="company" className="space-y-4">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="company">Company</TabsTrigger>
              <TabsTrigger value="ai">AI Settings</TabsTrigger>
              <TabsTrigger value="api">API Keys</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
            </TabsList>

            <TabsContent value="company" className="space-y-4">
              <CompanyInfoTab />
            </TabsContent>

            <TabsContent value="ai" className="space-y-4">
              <AiConfigTab />
            </TabsContent>

            <TabsContent value="api" className="space-y-4">
              <ApiKeysTab />
            </TabsContent>

            <TabsContent value="security" className="space-y-4">
              <SecurityTab />
            </TabsContent>

            <TabsContent value="notifications" className="space-y-4">
              <NotificationsTab />
            </TabsContent>
          </Tabs>

          <div className="flex gap-2">
            <Button 
              onClick={saveAllSettings} 
              disabled={isLoading}
              className="min-w-[140px]"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save All Changes'
              )}
            </Button>
            <Button 
              variant="outline" 
              onClick={resetToDefaults}
              disabled={isLoading}
            >
              Reset to Defaults
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}