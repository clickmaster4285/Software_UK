export const metadata = {
  title: 'Cookie Policy | Clickmasters Software Development',
  description:
    'How Clickmasters Software Development Company uses cookies and similar technologies, in line with PECR and the UK GDPR.',
  alternates: {
    canonical: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/cookie-policy',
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

export default function CookiePolicyPage() {
  return (
    <main className="bg-background">
      <section className="relative overflow-hidden bg-primary text-text-light">
        <div className="absolute inset-0 bg-primary/90" />
        <div className="relative mx-auto max-w-4xl px-6 py-20 md:py-28">
          <h1 className="font-heading text-3xl font-bold md:text-5xl">Cookie Policy</h1>
          <p className="mt-6 text-sm text-white/70">Last updated: 3 December 2026</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 md:py-20">
        <div className="mb-12 space-y-4">
          <P>
            This Cookie Policy explains how Clickmasters Software Development Company, trading as
            Clickmasters, uses cookies and similar technologies on
            clickmasterssoftwaredevelopmentcompany.co.uk.
          </P>
          <P>
            We aim to use these technologies transparently and in accordance with applicable UK
            privacy laws, including the Privacy and Electronic Communications Regulations (PECR)
            and the UK General Data Protection Regulation (UK GDPR).
          </P>
        </div>

        <div className="space-y-12">
          <Section number={1} title="What Are Cookies?">
            <P>Cookies are small text files stored on your device when you visit a website.</P>
            <P>
              They help websites remember certain information, support essential functions and,
              where permitted, understand how visitors use a website.
            </P>
            <P>
              Some technologies perform similar functions to cookies, such as tags, scripts and
              tracking technologies. This policy covers these technologies where relevant.
            </P>
          </Section>

          <Section number={2} title="How We Use Cookies">
            <P>Our website uses essential technologies by default to support its basic operation.</P>
            <P>We also use Google Tag Manager to manage website tags.</P>
            <P>Google Tag Manager ID: GTM-N4W55GFS</P>
            <P>
              Google Tag Manager is a tag management tool. Depending on the tags configured through
              it, it may load analytics technologies that help us understand website visits and
              usage.
            </P>
            <P>
              Non-essential analytics or marketing cookies and similar technologies will only be
              activated after you have provided the required prior consent.
            </P>
          </Section>

          <Section number={3} title="Types of Cookies">
            <SubHeading>Strictly Necessary Cookies</SubHeading>
            <P>
              These cookies and similar technologies are required for essential website functions.
            </P>
            <P>
              They may support features such as website operation, security and the functioning of
              enquiry forms.
            </P>
            <P>
              Strictly necessary cookies do not require consent where they meet the applicable
              legal exemption.
            </P>

            <SubHeading>Analytics Cookies</SubHeading>
            <P>
              Analytics technologies can help us understand how visitors interact with our website.
            </P>
            <P>They may provide information about:</P>
            <List
              items={[
                'Pages visited.',
                'Website navigation.',
                'General visitor activity.',
                'Website performance.',
                'Technical issues and usage patterns.',
              ]}
            />
            <P>
              We only use non-essential analytics cookies or similar technologies after obtaining
              your prior consent.
            </P>

            <SubHeading>Marketing Cookies</SubHeading>
            <P>
              Marketing cookies are sometimes used to track visitors and support targeted
              advertising.
            </P>
            <P>We do not use advertising cookies or marketing trackers on this website.</P>
            <P>We also do not use social media tracking technologies on this website.</P>
          </Section>

          <Section number={4} title="Your Cookie Choices and Consent">
            <P>Essential cookies are used by default where necessary for the website to function.</P>
            <P>
              Non-essential cookies and similar technologies, including analytics or marketing
              technologies, will only be used where you have provided the required prior consent.
            </P>
            <P>
              You can choose whether to allow or reject non-essential cookies through the available
              cookie consent controls, where provided.
            </P>
            <P>
              You can also withdraw or change your consent where cookie consent controls are
              available.
            </P>
            <P>
              Rejecting non-essential cookies will not prevent you from browsing the main parts of
              our website.
            </P>
          </Section>

          <Section number={5} title="How to Block or Delete Cookies">
            <P>You can manage cookies through your web browser settings.</P>
            <P>Most browsers allow you to:</P>
            <List
              items={[
                'View cookies stored on your device.',
                'Delete existing cookies.',
                'Block cookies from specific websites.',
                'Block all cookies.',
                'Receive notifications when websites attempt to store cookies.',
              ]}
            />
            <P>
              The steps vary depending on your browser and device. Check your browser&apos;s help
              or privacy settings for instructions.
            </P>
            <P>
              Please be aware that blocking strictly necessary cookies may affect essential website
              functions. For example, our enquiry form may not work correctly if the cookies
              required for its operation are blocked.
            </P>
            <P>Deleting cookies may also remove previously saved cookie preferences.</P>
          </Section>

          <Section number={6} title="Third-Party Technologies">
            <P>We use Google Tag Manager (GTM-N4W55GFS) to manage website tags.</P>
            <P>
              Depending on the tags configured, it may load analytics technologies from third-party
              providers after the required consent has been obtained.
            </P>
            <P>
              These providers may process certain technical or usage information in accordance
              with their own privacy policies.
            </P>
            <P>
              Google Tag Manager itself is a tag management tool; its presence does not mean that
              every possible tracking technology is active.
            </P>
            <P>We do not use advertising cookies or social media trackers on this website.</P>
          </Section>

          <Section number={7} title="Changes to This Cookie Policy">
            <P>
              We may update this Cookie Policy when our website technologies, cookie practices or
              legal requirements change.
            </P>
            <P>Any revised version will be published on this page with an updated last-updated date.</P>
            <P>
              We recommend reviewing this page periodically to stay informed about our use of
              cookies and similar technologies.
            </P>
          </Section>

          <Section number={8} title="Contact Us">
            <P>
              If you have questions about this Cookie Policy or our use of cookies and similar
              technologies, contact us:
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
