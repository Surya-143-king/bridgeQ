import { Header } from "@/components/header"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, PlusCircle } from "lucide-react"
import { applications } from "@/lib/data"
import type { Application } from "@/lib/types"

const statusColors: Record<Application['status'], string> = {
  "Active": "#28C76F",
  "In Progress": "#FF9F43",
  "Rejected": "#EA5455",
  "Offered": "#4F9AFF",
}

export default function ApplicationTrackerPage() {
  return (
    <>
      <Header title="My Applications" />
      <div className="p-4 md:p-8">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
                <CardTitle className="font-headline">Application History</CardTitle>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Application
                </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-headline">Company</TableHead>
                  <TableHead className="font-headline">Role</TableHead>
                  <TableHead className="font-headline">Date Applied</TableHead>
                  <TableHead className="font-headline">Status</TableHead>
                  <TableHead className="font-headline text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {applications.map((app) => (
                  <TableRow key={app.id} className="transition-colors hover:bg-muted/50">
                    <TableCell className="font-medium">{app.company}</TableCell>
                    <TableCell>{app.role}</TableCell>
                    <TableCell>{app.dateApplied}</TableCell>
                    <TableCell>
                      <Badge style={{ backgroundColor: statusColors[app.status], color: 'white' }} className="border-none">
                        {app.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
