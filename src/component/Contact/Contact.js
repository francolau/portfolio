import React, { useContext, useRef, useState } from "react";
import { WindowContext } from "../../context/WindowContext";
import emailjs from "@emailjs/browser";

import MainContainer from "../Container/MainContainer";
import TitleMove from "../TitleMove/TitleMove";

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/francolaurino/",
    external: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/francolau",
    external: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:franco.lau.12@gmail.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <polyline points="3 7 12 13 21 7" />
      </svg>
    ),
  },
  {
    label: "Phone",
    href: "tel:+541149283897",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
];

const Contact = () => {
  const { windowSize } = useContext(WindowContext);
  const form = useRef();
  const subject = useRef();
  const your_email = useRef();
  const message = useRef();
  const [status, setStatus] = useState("idle");

  const sendEmail = (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    emailjs
      .sendForm(
        "service_h4hpya9",
        "template_d0fre0v",
        form.current,
        "KjU3IEVR8u0ADd7Tw"
      )
      .then(
        () => {
          setStatus("sent");
          subject.current.value = "";
          your_email.current.value = "";
          message.current.value = "";
        },
        (error) => {
          console.log(error.text);
          setStatus("error");
        }
      );
  };

  return (
    <MainContainer width={"100%"} height={"700px"} id={"contact"}>
      {windowSize.width < 940 ? null : <TitleMove title={"CONTACT"} />}

      <div
        data-aos="fade-up"
        data-aos-duration="500"
        data-aos-offset="100"
        className="mt-4 w-[80%] extra:w-[92%] pr-44 extra:pr-0 z-10"
      >
        <div className="pt-4 pb-2 px-4 sm:px-1 mx-auto w-full">
          <div className="mb-8 md:text-center">
            <h2 className="text-4xl sm:text-3xl tracking-tight font-extrabold text-white">
              Contact Me
            </h2>
            <p className="mt-2 text-sm text-gray-300 max-w-xl md:mx-auto">
              Have a project, role, or idea in mind? Send a message or reach out
              directly.
            </p>
          </div>

          <div className="grid grid-cols-[1.45fr_0.85fr] md:grid-cols-1 gap-8 md:gap-6 items-start">
            <form
              ref={form}
              action="#"
              onSubmit={sendEmail}
              className="space-y-5 w-full rounded-xl border border-[#0b426e] bg-[#072c4b]/25 p-6 sm:p-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-1 gap-4">
                <div>
                  <label
                    htmlFor="user_name"
                    className="block mb-2 text-sm font-medium text-gray-200"
                  >
                    Your email
                  </label>
                  <input
                    ref={your_email}
                    type="email"
                    name="user_name"
                    id="user_name"
                    className="shadow-sm bg-[#072c4b]/60 border border-[#0b426e] text-white placeholder-gray-400 text-sm rounded-lg focus:border-[#fd0] focus:outline-none block w-full p-2.5"
                    placeholder="name@email.com"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="from_name"
                    className="block mb-2 text-sm font-medium text-gray-200"
                  >
                    Subject
                  </label>
                  <input
                    ref={subject}
                    type="text"
                    id="from_name"
                    name="from_name"
                    className="block p-2.5 w-full text-sm text-white bg-[#072c4b]/60 rounded-lg border border-[#0b426e] placeholder-gray-400 shadow-sm focus:border-[#fd0] focus:outline-none"
                    placeholder="How can I help you?"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block mb-2 text-sm font-medium text-gray-200"
                >
                  Your message
                </label>
                <textarea
                  ref={message}
                  id="message"
                  name="message"
                  rows="5"
                  className="block p-2.5 w-full text-sm text-white bg-[#072c4b]/60 rounded-lg shadow-sm border border-[#0b426e] placeholder-gray-400 focus:border-[#fd0] focus:outline-none"
                  placeholder="What's on your mind?"
                  required
                />
              </div>

              {status === "sent" && (
                <p className="text-sm text-green-400">
                  Message sent! I&apos;ll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-red-400">
                  Something went wrong. Please try again or email me directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="py-3 px-6 text-sm font-semibold text-center text-black rounded-lg bg-[#fd0] bg-opacity-90 w-fit sm:w-full hover:bg-opacity-100 disabled:opacity-60 focus:ring-4 focus:outline-none transition"
              >
                {status === "sending" ? "Sending..." : "Send message"}
              </button>
            </form>

            <div className="flex flex-col justify-between space-y-6 pt-1 md:pt-2">
              <div>
                <p className="font-firamono text-xs uppercase tracking-widest text-[#fd0] mb-4">
                  Direct contact
                </p>

                <div className="space-y-4">
                  <a
                    href="mailto:franco.lau.12@gmail.com"
                    className="flex items-center gap-3 text-sm text-gray-200 hover:text-[#fd0] transition-colors group"
                  >
                    <span className="h-9 w-9 shrink-0 rounded-lg border border-[#0b426e] bg-[#072c4b]/40 flex items-center justify-center text-[#fd0] group-hover:border-[#fd0] transition-colors">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4"
                        aria-hidden="true"
                      >
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <polyline points="3 7 12 13 21 7" />
                      </svg>
                    </span>
                    <span className="break-all">franco.lau.12@gmail.com</span>
                  </a>

                  <a
                    href="tel:+541149283897"
                    className="flex items-center gap-3 text-sm text-gray-200 hover:text-[#fd0] transition-colors group"
                  >
                    <span className="h-9 w-9 shrink-0 rounded-lg border border-[#0b426e] bg-[#072c4b]/40 flex items-center justify-center text-[#fd0] group-hover:border-[#fd0] transition-colors">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4"
                        aria-hidden="true"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <span>+54 (011) 4928-3897</span>
                  </a>

                  <div className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="h-9 w-9 shrink-0 rounded-lg border border-[#0b426e] bg-[#072c4b]/40 flex items-center justify-center text-[#fd0]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4"
                        aria-hidden="true"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </span>
                    <span>Buenos Aires, Argentina</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#0b426e]/60 pt-5">
                <p className="font-firamono text-xs uppercase tracking-widest text-gray-400 mb-3">
                  Find me on
                </p>
                <div className="flex items-center gap-3">
                  {SOCIAL_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      aria-label={item.label}
                      title={item.label}
                      {...(item.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="h-11 w-11 rounded-full border border-[#0b426e] bg-[#072c4b]/40 flex items-center justify-center text-gray-200 hover:text-[#fd0] hover:border-[#fd0] hover:-translate-y-0.5 transition duration-200"
                    >
                      {item.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainContainer>
  );
};

export default Contact;
