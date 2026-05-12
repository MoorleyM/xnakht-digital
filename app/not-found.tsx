import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container size="md" className="flex flex-1 flex-col items-center justify-center py-32 text-center">
      <p className="text-sm font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
        404
      </p>
      <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
        Page not found.
      </h1>
      <p className="mt-4 text-pretty text-base text-[hsl(var(--muted-foreground))]">
        The page you&apos;re looking for has moved or never existed.
      </p>
      <div className="mt-8">
        <Button href="/" variant="primary">
          Back to home
        </Button>
      </div>
    </Container>
  );
}
