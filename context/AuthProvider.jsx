'use client'
import { onAuthStateChanged } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { auth, githubProvider, googleProvider } from "@/lib/firebase/client"
import { createUserWithEmailAndPassword, reload, sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { createNewUser } from "@/hooks/user/createNewUser";

const AuthContext = createContext(null);

export function AuthProvider({children}){
    const router = useRouter()
    const [user, setUser] = useState()

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, async (u)=>{
            try {
                if(u){
                    setUser(u)
                }
                else{
                    setUser(null)
                }
            } catch (error) {
                console.log("Error loading user: ", error)
            }
        })

        return ()=>unsubscribe()
    },[])

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [success, setSuccess] = useState(false)

    const OAuthHook = async (provider) => {
        setLoading(true)
        try {
            const setprovider = provider == "google" ? googleProvider : githubProvider
            const result = await signInWithPopup(auth, setprovider)
            const user = result.user
            await createNewUser(user, "OAuth", router)
        } catch (error) {
            setError(error?.message)
            console.log("OAuth Signin Error: ", error)
        }
        finally{
            setLoading(false)
        }
    }

    const emailAndPasswordAuth = async (name, email, password) => {
        setLoading(true)
        try {
            const result = await createUserWithEmailAndPassword(auth, email, password)
            const user = result.user
            await updateProfile(user, { displayName: name.trim() });
            await sendEmailVerification(user)
            await createNewUser(user, "email_password", router)
        } catch (error) {
            setError(error?.message)
            console.log("Error creating user with email ad password: ", error)
        }
        finally{
            setLoading(false)
        }
    }
    
    const emailAndPasswordSignIn = async (email, password) => {
        setLoading(true)
        try {
            const result = await signInWithEmailAndPassword(auth, email, password)
            const user = result.user
            await createNewUser(user, "email_password", router)
        } catch (error) {
            setError(error?.message)
            console.log("Error creating user with email and password: ", error)
        }
        finally{
            setLoading(false)
        }
    }

    const forgotPassword = async (email) => {
        setLoading(true)
        try {
            await sendPasswordResetEmail(auth, email)
            setSuccess(true)
            toast.success("Email sent")
        } catch (error) {
            setError(error?.message)
            console.log("Error sending password reset email: ", error)
        }
    }

    const reLoadUser = async () => {
        setLoading(true)
        try {
            await reload(auth.currentUser)
            toast.success("Checking Status..")
        } catch (error) {
            console.log("Error loading")
        }
        finally{
            setLoading(false)
        }
    }

    const resendVerification = async () => {
        setLoading(true)
        try {
            await sendEmailVerification(auth.currentUser)
            toast.success("Verification email resent!!")
        } catch (error) {
            toast.error("Error sending email")
            console.log("Error sending email")
        }
        finally{
            setLoading(false)
        }
    }

    const logOut = async () => {
        try {
            await signOut(auth)
            toast.success("Bye Bye")
        } catch (error) {
            console.log("Signing Out error: ", error)
        }
    }



    return <AuthContext.Provider value={{ user, OAuthHook, emailAndPasswordAuth, resendVerification, emailAndPasswordSignIn, forgotPassword, reLoadUser, logOut, loading, error, success }}>
        {children}
    </AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useUser must be used inside <AuthProvider>. Wrap your layout with it.");
  }
  return context;
}