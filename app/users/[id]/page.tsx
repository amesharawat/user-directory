import Link from "next/link";
import type { User } from "@/types/user";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

interface UserDetailsPageProps {
    params: Promise<{ id: string }>;
}

export default async function UserDetailsPage({
    params,
}: UserDetailsPageProps) {
    const { id } = await params;

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch user");
    }

    const user: User = await response.json();

    return (
        <main className="min-h-screen bg-muted/30">
            <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
                <Link
                    href="/"
                    className="mb-6 inline-block text-sm hover:underline"
                >
                    ← Back to users
                </Link>

                <Card className="h-full transition-shadow hover:shadow-md">
                    <CardHeader>
                        <CardTitle>{user.name}</CardTitle>
                        <CardDescription>@{user.username}</CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-3 text-sm">
                        <p>
                            <span className="font-medium">Email:</span> {user.email}
                        </p>

                        <p>
                            <span className="font-medium">Phone:</span> {user.phone}
                        </p>

                        <p>
                            <span className="font-medium">Website:</span> {user.website}
                        </p>

                        <p>
                            <span className="font-medium">Company:</span> {user.company.name}
                        </p>

                        <p>
                            <span className="font-medium">Address:</span>{" "}
                            {user.address.street}, {user.address.suite}, {user.address.city},{" "}
                            {user.address.zipcode}
                        </p>
                    </CardContent>
                </Card>
            </div>
        </main>
    );
}