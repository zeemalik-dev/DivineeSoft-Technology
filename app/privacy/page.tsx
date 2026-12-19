import CTASection from "@/components/ui/CTASection";
import PageHero from "@/components/ui/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | DivineeSoft Technology",
  description:
    "Learn how DivineeSoft Technology collects, protects, and manages your personal data and privacy across our website and digital services.",
  keywords: "privacy policy, data security, DivineeSoft Technology, terms, GDPR compliance",
};

interface PrivacySection {
  title: string;
  content: React.ReactNode;
}

const privacyPolicyData: PrivacySection[] = [
  {
    title: "1. Introduction",
    content: (
      <>
        <p>
          Welcome to DivineeSoft Technology. We respect your privacy and are committed to protecting your personal data.
          This privacy policy will inform you as to how we look after your personal data when you visit our website
          (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.
        </p>
      </>
    ),
  },
  {
    title: "2. Data We Collect",
    content: (
      <>
        <p>
          We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:
        </p>
      </>
    ),
  },
  {
    title: "3. How We Use Your Data",
    content: (
      <>
        <p>
          We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
        </p>
        <ul>
          <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
          <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
          <li>Where we need to comply with a legal or regulatory obligation.</li>
        </ul>
      </>
    ),
  },
  {
    title: "4. Data Security",
    content: (
      <>
        <p>
          We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.
        </p>
      </>
    ),
  },
  {
    title: "5. Contact Us",
    content: (
      <>
        <p>
          If you have any questions about this privacy policy or our privacy practices, please contact us at: <a href="mailto:zeemalik0110@gmail.com" className="text-primary hover:text-blue-800">zeemalik0110@gmail.com</a>.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <main className="min-h-screen bg-background">
        <PageHero
          align="left"
          breadcrumbs={[{ label: "Privacy policy" }]}
          eyebrow="Legal"
          title="Privacy Policy"
          subtitle={`Last updated: ${new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`}
        />
        <section className="container mx-auto max-w-4xl px-5 py-16">
          <div className="max-w-none rounded-3xl border border-border bg-card p-6 sm:p-10 text-muted-foreground leading-relaxed [&_h3]:mt-10 [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-foreground [&_h3:first-of-type]:mt-0 [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-primary [&_a]:underline [&_strong]:text-foreground">

            {privacyPolicyData.map((section, index) => (
              <div key={index} className="mb-8">
                <h3>{section.title}</h3>
                {section.content}
              </div>
            ))}
          </div>
        </section>
        <CTASection />
      </main>
    </>
  );
}
