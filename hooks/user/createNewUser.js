import { db } from "@/lib/firebase/client"
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore"
import { toast } from "sonner"

export async function createNewUser(user, provider, router) {
    const userDoc = doc(db, 'users', user?.uid)
    try {
        const getUser = await getDoc(userDoc)
        if (getUser.exists()) {
            await updateDoc(userDoc, {
                lastSeen: serverTimestamp()
            })
            toast.success("Welcome back 🎉")
        } else {
            await setDoc(userDoc, {
                uid: user?.uid,
                name: user?.displayName,
                email: user?.email,
                profilePic: user?.photoURL,
                createdAt: serverTimestamp(),
                lastSeen: serverTimestamp()
            })
            toast.success("Account Created 🎉")
        }

        if (provider === "email_password") {
            router.push('/verify-email')
        }
        else{
            router.push('/dashboard')
        }
    } catch (error) {
        console.log("Error creating user: ", error)
    }
}