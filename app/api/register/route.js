import { NextResponse } from 'next/server';
const Url = 'http://127.0.0.1:8888';


export async function POST(request) 
{
  try 
  {
    const { userData, urlPath } = await request.json();
    const connect = `http://127.0.0.1:8888${urlPath}`
    console.log(connect)

    const res = await fetch(connect, 
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ userData, urlPath }),
    });

    const data = await res.json()
    console.log(data)

    if (data.status === 400) 
    {
      return NextResponse.json({ status: data.status, message: data.message || 'Auth failed' });
    }

    const response = NextResponse.json({ status: data.status, message: data.message });    
    return response;

  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
