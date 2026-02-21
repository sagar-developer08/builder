import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { logInfo } from "@/lib/logger";
import { ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const { login, isKeycloak } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    logInfo("page_view", "Login page viewed");
  }, []);

  const handleKeycloakLogin = () => {
    logInfo("auth_login_submit", "User clicked Sign in with Keycloak");
    login("", "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    logInfo("auth_login_submit", "User submitted login form");
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (res.success) {
      toast.success("Welcome back!");
    } else {
      toast.error(res.msg || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Welcome back</h2>
            <p className="text-sm text-muted-foreground mt-2">
              {isKeycloak
                ? "Sign in with your organization account"
                : "Enter your credentials to access your dashboard"}
            </p>
          </div>

          {isKeycloak ? (
            <div className="space-y-4">
              <Button
                type="button"
                className="w-full h-12 text-lg"
                onClick={handleKeycloakLogin}
              >
                <ShieldCheck className="w-5 h-5 mr-2" />
                Sign in with Keycloak
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                You will be redirected to the secure login page.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 mt-8">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-12"
                />
              </div>
              <Button type="submit" className="w-full h-12 text-lg" disabled={loading}>
                {loading ? "Signing in..." : "Sign in"}
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link to="/register" className="text-primary hover:underline font-medium">
                  Sign up
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>

      {/* Right side - Theme background */}
      <div className="hidden lg:flex flex-1 bg-primary items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-primary-foreground/20 mix-blend-multiply" />
        <div className="relative z-10 text-primary-foreground max-w-lg text-center">
          <h1 className="text-5xl font-bold mb-6">Build faster.</h1>
          <p className="text-xl opacity-90">
            Create beautiful, responsive websites in minutes with our intuitive drag-and-drop builder.
          </p>
        </div>
      </div>
    </div>
  );
}
