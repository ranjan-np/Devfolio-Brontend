import { ArrowDown } from "lucide-react";

function HeroSection({ data }) {
  const fullName = data?.profileInfo?.fullName || "Anonymous User";
  const nameParts = fullName?.trim()?.split(" ")?.filter(Boolean);

  const firstName = nameParts[0] || "";
  const middleName =
    nameParts.length > 2
      ? nameParts.slice(1, nameParts.length - 1).join(" ")
      : "";
  const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : "";
  
  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] flex-col items-center justify-center px-4 text-text-base-light dark:text-text-base-dark"
    >
      <div className="z-10 container mx-auto max-w-4xl text-center">
        <div className="space-y-6">
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            <span> Hi, I'm </span>
            <span className="animate-fade-in-delay-1 text-primary-base-light dark:text-primary-base-dark">{firstName}</span>
            <span className="animate-fade-in-delay-2">{middleName}</span>
            <span className="text-gradient animate-fade-in-delay-3 ml-2">
              {lastName}
            </span>
          </h1>
          {/* <p className="text-muted-foreground max-2-2xl animate-fade-in-delay-3 mx-auto text-lg md:text-xl">
            {data.profileInfo.bio}
          </p> */}
          <div>
            <a href="#projects" className="bg-primary-base-light hover:bg-secondary-base-light text-text-base-dark hover:text-text-base-light dark:bg-primary-base-dark dark:hover:bg-secondary-base-dark dark:text-text-base-dark dark:hover:text-text-base-light py-2 px-4 rounded transition-all duration-200">
              View My Work
            </a>
          </div>
        </div>
      </div>

      <div className="-tanslate-x-1/2 absolute bottom-8 flex transform animate-bounce flex-col items-center">
        <span className="text-muted-foreground mb-2 text-sm select-none">
          Scroll
        </span>
        <ArrowDown className="text-primary h-5 w-5" />
      </div>
    </section>
  );
}

export default HeroSection;
