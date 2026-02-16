'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { BookmarkItem } from './BookmarkItem'
import { type Bookmark } from '@/lib/types'

interface BookmarkListProps {
    initialBookmarks: Bookmark[]
}

export function BookmarkList({ initialBookmarks }: BookmarkListProps) {
    const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks)
    const supabase = createClient()

    useEffect(() => {
        setBookmarks(initialBookmarks)
    }, [initialBookmarks])

    useEffect(() => {
        const channel = supabase
            .channel('realtime bookmarks')
            .on('postgres_changes', {
                event: '*',
                schema: 'public',
                table: 'bookmarks'
            }, (payload) => {
                if (payload.eventType === 'INSERT') {
                    setBookmarks((prev) => [payload.new as Bookmark, ...prev])
                } else if (payload.eventType === 'DELETE') {
                    setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id))
                } else if (payload.eventType === 'UPDATE') {
                    setBookmarks((prev) => prev.map((b) => b.id === payload.new.id ? { ...b, ...payload.new } as Bookmark : b))
                }
            })
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [supabase, bookmarks])

    if (bookmarks.length === 0) {
        return (
            <div className="text-center py-12 text-muted-foreground bg-muted/30 rounded-lg border-dashed border-2">
                <p>No bookmarks yet. Add your first one above!</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {bookmarks.map((bookmark) => (
                <BookmarkItem key={bookmark.id} bookmark={bookmark} />
            ))}
        </div>
    )
}
