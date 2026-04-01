import { ArrowUp } from "lucide-react";

function FooterSection({ data }) {
  return (
    <footer
      id="footer"
      className="bg-surface-2-base-light dark:bg-surface-2-base-dark text-text-base-light dark:text-text-base-dark relative mt-12 flex flex-wrap items-center justify-between px-5 py-10 pt-8"
    >
      <p className="text-muted-foreground text-sm">
        ©{new Date().getFullYear()}
        <span className="text-primary"> {data?.profileInfo?.fullName} </span>, All
        rights reserved
      </p>
      <a
        href="#nav"
        className="bg-primary/10 hover:bg-primary/20 text-primary rounded-full p-2 transition-colors"
      >
        <ArrowUp size={20} className="" />
      </a>
    </footer>
  );
}
export default FooterSection;
