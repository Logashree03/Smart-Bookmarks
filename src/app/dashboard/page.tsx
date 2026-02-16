import { createClient } from '@/lib/supabase/server'
import { BookmarkList } from '@/components/BookmarkList'
import { CreateBookmark } from '@/components/CreateBookmark'
import { Bookmark } from '@/lib/types'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
    const supabase = await createClient()

    const { data: bookmarks } = await supabase
        .from('bookmarks')
        .select('*')
        .order('created_at', { ascending: false })

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Your Library</h2>
                    <p className="text-muted-foreground">Manage and organize your favorite links.</p>
                </div>
            </div>

            <CreateBookmark />

            <div className="pt-4">
                <BookmarkList initialBookmarks={(bookmarks as Bookmark[]) || []} />
            </div>
        </div>
    )
}
