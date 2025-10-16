import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { GraduationCap, Menu, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const courses = [
    { name: "PMP", path: "/courses/pmp" },
    { name: "CBAP", path: "/courses/cbap" },
    { name: "ITIL", path: "/courses/itil" },
    { name: "RMP", path: "/courses/rmp" },
    { name: "Data Analysis", path: "/courses/data-analysis" },
    { name: "PSM", path: "/courses/psm" },
    { name: "MS Project", path: "/courses/ms-project" },
    { name: "Primavera P6", path: "/courses/primavera" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-2 py-1">
          <GraduationCap className="h-6 w-6 text-primary" />
          <span className="text-xl font-semibold">ASPRO</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" data-testid="button-courses-menu">
                Courses
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              {courses.map((course) => (
                <DropdownMenuItem key={course.path} asChild>
                  <Link href={course.path} className="cursor-pointer" data-testid={`link-course-${course.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {course.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link href="/catalog" data-testid="link-catalog">
            <Button variant="ghost">Course Catalog</Button>
          </Link>
          <Link href="/about" data-testid="link-about">
            <Button variant="ghost">About</Button>
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" size="icon" className="hidden md:flex" data-testid="button-user-menu">
            <User className="h-5 w-5" />
          </Button>
          <Button asChild className="hidden md:flex" data-testid="button-get-started">
            <Link href="/dashboard">Get Started</Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-mobile-menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="flex flex-col gap-4 mt-8">
                {courses.map((course) => (
                  <Link key={course.path} href={course.path} data-testid={`link-mobile-${course.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <Button variant="ghost" className="w-full justify-start">
                      {course.name}
                    </Button>
                  </Link>
                ))}
                <Link href="/catalog">
                  <Button variant="ghost" className="w-full justify-start">
                    Course Catalog
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="ghost" className="w-full justify-start">
                    About
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button className="w-full">Get Started</Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
