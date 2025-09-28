"use client"

import { BranchDirectory } from "@/components/locations/branch-directory"

export default function LocationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-4">Our Locations</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Browse FastFlyer branch addresses with contact numbers and operating hours.
          </p>
        </div>
        <BranchDirectory />
      </div>
    </div>
  )
}
