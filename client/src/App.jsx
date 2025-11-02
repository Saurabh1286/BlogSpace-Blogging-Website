import { Switch, Route } from "wouter"
import { queryClient } from "./lib/queryClient"
import { QueryClientProvider } from "@tanstack/react-query"
import { Toaster } from "@/components/ui/toaster"
import { TooltipProvider } from "@/components/ui/tooltip"
import HomePage from "@/pages/HomePage"
import BlogPostPage from "@/pages/BlogPostPage"
import EditorPage from "@/pages/EditorPage"
import DashboardPage from "@/pages/DashboardPage"
import ProfilePage from "@/pages/ProfilePage"
import AuthPage from "@/pages/AuthPage"
import NotFound from "@/pages/not-found"
import { AuthorProvider } from "./pages/authorContext"


function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/post/:id" component={BlogPostPage} />
      <Route path="/editor" component={EditorPage} />
      <Route path="/dashboard" component={DashboardPage} />
      <Route path="/profile/:userId" component={ProfilePage} />
      <Route path="/auth" component={AuthPage} />
      <Route component={NotFound} />
    </Switch>
  )
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthorProvider>
            <Toaster />
            <Router />  
        </AuthorProvider>
      </TooltipProvider>
    </QueryClientProvider>
  )
}

export default App
