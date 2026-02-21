"use client"

import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const installSteps = [
  {
    step: 1,
    title: "Download Extension",
    description: "Get the AI Porn Blocker extension from the Chrome Web Store",
  },
  {
    step: 2,
    title: "Install & Enable",
    description: "Click 'Add to Chrome' and confirm the permissions required",
  },
  {
    step: 3,
    title: "Create Account",
    description: "Sign up or log in with your Google account",
  },
  {
    step: 4,
    title: "Configure Settings",
    description: "Customize blocking levels and notification preferences",
  },
  {
    step: 5,
    title: "Start Protecting",
    description: "Your browser is now protected with real-time content filtering",
  },
]

const features = [
  "Real-time content detection with AI",
  "One-click blocking with no slowdown",
  "Parental controls and activity logs",
  "Privacy-first architecture",
  "Works on all major websites",
  "Customizable sensitivity levels",
]

export default function InstallPage() {
  return (
    <main className="mx-auto w-full max-w-6xl min-h-screen bg-slate-950 px-6 py-16 text-slate-50 sm:px-10 lg:px-16">
      <div className="mb-16 text-center">
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Get Started with AI Porn Blocker
        </h1>
        <p className="text-lg text-slate-400">
          5 simple steps to secure your browsing experience
        </p>
      </div>

      <div className="mb-20 space-y-6">
        {installSteps.map((item) => (
          <Card key={item.step} className="border-slate-800 bg-slate-900">
            <CardContent className="flex items-start gap-6 pt-6">
              <div className="flex size-12 flex-shrink-0 items-center justify-center rounded-full bg-slate-800 text-xl font-bold text-slate-50">
                {item.step}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-slate-400">{item.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mb-16">
        <h2 className="mb-8 text-3xl font-bold tracking-tight">What You Get</h2>
        <Card className="border-slate-800 bg-slate-900">
          <CardContent className="grid grid-cols-1 gap-4 pt-6 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <Check className="size-5 flex-shrink-0 text-emerald-500" />
                <span>{feature}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="mb-16">
        <h2 className="mb-8 text-3xl font-bold tracking-tight">System Requirements</h2>
        <Card className="border-slate-800 bg-slate-900">
          <CardHeader>
            <CardTitle>Compatible Browsers</CardTitle>
            <CardDescription className="text-slate-400">
              AI Porn Blocker works on modern browsers with extension support
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Check className="size-4 text-emerald-500" />
                Chrome 90+
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-4 text-emerald-500" />
                Edge 90+
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-4 text-emerald-500" />
                Brave 1.20+
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-4 text-emerald-500" />
                Opera 76+
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-8 text-center">
        <h3 className="mb-4 text-2xl font-bold">Ready to Install?</h3>
        <p className="mb-6 text-slate-400">
          Download the extension from your browser&apos;s web store and start protecting your device today
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button size="lg" className="bg-slate-50 text-slate-950 hover:bg-slate-100">
            Download Extension
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="border-slate-700 text-slate-50 hover:bg-slate-800/50"
          >
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </div>

      <div className="mt-16 rounded-lg border border-slate-800 bg-slate-900 p-8">
        <h3 className="mb-2 text-lg font-semibold">Need Help?</h3>
        <p className="mb-4 text-slate-400">
          If you encounter any issues during installation, visit our support center or contact our team.
        </p>
        <Button variant="link" className="px-0 text-slate-400 hover:text-slate-200">
          View FAQ & Troubleshooting
        </Button>
      </div>
    </main>
  )
}
