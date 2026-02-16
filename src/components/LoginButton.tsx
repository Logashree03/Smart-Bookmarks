'use client'

import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Chrome } from 'lucide-react'

export function LoginButton() {
    const supabase = createClient()

    const handleLogin = async () => {
        await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${location.origin}/auth/callback`,
            },
        })
    }

    return (
        <Button
            onClick={handleLogin}
            className="gap-2 w-full sm:w-auto"
            size="lg"
        >
            <Chrome className="w-5 h-5" />
            Continue with Google
        </Button>
    )
}
