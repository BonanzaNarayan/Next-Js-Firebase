'use client'
import LogOutBtn from '@/components/auth/LogOutBtn'
import { ModeToggle } from '@/components/ModeToggle'
import { useAuth } from '@/context/AuthProvider'
import React from 'react'

export default function Home() {
  const { user } = useAuth()
  return (
    <div>
      Dashboard <LogOutBtn />

      <h1>{user?.displayName}</h1>
      <ModeToggle />
    </div>
  )
}