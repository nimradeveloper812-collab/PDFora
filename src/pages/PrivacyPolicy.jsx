import React from 'react';
import SeoHelmet from '../components/common/SeoHelmet';
import { ShieldCheck } from 'lucide-react';

const SECTIONS = [
  {
    title: '1. Information We Collect & How We Use It',
    content: `**Browser tools:** Tools such as Merge PDF, Split PDF and Rotate PDF work on your device. PDFora does not upload the files for those operations.

**Office conversions:** Word, Excel and PowerPoint to PDF send the selected document to our server over HTTPS. LibreOffice reads it to generate a PDF and returns the result to your browser. Only upload files you have permission to process.

**Visits and analytics:** Our hosting provider receives technical details such as your IP address and requested URL to deliver the site. With permission, Google Analytics uses browser identifiers and page activity to measure visits.

**Support:** Our contact form sends your name, email address and message through Resend so we can reply. Please keep document contents and passwords out of support messages.`,
  },
  {
    title: '2. File Retention & Deletion Policy',
    content: `Browser tools work with local copies. Closing a tab does not delete the original file or downloads saved on your device.

For Office conversions, the server receives the file in memory. The converter uses temporary working files during processing and attempts to clean them up afterwards. PDFora does not provide an online file archive or recovery service. If a document must stay on your device, export it to PDF in the original Office application instead.`,
  },
  {
    title: '3. Cookies & Advertising Technologies',
    content: `PDFora uses cookies and browser storage technologies to maintain platform features and sustain our free service:

**Strictly Necessary Cookies:** Local browser storage used to remember interface preferences, such as selected settings or theme preferences. These are essential for the platform to function.

**Analytics Cookies:** If you opt in, Google Analytics uses browser identifiers to measure visits and tool usage.

**Google AdSense:** With your permission, Google and its advertising partners may use cookies, web beacons, IP addresses and device identifiers to deliver and measure ads. Where permitted, ads may be personalized using visits to this and other websites. PDFora does not send document contents to Google for advertising.

How Google uses information from partner sites: https://policies.google.com/technologies/partner-sites

**Managing Your Ad Preferences:**
Open Cookie settings in the footer to change your analytics and advertising choices. Turning off an active service reloads the page. You can also manage personalized ads with Google:
• Google Ad Settings: https://myadcenter.google.com/
• Google Privacy Policy: https://policies.google.com/technologies/ads
• Digital Advertising Alliance Opt-Out: https://www.aboutads.info/choices
• Network Advertising Initiative Opt-Out: https://optout.networkadvertising.org/

Google’s personalization controls affect the kinds of ads you see. To disable PDFora’s optional advertising, open Cookie settings and choose Essential Only.`,
  },
  {
    title: '4. Security Standards',
    content: `PDFora uses HTTPS for web traffic and Office uploads. Keep your browser updated and check that you are on pdfora.nimradev.site before selecting a file.

If you discover a security vulnerability or concern, please report it to our team at contact@nimradev.site.`,
  },
  {
    title: '5. Third-Party Service Providers',
    content: `PDFora partners with trusted technology providers to support our free platform. Each is governed by their own privacy policies:

• **Google AdSense:** Provides advertising inventory subject to Google's Privacy Policy and Publisher Policies. Google may use cookies to deliver personalized ads.
• **Google Analytics:** Uses browser identifiers to provide usage statistics to help us improve the platform.
• **Cloud Hosting & CDN:** High-performance infrastructure for fast, reliable content delivery worldwide.
• **Resend Email API:** Securely routes customer support messages without storing user files.

We do not sell, rent, or trade your personal information with any third party for marketing purposes.`,
  },
  {
    title: '6. Children\'s Privacy',
    content: `PDFora is not directed at children under the age of 13. We do not knowingly collect or solicit personal information from children. If you believe a child has submitted personal information through our platform, please contact us immediately at contact@nimradev.site so we can take appropriate action and remove that information.`,
  },
  {
    title: '7. Your Rights (GDPR & CCPA/CPRA)',
    content: `You can use these controls or contact us about your information. Additional rights depend on where you live.

• **Right to Access:** Inquire about any personal data handled during support communications.
• **Right to Erasure:** Request removal of support correspondence and any associated data.
• **Right to Opt-Out:** Reject non-essential cookies and personalized ad targeting at any time.
• **Right to Non-Discrimination:** Equal access to all free tools regardless of your privacy choices.

To exercise any of these rights, email us at contact@nimradev.site.`,
  },
  {
    title: '8. Updates to This Policy',
    content: `We may update this Privacy Policy periodically to reflect technological enhancements, new tools, or regulatory requirements. Material updates will be reflected in the "Last Updated" timestamp at the top of this document. We encourage you to review this policy periodically. Continued use of PDFora after any changes constitutes your acceptance of the updated policy.`,
  },
  {
    title: '9. Contact Us',
    content: `For any questions, concerns, or requests regarding this Privacy Policy or our data protection practices, please contact us:

• **Email:** contact@nimradev.site
• **Platform:** PDFora — pdfora.nimradev.site
`,
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="pt-16 pb-20 min-h-screen bg-white dark:bg-[#0D0D14] text-zinc-900 dark:text-white transition-colors">
      <SeoHelmet
        title="Privacy Policy — PDFora | Secure & In-Browser PDF Suite"
        description="Read the PDFora Privacy Policy. Learn which tools process files locally and when temporary server processing is used."
        canonical="https://pdfora.nimradev.site/privacy-policy"
      >
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebPage',
                '@id': 'https://pdfora.nimradev.site/privacy-policy#webpage',
                'name': 'Privacy Policy — PDFora',
                'url': 'https://pdfora.nimradev.site/privacy-policy',
                'description': 'Read how PDFora handles files, temporary Office conversions, analytics and cookies.',
              },
              {
                '@type': 'BreadcrumbList',
                'itemListElement': [
                  { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://pdfora.nimradev.site/' },
                  { '@type': 'ListItem', 'position': 2, 'name': 'Privacy Policy', 'item': 'https://pdfora.nimradev.site/privacy-policy' },
                ],
              },
            ],
          })}
        </script>
      </SeoHelmet>

      {/* Hero */}
      <section
        className="py-12 px-4 sm:px-6 lg:px-8 text-center bg-[#F8FAFC] dark:bg-[#141622] border-b border-zinc-200 dark:border-[#2A2E45] transition-colors"
        aria-labelledby="privacy-heading"
      >
        <div className="max-w-3xl mx-auto space-y-4">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" aria-hidden="true" />
            <span>Privacy-First Architecture</span>
          </div>
          <h1
            id="privacy-heading"
            className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-white font-heading"
          >
            Privacy Policy
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 font-sans">
            Last Updated: <strong className="text-zinc-700 dark:text-zinc-200">December 23, 2026</strong>
          </p>
          <p className="text-sm leading-relaxed max-w-xl mx-auto text-zinc-600 dark:text-zinc-300 font-sans">
            Most tools process files in your browser. Word, Excel and PowerPoint to PDF use temporary server processing with LibreOffice.
          </p>
        </div>
      </section>

      {/* Summary Banner */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div
          className="rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center bg-zinc-50 dark:bg-[#141622] border border-zinc-200 dark:border-[#2A2E45]"
        >
          {[{ val: '0 Bytes', lbl: 'Server file storage' }, { val: 'In-Browser', lbl: 'Client-side processing' }, { val: '100% Free', lbl: 'No account required' }].map(({ val, lbl }) => (
            <div key={lbl} className="space-y-1">
              <div className="text-2xl font-black text-purple-600 dark:text-purple-400 font-heading">{val}</div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 font-sans">{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Policy Sections */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-5">
        {SECTIONS.map((section, idx) => (
          <div
            key={idx}
            className="rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#141622] border border-zinc-200 dark:border-[#2A2E45] shadow-xs"
          >
            <h2
              className="text-base sm:text-lg font-extrabold mb-4 flex items-start gap-2 text-zinc-900 dark:text-white font-heading"
            >
              <span className="shrink-0 text-purple-600 dark:text-purple-400">{section.title.split('.')[0]}.</span>
              <span>{section.title.split('. ').slice(1).join('. ')}</span>
            </h2>
            <div className="text-sm leading-relaxed space-y-3 text-zinc-600 dark:text-zinc-300 font-sans">
              {section.content.split('\n\n').map((para, i) => {
                // Render each paragraph, converting **bold**, URLs, and newlines
                const renderInline = (text) =>
                  text.split(/(https?:\/\/[^\s,]+|\*\*.*?\*\*)/g).map((part, pIdx) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                      return (
                        <strong key={pIdx} className="text-zinc-900 dark:text-white font-bold">
                          {part.slice(2, -2)}
                        </strong>
                      );
                    }
                    // Render https:// URLs as real clickable links
                    if (part.startsWith('http')) {
                      return (
                        <a
                          key={pIdx}
                          href={part}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-purple-600 dark:text-purple-400 underline underline-offset-2 hover:text-purple-700 dark:hover:text-purple-300 break-all"
                        >
                          {part}
                        </a>
                      );
                    }
                    return part;
                  });

                return (
                  <p key={i} className="whitespace-pre-line">
                    {renderInline(para)}
                  </p>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
