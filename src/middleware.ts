import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// For testing: All routes are public
// To enable auth, uncomment the protected routes below
const isProtectedRoute = createRouteMatcher([
  // "/dashboard(.*)",
  // "/analyze(.*)",
  // "/project(.*)",
  // "/results(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
