'use client'
import React from 'react'
import AuthCard from '../_components/AuthCard'
import { VerifyEmailCard } from './_components/VerifyEmailCard'
import { useAuth } from '@/context/AuthProvider'
import { VerifyEmailSuccess } from './_components/VerifyEmailSuccess'
import { auth } from '@/lib/firebase/client'
import { useRouter } from 'next/navigation'

export default function VerifyPage() {
  const { user } = useAuth()
  const router = useRouter()
  if(!auth.currentUser){
    return router.replace('/login')
  }
  const verified = user?.emailVerified
  return (
    <div className='min-h-screen flex items-center justify-center'>
      <AuthCard>

        {
          verified ?
          <VerifyEmailSuccess />
          :
          <VerifyEmailCard />
        }
      </AuthCard>
    </div>
  )
}
