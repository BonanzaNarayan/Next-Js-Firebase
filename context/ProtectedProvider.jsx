'use client'

import { auth } from "@/lib/firebase/client"
import { onAuthStateChanged } from "firebase/auth"
import { Loader } from "lucide-react"
import { useRouter } from "next/navigation"
import { createContext, useEffect, useState } from "react"

const ProtectedContext = createContext(null)

export function ProtectedProvider({ children }) {
    const router = useRouter()
    const [checking, setChecking] = useState(true)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (u) => {
            if (!u) {
                router.replace('/login')
                return
            }
            if (!u.emailVerified) {
                router.replace('/verify-email')
                return
            }
            setChecking(false)
        })

        return () => unsubscribe()
    }, [router])

    if (checking) return <div className="h-screen bg-background flex items-center justify-center">
        <Loader className="animate-spin" size={100}/>
    </div> // or a loading spinner

    return (
        <ProtectedContext.Provider value={{}}>
            {children}
        </ProtectedContext.Provider>
    )
}