import {
  ArrowRight,
  BookOpen,
  CodeXml,
  GitBranch,
  LayoutDashboard,
  Palette,
  Sun,
  SunMoon,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import FeatureCard from "@/features/landing/components/FeatureCard";
import ReviewCard from "@/features/landing/components/ReviewCard";

function LandingPage() {
  const features = [
    {
      icon: <Palette />,
      title: "Beautiful Portfolio",
      description:
        "Create a stunning personal website with professional templates. No coding required.",
    },
    {
      icon: <BookOpen />,
      title: "Dev Diary",
      description:
        "Document your coding journey with markdown support. Track progress and reflect on your growth.",
    },
    {
      icon: <CodeXml />,
      title: "Code Snippets",
      description:
        "Save and organize your favorite code snippets with syntax highlighting and tagging.",
    },
    {
      icon: <Zap />,
      title: "Lightning Fast",
      description:
        "Built with React.js and optimized for performance. Your portfolio loads instantly.",
    },
    {
      icon: <GitBranch />,
      title: "GitHub Integration",
      description:
        "Showcase your repositories and contributions. Keep your portfolio in sync with your code.",
    },
    {
      icon: <SunMoon />,
      title: "Dark & Light Mode",
      description:
        "Seamless theme switching. Your portfolio looks great in any lighting condition.",
    },
  ];

  const review = [
    {
      title: '"DevFolio helped me land my dream job at a top tech company"',
      description:
        "The portfolio builder made it so easy to showcase my projects. Within weeks, recruiters started reaching out.",
      imgSrc:
        "https://images.unsplash.com/photo-1763136360379-74d691c7cc1e?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "Sarah Chen",
      professionalTitle: "Full Stack Developer",
    },
    {
      title: '"The dev diary feature keeps me accountable to my goals"',
      description:
        "Writing about my projects and learnings has made me a better developer. Plus, potential clients love seeing my journey.",
      imgSrc:
        "https://images.unsplash.com/photo-1763489638919-84c30e4815f9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "Marcus Rodriguez",
      professionalTitle: "Freelance Developer",
    },
  ];

  return (
    <>
      <div className="sticky top-0 border-b border-black/10 bg-white p-5">
        <div className="container mx-auto flex justify-between">
          <div className="flex items-center gap-2">
            <LayoutDashboard
              size={30}
              className="bg-primary-base-light rounded p-1 text-white"
            />
            DevFolio
          </div>
          <div className="hidden items-center gap-2.5 sm:flex">
            {/* <a href="#features">
              <span>Features</span>
            </a> */}
          </div>
          <div className="flex items-center gap-2.5">
            {/* <div><Sun size={20} /></div> */}
            <Link to={"/signin"}>
              <div className="bg-primary-base-light rounded px-2 py-1 text-white">
                Sign In
              </div>
            </Link>
            {/* <Link to={"/signup"}>
              <div className="bg-primary-base-light rounded px-2 py-1 text-white">
                Sign Up
              </div>
            </Link> */}
          </div>
        </div>
      </div>
      {/* layout Container */}
      <div className="container mx-auto">
        {/* Section one */}
        <div className="flex min-h-150 flex-col items-center justify-center">
          <div className="mb-8 rounded-full bg-white px-3 py-1.5">
            Build Your Developer Identity
          </div>
          <div className="mb-6 text-center text-6xl font-bold">
            Your Developer <br /> Portfolio, Reimagined
          </div>
          <p className="mb-6 w-1/3 text-center">
            Create a stunning portfolio, track your coding journey, and showcase
            your projects all in one place. Built for developers, by developers.
          </p>
          <div className="flex gap-5">
            <Link to={"/signup"}>
              <button className="bg-primary-base-light flex gap-2.5 rounded px-4 py-2 font-bold text-white hover:cursor-pointer">
                <span>Starting Building</span>
                <span>
                  <ArrowRight />
                </span>
              </button>
            </Link>
            {/* <button className="rounded px-4 py-2">Watch Demo</button> */}
          </div>
        </div>
        {/* Section two */}
        <div className="mb-30 h-200 min-h-250 border-b border-black/10">
          <div className="h-full">
            {/* <iframe
              className="h-[85%] w-full rounded-2xl border border-black/10"
              src="http://react.dev"
              title="Preview"
              sandbox="allow-same-origin"
            /> */}
            <div className="text-text-base-dark border-primary-base-light/20 shadow-primary-light-100 flex h-[85%] w-full flex-col items-center justify-center gap-5 rounded-2xl border bg-[url(https://images.unsplash.com/photo-1562813733-b31f71025d54?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)] shadow-2xl">
              <span>
                <CodeXml size={100} />
              </span>
              <span className="text-4xl font-bold">
                “Every developer has a story. This is where yours shines.”
              </span>
            </div>
          </div>
        </div>
        {/* Section three */}
        <div id="features" className="border-b border-black/10 pb-30">
          <div className="mb-5 text-center">
            <div className="mb-5 text-5xl font-bold">Everything You Need</div>
            <div className="text-2xl">
              Powerful features designed to help developers shine
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 py-5 sm:grid-cols-2 md:grid-cols-3">
            {<FeatureCard features={features} />}
          </div>
        </div>
        {/* section four */}
        <div className="border-b border-black/10 py-20">
          <div className="mb-5 text-center">
            <div className="mb-5 text-5xl font-bold">Built for Developers</div>
            <div className="text-2xl">
              Join hundreds of developers already building their presence
            </div>
          </div>
          <div className="grid grid-cols-1 gap-10 py-5 sm:grid-cols-2">
            {<ReviewCard review={review} />}
          </div>
        </div>

        {/* section five */}
        <div className="py-20">
          <div className="flex flex-col items-center rounded-xl border border-black/20 py-15">
            <div className="mb-4 text-4xl font-semibold">
              Ready to Build Your Build?
            </div>
            <div className="mb-8 w-1/2 text-center text-2xl">
              Join developers worldwide creating stunning portfolios and
              tracking their coding journey
            </div>
            <div className="mb-4 flex justify-center">
              <Link to={"/signup"}>
                <button className="bg-primary-base-light flex gap-2.5 rounded p-2 text-white hover:cursor-pointer">
                  <span>Get Started For Free</span>
                  <span>
                    <ArrowRight />
                  </span>
                </button>
              </Link>
            </div>
            <div>No credit card required. Start in seconds.</div>
          </div>
        </div>
      </div>
      {/* Footer Section */}
      <div className="border-t border-black/10">
        <div className="container mx-auto">
          <div className="flex items-center gap-20 border-b border-black/20 py-10">
            <div className="flex items-center gap-2">
              <LayoutDashboard
                size={30}
                className="bg-primary-base-light rounded p-1 text-white"
              />
              DevFolio
            </div>
            <div>
              Build your developer portfolio and track your coding journey.
            </div>
          </div>
          <div className="py-5 text-center">
            &copy; DevFolio, All rights reserved
          </div>
        </div>
      </div>
    </>
  );
}
export default LandingPage;
