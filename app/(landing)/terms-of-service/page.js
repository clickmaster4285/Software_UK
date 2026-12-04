import Link from 'next/link';

export const metadata = {
  title: 'Terms of Service | Clickmasters Software Development',
  description:
    'The terms for using the Clickmasters Software Development Company website, governed by the laws of England and Wales.',
  alternates: {
    canonical: 'https://clickmasterssoftwaredevelopmentcompany.co.uk/terms-of-service',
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

const linkClass = 'font-medium text-accent underline underline-offset-4 hover:opacity-80';

export default function TermsOfServicePage() {
  return (
    <main className="bg-background">
      <section className="relative overflow-hidden bg-primary text-text-light">
        <div className="absolute inset-0 bg-primary/90" />
        <div className="relative mx-auto max-w-4xl px-6 py-20 md:py-28">
          <h1 className="font-heading text-3xl font-bold md:text-5xl">Terms of Service</h1>
          <p className="mt-6 text-sm text-white/70">Last updated: 3 December 2026</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 md:py-20">
        <div className="mb-12 space-y-4">
          <P>
            Welcome to clickmasterssoftwaredevelopmentcompany.co.uk, the website of Clickmasters
            Software Development Company, trading as Clickmasters.
          </P>
          <P>
            These Terms of Service explain the conditions for using our website. By accessing or
            using this website, you agree to follow these terms. If you do not agree, please do not
            use the website.
          </P>
          <P>
            Please note that these terms cover website use only. Any software development project
            or paid service is governed by a separate written agreement.
          </P>
        </div>

        <div className="space-y-12">
          <Section number={1} title="About Clickmasters">
            <P>
              Clickmasters Software Development Company, trading as Clickmasters, provides software
              development and related technology services.
            </P>
            <P>Our services include:</P>
            <List
              items={[
                'Custom software development',
                'Web development',
                'Mobile app development',
                'AI development',
                'SaaS product development',
                'MVP development',
                'Enterprise software development',
                'API development and integration',
                'Microservices development',
                'Backend development',
                'Frontend development',
                'Desktop application development',
              ]}
            />
            <P>
              Our website provides information about these services and allows prospective clients
              to contact us about potential projects.
            </P>
            <P>Contact details:</P>
            <List
              items={[
                'Email: sales@clickmasterssoftwaredevelopmentcompany.co.uk',
                'Phone: +44 7988 576086',
                'Address: London, United Kingdom',
              ]}
            />
          </Section>

          <Section number={2} title="Purpose of This Website">
            <P>
              This website is intended to introduce our company, explain our services and provide a
              way for potential clients to contact us.
            </P>
            <P>
              Information on this website is provided for general information purposes. It does
              not automatically create an offer, guarantee of service availability or commitment to
              undertake a project.
            </P>
            <P>
              Submitting an enquiry, sending an email or contacting us by telephone does not create
              a contract, retainer or obligation for either party to begin work.
            </P>
            <P>
              A project only proceeds under a separate written agreement accepted by the relevant
              parties.
            </P>
          </Section>

          <Section number={3} title="Project Proposals and Agreements">
            <P>
              Any paid software development project will be governed by a separate written
              proposal, statement of work or other project agreement.
            </P>
            <P>That agreement will set out the relevant project terms, which may include:</P>
            <List
              items={[
                'Project scope and deliverables.',
                'Development requirements.',
                'Project milestones and timelines.',
                'Fees and payment arrangements.',
                'Responsibilities of each party.',
                'Ownership of project deliverables.',
                'Any applicable project-specific conditions.',
              ]}
            />
            <P>
              The separate written agreement takes precedence over general website information
              where the two cover the same project matter.
            </P>
          </Section>

          <Section number={4} title="Pricing and Project Estimates">
            <P>
              Our project prices are determined according to the requirements, scope and
              complexity of each project.
            </P>
            <P>Published starting prices are:</P>
            <List
              items={[
                'MVP development: From £8,000.',
                'Custom software development: From £25,000.',
                'Enterprise platform development: From £60,000.',
              ]}
            />
            <P>
              These figures are starting prices for general guidance and are not fixed quotations
              or guaranteed final project costs.
            </P>
            <P>
              The actual price for a project will be provided in a proposal or statement of work
              addressed to the client.
            </P>
            <P>
              Any project price, timeline or technical approach is valid only when included in the
              relevant written proposal or statement of work. General website information,
              discussions or preliminary estimates do not constitute a confirmed project
              commitment.
            </P>
          </Section>

          <Section number={5} title="Discovery Phase">
            <P>A discovery phase is a paid part of the project planning process.</P>
            <P>
              It allows the project requirements, objectives, scope and technical considerations to
              be explored before development begins.
            </P>
            <P>
              If you proceed with the development project, the discovery fee will be adjusted
              against the project cost as set out in the relevant proposal or statement of work.
            </P>
            <P>The applicable discovery fee and arrangements will be confirmed in writing.</P>
          </Section>

          <Section number={6} title="Intellectual Property and Ownership">
            <P>
              The content published on this website, including its text, design and code, belongs
              to Clickmasters Software Development Company unless otherwise stated.
            </P>
            <P>
              You may view the website and share links to its pages for legitimate purposes. You
              must not reproduce or present our website content as your own or use it in another
              product without permission.
            </P>
            <SubHeading>Ownership of Client Projects</SubHeading>
            <P>
              Software and other work built for a client under a project agreement are owned by the
              client, in accordance with the ownership terms of that agreement.
            </P>
            <P>
              The applicable proposal or statement of work will set out the relevant deliverables
              and any project-specific ownership arrangements.
            </P>
          </Section>

          <Section number={7} title="Acceptable Use">
            <P>You may use this website to:</P>
            <List
              items={[
                'Read information about our company and services.',
                'Explore the services we offer.',
                'Contact us about a potential project.',
                'Share links to our website pages.',
              ]}
            />
            <P>You must not:</P>
            <List
              items={[
                'Copy or reproduce website pages for use in another product or service without permission.',
                'Scrape website content into datasets or other collections without permission.',
                'Present our website text or content as your own.',
                'Attempt to gain unauthorised access to the website or its systems.',
                'Attempt to break, overload, disrupt or interfere with the website.',
                'Bypass website security or access controls.',
                "Use the website in a way that violates applicable laws or infringes another party's rights.",
              ]}
            />
            <P>
              We may take reasonable steps to protect the website and restrict activity that
              breaches these terms.
            </P>
          </Section>

          <Section number={8} title="Website Information and Availability">
            <P>
              We aim to keep the information on our website clear and useful. However, service
              descriptions, technical information, pricing examples and other content may change
              over time.
            </P>
            <P>
              The website is provided as published. We do not guarantee that all information will
              always be complete, current, uninterrupted or free from errors.
            </P>
            <P>
              We may update, change, suspend or remove website content or features when necessary.
            </P>
          </Section>

          <Section number={9} title="Limitation of Liability">
            <P>
              To the extent permitted by applicable law, the website is provided without guarantees
              that it will always be available, error-free or suitable for every purpose.
            </P>
            <P>
              We are not responsible for decisions made solely on the basis of general information
              published on this website.
            </P>
            <P>
              Liability relating to a contracted software development project, including the
              relevant responsibilities and remedies, will be governed by the separate written
              project agreement.
            </P>
            <P>
              Nothing in these terms excludes or limits liability where doing so would be unlawful,
              including liability that cannot legally be excluded or limited.
            </P>
          </Section>

          <Section number={10} title="Third-Party Websites">
            <P>
              Our website may include links to external websites or third-party resources for
              convenience or additional information.
            </P>
            <P>
              We do not control these websites and are not responsible for their content,
              availability, products, services or policies.
            </P>
            <P>Accessing external websites is at your own discretion.</P>
          </Section>

          <Section number={11} title="Privacy and Cookies">
            <P>
              Your use of this website is also subject to our{' '}
              <Link href="/privacy-policy" className={linkClass}>
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link href="/cookie-policy" className={linkClass}>
                Cookie Policy
              </Link>
              .
            </P>
            <P>
              These policies explain how we collect and use personal information and how cookies
              and similar technologies operate on our website.
            </P>
          </Section>

          <Section number={12} title="Changes to These Terms">
            <P>
              We may revise these Terms of Service when our website, business operations or legal
              requirements change.
            </P>
            <P>The updated version will be published on this page with a revised last-updated date.</P>
            <P>
              Your continued use of the website after changes are published means you accept the
              updated terms, to the extent permitted by applicable law.
            </P>
          </Section>

          <Section number={13} title="Governing Law">
            <P>These Terms of Service are governed by the laws of England and Wales.</P>
            <P>
              Any disputes concerning these website terms will be subject to the applicable courts
              of England and Wales, subject to any mandatory legal rights that apply.
            </P>
          </Section>

          <Section number={14} title="Contact Us">
            <P>If you have questions about these Terms of Service, please contact:</P>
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
