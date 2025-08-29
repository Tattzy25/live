import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { EyeIcon, MessageCircleIcon, MinusIcon, XIcon } from "lucide-react"

export function LivePreview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <EyeIcon className="h-5 w-5" />
          Live Preview
        </CardTitle>
        <CardDescription>
          See how your chatbot will appear to visitors
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 rounded-lg p-6 min-h-[400px]">
          {/* Mock website background */}
          <div className="space-y-4 opacity-30">
            <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-1/3"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4/5"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/5"></div>
            </div>
          </div>

          {/* Chat widget preview */}
          <div className="absolute bottom-6 right-6">
            {/* Chat button */}
            <div className="mb-4">
              <Button
                size="lg"
                className="rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-shadow"
              >
                <MessageCircleIcon className="h-6 w-6" />
              </Button>
            </div>

            {/* Chat window */}
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-2xl w-80 h-96 border border-gray-200 dark:border-gray-700">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-primary text-primary-foreground rounded-t-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <MessageCircleIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">Customer Support</h3>
                    <p className="text-xs opacity-90">Online</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-white hover:bg-white/20">
                    <MinusIcon className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-white hover:bg-white/20">
                    <XIcon className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <div className="p-4 space-y-3 h-64 overflow-y-auto">
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageCircleIcon className="h-3 w-3 text-white" />
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-2 max-w-[200px]">
                    <p className="text-sm">Hi there! I'm here to help you with any questions you might have. How can I assist you today?</p>
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <div className="bg-primary text-primary-foreground rounded-lg p-2 max-w-[200px]">
                    <p className="text-sm">Hello! I need help with my order.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageCircleIcon className="h-3 w-3 text-white" />
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-2 max-w-[200px]">
                    <p className="text-sm">I'd be happy to help you with your order! Could you please provide your order number?</p>
                  </div>
                </div>
              </div>

              {/* Input area */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2">
                    <p className="text-sm text-muted-foreground">Type your message...</p>
                  </div>
                  <Button size="sm">
                    Send
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Preview controls */}
          <div className="absolute top-4 left-4">
            <Badge variant="secondary" className="bg-white/90 text-gray-700">
              Preview Mode
            </Badge>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <Button variant="outline" className="flex-1">
            Test Chat
          </Button>
          <Button variant="outline" className="flex-1">
            Mobile Preview
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}