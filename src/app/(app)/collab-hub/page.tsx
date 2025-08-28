import { Header } from "@/components/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { projects } from "@/lib/data"

export default function CollabHubPage() {
  return (
    <>
      <Header title="Collab Hub" />
      <div className="p-4 md:p-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                   <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover"
                    data-ai-hint={project.dataAiHint}
                  />
                </div>
              </CardHeader>
              <div className="flex flex-1 flex-col p-6">
                <CardTitle className="font-headline text-xl mb-2">{project.name}</CardTitle>
                <CardDescription className="flex-1">{project.description}</CardDescription>
                 <p className="text-sm font-medium text-muted-foreground mt-4">by {project.company}</p>
              </div>
              <CardFooter className="p-6 pt-0">
                <Button className="w-full">View Project</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </>
  )
}
