import Link from "next/link";
import { Zap } from "lucide-react";

export const metadata = {
  title: "Terms of Service — Adorable",
  description: "Terms of Service and legal information for Adorable.",
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold mb-4 text-gray-950">{title}</h2>
      <div className="text-gray-500 text-sm leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export default function TermsPage() {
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
          <h1 className="text-4xl font-black mb-3">
            Terms of Service
          </h1>
          <p className="text-gray-500 text-sm">Last updated: April 2025</p>
        </div>

        {/* Legal information */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-12">
          <h2 className="text-base font-bold mb-4 text-gray-950">Legal information</h2>
          <div className="text-sm text-gray-500 space-y-1.5">
            <p><strong className="text-gray-900">Service provider:</strong> Adorable</p>
            <p>
              <strong className="text-gray-900">Contact:</strong>{" "}
              <a href="mailto:hello@adorable.click" className="text-violet-600 hover:underline">
                hello@adorable.click
              </a>
            </p>
            <p><strong className="text-gray-900">Website:</strong> adorable.click</p>
            <p>
              <strong className="text-gray-900">Hosting:</strong> Vercel Inc., 340 Pine Street, Suite 701, San Francisco, CA 94104, USA —{" "}
              <a href="https://vercel.com" className="text-violet-600 hover:underline" target="_blank" rel="noopener">
                vercel.com
              </a>
            </p>
          </div>
        </div>

        <Section title="1. Purpose">
          <p>
            These Terms of Service (the &quot;Terms&quot;) govern your access to and use of Adorable, an AI-powered website builder available at{" "}
            <span className="text-gray-900">adorable.click</span> (the &quot;Service&quot;).
          </p>
          <p>
            By using the Service, you agree to these Terms. If you do not agree, do not use the Service.
          </p>
        </Section>

        <Section title="2. The Service">
          <p>
            Adorable is a software-as-a-service (SaaS) product that lets you create, customize and publish websites through a conversational, AI-powered interface.
          </p>
          <p>The Service includes:</p>
          <ul className="list-disc list-inside space-y-1.5 ml-2">
            <li>Automatic website generation from text descriptions</li>
            <li>A conversational editor for changing your sites</li>
            <li>Hosting of published sites on an Adorable URL</li>
            <li>Custom domain connection (paid plans)</li>
            <li>Contact form management</li>
            <li>Site version history</li>
          </ul>
        </Section>

        <Section title="3. Accounts">
          <p>
            You need an account to use the Service. You must provide a valid email address and, where applicable, a password. You can also sign in with your Google account.
          </p>
          <p>You are responsible for:</p>
          <ul className="list-disc list-inside space-y-1.5 ml-2">
            <li>Keeping your login credentials confidential</li>
            <li>All activity that happens under your account</li>
            <li>The accuracy of the information you provide when signing up</li>
          </ul>
          <p>
            Please report any unauthorized use of your account immediately to{" "}
            <a href="mailto:hello@adorable.click" className="text-violet-600 hover:underline">
              hello@adorable.click
            </a>
            .
          </p>
        </Section>

        <Section title="4. Plans and pricing">
          <p>The Service is offered in three plans:</p>

          <div className="space-y-4 mt-2">
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <p className="font-semibold text-gray-950 mb-1">Free — $0/month</p>
              <ul className="list-disc list-inside space-y-1 ml-1 text-xs">
                <li>1 site</li>
                <li>5 AI generations per day</li>
                <li>3 versions per site</li>
                <li>Hosting on an Adorable subdomain</li>
              </ul>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <p className="font-semibold text-gray-950 mb-1">Starter — $49/month</p>
              <ul className="list-disc list-inside space-y-1 ml-1 text-xs">
                <li>5 sites</li>
                <li>100 AI generations per day</li>
                <li>Unlimited versions</li>
                <li>Custom domain</li>
                <li>Online orders &amp; shop</li>
              </ul>
            </div>
            <div className="bg-violet-50 border border-violet-200 rounded-xl p-4">
              <p className="font-semibold text-gray-950 mb-1">Pro — $89/month</p>
              <ul className="list-disc list-inside space-y-1 ml-1 text-xs">
                <li>Unlimited sites</li>
                <li>Unlimited AI</li>
                <li>Custom domain</li>
                <li>Priority support</li>
              </ul>
            </div>
          </div>

          <p className="mt-3">
            Prices do not include applicable sales tax, which may be added based on your location. Subscriptions have no long-term commitment and renew automatically each month. You can cancel at any time from your account.
          </p>
          <p>
            Adorable may change its prices with 30 days&apos; notice by email.
          </p>
        </Section>

        <Section title="5. Payment">
          <p>
            Payments are processed by <strong className="text-gray-900">Stripe</strong>, a secure, PCI-DSS certified payment provider. By subscribing to a paid plan, you authorize Stripe to charge your payment method on a recurring basis.
          </p>
          <p>
            If a payment fails, access to paid features may be suspended until the balance is settled. Partial periods are not refunded unless required by law.
          </p>
        </Section>

        <Section title="6. Free trial and cancellation">
          <p>
            Paid plans include a 7-day free trial. If you are not satisfied, cancel before the trial ends and you will not be charged.
          </p>
          <p>
            After the trial, you can cancel at any time; your plan stays active until the end of the current billing period.
          </p>
        </Section>

        <Section title="7. Intellectual property">
          <p>
            <strong className="text-gray-900">AI-generated content:</strong> The code and content of the sites generated by the Service are yours. You are free to use, modify and publish them.
          </p>
          <p>
            <strong className="text-gray-900">Your content:</strong> You keep ownership of any content you provide (text, images, trademarks, logos). You grant us a non-exclusive license to host and display that content in order to provide the Service.
          </p>
          <p>
            <strong className="text-gray-900">The Adorable service and brand:</strong> The Service&apos;s source code, design, brand and graphics are the exclusive property of Adorable and protected by intellectual property laws. Any reproduction without permission is prohibited.
          </p>
        </Section>

        <Section title="8. Acceptable use">
          <p>By using the Service, you agree not to:</p>
          <ul className="list-disc list-inside space-y-1.5 ml-2">
            <li>Use the Service for illegal purposes</li>
            <li>Publish hateful, defamatory, pornographic or unlawful content</li>
            <li>Infringe the intellectual property rights of others</li>
            <li>Attempt to compromise the security of the Service</li>
            <li>Use the Service to send unsolicited communications (spam)</li>
            <li>Resell or sublicense access to the Service without permission</li>
          </ul>
          <p>
            Adorable may suspend or terminate any account that violates these rules.
          </p>
        </Section>

        <Section title="9. Availability and warranties">
          <p>
            Adorable provides the Service with reasonable professional care but does not guarantee uninterrupted availability (we target 99.9% uptime, excluding scheduled maintenance). The Service is provided &quot;as is&quot;.
          </p>
          <p>
            AI-generated content may be inaccurate, incomplete or unsuitable for your use. Adorable is not responsible for decisions made based on generated content.
          </p>
        </Section>

        <Section title="10. Limitation of liability">
          <p>
            To the extent permitted by law, Adorable&apos;s total liability is limited to the amounts you actually paid in the 12 months before the event giving rise to the claim.
          </p>
          <p>
            Adorable is not liable for indirect damages (lost revenue, lost data, reputational harm) resulting from the use of, or inability to use, the Service.
          </p>
        </Section>

        <Section title="11. Termination">
          <p>
            You can cancel your subscription at any time from your account. Cancellation takes effect at the end of the current period. Your data is kept for 90 days after cancellation, then permanently deleted.
          </p>
          <p>
            Adorable may terminate your access immediately if you violate these Terms, with notice by email.
          </p>
        </Section>

        <Section title="12. Changes to these Terms">
          <p>
            Adorable may update these Terms at any time. Changes take effect 30 days after notice by email. Continuing to use the Service after that means you accept the updated Terms.
          </p>
        </Section>

        <Section title="13. Disputes">
          <p>
            If a dispute arises, we will first try to resolve it informally. Please contact us before taking any formal action.
          </p>
        </Section>

        <Section title="14. Contact">
          <p>
            Questions about these Terms?{" "}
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
