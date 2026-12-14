import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';


export async function GET() 
{
  const cookieStore = cookies()
  const cookie = cookieStore.get('autohubmachinery')

  try 
  {
    let connect = `${process.env.URL}/api/users/is-user-session-on`
    console.log(connect)
    const res = await fetch(connect, 
    {
      method: 'GET',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'Authorization': `Bearer ${cookie?.value}` },
    });
    const resp = await res.json()
    return NextResponse.json({ status: resp.status, message: resp.message });

  } catch (error) {
      return NextResponse.json({ error: resp.message }, { status: resp.status });
  }
}
