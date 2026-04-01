import { Briefcase, Code, User } from "lucide-react";

function AboutSection({ data }) {
  return (
    <section
      id="about"
      className="text-text-base-light dark:text-text-base-dark relative px-4 py-24"
    >
      <div className="max-2-5xl container mx-auto">
        <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
          About <span className="text-primary">me</span>
        </h2>
        {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"> */}
        <div className="flex items-center justify-center">
          <div className="space-y-6">
            <p className="text-nuted-foreground max-w-2xl text-center">
              {data?.profileInfo?.bio}
            </p>

            <div className="flex flex-col justify-center gap-4 pt-4 sm:flex-row">
              <a
                href="#contact"
                className="bg-primary-base-light hover:bg-secondary-base-light text-text-base-dark hover:text-text-base-light dark:bg-primary-base-dark dark:hover:bg-secondary-base-dark dark:text-text-base-dark dark:hover:text-text-base-light rounded px-4 py-2 text-center duration-200"
              >
                Get in Touch
              </a>
              {/* <a
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 cursor-pointer  "
                href="/Resume.pdf"
                download
                target="_black"
              >
                Download Resume
              </a> */}
            </div>
          </div>

          {/* <div className="grid grid-cols-1 gap-6 ">
            <div className=" gradient-border p-6 card-hover">
              <div className="flex items-center gap-4 ">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Web Development</h4>
                  <p className="text-muted-foreground">
                    Create fast and responsive web application.
                  </p>
                </div>
              </div>
            </div>

            <div className=" gradient-border p-6 card-hover">
              <div className="flex items-start gap-4 ">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">UI/UX Design</h4>
                  <p className="text-muted-foreground">
                    Designing intuitive user interfaces and seamless user
                    experiences.
                  </p>
                </div>
              </div>
            </div>

            <div className=" gradient-border p-6 card-hover">
              <div className="flex items-start gap-4 ">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Project Management</h4>
                  <p className="text-muted-foreground">
                    Building projects from idea to deployment using modern tools
                    and agile practices.
                  </p>
                </div>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
}
export default AboutSection;
