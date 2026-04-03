import { Card, CardContent } from '@/components/ui/card'
import React from 'react'

export default function AuthCard({children}) {
  return (
    <Card className={'w-full max-w-sm flex flex-col m-2'}>
      <CardContent className={'space-y-5'}>
        {children}
      </CardContent>
    </Card>
  )
}
