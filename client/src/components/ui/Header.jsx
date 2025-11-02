import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PenSquare, User, LogOut, LayoutDashboard } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useContext } from "react";
import { authorContext } from "../../pages/authorContext.jsx"; // adjust path if needed

export default function Header() {
  const { author, logout } = useContext(authorContext);
  const [, navigate] = useLocation();

  const isLoggedIn = author?.id && author.id !== "None";

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo / Home link */}
        <Link
          href="/"
          className="flex items-center space-x-2 hover-elevate active-elevate-2 rounded-lg px-3 py-2"
          data-testid="link-home"
        >
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
              <PenSquare className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">BlogSpace</span>
          </div>
        </Link>

        {/* Right section */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          {isLoggedIn ? (
            <>
              {/* Write button */}
              <Button onClick={() => navigate("/editor")} data-testid="button-write">
                <PenSquare className="h-4 w-4 mr-2" />
                Write
              </Button>

              {/* User dropdown menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full bg-white" data-testid="button-user-menu">
                    <Avatar className="h-8 w-8">
                      {author?.avatar ? (
                        <AvatarImage src={author.avatar} />
                      ) : (
                        <AvatarFallback>
                          {(author?.user || "NN").slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      )}
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 bg-[hsl(var(--background))] text-[hsl(var(--foreground))] border border-gray-200 dark:border-neutral-700 rounded-md shadow-md">
                  <DropdownMenuItem onClick={() => navigate(`/profile/${author.id}`)} data-testid="menu-profile">
                    <User className="h-4 w-4 mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout} data-testid="menu-logout">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <Button onClick={() => navigate("/auth")} data-testid="button-login">
              Login
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}