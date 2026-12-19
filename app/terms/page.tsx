import CTASection from "@/components/ui/CTASection";
import PageHero from "@/components/ui/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | DivineeSoft Technology",
  description:
    "Read the terms and conditions governing the use of DivineeSoft Technology's website, software products, and engineering services.",
  keywords: "terms of service, legal terms, DivineeSoft Technology, user agreement",
};

export default function TermsPage() {
  return (
    <>
      <main className="min-h-screen bg-background">
        <PageHero
          align="left"
          breadcrumbs={[{ label: "Terms of service" }]}
          eyebrow="Legal"
          title="Terms of Service"
          subtitle={`Last updated: ${new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`}
        />
        <section className="container mx-auto max-w-4xl px-5 py-16">
          <div className="max-w-none rounded-3xl border border-border bg-card p-6 sm:p-10 text-muted-foreground leading-relaxed [&_h3]:mt-10 [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-foreground [&_h3:first-of-type]:mt-0 [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-primary [&_a]:underline [&_strong]:text-foreground">

            <h3>1. Agreement to Terms</h3>
            <p>
              These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity (“you”) and DivineeSoft Technology (“we,” “us” or “our”), concerning your access to and use of our website and services.
            </p>

            <h3>2. Intellectual Property Rights</h3>
            <p>
              Unless otherwise indicated, the Site and Services are our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the “Content”) and the trademarks, service marks, and logos contained therein (the “Marks”) are owned or controlled by us or licensed to us.
            </p>

            <h3>3. User Representations</h3>
            <p>
              By using the Site, you represent and warrant that: (1) all registration information you submit will be true, accurate, current, and complete; (2) you will maintain the accuracy of such information and promptly update such registration information as necessary; (3) you have the legal capacity and you agree to comply with these Terms of Service.
            </p>

            <h3>4. Prohibited Activities</h3>
            <p>
              You may not access or use the Site for any purpose other than that for which we make the Site available. The Site may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.
            </p>

            <h3>5. Termination</h3>
            <p>
              We may terminate or suspend your account and bar access to the Service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
            </p>

            <h3>6. Governing Law</h3>
            <p>
              These Terms shall be governed and construed in accordance with the laws of Pakistan, without regard to its conflict of law provisions.
            </p>

            <h3>7. Contact Us</h3>
            <p>
              If you have any questions about these Terms, please contact us at: <a href="mailto:zeemalik0110@gmail.com" className="text-primary hover:text-blue-800">zeemalik0110@gmail.com</a>.
            </p>
          </div>
        </section>
        <CTASection />
      </main>
    </>
  );
}
