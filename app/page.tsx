import { Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <main className="flex w-full max-w-4xl flex-col items-center justify-center px-6 py-16 text-center sm:px-8 md:py-24">
        {/* Logo */}
        <div className="mb-8">
          <Sprout className="h-16 w-16 text-gray-900 sm:h-20 sm:w-20" />
        </div>

        {/* Heading */}
        <h1 className="font-serif text-5xl font-medium text-gray-900 tracking-tight sm:text-6xl md:text-7xl">
          Ampel
        </h1>

        {/* Tagline */}
        <p className="mt-4 text-xl text-gray-600 sm:text-2xl">
          Your AI Company
        </p>

        {/* Description */}
        <div className="mt-8 max-w-2xl space-y-4">
          <p className="text-lg text-gray-600 sm:text-xl">
            AI chat where you own the company. Every user becomes a shareholder in Ampel,
            sharing in the success of the platform they help build.
          </p>
          <p className="text-base text-gray-500 sm:text-lg">
            Join a revolutionary model where artificial intelligence meets collective ownership.
            Chat with advanced AI while earning equity in a company that values your participation.
          </p>
        </div>

        {/* CTA Button */}
        <div className="mt-12">
          <Button
            size="lg"
            className="min-h-[56px] px-8 text-base font-medium bg-[#000000] hover:bg-primary-700 text-white rounded-xl transition-all duration-150 active:scale-[0.98]"
          >
            Get Started
          </Button>
        </div>

        {/* Footer note */}
        <p className="mt-12 text-sm text-gray-500">
          Available on iOS and Android
        </p>
      </main>
    </div>
  );
}
