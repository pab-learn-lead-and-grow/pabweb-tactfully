"use client";

import { useState } from "react";
import { CheckCircle2, Copy, ExternalLink, Loader2, Sparkles } from "lucide-react";

const MAX_ARTICLE_CHARS = 40000;

function OpenAIIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="currentColor"
    >
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
    </svg>
  );
}

function PerplexityIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="currentColor"
    >
      <path d="M22.3977 7.0896h-2.3106V.0676l-7.5094 6.3542V.1577h-1.1554v6.1966L4.4904 0v7.0896H1.6023v10.3976h2.8882V24l6.932-6.3591v6.2005h1.1554v-6.0469l6.9318 6.1807v-6.4879h2.8882V7.0896zm-3.4657-4.531v4.531h-5.355l5.355-4.531zm-13.2862.0676 4.8691 4.4634H5.6458V2.6262zM2.7576 16.332V8.245h7.8476l-6.1149 6.1147v1.9723H2.7576zm2.8882 5.0404v-3.8852h.0001v-2.6488l5.7763-5.7764v7.0111l-5.7764 5.2993zm12.7086.0248-5.7766-5.1509V9.0618l5.7766 5.7766v6.5588zm2.8882-5.0652h-1.733v-1.9723L13.3948 8.245h7.8478v8.087z" />
    </svg>
  );
}

function ClaudeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="currentColor"
    >
      <path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
    </svg>
  );
}

function GrokIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 33 33"
      className="h-5 w-5"
      fill="currentColor"
    >
      <path d="M13.2371 21.0407L24.3186 12.8506C24.8619 12.4491 25.6384 12.6057 25.8973 13.2294C27.2597 16.5185 26.651 20.4712 23.9403 23.1851C21.2297 25.8989 17.4581 26.4941 14.0108 25.1386L10.2449 26.8843C15.6463 30.5806 22.2053 29.6665 26.304 25.5601C29.5551 22.3051 30.562 17.8683 29.6205 13.8673L29.629 13.8758C28.2637 7.99809 29.9647 5.64871 33.449 0.844576C33.5314 0.730667 33.6139 0.616757 33.6964 0.5L29.1113 5.09055V5.07631L13.2343 21.0436" />
      <path d="M10.9503 23.0313C7.07343 19.3235 7.74185 13.5853 11.0498 10.2763C13.4959 7.82722 17.5036 6.82767 21.0021 8.2971L24.7595 6.55998C24.0826 6.07017 23.215 5.54334 22.2195 5.17313C17.7198 3.31926 12.3326 4.24192 8.67479 7.90126C5.15635 11.4239 4.0499 16.8403 5.94992 21.4622C7.36924 24.9165 5.04257 27.3598 2.69884 29.826C1.86829 30.7002 1.0349 31.5745 0.36364 32.5L10.9474 23.0341" />
    </svg>
  );
}

const PLATFORMS = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    href: "https://chatgpt.com/?q=",
    icon: OpenAIIcon,
    iconClass: "text-[#0A0A0A]",
  },
  {
    id: "perplexity",
    name: "Perplexity",
    href: "https://www.perplexity.ai/search?q=",
    icon: PerplexityIcon,
    iconClass: "text-[#1FB8CD]",
  },
  {
    id: "claude",
    name: "Claude",
    href: "https://claude.ai/new?q=",
    icon: ClaudeIcon,
    iconClass: "text-[#D97757]",
  },
  {
    id: "grok",
    name: "Grok",
    href: "https://grok.com/?q=",
    icon: GrokIcon,
    iconClass: "text-[#0A0A0A]",
  },
];

