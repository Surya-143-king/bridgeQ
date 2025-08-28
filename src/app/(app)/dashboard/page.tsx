'use client'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  TrendingUp,
  Briefcase,
  FileText,
  Award,
} from "lucide-react"

import { analytics, trendingSkills, applicationStatusBreakdown } from "@/lib/data"
import { BarChart, PieChart } from "lucide-react"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart as RechartsBarChart, Pie, PieChart as RechartsPieChart, ResponsiveContainer, Cell, Tooltip } from 'recharts'
import { Header } from "@/components/header"

const chartConfig = {
  views: {
    label: "Page Views",
  },
  value: {
    label: "Value",
    color: "hsl(var(--chart-1))",
  },
  skill: {
    label: "Skill",
  },
} satisfies React.ComponentProps<typeof ChartContainer>['config']

const pieChartConfig = {
  value: {
    label: 'Applications',
  },
  active: {
    label: 'Active',
    color: 'hsl(142.1, 76.2%, 41.2%)', // Green
  },
  'in-progress': {
    label: 'In Progress',
    color: 'hsl(24.6, 95%, 53.1%)', // Yellow
  },
  rejected: {
    label: 'Rejected',
    color: 'hsl(0, 72.2%, 50.6%)', // Red
  },
  offered: {
    label: 'Offered',
    color: 'hsl(217, 100%, 65%)', // Blue
  },
} satisfies React.ComponentProps<typeof ChartContainer>['config']

const statusColors: { [key: string]: string } = {
  'Active': '#28C76F',
  'In Progress': '#FF9F43',
  'Rejected': '#EA5455',
  'Offered': '#4F9AFF',
};

export default function Dashboard() {
  return (
    <>
      <Header title="Dashboard" />
      <div className="p-4 md:p-8 space-y-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics.totalApplications}</div>
              <p className="text-xs text-muted-foreground">+20.1% from last month</p>
            </CardContent>
          </Card>
          <Card className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Interviews</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics.interviews}</div>
              <p className="text-xs text-muted-foreground">+18.1% from last month</p>
            </CardContent>
          </Card>
          <Card className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Offers</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics.offers}</div>
              <p className="text-xs text-muted-foreground">+19% from last month</p>
            </CardContent>
          </Card>
          <Card className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Offer Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics.offerRate}%</div>
              <p className="text-xs text-muted-foreground">+2% from last month</p>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <Card className="transition-all duration-300 hover:shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <BarChart className="h-5 w-5" />
                Trending Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                 <RechartsBarChart accessibilityLayer data={trendingSkills} layout="vertical" margin={{ left: 10 }}>
                    <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent indicator="line" />}
                    />
                    <Bar dataKey="value" layout="vertical" fill="var(--color-value)" radius={4} />
                 </RechartsBarChart>
              </ChartContainer>
            </CardContent>
          </Card>
          <Card className="transition-all duration-300 hover:shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <PieChart className="h-5 w-5" />
                Application Status
              </CardTitle>
            </CardHeader>
            <CardContent>
                <ChartContainer config={pieChartConfig} className="h-[300px] w-full">
                    <RechartsPieChart>
                        <Tooltip content={<ChartTooltipContent hideLabel />} />
                        <Pie data={applicationStatusBreakdown} dataKey="value" nameKey="status" innerRadius={60} strokeWidth={5}>
                             {applicationStatusBreakdown.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={statusColors[entry.status]} />
                            ))}
                        </Pie>
                    </RechartsPieChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
