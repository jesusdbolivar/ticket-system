import { Login } from "./login"

interface props {
  searchParams:Promise<{ magicLink?: string | string[] }>
}

export default async function LoginPage ({searchParams}:props) {
  const {magicLink} = await searchParams
  
  const wantsMagicLink = magicLink === 'yes'

  return <Login isPasswordLogin={!wantsMagicLink}/>
} 
