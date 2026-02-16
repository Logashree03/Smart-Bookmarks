export default function Loading() {
    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-pulse">
            <div className="h-8 w-48 bg-muted rounded" />
            <div className="h-32 w-full bg-muted rounded-lg" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-40 bg-muted rounded-lg" />
                ))}
            </div>
        </div>
    )
}
