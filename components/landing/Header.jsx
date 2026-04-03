'use client'
import Link from 'next/link'
import React from 'react'
import FlameIcon from '../ui/flame-icon'
import { Button } from '../ui/button'
import { useAuth } from '@/context/AuthProvider'
import { motion } from 'motion/react'
import { ModeToggle } from '../ModeToggle'

function Header() {
    const { user } = useAuth()

    return (
        <motion.header
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="fixed top-0 inset-x-0 z-50 px-6 md:px-10 py-3 bg-background/80 backdrop-blur-md border-b border-border"
        >
            <div className="max-w-6xl mx-auto flex items-center justify-between">

                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-foreground text-background p-1.5 rounded-lg transition-transform group-hover:scale-105">
                        <FlameIcon />
                    </div>
                    <span className="font-semibold text-sm tracking-tight text-foreground">
                        Next Fire
                    </span>
                </Link>

                {/* Actions */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="flex items-center gap-2"
                >
                    {!user ? (
                        <>
                            <Link href="/login">
                                <Button variant="ghost" size="sm">
                                    Sign In
                                </Button>
                            </Link>
                            <Link href="/sign-up">
                                <Button size="sm" className="rounded-full px-4">
                                    Get Started
                                </Button>
                            </Link>
                        </>
                    ) : (
                        <Link href="/dashboard">
                            <Button size="sm" className="rounded-full px-4">
                                Dashboard
                            </Button>
                        </Link>
                    )}
                    <ModeToggle />
                </motion.div>

            </div>
        </motion.header>
    )
}

export default Header