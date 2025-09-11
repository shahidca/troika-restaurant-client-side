import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword,signInWithPopup,signOut} from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import { auth } from "../Firebase/firebase.Config";
export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState([]);
    const [loding, setLoding] = useState(true);
    const googleProvider = new GoogleAuthProvider()

        useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, currentUser => {
            setUser(currentUser);
            setLoding(false);
            console.log('Current user:', currentUser)
        })
        return () => {
            unSubscribe();
        }
    }, [])

    // sign up a user
    const createUser = (email, password) => {
        setLoding(true);
        return createUserWithEmailAndPassword(auth, email, password);
    }
    // google sign in
    const googleSignIn = () =>{
        setLoding(true)
        return signInWithPopup(auth , googleProvider)
    }
    // sign in a user
    const signInUser = (email, password) => {
        setLoding(true);
        return signInWithEmailAndPassword(auth,email, password);
    }
    // sign out a user
    const LogOut = () => {
        setLoding(true);
        return signOut(auth);
    }

    const authInfo = {
        user,
        loding,
        createUser,
        googleSignIn,
        signInUser,
        LogOut,
    };
    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;