import { Header } from "@/components/header"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { jobs } from "@/lib/data"

export default function JobsTrackerPage() {
  return (
    <>
      <Header title="Jobs Tracker" />
      <div className="p-4 md:p-8">
        <Card>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-headline">Company</TableHead>
                  <TableHead className="font-headline">Role</TableHead>
                  <TableHead className="font-headline">Location</TableHead>
                  <TableHead className="font-headline">Keywords</TableHead>
                  <TableHead className="font-headline text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {jobs.map((job) => (
                  <TableRow key={job.id} className="transition-colors hover:bg-muted/50">
                    <TableCell className="font-medium">{job.company}</TableCell>
                    <TableCell>{job.role}</TableCell>
                    <TableCell>{job.location}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {job.keywords.map((keyword) => (
                          <Badge key={keyword} variant="secondary">{keyword}</Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm">Apply</Button>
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
