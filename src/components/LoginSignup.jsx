// import { doc, getDoc } from "firebase/firestore";
// import { db } from "../firebase.config";

// // Inside your onAuthStateChanged callback:
// const LoginSignup = () => {
// useEffect(() => {
//   const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
//     setUser(currentUser);

//     if (currentUser) {
//       try {
//         const docRef = doc(db, "workouts", currentUser.uid);
//         const docSnap = await getDoc(docRef);

//         if (docSnap.exists()) {
//           const data = docSnap.data();
//           setMuscles(data.muscles || []);
//           setPoison(data.poison || "");
//           setGoal(data.goal || "");
//           console.log("Workout loaded from Firestore:", data);
//         }
//       } catch (err) {
//         console.error("Error loading workout:", err);
//       }
//     } else {
//       // Clear when logged out
//       setMuscles([]);
//       setPoison("");
//       setGoal("");
//     }

//     setLoading(false);
//   });

//   return () => unsubscribe();
// }, [auth]);
// }

import { useState, useEffect } from "react";

import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth'
import app from '../firebase.config' // adjust path if needed
import Hero from "./Hero";
import Button from "./Button";
import Todo from "./Todo";
import Generator from "./Generator";
import Workout from "./Workout";
import Footer from "./Footer";
import { generateWorkout } from "../utils/functions";

const LoginSignup = () => {
    const auth = getAuth(app)
    const [user, setUser] = useState(null)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [mode, setMode] = useState('login') // or 'signup'
    const [error, setError] = useState('')

    const [loading, setLoading] = useState(true);

      const [workout, setWorkout] = useState(null)
  const [poison, setPoison] = useState('individual')
  const [muscles, setMuscles] = useState([])
  const [goal, setGoal] = useState('strength_power')


  const handleStartOver = () => {
    setWorkout(null)
    window.location.href = '#hero'
  }

  const handleLogout = async () => {
      setPassword('')
      setEmail('')
        await signOut(auth)
    }

  function updateWorkout() {
    if (muscles.length < 1) {
      return
    }
    let newWorkout = generateWorkout({ poison, muscles, goal })
    setWorkout(newWorkout)
    window.location.href = '#workout'
  }


    // useEffect(() => {
    //     const unsubscribe = onAuthStateChanged(auth, (user) => {
    //         setUser(user)
    //         setLoading(false);
    //     })
    //     return () => unsubscribe()
    // }, [auth])

    useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser)

        if (!currentUser) {
            // Clear fields if logged out
            setEmail("")
            setPassword("")
        }

        setLoading(false) 
    })
    return () => unsubscribe()
}, [auth])

    const handleAuth = async (e) => {
        e.preventDefault()
        setError('')
        try {
            if (mode === 'login') {
                await signInWithEmailAndPassword(auth, email, password)
            } else {
                await createUserWithEmailAndPassword(auth, email, password)
            }
            setPassword('')
        } catch (err) {
            // Map Firebase error codes to user-friendly messages
            let message = ""
            if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password") {
                message = "Incorrect email or password."
            } else if (err.code === "auth/email-already-in-use") {
                message = "This email is already registered."
            } else if (err.code === "auth/invalid-email") {
                message = "Please enter a valid email address."
            } else if (err.code === "auth/weak-password") {
                message = "Password should be at least 6 characters."
            } else {
                message = "Something went wrong. Please try again."
            }
            setError(message)
    }
}

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-lg">Loading...</p>
            </div>
        )
    }


    if (!user) {
        return (
                <div className='min-h-screen flex flex-col gap-6 items-center justify-center text-center max-w-[400px] w-full mx-auto p-4'>
                    <h2 className='text-2xl font-bold mb-2'>{mode === 'login' ? 'Login' : 'Sign Up'}</h2>
                    <form onSubmit={handleAuth} className='flex flex-col gap-3 w-full'>
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            className='p-2 rounded border outline-none'
                            autoComplete="off"
                            required
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            className='p-2 rounded border outline-none'
                            autoComplete="new-password"
                            required
                        />
                        {error && <div className="text-red-500 text-sm">{error}</div>}
                        <Button text={mode === 'login' ? 'Login' : 'Sign Up'} />
                    </form>
                    <button
                        className='text-blue-400 underline mt-2'
                        onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                    >
                        {mode === 'login' ? "Don't have an account? Sign Up" : "Already have an account? Login"}
                    </button>
                </div>
            );
    } else {
        return (<>
            <Hero handleLogout={handleLogout}/>
            <Todo />
            <Generator
                    poison={poison}
                    setPoison={setPoison}
                    muscles={muscles}
                    setMuscles={setMuscles}
                    goal={goal}
                    setGoal={setGoal}
                    updateWorkout={updateWorkout}
            />
            {workout && (<Workout workout={workout} />)}

      {workout ? <Button className='start-btn' text={'Finish Workout'} func={handleStartOver} /> : (
        ''
      )}
      <button>&nbsp;</button>

            <Footer />
        </>);
    }
}
export default LoginSignup;