import { NextResponse } from "next/server";

export function middleware(request)
{

  const { pathname } = request.nextUrl
  const token = request.cookies.get('autohubmachinery')

  // if(token && request.nextUrl.pathname === '/login')
  // {
  //   return NextResponse.redirect(new URL('/dashboard', request.url))
  // } 

  // if(token && request.nextUrl.pathname === '/register')
  // {
  //   return NextResponse.redirect(new URL('/dashboard', request.url))
  // } 

  const protectedRoute = ['/dashboard', '/my-listing', '/ads', '/slider', '/message', '/my-profile', '/change-password', '/add-listing']
  if(!protectedRoute.includes(pathname))
  {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  return NextResponse.next()

}

export const config = {
  matcher: 
  [ 
    '/dashboard',
    '/add-listing',
    '/my-profile',
    '/ads',
    '/slider',
    '/message',
    '/change-password',
    '/add-listing',
    // '/login',
    // '/register'
    // '/((?!api|_next/static|_next/image|favicon.ico).*)'
  ],
}