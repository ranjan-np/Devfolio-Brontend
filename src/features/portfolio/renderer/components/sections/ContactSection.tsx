import {
  Facebook,
  LinkedinIcon,
  LoaderPinwheel,
  Mail,
  MapPin,
  Phone,
  Send,
  TwitterIcon,
  X,
} from "lucide-react";
import { useState } from "react";

function ContactSection({ data }) {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [message, setMessage] = useState();
  const [sendingMessage, setSendingMessage] = useState(false);

  const [emailSent, setEmailSent] = useState();
  const onSubmit = async (event) => {
    setSendingMessage(true);
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "125c53cf-787c-440d-8252-cdf285268ec9");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      setEmailSent(true);
      setName("");
      setEmail("");
      setMessage("");
      setSendingMessage(false);
    }
  };

  return (
    <section id="contact" className="bg-secondary-30 relative px-4 py-24 text-text-base-light dark:text-text-base-dark">
      <div className="container mx-auto max-w-5xl">
        <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl">
          Get In <span className="text-primary">Touch</span>
        </h2>
        <p className="text-muted-foreground max-2-2xl mx-auto mb-12 text-center">
          Need a project done or looking to collaborate? Feel free to reach
          out—I'm always open to new opportunities!
        </p>
        <div className="gap 12 grid grid-cols-1 md:grid-cols-2">
          <div className="space-y-8">
            <h3 className="mb-6 text-2xl font-semibold">Contact Information</h3>
            <div className="justify-center space-y-6">
              <div className="flex cursor-pointer items-start space-x-4">
                <div className="bg-primary/10 rounded-full p-3">
                  <Mail className="text-primary h-6 w-6" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold">Email</h4>
                  <a
                    className="text-muted-foreground hover:text-primary transition-colors"
                    href="mailto:prashants2062@gmail.com"
                  >
                    {data?.contactAndSocialLinks?.email}
                  </a>
                </div>
              </div>

              <div className="flex cursor-pointer items-start space-x-4">
                <div className="bg-primary/10 rounded-full p-3">
                  <MapPin className="text-primary h-6 w-6" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold">Location</h4>
                  <a className="text-muted-foreground hover:text-primary transition-colors">
                    {data?.profileInfo?.location}
                  </a>
                </div>
              </div>
            </div>
            <div className="pt-8">
              <h4 className="mb-4 font-medium">Connect With Me</h4>
              <div className="mb-5 flex justify-center space-x-4">
                <a
                  className="hover:text-primary cursor-pointer transition-colors duration-300"
                  target="_black"
                  href={data?.contactAndSocialLinks?.linkedIn}
                >
                  <LinkedinIcon />
                </a>
                <a
                  target="_black"
                  className="hover:text-primary cursor-pointer transition-colors duration-300"
                  href={data?.contactAndSocialLinks?.twitter}
                >
                  <TwitterIcon />
                </a>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-lg p-8 shadow-xs">
            <h3 className="mb-6 text-2xl font-semibold">Send a Message</h3>
            <form className="space-y-6" onSubmit={onSubmit}>
              <div>
                <label
                  htmlFor="name"
                  className="text-dm mb-2 block font-medium"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="border-input bg-background focus:ring-primary w-full rounded-md border px-4 py-3 focus:ring-2 focus:outline-hidden"
                  placeholder={data?.profileInfo?.fullName}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="text-dm mb-2 block font-medium"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="border-input bg-background focus:ring-primary w-full rounded-md border px-4 py-3 focus:ring-2 focus:outline-hidden"
                  placeholder={data?.contactAndSocialLinks?.email}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="text-dm mb-2 block font-medium"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  className="border-input bg-background focus:ring-primary w-full resize-none rounded-md border px-4 py-3 focus:ring-2 focus:outline-hidden"
                  placeholder="Hello, I'd like to ..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className={`bg-primary-base-light hover:bg-secondary-base-light text-text-base-dark hover:text-text-base-light dark:bg-primary-base-dark dark:hover:bg-secondary-base-dark dark:text-text-base-dark dark:hover:text-text-base-light py-2 px-4 flex w-full cursor-pointer items-center justify-center gap-2 transition-all duration-200 rounded ${
                  sendingMessage
                    ? "bg-primary/30 hover:scale-100 hover:shadow-none"
                    : ""
                }`}
              >
                {sendingMessage ? "Sending" : "Send Message"}
                {sendingMessage ? (
                  <LoaderPinwheel size={20} className="rotatingWheel" />
                ) : (
                  <Send size={16} />
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
      {emailSent ? (
        <div className="animate-fade-in-delay-2 fixed top-0 left-0 z-100 flex h-dvh w-dvw items-center justify-center bg-white/5 opacity-0 transition-all">
          <div className="bg-card border-primary rounded-lg border-2 p-8 shadow-xs">
            <div className="flex flex-col items-center justify-center gap-6">
              <Mail />
              <div>
                <h2>Thank You</h2>
                <p>Your message has been sent!</p>
              </div>
              <button
                className="bg-primary hover:bg-primary/90 cursor-pointer rounded-lg px-6 py-2 text-white transition"
                onClick={() => setEmailSent(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
    </section>
  );
}
export default ContactSection;
