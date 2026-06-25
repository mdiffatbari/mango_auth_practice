// import React from 'react';
import { AuthContext } from './AuthContext';
import { auth } from '../Firebase/Firebase';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { useEffect, useState } from 'react';

const FirebaseAuthProvider = ({ children }) => {

    const provider = new GoogleAuthProvider();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const createUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const logInUser = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password)
    }

    const googleSignIn = () => {
        return signInWithPopup(auth, provider)
    }

    const signOutUser = () => {
        setLoading(true);
        return signOut(auth)
    }

    /*  onAuthStateChanged(auth, (currentUser) => {
         if(currentUser){
             console.log("user have", currentUser.email)
         }else{
             console.log("not user")
         }
     }) */

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, currentUser => {
            if (currentUser) {
                console.log("current user have", currentUser);
                setUser(currentUser);
            } else {
                setUser(null)
            }
            setLoading(false)
        })
        return () => {
            unsubscribe();
        }
    }, [])

    const userInfo = {
        user,
        loading,
        createUser,
        logInUser,
        signOutUser,
        googleSignIn
    }

    return (
        <AuthContext value={userInfo}>
            {children}
        </AuthContext>
    );
};

export default FirebaseAuthProvider;