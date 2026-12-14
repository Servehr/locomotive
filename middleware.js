import { NextResponse } from "next/server";

export function middleware(request)
{

  const { pathname } = request.nextUrl
  const token = request.cookies.get('autohubmachinery')
  
  // if(token !== undefined && request.nextUrl.pathname === '/login')
  // {
  //   console.log("GoTo Dashboard One")
  //   return NextResponse.redirect(new URL('/dashboard', request.url))
  // } 

  // if(token !== undefined && request.nextUrl.pathname === '/register')
  // {
  //   console.log("GoTo Dashboard Two")
  //   return NextResponse.redirect(new URL('/dashboard', request.url))
  // } 

  // const protectedRoute = ['/dashboard', '/my-listing', '/ads', '/slider', '/message', '/my-profile', '/change-password', '/add-listing', '/login']
  // if(token !== undefined && protectedRoute.includes(pathname))
  // {
  //   return NextResponse.redirect(new URL('/login', request.url))
  // }

  // if(token)
  // {
  //   return NextResponse.redirect(new URL('/login', request.url))
  // }

  // return NextResponse.next()

}

// export const config = {
//   matcher: 
//   [ 
//     '/login'
//   ],
// }

// export const config = {
//   matcher: 
//   [ 
//     '/dashboard',
//     '/my-listing',
//     '/add-listing',
//     '/my-profile',
//     '/ads',
//     '/slider',
//     '/message',
//     '/change-password',
//     '/login',
//     '/register'
//   ],
// }


// '/login',
// '/register'
// '/((?!api|_next/static|_next/image|favicon.ico).*)'