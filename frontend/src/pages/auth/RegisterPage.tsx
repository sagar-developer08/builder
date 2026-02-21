import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { logInfo } from "@/lib/logger";
import { ShieldCheck } from "lucide-react";

export default function RegisterPage() {
  const { register, isKeycloak } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    logInfo("page_view", "Register page viewed");
  }, []);

  const handleKeycloakRegister = () => {
    logInfo("auth_register_submit", "User clicked Sign up with Keycloak");
    register("", "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    logInfo("auth_register_submit", "User submitted registration form");
    setLoading(true);
    const res = await register(email, password, name || undefined);
    setLoading(false);
    if (res.success) {
      toast.success("Account created!");
    } else {
      toast.error(res.msg || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Create an account</h2>
            <p className="text-sm text-muted-foreground mt-2">
              {isKeycloak
                ? "Create an account via Keycloak"
                : "Sign up to start building your sites"}
            </p>
          </div>

          {isKeycloak ? (
            <div className="space-y-4">
              <Button
                type="button"
                className="w-full h-12 text-lg"
                onClick={handleKeycloakRegister}
              >
                <ShieldCheck className="w-5 h-5 mr-2" />
                Sign up with Keycloak
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="text-primary hover:underline font-medium">
                  Sign in
                </Link>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 mt-8">
              <div className="space-y-2">
                <Label htmlFor="name">Name (optional)</Label>
                <Input
                  id="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-12"
                />
              </div>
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
                  placeholder="Min 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="h-12"
                />
              </div>
              <Button type="submit" className="w-full h-12 text-lg" disabled={loading}>
                {loading ? "Creating account..." : "Sign up"}
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="text-primary hover:underline font-medium">
                  Sign in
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
          <h1 className="text-5xl font-bold mb-6">Join the revolution.</h1>
          <p className="text-xl opacity-90">
            Start building your dream website today with our powerful and easy-to-use tools.
          </p>
        </div>
      </div>
    </div>
  );
}
