'use client'
import React, { useState } from 'react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Loader } from 'lucide-react'
import { toast } from 'sonner'
import { useAuth } from '@/context/AuthProvider'

export default function SignUpForm() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [rePassword, setRePassword] = useState('')
    const { emailAndPasswordAuth, loading } = useAuth()

  const createAccount = async (e) => {
    e.preventDefault()

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()

    if (!trimmedName || !trimmedEmail || !password || !rePassword) {
      return toast.error('All fields are required')
    }
    if (password.length < 8) {
      return toast.error('Password must be at least 8 characters')
    }
    if (password !== rePassword) {
      return toast.error('Passwords do not match')
    }

    await emailAndPasswordAuth(trimmedName, trimmedEmail, password)
  }

  return (
    <form onSubmit={createAccount} className="space-y-5">
      <div className="space-y-1 w-full">
        <Label htmlFor="name">Full Name</Label>
        <Input
          id="name"
          name="name"
          type="text"
          placeholder="John Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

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
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          placeholder="Min. 8 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <div className="space-y-1 w-full">
        <Label htmlFor="re-password">Re-enter Password</Label>
        <Input
          id="re-password"
          name="rePassword"
          type="password"
          placeholder="Repeat password"
          value={rePassword}
          onChange={(e) => setRePassword(e.target.value)}
          required
        />
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? <Loader className="animate-spin" /> : 'Create Account'}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        By creating an account you agree to our{' '}
        <Link href="#terms" className="underline hover:text-foreground transition-colors">
          Terms
        </Link>{' '}
        and{' '}
        <Link href="#privacy" className="underline hover:text-foreground transition-colors">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  )
}