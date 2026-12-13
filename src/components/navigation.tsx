import { Suspense } from "react";
import { SignInButton, SignUpButton, SignOutButton, Show } from "@clerk/nextjs";
import { Button } from "./ui/button";

export const Navigation = () => {
  return (
    <nav className="border-b border-(--foreground)/10">
      <div className="flex container h-16 items-center justify-between px-4 mx-auto">
        <div className="text-xl font-semibold">Doc Assist</div>
        <Suspense
          fallback={
            <div className="flex items-center gap-2">
              <Button variant="ghost" disabled>
                Sign In
              </Button>
              <Button disabled>Sign Up</Button>
            </div>
          }
        >
          <div className="flex items-center gap-2">
            <Show when="signed-out">
              <SignInButton mode="modal">
                <Button variant="ghost">Sign In</Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button>Sign Up</Button>
              </SignUpButton>
            </Show>

            <Show when="signed-in">
              <SignOutButton>
                <Button variant="outline">Sign Out</Button>
              </SignOutButton>
            </Show>
          </div>
        </Suspense>
      </div>
    </nav>
  );
};
