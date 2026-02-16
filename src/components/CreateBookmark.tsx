'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function CreateBookmark() {
    const [title, setTitle] = useState('')
    const [url, setUrl] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const router = useRouter()
    const supabase = createClient()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!title || !url) return
        setLoading(true)
        setError(null)

        // Ensure URL has protocol
        let finalUrl = url;
        if (!/^https?:\/\//i.test(finalUrl)) {
            finalUrl = 'https://' + finalUrl;
        }

        const { error: insertError } = await supabase.from('bookmarks').insert({
            title,
            url: finalUrl,
            user_id: (await supabase.auth.getUser()).data.user?.id
        })

        if (insertError) {
            console.error(insertError)
            setError(insertError.message)
        } else {
            setTitle('')
            setUrl('')
            router.refresh()
        }
        setLoading(false)
    }

    return (
        <div className="border rounded-lg p-4 bg-card shadow-sm mb-6">
            <h3 className="font-semibold text-lg mb-4">Add New Bookmark</h3>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 space-y-2">
                    <Input
                        placeholder="Bookmark Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        disabled={loading}
                        required
                        className="bg-background"
                    />
                </div>
                <div className="flex-[2] space-y-2">
                    <Input
                        type="text"
                        placeholder="URL (e.g., example.com)"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        disabled={loading}
                        required
                        className="bg-background"
                    />
                </div>
                <Button disabled={loading} type="submit" className="sm:w-32 self-end sm:self-auto">
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4 mr-2" />}
                    {loading ? 'Adding...' : 'Add'}
                </Button>
            </form>
            {error && <p className="text-destructive text-sm mt-2">{error}</p>}
        </div>
    )
}
