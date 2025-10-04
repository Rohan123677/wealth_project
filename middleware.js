import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { PrismaClient } from '@/lib/generated/prisma';

const prisma = new PrismaClient();
const isProtectedRoute = createRouteMatcher([
     "/dashboard(.*)",
     "/account(.*)",
     "/transaction(.*)",
     "/questionnaire",
]);


export default clerkMiddleware(async(auth,req)=>{
    const {userId} = await auth();
    if(!userId && isProtectedRoute(req)){
           const {redirectToSignIn} = await auth();
           return redirectToSignIn();
    }

    if (userId && req.nextUrl.pathname.startsWith('/dashboard')) {
      try {
        const dbUser = await prisma.user.findUnique({
          where: { clerkUserId: userId },
          include: { questionnaire: true },
        });

        if (dbUser && !dbUser.questionnaire) {
          return NextResponse.redirect(new URL('/questionnaire', req.url));
        }
      } catch (error) {
        console.error('Error checking questionnaire in middleware:', error);
      }
    }
})

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}