function stripMarkdown(markdown = "") {
  return String(markdown)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s*>\s?/gm, "")
    .replace(/^\s*[-+*]\s+/gm, "• ")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/[*_~`]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function buildFullPrompt({ title, url, content, label }) {
  const articleText = stripMarkdown(content).slice(0, MAX_ARTICLE_CHARS);

  return [
    `Please summarize this ${label} from Radhya Education Academy.`,
    "",
    `Title: ${title}`,
    `URL: ${url}`,
    "",
    "Article:",
    articleText,
    "",
    "Please provide:",
    "1. A short overview in 3-4 sentences.",
    "2. The 5-7 most important points as bullets.",
    "3. Key takeaways for students and working professionals.",
  ].join("\n");
}

function buildShortPrompt({ title, url, label }) {
  return `Please read and summarize this ${label}: "${title}" — ${url}. Give me a short overview, the key points, and the main takeaways.`;
}

async function copyToClipboard(text) {
  if (typeof window === "undefined") return false;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy copy method.
  }

  try {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.setAttribute("readonly", "");
    textArea.style.position = "fixed";
    textArea.style.top = "-9999px";
    textArea.style.left = "-9999px";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    textArea.setSelectionRange(0, text.length);
    const copied = document.execCommand("copy");
    document.body.removeChild(textArea);
    return copied;
  } catch {
    return false;
  }
}

export default function SummarizeWithAI({
  title = "",
  content = "",
  label = "article",
}) {
  const [status, setStatus] = useState(null);

  const handleSelect = async (platform) => {
    if (typeof window === "undefined") return;

    const url = `${window.location.origin}${window.location.pathname}`;
    const fullPrompt = buildFullPrompt({ title, url, content, label });
    const shortPrompt = buildShortPrompt({ title, url, label });

    const platformUrl = `${platform.href}${encodeURIComponent(shortPrompt)}`;

    setStatus({
      type: "working",
      platform: platform.name,
      prompt: fullPrompt,
      url: platformUrl,
    });

    // Copy while this page still has focus. Opening the new tab first can
    // move focus away and cause the Clipboard API to reject. Once the prompt
    // is copied, open the platform; the reader can paste it if the platform
    // ignores or truncates the URL prompt.
    const copied = await copyToClipboard(fullPrompt);

    let popup = null;
    try {
      popup = window.open(platformUrl, "_blank");
      if (popup) popup.opener = null;
    } catch {
      popup = null;
    }

    if (!popup) {
      setStatus({
        type: "popup-blocked",
        platform: platform.name,
        prompt: fullPrompt,
        url: platformUrl,
        copied,
      });
      return;
    }

    setStatus({
      type: copied ? "copied" : "copy-failed",
      platform: platform.name,
      prompt: fullPrompt,
      url: platformUrl,
      copied,
    });
  };

  const handleCopyAgain = async () => {
    if (!status?.prompt) return;
    const copied = await copyToClipboard(status.prompt);
    setStatus((current) => ({
      ...current,
      type:
        current.type === "popup-blocked"
          ? "popup-blocked"
          : copied
            ? "copied"
            : "copy-failed",
      copied,
    }));
  };

  const isWorking = status?.type === "working";
  const isSuccess = status?.type === "copied";

 
  return (
    <section
      aria-label={`Summarize this ${label} with AI`}
      className="relative w-full mb-5 overflow-hidden"
    >

      <div className="rounded-2xl bg-[#F7F2Fe] p-4">
      {/* Heading */}
      <h2 className="mb-2 font-extrabold leading-tight tracking-tight text-gray-600 text-[24px]">
        Summarize this {label} with:
      </h2>

      <p className="text-[10px] leading-tight text-gray-700 sm:text-sm mb-2">
      Summarize this article using your preferred AI assistant.
    </p>

      {/* AI Platform Buttons */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {PLATFORMS.map((platform) => {
          const Icon = platform.icon;

          return (
            <button
              key={platform.id}
              type="button"
              onClick={() => handleSelect(platform)}
              disabled={isWorking}
              aria-label={`Summarize with ${platform.name}`}
              className="group flex min-h-[32px] items-center justify-center gap-2 rounded-[15px] border border-[#D8D8D8] bg-[#FAF8FD] px-3 py-1 text-[#252525] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BDA1DF] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C087E]/30 disabled:cursor-wait disabled:opacity-60 sm:min-h-[40px] sm:justify-center sm:px-2 sm:py-1.5"
            >
              {/* Brand Icon */}
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center ${platform.iconClass}`}
              >
                {isWorking && status?.platform === platform.name ? (
                  <Loader2
                    className="h-5 w-5 animate-spin"
                    aria-hidden="true"
                  />
                ) : (
                  <Icon />
                )}
              </span>

              {/* Platform Name */}
              <span className="text-sm font-semibold whitespace-nowrap sm:text-base md:text-lg">
                {platform.name}
              </span>
            </button>
          );
        })}
      </div>

      </div>

      {/* Status Message */}
      <div aria-live="polite" role="status">
        {status && status.type !== "working" && (
          <div
            className={`mt-4 flex flex-col gap-3 rounded-xl border px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between ${
              isSuccess
                ? "border-[#D9C9F5] bg-[#F5EEFF] text-[#3C087E]"
                : "border-[#F5D9A8] bg-[#FFF8E8] text-[#7A4B00]"
            }`}
          >
            <div className="flex min-w-0 items-start gap-2">
              {isSuccess ? (
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <Copy
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              )}

              <p className="min-w-0">
                {isSuccess ? (
                  <>
                    <span className="font-semibold">
                      {status.platform} opened.
                    </span>{" "}
                    The full article prompt is copied — paste it into the chat
                    if it doesn't load automatically.
                  </>
                ) : status.type === "popup-blocked" ? (
                  <>
                    <span className="font-semibold">
                      Your browser blocked the new tab.
                    </span>{" "}
                    Allow pop-ups for this site, or{" "}
                    <a
                      href={status.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline underline-offset-2"
                    >
                      open {status.platform} manually
                    </a>
                    .
                  </>
                ) : (
                  <>
                    <span className="font-semibold">
                      We couldn't copy automatically.
                    </span>{" "}
                    Use the button to copy the prompt, then paste it into{" "}
                    {status.platform}.
                  </>
                )}
              </p>
            </div>

            {!(status.type === "popup-blocked" && status.copied) && (
              <button
                type="button"
                onClick={handleCopyAgain}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-lg border border-current/20 bg-white/70 px-3 py-2 text-xs font-semibold transition hover:bg-white sm:self-auto"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy prompt
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );

}
