'use client'
import React, { useState } from 'react'
import AuthCard from '../_components/AuthCard'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { AuthLogo } from '../_components/AuthLogo'
import { ForgotPasswordSuccess } from './_components/ForgotPasswordSuccess'
import { Loader } from 'lucide-react'
import { useAuth } from '@/context/AuthProvider'

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('')
    const { forgotPassword, loading, success } = useAuth()

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!email) return
        await forgotPassword(email.trim())
    }

    return (
        <div className="flex items-center justify-center h-screen">
            <AuthCard>
                <AuthLogo />
                <div className="text-center">
                    <h1 className="text-2xl font-semibold text-foreground mb-1">
                        Forgot your password?
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Enter your email and we&apos;ll send you a reset link.
                    </p>
                </div>
                {success ? (
                    <ForgotPasswordSuccess email={email}/>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-3">
                        <div className="space-y-1.5">
                            <Label htmlFor="email">Enter Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="mikehuston@gmail.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? <Loader className="animate-spin" /> : 'Send Email'}
                        </Button>
                    </form>
                )}
            </AuthCard>
        </div>
    )
}