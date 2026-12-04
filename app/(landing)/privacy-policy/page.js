import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | Clickmasters Software Development',
  description:
    'How Clickmasters Software Development Company collects, uses, and protects personal data under UK GDPR.',
  alternates: {
    canonical: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/privacy-policy',
  },
};

function Section({ number, title, children }) {
  return (
    <article className="space-y-4">
      <h2 className="font-heading text-2xl font-semibold text-text-primary">
        {number}. {title}
      </h2>
      {children}
    </article>
  );
}

function SubHeading({ children }) {
  return (
    <h3 className="font-heading text-lg font-semibold text-text-primary pt-2">{children}</h3>
  );
}

function P({ children }) {
  return <p className="text-text-body font-body leading-relaxed">{children}</p>;
}

function List({ items }) {
  return (
    <ul className="list-disc space-y-2 pl-6 text-text-body font-body leading-relaxed">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-background">
      <section className="relative overflow-hidden bg-primary text-text-light">
        <div className="absolute inset-0 bg-primary/90" />
        <div className="relative mx-auto max-w-4xl px-6 py-20 md:py-28">
          <h1 className="font-heading text-3xl font-bold md:text-5xl">Privacy Policy</h1>
          <p className="mt-6 text-sm text-white/70">Last updated: 3 December 2026</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 md:py-20">
        <div className="mb-12 space-y-4">
          <P>
            Clickmasters Software Development Company (trading name: Clickmasters) respects your
            privacy and is committed to protecting your personal information.
          </P>
          <P>
            This Privacy Policy explains what information we collect when you visit
            clickmasterssoftwaredevelopmentcompany.co.uk, contact us, or submit an enquiry. It also
            explains how we use, store and protect your information and the rights you have under
            applicable data protection laws, including the UK General Data Protection Regulation
            (UK GDPR) and the Data Protection Act 2018.
          </P>
        </div>

        <div className="space-y-12">
          <Section number={1} title="Who We Are">
            <P>
              Clickmasters Software Development Company, trading as Clickmasters, provides software
              development and related technology services.
            </P>
            <P>Contact details:</P>
            <List
              items={[
                'Business name: Clickmasters Software Development Company',
                'Trading name: Clickmasters',
                'Address: London, United Kingdom',
                'Email: sales@clickmasterssoftwaredevelopmentcompany.co.uk',
                'Phone: +44 7988 576086',
              ]}
            />
            <P>
              For questions about this Privacy Policy or how we handle your personal information,
              contact us using the details above.
            </P>
          </Section>

          <Section number={2} title="Information We Collect">
            <P>
              We collect personal information when you interact with our website, submit an enquiry
              or communicate with us.
            </P>
            <SubHeading>Information You Provide</SubHeading>
            <P>When you complete an enquiry form or contact us directly, we may collect:</P>
            <List
              items={[
                'Name',
                'Email address',
                'Phone number',
                'Company name',
                'Project details and requirements',
                'Any other information you choose to include in your message',
              ]}
            />
            <P>
              We may also collect information contained in emails, telephone conversations and
              other communications you have with us.
            </P>
            <SubHeading>Technical Information</SubHeading>
            <P>
              When you visit our website, certain technical information may be collected through
              server logs and website technologies. This may include:
            </P>
            <List
              items={[
                'IP address',
                'Browser type and version',
                'Device information',
                'Pages visited',
                'Date and time of access',
                'Basic website usage and diagnostic information',
              ]}
            />
            <P>
              We use this information to operate, maintain and protect our website and understand
              how visitors use it.
            </P>
          </Section>

          <Section number={3} title="How We Use Your Information">
            <P>We use personal information for the following purposes:</P>
            <List
              items={[
                'To respond to enquiries and requests.',
                'To understand your software development requirements.',
                'To discuss potential projects and provide relevant information.',
                'To communicate about our services.',
                'To prepare proposals and discuss potential working arrangements.',
                'To operate, maintain and improve our website.',
                'To monitor website performance where permitted.',
                'To protect our website against misuse, security threats and unauthorised activity.',
                'To meet applicable legal obligations.',
              ]}
            />
            <P>
              We only use personal information for purposes that are relevant to our business and
              consistent with applicable data protection laws.
            </P>
          </Section>

          <Section number={4} title="Our Lawful Bases for Processing">
            <P>Under the UK GDPR, we must have a lawful basis for processing personal information.</P>
            <P>Depending on the circumstances, we rely on the following lawful bases:</P>
            <SubHeading>Legitimate interests</SubHeading>
            <P>
              We may process enquiry information and related communications to respond to business
              enquiries, manage communications, maintain website security and operate our business.
              We consider our interests carefully and take account of your privacy rights.
            </P>
            <SubHeading>Contract and pre-contractual steps</SubHeading>
            <P>
              Where you ask us to discuss or prepare a potential project, we may process relevant
              information to take steps at your request before entering into a contract or to
              fulfil an existing agreement.
            </P>
            <SubHeading>Legal obligations</SubHeading>
            <P>
              We may process or retain information where necessary to comply with applicable legal
              or regulatory requirements.
            </P>
            <SubHeading>Consent</SubHeading>
            <P>
              Where consent is required, such as for non-essential cookies or analytics
              technologies, we will request your consent before using them. You can withdraw your
              consent at any time.
            </P>
          </Section>

          <Section number={5} title="Cookies and Website Technologies">
            <P>Our website uses essential technologies to support its operation.</P>
            <P>
              We also use Google Tag Manager (GTM-N4W55GFS) to manage website tags. Depending on the
              tags configured, it may load analytics technologies to help us understand website
              usage.
            </P>
            <P>
              Non-essential analytics or marketing cookies and similar technologies will only be
              used where you have provided the required prior consent.
            </P>
            <P>
              We do not sell personal information. For more information, please read our{' '}
              <Link
                href="/cookie-policy"
                className="font-medium text-accent underline underline-offset-4 hover:opacity-80"
              >
                Cookie Policy
              </Link>
              .
            </P>
          </Section>

          <Section number={6} title="Who We Share Information With">
            <P>
              We may share relevant information with service providers that help us operate our
              website and manage communications.
            </P>
            <P>These may include:</P>
            <List
              items={[
                'Website hosting providers.',
                'Email and communication service providers.',
                'Analytics providers, where the relevant technologies are used with the required consent.',
              ]}
            />
            <P>
              These providers may process information on our behalf for the purposes described in
              this Privacy Policy.
            </P>
            <P>We do not sell, rent or trade your personal information to third parties.</P>
            <P>
              We may also disclose information where required by law or where necessary to protect
              our legal rights and the security of our business or website.
            </P>
          </Section>

          <Section number={7} title="How Long We Keep Your Information">
            <P>
              We retain personal information only for as long as it is reasonably necessary for the
              purpose for which it was collected.
            </P>
            <P>
              Enquiry records and related communications may be retained for up to 24 months after
              the enquiry or last relevant communication, unless a longer retention period is
              required or permitted by law.
            </P>
            <P>
              Other information, including technical records, is retained only for as long as
              necessary for website operation, security, analytics or other relevant purposes.
            </P>
            <P>
              When information is no longer needed, we take reasonable steps to delete it or
              otherwise dispose of it securely.
            </P>
          </Section>

          <Section number={8} title="How We Protect Your Information">
            <P>
              We take reasonable technical and organisational measures to protect personal
              information against unauthorised access, loss, misuse, alteration or disclosure.
            </P>
            <P>
              However, no website, electronic communication or data storage system can be
              guaranteed to be completely secure. You should avoid sending sensitive personal
              information through ordinary website enquiry forms or email unless it is necessary.
            </P>
          </Section>

          <Section number={9} title="Your Data Protection Rights">
            <P>Under applicable UK data protection laws, you may have the right to:</P>
            <List
              items={[
                'Access: Request a copy of the personal information we hold about you.',
                'Correction: Ask us to correct inaccurate or incomplete information.',
                'Deletion: Request that we delete your personal information where applicable.',
                'Restriction: Ask us to restrict how we use your information in certain circumstances.',
                'Objection: Object to processing based on legitimate interests in certain circumstances.',
                'Withdraw consent: Withdraw consent where we rely on it to process your information.',
              ]}
            />
            <P>These rights are subject to applicable legal conditions and exemptions.</P>
            <P>
              To exercise your rights, contact us using the details provided below. We may need to
              verify your identity before responding.
            </P>
            <P>
              You also have the right to raise a concern with the UK Information Commissioner&apos;s
              Office (ICO) if you believe your personal information has been handled unlawfully.
            </P>
          </Section>

          <Section number={10} title="External Websites">
            <P>Our website may contain links to third-party websites or services.</P>
            <P>
              We are not responsible for the privacy practices, content or security of external
              websites. We recommend reviewing their privacy policies before providing them with
              personal information.
            </P>
          </Section>

          <Section number={11} title="Changes to This Privacy Policy">
            <P>
              We may update this Privacy Policy when our website, business practices or legal
              requirements change.
            </P>
            <P>
              Any updated version will be published on this page with a revised last-updated date.
              We recommend reviewing this page periodically.
            </P>
          </Section>

          <Section number={12} title="Contact Us">
            <P>
              If you have questions about this Privacy Policy, want to exercise your data protection
              rights or need further information about how we handle personal information, contact
              us:
            </P>
            <P>Clickmasters Software Development Company</P>
            <P>Trading name: Clickmasters</P>
            <P>Address: London, United Kingdom</P>
            <P>Email: sales@clickmasterssoftwaredevelopmentcompany.co.uk</P>
            <P>Phone: +44 7988 576086</P>
          </Section>
        </div>
      </section>
    </main>
  );
}
