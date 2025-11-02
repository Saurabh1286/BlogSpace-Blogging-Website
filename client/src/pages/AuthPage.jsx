import { useContext, useState } from "react"
import { useLocation } from "wouter"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PenSquare } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import axios from "axios"
import { authorContext } from "./authorContext"

export default function AuthPage() {
  const [, navigate] = useLocation()
  const { toast } = useToast()
  const [loginData, setLoginData] = useState({ username: "", password: "" })
  const [registerData, setRegisterData] = useState({ username: "", password: "", confirmPassword: "", name: "" })
  
  const {API, setLogin, setAuthor, author} = useContext(authorContext);


  const handleLogin = async (e) => {
    e.preventDefault();

    if (!loginData.username || !loginData.password) {
      toast({
        title: "Missing fields",
        description: "Please enter both username and password",
        variant: "destructive",
      });
      return;
    }

    try {
      // Hash the password on the client
      const hashedPassword = await hasher256(loginData.password);

      // Send login request to backend
      const res = await axios.post(`${API}/account/login-account`, {
        user: loginData.username,
        pwd: hashedPassword,
      });

      // Backend should respond with user info
      const user = res.data.account;
      console.log("User: ", user);
      // Update context
      setLogin(true);
      setAuthor(user);
      await setTimeout(console.log("Author: ", author), 2000);
      toast({
        title: "Login successful",
        description: `Welcome back, ${user.pen_name}!`,
      });

      // Navigate to home/dashboard
      navigate("/");
    } catch (err) {
      console.error("Login error:", err);

      const errorMsg =
        err.response?.data?.msg || err.message || "Unknown error";

      toast({
        title: "Login failed",
        description: errorMsg,
        variant: "destructive",
      });
    }
  };

  
  const hasher256 = async (password) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
  };


  const handleRegister = async (e) => {
    e.preventDefault()
    if (registerData.password !== registerData.confirmPassword) {
      toast({
        title: "Passwords don't match",
        description: "Please make sure your passwords match",
        variant: "destructive",
      })
      return
    }
    console.log('Registration attempted:', registerData)
    try{
        const res = await axios.post(`${API}/account/create-account`,{
        pwd: await hasher256(registerData.password),
        user: registerData.username,
        name: registerData.name
      });
      const data = res.data.account;
      console.log("Data: ", data);
      toast({
        title: "Account created",
        description: "Welcome to BlogSpace!",
      })
      setLogin(true);
      setAuthor(data);
    } catch (err) {
      console.error('Registration error:', err);

      const errorMsg = err.response?.data?.err || err.message || "Unknown error";
      toast({
        title: "Error during Account creation",
        description: errorMsg,
      })
      return;
    }
    navigate('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-12 w-12 rounded-md bg-primary flex items-center justify-center">
              <PenSquare className="h-7 w-7 text-primary-foreground" />
            </div>
            <span className="text-3xl font-bold">BlogSpace</span>
          </div>
          <p className="text-muted-foreground">
            Join our community of writers and readers
          </p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 gap-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="register">Register</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <Card>
              <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>
                  Enter your credentials to access your account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-username">Username</Label>
                    <Input
                      id="login-username"
                      placeholder="Enter your username"
                      value={loginData.username}
                      onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                      required
                      data-testid="input-login-username"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password">Password</Label>
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="Enter your password"
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      required
                      data-testid="input-login-password"
                    />
                  </div>
                  <Button type="submit" className="w-full" data-testid="button-login-submit">
                    Login
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="register">
            <Card>
              <CardHeader>
                <CardTitle>Create Account</CardTitle>
                <CardDescription>
                  Sign up to start sharing your stories
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="register-name">Author Name</Label>
                    <Input
                      id="register-name"
                      placeholder="Enter Author Name"
                      value={registerData.name}
                      onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                      required
                      data-testid="input-register-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-username">Username</Label>
                    <Input
                      id="register-username"
                      placeholder="Choose a username"
                      value={registerData.username}
                      onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                      required
                      data-testid="input-register-username"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-password">Password</Label>
                    <Input
                      id="register-password"
                      type="password"
                      placeholder="Create a password"
                      value={registerData.password}
                      onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                      required
                      data-testid="input-register-password"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-confirm-password">Confirm Password</Label>
                    <Input
                      id="register-confirm-password"
                      type="password"
                      placeholder="Confirm your password"
                      value={registerData.confirmPassword}
                      onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                      required
                      data-testid="input-register-confirm-password"
                    />
                  </div>
                  <Button type="submit" className="w-full" data-testid="button-register-submit">
                    Create Account
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
