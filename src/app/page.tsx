
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Bot, Briefcase, Users, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const features = [
  {
    icon: <Bot className="w-10 h-10 text-primary" />,
    title: "AI-Powered Matching",
    description:
      "Our intelligent algorithms connect you with the perfect opportunities based on your skills and aspirations.",
  },
  {
    icon: <Briefcase className="w-10 h-10 text-primary" />,
    title: "Exclusive Internships",
    description:
      "Gain access to a curated list of internships and projects from top quantum computing and AI startups.",
  },
  {
    icon: <Users className="w-10 h-10 text-primary" />,
    title: "Collaborative Hub",
    description:
      "Work on real-world projects with innovative companies and build your portfolio.",
  },
  {
    icon: <Zap className="w-10 h-10 text-primary" />,
    title: "Fast-Track Your Career",
    description:
      "Bridge the gap between academia and industry. Get noticed by the companies that matter.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <span className="text-2xl font-bold text-primary-foreground">
                Q
              </span>
            </div>
            <span className="text-xl font-headline font-semibold">
              BridgeQ
            </span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href="#features"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Features
            </Link>
            <Link
              href="#about"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              About
            </Link>
            <Link
              href="#contact"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/auth/sign-in">Sign In</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/sign-up">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative py-20 md:py-32">
          <div
            aria-hidden="true"
            className="absolute inset-0 top-0 h-full w-full bg-background [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]"
          />
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl font-headline font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                The Quantum Leap for Your Career Starts with BridgeQ
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                BridgeQ is the ultimate platform connecting ambitious students with pioneering startups in quantum computing and artificial intelligence. Discover your next big opportunity and bridge the gap between academia and industry.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Button size="lg" asChild>
                  <Link href="/auth/sign-up">Get Started</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#features">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-20 md:py-32 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">
                Why BridgeQ?
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Everything you need to launch your career in the deep tech
                industry, all in one platform.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                      {feature.icon}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="font-headline text-xl">
                      {feature.title}
                    </CardTitle>
                    <p className="mt-2 text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="https://picsum.photos/600/400"
                alt="BridgeQ Team"
                width={600}
                height={400}
                className="rounded-lg shadow-xl"
                data-ai-hint="team collaboration"
              />
            </div>
            <div>
              <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">
                Connecting Innovators with Opportunities
              </h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                BridgeQ was founded by a team of students and researchers passionate about the future of technology. We experienced firsthand the challenge of breaking into the competitive fields of quantum computing and AI. Our mission is to create a direct bridge between bright minds and the groundbreaking companies that need them most.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-secondary">
        <div className="container mx-auto py-12 px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} BridgeQ. All rights reserved.
            </p>
            <div className="flex gap-4 mt-4 md:mt-0">
               <Link
              href="#"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Privacy Policy
            </Link>
             <Link
              href="#"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Terms of Service
            </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
