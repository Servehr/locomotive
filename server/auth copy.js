'use server'

import { cookies } from "next/headers"
import { redirect } from "next/navigation"


const API_URL = process.env.NEXT_PUBLIC_API_URL

export async function loginn(formData) {
  const email = formData.get('email')
  const password = formData.get('password')

  const res = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({ email, password }),
  })

  if (!res.ok) {
    const errorData = await res.json()
    return { error: errorData.message || 'Authentication failed' }
  }

  const { token } = await res.json()

  // Save the token securely in an HttpOnly cookie
  const cookieStore = await cookies()
  cookieStore.set('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
  })

  redirect('/dashboard')
}

export async function logoutt() {
  const cookieStore = await cookies()
  const token = cookieStore.get('token')?.value

  if (token) {
    await fetch(`${API_URL}/logout`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
      },
    })
  }

  cookieStore.delete('token')
  redirect('/login')
}
