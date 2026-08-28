import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingUserDetails() {
    return (
        <main className="min-h-screen bg-muted/30">
            <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
                <Skeleton className="mb-6 h-4 w-28" />

                <div className="rounded-xl border p-6">
                    <Skeleton className="h-6 w-48" />
                    <Skeleton className="mt-2 h-4 w-24" />

                    <div className="mt-6 space-y-3">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-2/3" />
                        <Skeleton className="h-4 w-4/5" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                </div>
            </div>
        </main>
    );
}