import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
    return (
        <main className="min-h-screen bg-muted/30">
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">
                        User Directory
                    </h1>

                    <Skeleton className="mt-2 h-4 w-24" />
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div key={index} className="rounded-xl border p-6">
                            <Skeleton className="h-6 w-48" />
                            <Skeleton className="mt-2 h-4 w-24" />
                            <Skeleton className="mt-6 h-4 w-full" />
                            <Skeleton className="mt-2 h-4 w-3/4" />
                            <Skeleton className="mt-2 h-4 w-1/2" />
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}