"use client";

import { Button } from "@/components/ui/button";

export default function Error({
    reset,
}: {
    reset: () => void;
}) {
    return (
        <main className="min-h-screen bg-muted/30">
            <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center sm:px-6">
                <h1 className="text-3xl font-bold tracking-tight">
                    Something went wrong
                </h1>

                <p className="mt-3 text-sm text-muted-foreground">
                    We could not load the users.
                </p>

                <Button className="mt-6" onClick={() => reset()}>
                    Try again
                </Button>
            </div>
        </main>
    );
}