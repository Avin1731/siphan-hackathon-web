"use client"

import type { ReactNode } from "react"
import { GoogleOAuthProvider } from "@react-oauth/google"

type GoogleOAuthProviderClientProps = {
  children: ReactNode
}

export function GoogleOAuthProviderClient({
  children,
}: GoogleOAuthProviderClientProps) {
  return (
    <GoogleOAuthProvider
      clientId={
        process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "dummy-client-id"
      }
    >
      {children}
    </GoogleOAuthProvider>
  )
}
