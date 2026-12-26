import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PrivacyNav from "@/components/PrivacyNav";

const Highlight = ({ children }: { children: ReactNode }) => (
  <mark className="rounded bg-[#fef9c3] px-1 py-0.5 text-ink">
    {children}
  </mark>
);

const BulletDot = () => (
  <span
    className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-forest/40"
    aria-hidden="true"
  />
);

export const metadata: Metadata = {
  title: "Privacy Policy: AI Chat Exporter",
  description:
    "Privacy policy for AI Chat Exporter version 2.3.0. Covers data access per platform, permissions, PDF staging, downloads, and the uninstall survey.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy: AI Chat Exporter",
    description:
      "How AI Chat Exporter version 2.3.0 accesses platform data, uses permissions, stages PDF files, and handles the uninstall survey.",
    type: "website",
    url: "/privacy",
    siteName: "AI Chat Exporter",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "AI Chat Exporter: Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy: AI Chat Exporter",
    description:
      "How AI Chat Exporter version 2.3.0 accesses platform data, uses permissions, stages PDF files, and handles the uninstall survey.",
    images: ["/og-image.svg"],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://ai-exporter.github.io/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Privacy Policy",
      item: "https://ai-exporter.github.io/privacy",
    },
  ],
};

const sections = [
  { id: "overview", label: "Overview" },
  {
    id: "supported-platforms",
    label: "Supported Platforms and Data Accessed",
  },
  { id: "how-data-is-used", label: "How Data Is Used" },
  { id: "data-storage", label: "Data Storage and Temporary Files" },
  { id: "permissions", label: "Permissions and Host Permissions" },
  { id: "limited-use", label: "Limited Use Disclosure" },
  { id: "contact", label: "Contact" },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="flex min-h-screen flex-col bg-white text-ink">
        <Navbar />
        <main
          id="main-content"
          className="flex-1 bg-[radial-gradient(ellipse_90%_42%_at_50%_0%,#f1faf6_0%,#ffffff_62%)] pb-24 pt-28 sm:pb-32 sm:pt-36"
        >
          <div className="container-page">
            <header className="border-b border-hairline pb-8">
              <div className="inline-flex items-center rounded-full border border-hairline bg-surface-soft px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Version 2.3.0
              </div>
              <h1 className="mt-4 text-[40px] leading-[1.02] tracking-[-0.035em] text-ink sm:text-[52px]">
                Privacy Policy
              </h1>
            </header>

            <div className="mt-10 grid gap-10 lg:grid-cols-[220px_1fr] lg:items-start lg:gap-10">
              <aside className="hidden lg:sticky lg:top-28 lg:block">
                <PrivacyNav sections={sections} />
              </aside>

              <div className="space-y-6 text-[15px] leading-7 text-body">
                <section
                  id="overview"
                  className="scroll-mt-28 rounded-2xl border border-hairline bg-white p-6 shadow-soft sm:p-8"
                >
                  <h2 className="text-[21px] leading-snug tracking-[-0.02em] text-ink sm:text-[22px]">
                    Overview
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    <li className="flex items-start gap-2.5">
                      <BulletDot />
                      <span>
                        AI Chat Exporter is a Chrome extension that exports
                        conversations from supported AI chat platforms to PDF,
                        Markdown, or JSON, and can copy a conversation as
                        Markdown.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <BulletDot />
                      <span>
                        <Highlight>
                          All conversation data is read from the supported
                          platform pages in your browser, and all export
                          processing happens on your device.
                        </Highlight>
                      </span>
                    </li>
                  </ul>
                </section>

                <section
                  id="supported-platforms"
                  className="scroll-mt-28 rounded-2xl border border-hairline bg-white p-6 shadow-soft sm:p-8"
                >
                  <h2 className="text-[21px] leading-snug tracking-[-0.02em] text-ink sm:text-[22px]">
                    Supported Platforms and Data Accessed
                  </h2>
                  <p className="mt-3 text-[14px] text-muted">
                    Platform order on this site: ChatGPT, Claude, Gemini, Google
                    AI Studio.
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-hairline-soft bg-surface-soft/70 p-4 sm:col-span-2 sm:p-5">
                      <h3 className="font-sans text-[14.5px] font-semibold tracking-normal text-ink">
                        ChatGPT (chatgpt.com and chat.openai.com) data access
                      </h3>
                      <ul className="mt-2.5 space-y-2 text-[14.5px] leading-7">
                        <li className="flex items-start gap-2.5">
                          <BulletDot />
                          <span>
                            For ChatGPT (chatgpt.com and chat.openai.com) and
                            Gemini (gemini.google.com),{" "}
                            <Highlight>
                              the extension reads the active conversation from
                              the same-origin endpoints of the platform using
                              the existing session of the page.
                            </Highlight>
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <BulletDot />
                          <span>
                            The data accessed includes message text, code
                            blocks, tables, lists, system instructions (where
                            the platform provides them), and attached images and
                            files in the conversation.
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-xl border border-hairline-soft bg-surface-soft/70 p-4 sm:p-5">
                      <h3 className="font-sans text-[14.5px] font-semibold tracking-normal text-ink">
                        Claude (claude.ai) data access
                      </h3>
                      <ul className="mt-2.5 space-y-2 text-[14.5px] leading-7">
                        <li className="flex items-start gap-2.5">
                          <BulletDot />
                          <span>
                            <Highlight>
                              Claude is supported only on individual chat pages,
                              such as https://claude.ai/chat/&lt;uuid&gt; and
                              ephemeral chats at https://claude.ai/new?incognito.
                            </Highlight>
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <BulletDot />
                          <span>
                            On those pages the extension reads the conversation
                            with script injection in the page.
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <BulletDot />
                          <span>
                            <Highlight>
                              Claude projects and Cowork sessions are not
                              supported, and no other claude.ai pages are read.
                            </Highlight>
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-xl border border-hairline-soft bg-surface-soft/70 p-4 sm:p-5">
                      <h3 className="font-sans text-[14.5px] font-semibold tracking-normal text-ink">
                        Gemini (gemini.google.com) data access
                      </h3>
                      <ul className="mt-2.5 space-y-2 text-[14.5px] leading-7">
                        <li className="flex items-start gap-2.5">
                          <BulletDot />
                          <span>
                            <Highlight>
                              For Gemini, the extension reads conversation data
                              from the same-origin endpoints of the platform
                              using the existing session of the page.
                            </Highlight>
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-xl border border-hairline-soft bg-surface-soft/70 p-4 sm:p-5">
                      <h3 className="font-sans text-[14.5px] font-semibold tracking-normal text-ink">
                        Google AI Studio (aistudio.google.com) data access
                      </h3>
                      <ul className="mt-2.5 space-y-2 text-[14.5px] leading-7">
                        <li className="flex items-start gap-2.5">
                          <BulletDot />
                          <span>
                            For Google AI Studio, the extension reads
                            conversation data and metadata from the same-origin
                            requests made by the page.
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <BulletDot />
                          <span>
                            <Highlight>
                              A script (inject-web.js) is loaded in the page
                              from document_start, before any export click, and
                              caches the conversation data and metadata from
                              those requests.
                            </Highlight>
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-xl border border-hairline-soft bg-surface-soft/70 p-4 sm:p-5">
                      <h3 className="font-sans text-[14.5px] font-semibold tracking-normal text-ink">
                        Unsupported surfaces
                      </h3>
                      <ul className="mt-2.5 space-y-2 text-[14.5px] leading-7">
                        <li className="flex items-start gap-2.5">
                          <BulletDot />
                          <span>
                            <Highlight>
                              No data is read from any other website, and no
                              data is read from unsupported claude.ai pages.
                            </Highlight>
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                <section
                  id="how-data-is-used"
                  className="scroll-mt-28 rounded-2xl border border-hairline bg-white p-6 shadow-soft sm:p-8"
                >
                  <h2 className="text-[21px] leading-snug tracking-[-0.02em] text-ink sm:text-[22px]">
                    How Data Is Used
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    <li className="flex items-start gap-2.5">
                      <BulletDot />
                      <span>
                        <Highlight>
                          The data accessed is used solely to generate the
                          export files you request: PDF, Markdown, JSON, or Copy
                          as Markdown.
                        </Highlight>
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <BulletDot />
                      <span>
                        Export processing happens on your device. Markdown and
                        JSON exports are produced in memory from the
                        conversation data; they are not sent anywhere.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <BulletDot />
                      <span>
                        <Highlight>
                          No conversation data is sent to, stored on, or
                          transmitted to any external server. The extension does
                          not create user accounts or collect analytics,
                          telemetry, or tracking data.
                        </Highlight>
                      </span>
                    </li>
                  </ul>
                </section>

                <section
                  id="data-storage"
                  className="scroll-mt-28 rounded-2xl border border-hairline bg-white p-6 shadow-soft sm:p-8"
                >
                  <h2 className="text-[21px] leading-snug tracking-[-0.02em] text-ink sm:text-[22px]">
                    Data Storage and Temporary Files
                  </h2>
                  <ul className="mt-4 divide-y divide-hairline-soft rounded-xl border border-hairline-soft bg-surface-soft/50">
                    <li className="flex items-start gap-2.5 p-4 sm:px-5">
                      <BulletDot />
                      <span>
                        Your preferred settings are stored in
                        chrome.storage.local: preferredFormat,
                        systemInstructions, includeUrl, darkModePdf, and
                        accentColor.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 p-4 sm:px-5">
                      <BulletDot />
                      <span>
                        For a PDF export, the extension temporarily stages the
                        generated PDF document in chrome.storage.local under the
                        keys pdfHtml, pdfTitle, and pdfIsDark.{" "}
                        <Highlight>
                          These keys are removed after the export tab loads, or
                          when the export fails or is cancelled.
                        </Highlight>
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 p-4 sm:px-5">
                      <BulletDot />
                      <span>
                        Markdown and JSON exports are downloaded directly and
                        are not staged in storage.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 p-4 sm:px-5">
                      <BulletDot />
                      <span>
                        Uninstall survey: when the extension is uninstalled, a
                        browser tab opens with a survey hosted by Typeform at
                        https://form.typeform.com/to/v8uMY1gu. The survey
                        receives the normal web request data plus any answers
                        you choose to give.{" "}
                        <Highlight>
                          You are not required to fill it out.
                        </Highlight>
                      </span>
                    </li>
                  </ul>
                </section>

                <section
                  id="permissions"
                  className="scroll-mt-28 rounded-2xl border border-hairline bg-white p-6 shadow-soft sm:p-8"
                >
                  <h2 className="text-[21px] leading-snug tracking-[-0.02em] text-ink sm:text-[22px]">
                    Permissions and Host Permissions
                  </h2>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    <li className="rounded-xl border border-hairline-soft bg-surface-soft/70 p-3.5 text-[14.5px] leading-6">
                      <strong className="font-semibold text-ink">
                        activeTab
                      </strong>
                      : popup access on a supported tab.
                    </li>
                    <li className="rounded-xl border border-hairline-soft bg-surface-soft/70 p-3.5 text-[14.5px] leading-6">
                      <strong className="font-semibold text-ink">
                        scripting
                      </strong>
                      : chrome.scripting.executeScript for extraction and helper
                      checks.
                    </li>
                    <li className="rounded-xl border border-hairline-soft bg-surface-soft/70 p-3.5 text-[14.5px] leading-6">
                      <strong className="font-semibold text-ink">
                        downloads
                      </strong>
                      : saves Markdown and JSON exports; the PDF opens a print
                      view.
                    </li>
                    <li className="rounded-xl border border-hairline-soft bg-surface-soft/70 p-3.5 text-[14.5px] leading-6">
                      <strong className="font-semibold text-ink">
                        storage
                      </strong>
                      : persists settings and stages the PDF document.
                    </li>
                    <li className="rounded-xl border border-hairline-soft bg-surface-soft/70 p-3.5 text-[14.5px] leading-6">
                      <strong className="font-semibold text-ink">
                        unlimitedStorage
                      </strong>
                      : raises the storage quota for large exports.
                    </li>
                    <li className="rounded-xl border border-hairline-soft bg-surface-soft/70 p-3.5 text-[14.5px] leading-6">
                      <strong className="font-semibold text-ink">
                        Host Permissions
                      </strong>
                      : aistudio.google.com, chatgpt.com, chat.openai.com, and
                      gemini.google.com.
                    </li>
                  </ul>
                  <ul className="mt-5 space-y-2.5 border-t border-hairline-soft pt-5">
                    <li className="flex items-start gap-2.5">
                      <BulletDot />
                      <span>
                        A static content script (content-start.js) is declared
                        for aistudio.google.com, chatgpt.com, chat.openai.com,
                        and gemini.google.com.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <BulletDot />
                      <span>
                        It runs at document_start and injects a native Export
                        button into supported chat interfaces on the web
                        platforms.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <BulletDot />
                      <span>
                        <Highlight>
                          Claude does not get the static content script; Claude
                          export runs via activeTab and script injection on
                          individual chat pages.
                        </Highlight>
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <BulletDot />
                      <span>
                        <Highlight>
                          No remotely hosted code is loaded; all scripts are
                          bundled with the extension.
                        </Highlight>
                      </span>
                    </li>
                  </ul>
                </section>

                <section
                  id="limited-use"
                  className="scroll-mt-28 rounded-2xl border border-hairline bg-white p-6 shadow-soft sm:p-8"
                >
                  <h2 className="text-[21px] leading-snug tracking-[-0.02em] text-ink sm:text-[22px]">
                    Limited Use Disclosure
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    <li className="flex items-start gap-2.5">
                      <BulletDot />
                      <span>
                        <Highlight>
                          The use of information received from Google APIs will
                          adhere to the Chrome Web Store User Data Policy,
                          including the Limited Use requirements.
                        </Highlight>
                      </span>
                    </li>
                  </ul>
                </section>

                <section
                  id="contact"
                  className="scroll-mt-28 rounded-2xl border border-hairline bg-white p-6 shadow-soft sm:p-8"
                >
                  <h2 className="text-[21px] leading-snug tracking-[-0.02em] text-ink sm:text-[22px]">
                    Contact
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    <li className="flex items-start gap-2.5">
                      <BulletDot />
                      <span>
                        If you have any questions or concerns regarding this
                        privacy policy, please contact{" "}
                        <a
                          href="mailto:hello.rajatjain@gmail.com"
                          className="font-semibold text-forest underline decoration-forest/30 underline-offset-4 transition-colors hover:decoration-forest"
                        >
                          hello.rajatjain@gmail.com
                        </a>
                        .
                      </span>
                    </li>
                  </ul>
                </section>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
