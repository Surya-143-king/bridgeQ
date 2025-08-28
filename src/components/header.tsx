import { SidebarTrigger } from "@/components/ui/sidebar"
import { UserNav } from "@/components/user-nav"

type HeaderProps = {
  title: string;
};

export function Header({ title }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center px-4 md:px-8">
        <div className="flex items-center gap-2 md:hidden">
            <SidebarTrigger />
        </div>
        <div className="flex flex-1 items-center justify-between">
          <h1 className="text-2xl font-headline font-semibold uppercase tracking-wider text-foreground/80">{title}</h1>
          <UserNav />
        </div>
      </div>
    </header>
  );
}
