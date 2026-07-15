import { useState, type FormEvent } from "react";
import { subscribeEmail } from "./subscribeEmail";

const columns = [
  {
    title: "Product",
    links: ["Whitepaper", "Integrations", "Signals", "Research", "Roadmap"],
  },
  {
    title: "Company",
    links: ["Our team", "Our values", "Community"],
  },
  {
    title: "Resources",
    links: ["Downloads", "Documentation", "Contact"],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "loading") return;

    setStatus("loading");
    setMessage("");

    const result = await subscribeEmail(email, "footer-newsletter");
    if (result.ok) {
      setStatus("success");
      setMessage("You’re on the list.");
      setEmail("");
    } else {
      setStatus("error");
      setMessage(result.error);
    }
  }

  return (
    <footer
      className="border-t border-white/10 px-4 pt-12 md:px-8 md:pt-16 lg:px-[156px]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at center, rgba(130,255,147,0.08), transparent 60%), linear-gradient(90deg, #014a1d, #014a1d)",
      }}
    >
      <div className="mx-auto max-w-[1128px]">
        <div className="flex flex-col gap-12 border-b border-white/10 pb-12 lg:flex-row lg:justify-between">
          <div className="flex flex-col justify-between gap-10">
            <a href="/" className="flex items-center gap-3">
              <img src="/assets/logo-footer.svg" alt="" className="size-12" width={54} height={55} />
              <span className="font-heading text-2xl font-medium md:text-[32px]">CryptoTrybe</span>
            </a>
            <div className="flex items-center gap-5">
              <a href="#" aria-label="Discord" className="opacity-80 hover:opacity-100">
                <img src="/assets/icon-discord.svg" alt="" className="h-4 w-5" width={20} height={16} />
              </a>
              <a href="#" aria-label="X / Twitter" className="opacity-80 hover:opacity-100">
                <img src="/assets/icon-twitter.svg" alt="" className="size-5" width={22} height={20} />
              </a>
              <a href="#" aria-label="Telegram" className="opacity-80 hover:opacity-100">
                <img src="/assets/icon-telegram.svg" alt="" className="size-6" width={24} height={24} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:w-[632px]">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="mb-5 text-sm font-medium text-[#f4f0ff]">{col.title}</p>
                <ul className="flex flex-col gap-4">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-[rgba(239,237,253,0.6)] hover:text-white">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 border-b border-white/10 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl font-medium text-gradient-heading md:text-4xl">
              Join our newsletter
            </p>
            <p className="mt-2 text-sm text-[rgba(239,237,253,0.7)]">
              Keep up to date with everything CryptoTrybe
            </p>
          </div>
          {status === "success" ? (
            <p className="w-full max-w-[404px] font-heading text-sm text-brand-bright">{message}</p>
          ) : (
            <form className="flex w-full max-w-[404px] flex-col gap-2" onSubmit={onSubmit}>
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === "loading"}
                  placeholder="Enter your email"
                  className="min-w-0 flex-1 rounded-lg border border-[rgba(243,238,255,0.1)] bg-transparent px-3 py-2.5 text-sm text-white outline-none placeholder:text-[rgba(239,237,253,0.6)] disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="rounded-lg border border-[rgba(243,238,255,0.08)] bg-white/[0.04] px-4 py-2 text-sm text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "loading" ? "…" : "Join"}
                </button>
              </div>
              {status === "error" && message && (
                <p className="text-sm text-red-400">{message}</p>
              )}
            </form>
          )}
        </div>

        <div className="flex flex-col gap-4 py-10 text-sm text-[rgba(239,237,253,0.6)] md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <span>·</span>
            <a href="#" className="hover:text-white">
              Terms of Conditions
            </a>
          </div>
          <p>CryptoTrybe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
