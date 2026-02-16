import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        redirect("/");
    }

    const handleSignOut = async () => {
        "use server";
        const supabase = await createClient();
        await supabase.auth.signOut();
        redirect("/");
    };

    return (
        <div className="min-h-screen bg-muted/20">
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-14 items-center justify-between">
                    <div className="flex items-center gap-2 font-bold px-4">
                        <span className="text-primary hidden sm:inline-block">Smart Bookmarks</span>
                        <span className="text-primary sm:hidden">SB</span>
                    </div>
                    <div className="flex items-center gap-4 px-4">
                        <span className="text-sm text-muted-foreground hidden sm:inline-block">
                            {user.email}
                        </span>
                        <form action={handleSignOut}>
                            <Button variant="ghost" size="sm" className="gap-2">
                                <LogOut className="h-4 w-4" />
                                <span className="sr-only sm:not-sr-only">Sign out</span>
                            </Button>
                        </form>
                    </div>
                </div>
            </header>
            <main className="container py-6 px-4 md:px-6">{children}</main>
        </div>
    );
}
