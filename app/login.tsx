'use client'
import Link from "next/link"
import { useRef } from "react"

interface props{
    isPasswordLogin:boolean
}

export const Login = ({isPasswordLogin}:props) =>{
    const emailInputRef = useRef<HTMLInputElement>(null);
    const passwordInputRef = useRef<HTMLInputElement>(null);
    return (
        <form
        onSubmit={(event)=>{
            event.preventDefault()
            if (isPasswordLogin) {
                alert("user want to login with password")
                console.log(emailInputRef.current?.value, passwordInputRef.current?.value);
                
            }else{
                alert("user want to login with magic link")
                console.log(emailInputRef.current?.value, passwordInputRef.current?.value);
            }
        }}
        >
           <article style={{ maxWidth: "480px", margin: "auto" }}>
            <header>Login</header>
            <fieldset>
             <label htmlFor="email">
              Email
              <input
               ref={emailInputRef}
               type="email"
               id="email"
               name="email"
               required />
             </label>
             {isPasswordLogin && (
              <label htmlFor="password">
               Password
               <input
                ref={passwordInputRef}
                type="password"
                id="password"
                name="password"
               />
              </label>
             )}
            </fieldset>
            <p>
             {isPasswordLogin ? (
              <Link
               href={{
                pathname: "/",
                query: { magicLink: "yes" },
               }}
              >
               Go to Magic Link Login
              </Link>
             ) : (
              <Link
               href={{
                pathname: "/",
                query: { magicLink: "no" },
               }}
              >
               Go to Password Login
              </Link>
             )}
            </p>
            <button type="submit">
             Sign in with
             {isPasswordLogin ? " Password" : " Magic Link"}
            </button>
           </article>
          </form>
    )
}