'use client'
import React, { useState } from 'react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Loader } from 'lucide-react'
import { toast } from 'sonner'
import { useAuth } from '@/context/AuthProvider'

export default function LogInForm() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const { emailAndPasswordSignIn, loading } = useAuth()

    const handleLogin = async (e) => {
        e.preventDefault()
        if (!email || !password) {
            return toast.error('All fields are required')
        }
        await emailAndPasswordSignIn(email.trim(), password)
    }

    return (
        <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1 w-full">
                <Label htmlFor="email">Email</Label>
                <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="doejohn@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>

            <div className="space-y-1 w-full">
                <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <Link
                        href="/forgot-password"
                        className="text-xs font-medium underline text-muted-foreground"
                    >
                        Forgot Password?
                    </Link>
                </div>
                <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
                {loading ? <Loader className="animate-spin" /> : 'Log In'}
            </Button>

            <p className="text-xs font-medium text-muted-foreground">
                Don&apos;t have an account? Create one{' '}
                <Link href="/sign-up" className="font-bold underline">
                    here
                </Link>
            </p>
        </form>
    )
}