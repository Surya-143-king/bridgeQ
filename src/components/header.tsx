
'use client';
import { useRouter } from "next/navigation";
import { SidebarTrigger } from "@/components/ui/sidebar"
import { UserNav } from "@/components/user-nav"
import { Button } from "@/components/ui/button";
import { ArrowLeft, RefreshCw } from "lucide-react";

type HeaderProps = {
  title: string;
};

export function Header({ title }: HeaderProps) {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-10 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center px-4 md:px-8">
        <div className="flex items-center gap-2">
            <div className="md:hidden">
              <SidebarTrigger />
            </div>
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => window.location.reload()} className="h-8 w-8">
                <RefreshCw className="h-5 w-5" />
            </Button>
        </div>
        <div className="flex flex-1 items-center justify-between">
          <h1 className="text-2xl font-headline font-semibold uppercase tracking-wider text-foreground/80 ml-2">{title}</h1>
          <UserNav />
        </div>
      </div>
    </header>
  );
}
