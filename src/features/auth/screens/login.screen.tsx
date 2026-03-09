import React from 'react'
import LoginForm from '../componant/login/LoginForm'
import LoginHero from '../componant/login/LoginHero'

export default function LoginScreen() {
  return <>
  <main className="py-10">
       <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 p-4">
     <LoginHero />
     <LoginForm />
       </div>
     </main>
  </>
}
