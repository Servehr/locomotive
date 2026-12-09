import { NextResponse } from 'next/server';
const Url = process.env.URL || 'http://localhost:8000';


export async function POST(request) 
{
  try 
  {
    const { email, password } = await request.json();

    const res = await fetch(`${Url}/api/auth/login`, 
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json()

    if (data.status === 400) 
    {
      return NextResponse.json({ status: data.status, message: data.message || 'Auth failed' });
    }

    // 2. Set Token in a secure HTTP-Only Cookie
    const response = NextResponse.json({ status: data.status, message: data.message, user: data.data });

    const expirity = 60 * 60 * 24 * 400;
    // 60 * 60 * 24 * 7, // 1 week
    
    response.cookies.set({
      name: 'autohubmachinery',
      value: data.data.user.token,
      httpOnly: true, // Prevents client-side JS from reading it
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: expirity
    });
    
    return response;
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
