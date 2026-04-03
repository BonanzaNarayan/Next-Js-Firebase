'use client'
import React from 'react'
import { Button } from '../ui/button'
import LogoutIcon from '../ui/logout-icon'
import { useAuth } from '@/context/AuthProvider'

export default function LogOutBtn() {
    const { logOut } = useAuth()
  return (
    <Button onClick={()=>logOut()}>
        SignOut <LogoutIcon />
    </Button>
  )
}
