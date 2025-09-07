'use client'
import React, { useEffect, useState } from 'react'
import HomePage from './components/HomePage'
import { supabase } from './utils/supabase/client';


const Page = () => {
  const [session, setSession] = useState<any>(null);
  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      setSession(data.session); // Store the actual session object
    };
    checkSession();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    })


    return () => { authListener.subscription.unsubscribe() }
  }, [])


  return (
    <>
      <HomePage />
    </>
  )
}

export default Page