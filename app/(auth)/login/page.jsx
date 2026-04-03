import React from 'react'
import AuthCard from '../_components/AuthCard'
import { AuthDivider } from '../_components/AuthDivider'
import { OAuthButtons } from '../_components/OAuthButtons'
import { AuthLogo } from '../_components/AuthLogo'
import LogInForm from './_components/LoginForm'

export default function SignUpPage() {
  return (
    <div className='flex items-center justify-center min-h-screen'>
        <AuthCard>
            <AuthLogo />
            
            {/* Heading */}
            <div className="text-center">
                <h1 className="text-2xl font-semibold text-foreground mb-1">
                    Welcome Back 👋
                </h1>
                <p className="text-sm text-muted-foreground">
                    Start building apps fast and simple.
                </p>
            </div>

            <OAuthButtons />

            <AuthDivider />

            <LogInForm />
        </AuthCard>
    </div>
  )
}
