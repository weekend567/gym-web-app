import React, { useState, useEffect } from 'react'
import Button from './Button'
// import { getFitnessQuote } from "../api/getQuote";
// import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth'
import { signOut, getAuth } from 'firebase/auth'
import app from '../firebase.config' // adjust path if needed
import Navbar from './Navbar'

export default function Hero({ handleLogout }) {
    const auth = getAuth(app)
    // const [user, setUser] = useState(null)
    // const [email, setEmail] = useState('')
    // const [password, setPassword] = useState('')
    // const [mode, setMode] = useState('login') // or 'signup'
    // const [error, setError] = useState('')


    // useEffect(() => {
    //     const unsubscribe = onAuthStateChanged(auth, (user) => {
    //         setUser(user)
    //     })
    //     return () => unsubscribe()
    // }, [auth])

    const [quote, setQuote] = useState("");
    const [author, setAuthor] = useState("");

    useEffect(() => {
    fetch("http://localhost:5000/api/fitness-quotes")
        .then(res => res.json())
        .then(data => {
            setQuote(data.quote);
            setAuthor(data.author);
        })
        .catch(err => {
            setQuote("Stay strong!");
            setAuthor("Unknown");
            console.error("Error fetching quote:", err);
        });
}, []);

//     const handleAuth = async (e) => {
//     e.preventDefault()
//     setError('')
//     try {
//         if (mode === 'login') {
//             await signInWithEmailAndPassword(auth, email, password)
//         } else {
//             await createUserWithEmailAndPassword(auth, email, password)
//         }
//     } catch (err) {
//         // Map Firebase error codes to user-friendly messages
//         let message = ""
//         if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password") {
//             message = "Incorrect email or password."
//         } else if (err.code === "auth/email-already-in-use") {
//             message = "This email is already registered."
//         } else if (err.code === "auth/invalid-email") {
//             message = "Please enter a valid email address."
//         } else if (err.code === "auth/weak-password") {
//             message = "Password should be at least 6 characters."
//         } else {
//             message = "Something went wrong. Please try again."
//         }
//         setError(message)
//     }
// }

    // const handleLogout = async () => {
    //     setPassword('')
    //     setEmail('')
    //     await signOut(auth)
    // }

    // if (!user) {
    //     return (
    //         <div className='min-h-screen flex flex-col gap-6 items-center justify-center text-center max-w-[400px] w-full mx-auto p-4'>
    //             <h2 className='text-2xl font-bold mb-2'>{mode === 'login' ? 'Login' : 'Sign Up'}</h2>
    //             <form onSubmit={handleAuth} className='flex flex-col gap-3 w-full'>
    //                 <input
    //                     type="email"
    //                     placeholder="Email"
    //                     value={email}
    //                     onChange={e => setEmail(e.target.value)}
    //                     className='p-2 rounded border'
    //                     required
    //                 />
    //                 <input
    //                     type="password"
    //                     placeholder="Password"
    //                     value={password}
    //                     onChange={e => setPassword(e.target.value)}
    //                     className='p-2 rounded border'
    //                     required
    //                 />
    //                 {error && <div className="text-red-500 text-sm">{error}</div>}
    //                 <Button text={mode === 'login' ? 'Login' : 'Sign Up'} />
    //             </form>
    //             <button
    //                 className='text-blue-400 underline mt-2'
    //                 onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
    //             >
    //                 {mode === 'login' ? "Don't have an account? Sign Up" : "Already have an account? Login"}
    //             </button>
    //         </div>
    //     )
    // }

    return (
        <div id='hero' className='relative min-h-screen flex flex-col gap-10 items-center justify-center text-center max-w-[800px] w-full mx-auto p-4'>
            <Navbar onLogout={handleLogout} />
            {quote && (
                <blockquote className="italic">
                    “{quote}” — <span className="font-semibold">{author}</span>
                </blockquote>
            )}
            <div className='flex flex-col gap-4'>
                <p>IT'S TIME TO GET</p>
                <h1 className='uppercase font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-7xl'>E<span className='text-blue-400'>normous</span></h1>
            </div>
            <p className='text-sm md:text-base font-light'>I hereby acknowledgement that I may become <span className='text-blue-400 font-medium'>unbelievably gym-fit</span> and accept all risks of becoming the local <span className='text-blue-400 font-medium'>mass montrosity</span>, afflicted with severe body dismorphia, unable to fit through doors.</p>
            <Button func={() => {
                window.location.href = '#generate'
            }} text={"Accept & Begin"} />
        </div>
        )
    }