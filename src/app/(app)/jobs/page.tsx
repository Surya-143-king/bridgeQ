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
import { jobs } from "@/lib/data"
import Link from "next/link"

export default function JobsTrackerPage() {
  return (
    <>
      <Header title="Quantum Job Feed" />
      <div className="p-4 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Latest Opportunities</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-headline hidden md:table-cell">Company</TableHead>
                  <TableHead className="font-headline">Role</TableHead>
                  <TableHead className="font-headline hidden lg:table-cell">Category</TableHead>
                  <TableHead className="font-headline hidden md:table-cell">Level</TableHead>
                  <TableHead className="font-headline hidden lg:table-cell">Location</TableHead>
                  <TableHead className="font-headline text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {jobs.map((job) => (
                  <TableRow key={job.id} className="transition-colors hover:bg-muted/50">
                    <TableCell className="font-medium hidden md:table-cell">{job.company}</TableCell>
                    <TableCell>
                        <div className="font-medium">{job.role}</div>
                        <div className="text-sm text-muted-foreground md:hidden">{job.company} - {job.location}</div>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <Badge variant="outline">{job.category}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Badge variant={job.level === 'Professional' ? 'default' : 'secondary'}>{job.level}</Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">{job.location}</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" asChild>
                        <Link href={job.link} target="_blank">Apply</Link>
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
