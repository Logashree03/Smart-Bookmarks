'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Bookmark } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Trash2, Edit2, ExternalLink, Save, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BookmarkItemProps {
    bookmark: Bookmark
}

export function BookmarkItem({ bookmark }: BookmarkItemProps) {
    const [isEditing, setIsEditing] = useState(false)
    const [editedTitle, setEditedTitle] = useState(bookmark.title)
    const [editedUrl, setEditedUrl] = useState(bookmark.url)
    const [loading, setLoading] = useState(false)
    const supabase = createClient()

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this bookmark?')) return
        setLoading(true)
        const { error } = await supabase.from('bookmarks').delete().eq('id', bookmark.id)
        if (error) console.error(error)
        setLoading(false)
    }

    const handleUpdate = async () => {
        if (!editedTitle || !editedUrl) return
        setLoading(true)
        const { error } = await supabase.from('bookmarks').update({ title: editedTitle, url: editedUrl }).eq('id', bookmark.id)
        if (error) {
            console.error(error)
        } else {
            setIsEditing(false)
        }
        setLoading(false)
    }

    return (
        <div className={cn("p-4 rounded-lg bg-card border shadow-sm hover:shadow-md transition-shadow group relative", isEditing && "ring-2 ring-primary/20", loading && "opacity-70 pointer-events-none")}>
            {isEditing ? (
                <div className="space-y-3">
                    <Input
                        value={editedTitle}
                        onChange={(e) => setEditedTitle(e.target.value)}
                        placeholder="Title"
                        className="font-medium"
                    />
                    <Input
                        value={editedUrl}
                        onChange={(e) => setEditedUrl(e.target.value)}
                        placeholder="URL"
                        className="text-sm font-mono"
                    />
                    <div className="flex gap-2 justify-end pt-2">
                        <Button size="sm" variant="ghost" onClick={() => setIsEditing(false)}>
                            <X className="w-4 h-4 mr-1" />
                            Cancel
                        </Button>
                        <Button size="sm" onClick={handleUpdate}>
                            <Save className="w-4 h-4 mr-1" />
                            Save
                        </Button>
                    </div>
                </div>
            ) : (
                <>
                    <div className="flex justify-between items-start gap-2 mb-2">
                        <h4 className="font-semibold text-lg line-clamp-1 break-all" title={bookmark.title}>{bookmark.title}</h4>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => setIsEditing(true)} className="p-1.5 text-muted-foreground hover:text-foreground rounded-md hover:bg-muted transition-colors" title="Edit">
                                <Edit2 className="w-4 h-4" />
                            </button>
                            <button onClick={handleDelete} className="p-1.5 text-muted-foreground hover:text-destructive rounded-md hover:bg-muted transition-colors" title="Delete">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <a
                        href={bookmark.url.startsWith('http') ? bookmark.url : `https://${bookmark.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 break-all group-hover:underline decoration-muted-foreground/50 underline-offset-4"
                    >
                        <span className="truncate">{bookmark.url}</span>
                        <ExternalLink className="w-3 h-3 flex-shrink-0 opacity-50" />
                    </a>
                </>
            )}
        </div>
    )
}
