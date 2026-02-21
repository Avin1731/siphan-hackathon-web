import { EyeOff, ShieldCheck, ScrollText } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    title: "Real-Time Blur",
    description:
      "Instantly blurs explicit content as it appears to keep browsing safe and distraction-free.",
    icon: EyeOff,
  },
  {
    title: "AI Detection",
    description:
      "Uses AI-powered analysis to identify and block unsafe media before it reaches your screen.",
    icon: ShieldCheck,
  },
  {
    title: "Parental Log",
    description:
      "Track blocked events with a clear activity log so parents can monitor protection status.",
    icon: ScrollText,
  },
]

export function FeatureCards() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10 lg:px-16">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon

          return (
            <Card key={feature.title} className="h-full">
              <CardHeader>
                <div className="mb-2 inline-flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}