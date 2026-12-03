import { NextResponse } from "next/server";

export function middleware(request){
    //first get the pathname
    const path = request.nextUrl.pathname;
    const checkPublicPath = path === '/sign-up' || path === '/sign-in';
    // i.e publicPath is basically paths accessible to any and everybody
    const token = request.cookies.get("token")?.value || '';

    if(checkPublicPath && token !== ""){ 
        //i.e if its not empty that means the user has been auth and will redirected to the home page
        return NextResponse.redirect(new URL('/', request.nextUrl))
    }
     if(!checkPublicPath && token === '') {
        return NextResponse.redirect(new URL('/sign-in', request.nextUrl));
     }  
    
}

export const config ={
    matcher : ['/', '/sign-in', '/sign-up']
}