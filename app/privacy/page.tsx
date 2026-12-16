import Link from "next/link";
import { Zap } from "lucide-react";

export const metadata = {
  title: "Privacy Policy — Adorable",
  description: "How Adorable collects, uses and protects your personal data.",
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold mb-4 text-gray-950">{title}</h2>
      <div className="text-gray-500 text-sm leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#fafaf9] text-gray-900">
      {/* Nav */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 border-b border-gray-200/60 bg-[#fafaf9]/90 backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
          <div className="w-7 h-7 rounded-xl bg-gray-950 flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-black text-lg tracking-tight text-gray-950">adorable</span>
        </Link>
        <Link href="/login" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
          Log in
        </Link>
      </nav>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-6 py-16">
        <div className="mb-12">
          <h1 className="text-4xl font-black mb-3">Privacy Policy</h1>
          <p className="text-gray-500 text-sm">Last updated: April 2025</p>
        </div>

        <Section title="1. Who we are">
          <p>
            This service is operated by <strong className="text-gray-900">Adorable</strong> (&quot;we&quot;, &quot;us&quot;), reachable at{" "}
            <a href="mailto:hello@adorable.click" className="text-violet-600 hover:underline">
              hello@adorable.click
            </a>
            .
          </p>
          <p>
            Adorable is an AI-powered website builder available at{" "}
            <span className="text-gray-900">adorable.click</span>.
          </p>
        </Section>

        <Section title="2. Information we collect">
          <p>We collect the following information:</p>
          <ul className="list-disc list-inside space-y-1.5 ml-2">
            <li>
              <strong className="text-gray-900">Account data:</strong> email address, password (hashed), sign-up date, authentication provider (email/Google).
            </li>
            <li>
              <strong className="text-gray-900">Content data:</strong> text, images and information you enter to build your site.
            </li>
            <li>
              <strong className="text-gray-900">Payment data:</strong> handled exclusively by Stripe. We never store card or bank details.
            </li>
            <li>
              <strong className="text-gray-900">Usage data:</strong> IP address, browser type, pages visited and session length, for analytics and security.
            </li>
            <li>
              <strong className="text-gray-900">Form data:</strong> submissions made through contact forms on your sites are stored in our database and forwarded to you by email.
            </li>
          </ul>
        </Section>

        <Section title="3. How we use your information">
          <p>We use your information to:</p>
          <ul className="list-disc list-inside space-y-1.5 ml-2">
            <li>Create and manage your user account</li>
            <li>Provide website generation and hosting</li>
            <li>Process payments and manage your subscription</li>
            <li>Send you transactional emails (sign-up confirmation, form notifications, publishing alerts)</li>
            <li>Improve and secure our service</li>
            <li>Comply with our legal obligations</li>
          </ul>
          <p>
            We process your data to perform our contract with you (providing the service), with your consent (marketing emails, where applicable), and for our legitimate interests (security and service improvement).
          </p>
        </Section>

        <Section title="4. Sharing your information">
          <p>We never sell your data. It may be shared with the following service providers, strictly to deliver the service:</p>
          <ul className="list-disc list-inside space-y-1.5 ml-2">
            <li>
              <strong className="text-gray-900">Supabase</strong> — database and authentication (United States)
            </li>
            <li>
              <strong className="text-gray-900">Vercel</strong> — hosting of published sites (United States)
            </li>
            <li>
              <strong className="text-gray-900">Stripe</strong> — payment processing (United States, PCI-DSS certified)
            </li>
            <li>
              <strong className="text-gray-900">Resend</strong> — transactional email delivery (United States)
            </li>
            <li>
              <strong className="text-gray-900">Anthropic</strong> — AI content generation (United States)
            </li>
          </ul>
        </Section>

        <Section title="5. Data retention">
          <ul className="list-disc list-inside space-y-1.5 ml-2">
            <li>Account data: kept for the life of your subscription, then deleted within 90 days of cancellation.</li>
            <li>Billing records: kept as long as required by applicable tax and accounting laws.</li>
            <li>Security logs: kept for up to 12 months.</li>
          </ul>
        </Section>

        <Section title="6. Your rights">
          <p>Depending on where you live (including under the CCPA/CPRA in California and the GDPR in the EU), you may have the following rights:</p>
          <ul className="list-disc list-inside space-y-1.5 ml-2">
            <li><strong className="text-gray-900">Access</strong> — get a copy of your data</li>
            <li><strong className="text-gray-900">Correction</strong> — fix inaccurate data</li>
            <li><strong className="text-gray-900">Deletion</strong> — ask us to delete your data</li>
            <li><strong className="text-gray-900">Portability</strong> — receive your data in a structured format</li>
            <li><strong className="text-gray-900">Objection</strong> — object to certain processing</li>
            <li><strong className="text-gray-900">Restriction</strong> — limit how we process your data</li>
          </ul>
          <p>
            To exercise these rights, contact us at{" "}
            <a href="mailto:hello@adorable.click" className="text-violet-600 hover:underline">
              hello@adorable.click
            </a>
            . We will never discriminate against you for exercising your privacy rights.
          </p>
        </Section>

        <Section title="7. Cookies">
          <p>We only use cookies that are strictly necessary for the service to work:</p>
          <ul className="list-disc list-inside space-y-1.5 ml-2">
            <li>Authentication session cookies (Supabase)</li>
            <li>Interface preferences (light/dark theme)</li>
          </ul>
          <p>We do not use advertising cookies or third-party trackers for ad targeting.</p>
        </Section>

        <Section title="8. Security">
          <p>
            We use appropriate technical and organizational measures to protect your data: HTTPS encryption, restricted access and hashed passwords (bcrypt via Supabase Auth). No system is perfect; if a data breach affects you, we will notify you as required by law.
          </p>
        </Section>

        <Section title="9. Changes">
          <p>
            We may update this policy. If we make material changes, we will let you know by email or through a notice in the app. The &quot;last updated&quot; date at the top of this page shows when it last changed.
          </p>
        </Section>

        <Section title="10. Contact">
          <p>
            Questions about your privacy?{" "}
            <a href="mailto:hello@adorable.click" className="text-violet-600 hover:underline">
              hello@adorable.click
            </a>
          </p>
        </Section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 px-6 md:px-12 py-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gray-950 flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="font-black text-sm text-gray-950">adorable</span>
          </div>
          <div className="flex gap-6 text-xs text-gray-400">
            <Link href="/terms" className="hover:text-gray-700 transition-colors">Terms</Link>
            <Link href="/privacy" className="hover:text-gray-700 transition-colors">Privacy</Link>
            <a href="mailto:hello@adorable.click" className="hover:text-gray-700 transition-colors">Contact</a>
          </div>
          <p className="text-xs text-gray-400">© 2025 Adorable</p>
        </div>
      </footer>
    </div>
  );
}
