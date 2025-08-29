import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

const chartData = [
  { week: "Week 1", satisfaction: 4.2, responses: 156 },
  { week: "Week 2", satisfaction: 4.1, responses: 178 },
  { week: "Week 3", satisfaction: 4.3, responses: 203 },
  { week: "Week 4", satisfaction: 4.5, responses: 189 },
  { week: "Week 5", satisfaction: 4.4, responses: 234 },
  { week: "Week 6", satisfaction: 4.6, responses: 267 },
  { week: "Week 7", satisfaction: 4.7, responses: 298 },
  { week: "Week 8", satisfaction: 4.5, responses: 245 }
]

const chartConfig = {
  satisfaction: {
    label: "Satisfaction Score",
    color: "hsl(var(--chart-3))",
  },
}

export function UserSatisfactionChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>User Satisfaction Trend</CardTitle>
        <CardDescription>
          Average satisfaction rating over the past 8 weeks (1-5 scale)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <XAxis
                dataKey="week"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.replace("Week ", "W")}
              />
              <YAxis
                domain={[3.5, 5]}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.toFixed(1)}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent 
                  formatter={(value, name) => [
                    `${value}/5.0`,
                    "Satisfaction"
                  ]}
                />}
              />
              <Line
                dataKey="satisfaction"
                type="monotone"
                stroke="var(--color-satisfaction)"
                strokeWidth={2}
                dot={{
                  fill: "var(--color-satisfaction)",
                  strokeWidth: 2,
                  r: 4
                }}
                activeDot={{
                  r: 6,
                  stroke: "var(--color-satisfaction)",
                  strokeWidth: 2
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}