
"use client";

import Link from "next/link";
import React, { useState } from 'react';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

export default function SignUpPage() {
  const supabase = createClientComponentClient();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        // You can add options here if needed, e.g., for email redirect
      }
    });

    if (signUpError) {
      setError(signUpError.message);
    } else {
      // Supabase sends a confirmation email. You might want to redirect
      // to a page that tells the user to check their email.
      router.push("/dashboard"); 
    }
    setIsLoading(false);
  };
  
  return (
    <Card className="mx-auto max-w-sm w-full">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Create your Account</CardTitle>
        <CardDescription>
          Join BridgeQ and start your journey in the quantum & AI industry.
        </CardDescription>
      </CardHeader>
      <CardContent>
          <form onSubmit={handleSignUp} className="space-y-4">
              <div className="space-y-2">
                 <Label htmlFor="email">Email</Label>
                 <Input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                />
              </div>
               <div className="space-y-2">
                 <Label htmlFor="password">Password</Label>
                <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />
               </div>
            
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? <Loader2 className="animate-spin" /> : "Create an account"}
            </Button>
            <Button variant="outline" className="w-full">
              Sign up with Google
            </Button>
          </form>
        <div className="mt-4 text-center text-sm">
          Already have an account?{" "}
          <Link href="/auth/sign-in" className="underline">
            Sign in
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
