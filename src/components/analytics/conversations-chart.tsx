import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

const chartData = [
  { date: "Jan", conversations: 186 },
  { date: "Feb", conversations: 305 },
  { date: "Mar", conversations: 237 },
  { date: "Apr", conversations: 273 },
  { date: "May", conversations: 209 },
  { date: "Jun", conversations: 214 },
  { date: "Jul", conversations: 287 },
  { date: "Aug", conversations: 324 },
  { date: "Sep", conversations: 298 },
  { date: "Oct", conversations: 356 },
  { date: "Nov", conversations: 412 },
  { date: "Dec", conversations: 389 }
]

const chartConfig = {
  conversations: {
    label: "Conversations",
    color: "hsl(var(--chart-1))",
  },
}

export function ConversationsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Conversations Over Time</CardTitle>
        <CardDescription>
          Monthly conversation volume for the past year
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="fillConversations" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-conversations)"
                    stopOpacity={0.8}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-conversations)"
                    stopOpacity={0.1}
                  />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => `${value}`}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
              />
              <Area
                dataKey="conversations"
                type="natural"
                fill="url(#fillConversations)"
                fillOpacity={0.4}
                stroke="var(--color-conversations)"
                stackId="a"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}