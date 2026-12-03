import { cookies } from 'next/headers'

// Stand-in for real sign-in. Everyone is signed in as the Hollow Oak Yoga owner.
export async function getSession() {
  const cookieStore = await cookies()
  return {
    business: cookieStore.get('calico-business')?.value ?? 'Hollow Oak Yoga',
  }
}
