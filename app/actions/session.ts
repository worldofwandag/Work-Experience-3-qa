'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { SESSION_COOKIE } from '@/lib/session'

export async function enterDemoAccount() {
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, 'demo', { httpOnly: true, sameSite: 'lax', path: '/' })
  redirect('/hub/plan')
}

export async function logOut() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
  redirect('/')
}
