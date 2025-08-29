import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset } from "@/components/ui/sidebar";
import { SettingsProvider } from "@/contexts/settings-context";
import { Toaster } from "sonner";
import Hub from "@/pages/Hub";
import LiveChat from "@/pages/LiveChat";
import Analytics from "@/pages/Analytics";
import Knowledge from "@/pages/Knowledge";
import Settings from "@/pages/Settings";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <SettingsProvider>
        <Router>
          <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
              <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                <Routes>
                  <Route path="/" element={<Hub />} />
                  <Route path="/live-chat" element={<LiveChat />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/knowledge" element={<Knowledge />} />
                  <Route path="/settings" element={<Settings />} />
                </Routes>
              </div>
            </SidebarInset>
          </SidebarProvider>
          <Toaster position="top-right" richColors />
        </Router>
      </SettingsProvider>
    </ThemeProvider>
  );
}

export default App;
