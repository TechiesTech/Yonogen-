import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, CheckCircle2, Clock3, ExternalLink } from "lucide-react";
import { Navbar } from "./Navbar";
import { CallbackModal } from "./Modals";
import { usePageMeta } from "../hooks/usePageMeta";

const faqs = [
  ["What are the basic work visa requirements for Indians in 2027?", "Common requirements may include a valid passport, a qualifying job offer where required, relevant qualifications, work-experience evidence and supporting documents. Exact requirements depend on the country and visa category."],
  ["Can Indians apply for a work visa without a job offer?", "Some countries offer routes that do not require a job offer, but many employer-sponsored work visas do. Check the eligibility rules of the specific route."],
  ["Is IELTS compulsory for an overseas work visa?", "No. IELTS is not compulsory for every country or visa category. Some routes accept other recognised English-language evidence, provide exemptions or have no test requirement."],
  ["How much bank balance is required for a work visa?", "There is no single requirement for all work visas. Some categories require maintenance funds, while others do not. Follow the official checklist for your application."],
  ["Can I take my family with me?", "Some work visa categories allow eligible spouses or children to accompany the main applicant. Dependant eligibility and work rights vary by country."],
  ["How long does a work visa take to process?", "Processing times vary by country, visa category, application location and individual circumstances. Check the relevant government website for current estimates."],
  ["Are educational certificates necessary?", "Many skilled routes require educational or professional qualifications. Other occupations may rely more heavily on trade certificates, licences or work experience."],
  ["Do I need a Police Clearance Certificate?", "A police certificate may be required to meet character requirements, but whether it is compulsory depends on the destination and applicant."],
  ["Can I change employers after receiving a work visa?", "It depends on the visa conditions. Employer-specific permits may require a new application, sponsorship or approval before changing employers."],
  ["Can Yologen help me prepare my work visa documents?", "Yologen can provide guidance on visa preparation and supporting documents. Contact the team to understand the assistance available for your intended destination."],
];

export const WorkVisa2027BlogPage: React.FC = () => {
  const [callbackModalOpen, setCallbackModalOpen] = useState(false);
  const [searchParams] = useSearchParams();
  const isEmbedded = searchParams.get("embedded") === "true";
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  usePageMeta({
    title: "Work Visa Requirements for Indians in 2027: Documents & Guide",
    description: "Explore 2027 work visa requirements for Indians, including documents, eligibility and application steps for the UK, Canada, Australia, Germany and the USA.",
    canonical: "https://yologen.in/blogs/work-visa-requirements-for-indians-2027",
  });

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans">
      {!isEmbedded && <Navbar onOpenCounselling={() => setCallbackModalOpen(true)} />}
      <header className="bg-gradient-to-br from-[#8408FC] to-[#5e09aa] text-white px-4 py-14 sm:py-20">
        <div className="max-w-4xl mx-auto">
          {!isEmbedded && (
            <Link to="/blogs" className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white">
              <ArrowLeft className="w-4 h-4" /> All blogs
            </Link>
          )}
          <p className="mt-8 inline-flex px-3 py-1.5 rounded-full bg-white/12 border border-white/20 text-xs font-bold">Work Visa</p>
          <h1 className="mt-5 text-3xl sm:text-5xl font-extrabold leading-tight">
            Work Visa Requirements for Indians in 2027
          </h1>
          <p className="mt-5 max-w-3xl text-white/80 text-base sm:text-lg">
            Complete documents checklist and application guide
          </p>
          <div className="mt-6 flex flex-wrap gap-5 text-sm text-white/75">
            <span className="inline-flex items-center gap-2"><CalendarDays className="w-4 h-4" /> 28 December 2026</span>
            <span className="inline-flex items-center gap-2"><Clock3 className="w-4 h-4" /> 12 min read</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <article className="article-copy leading-7 text-slate-700">
          <p>Planning to work abroad in 2027? Whether you are a skilled professional, an experienced worker or a recent graduate exploring international career opportunities, understanding the right work visa is an important first step.</p>
          <p>The UK, Canada, Australia, Germany and the USA offer different employment-based immigration routes. Each country has its own visa categories, eligibility rules, employer requirements and application process. A job offer alone does not guarantee a work visa.</p>

          <h2>1. What Is a Work Visa?</h2>
          <p>A work visa is an official immigration permission that allows a foreign national to enter or stay in another country for employment under specified conditions.</p>
          <ul>
            <li><strong>Employer-sponsored:</strong> An eligible employer offers you a job and completes the sponsorship or nomination steps.</li>
            <li><strong>Employer-specific:</strong> You may work for a particular employer in a specified role.</li>
            <li><strong>Open work permit:</strong> An eligible applicant may work for one or more employers, subject to permit conditions.</li>
            <li><strong>Skilled worker visa:</strong> Designed for applicants with qualifications, professional experience or skills required in the destination country.</li>
          </ul>

          <h2>2. General Work Visa Requirements for Indians</h2>
          <ul>
            <li>Valid passport meeting the destination country's travel-document rules</li>
            <li>A genuine job offer where the selected route requires one</li>
            <li>Relevant degrees, professional qualifications or trade certifications</li>
            <li>Work experience in the nominated occupation, where required</li>
            <li>Recognised language-test results or another accepted form of language evidence</li>
            <li>Medical, police and character requirements</li>
            <li>Employer sponsorship, nomination or petition</li>
            <li>Financial evidence or maintenance funds, when required</li>
          </ul>
          <p>Meeting these general conditions does not guarantee approval. The relevant authority assesses each application under the rules of the selected visa category.</p>

          <h2>3. Complete Work Visa Documents Checklist</h2>
          <h3>Personal and identity documents</h3>
          <ul><li>Valid Indian passport</li><li>Passport pages showing personal details and travel history</li><li>Passport photographs meeting official specifications</li><li>Birth or marriage certificate, if applicable</li><li>Previous passports and name-change evidence, if requested</li><li>Completed visa application form</li></ul>
          <h3>Employment documents</h3>
          <ul><li>Official job offer letter and signed employment contract</li><li>Sponsor or nomination details</li><li>Employer registration or licence information</li><li>Job description, salary and working-hours details</li><li>Experience letters, payslips and employment records</li></ul>
          <h3>Education and professional documents</h3>
          <ul><li>Degrees, diplomas and academic transcripts</li><li>Professional or trade certificates</li><li>Skills assessment or qualification recognition</li><li>Professional registration or licence for regulated occupations</li></ul>
          <h3>Financial and supporting documents</h3>
          <ul><li>Recent bank statements and salary slips</li><li>Tax documents, where relevant</li><li>Maintenance-funds evidence, if required</li><li>Accommodation or initial-arrangement evidence, if requested</li></ul>
          <h3>Health and character documents</h3>
          <ul><li>Required medical examination results</li><li>Police Clearance Certificate</li><li>Health insurance evidence</li><li>Biometrics and documents for accompanying family members</li></ul>
          <div className="my-7 rounded-xl border-l-4 border-[#8408FC] bg-[#f8f0ff] px-5 py-4 text-sm">
            <strong>Important:</strong> Follow the personalised checklist issued by the immigration authority or visa application centre. A general checklist does not replace official instructions.
          </div>

          <h2>4. Country-Wise Work Visa Requirements</h2>
          <h3>United Kingdom</h3>
          <p>The UK Skilled Worker route requires a job offer from a Home Office-approved sponsor and a Certificate of Sponsorship (CoS). The role must be eligible, and the salary must meet the applicable general and occupation-specific thresholds. Applicants generally need English at level B2.</p>
          <p>Checked 22 December 2026, the salary is usually at least £41,700 a year or the occupation going rate, whichever is higher. The Immigration Salary List closes for new CoS from 1 January 2027, and a shorter Temporary Shortage List applies until 31 July 2028.</p>
          <p><a href="https://www.gov.uk/skilled-worker-visa" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5">Official UK guidance <ExternalLink className="w-4 h-4" /></a></p>

          <h3>Canada</h3>
          <p>Employer-specific work permits often require a positive Labour Market Impact Assessment (LMIA). Some jobs are LMIA-exempt and may require an employer-submitted offer of employment and offer number. The permit type determines the exact process.</p>
          <p>Canada generally does not process low-wage LMIA applications in census metropolitan areas with 6% or higher unemployment, unless an exemption applies.</p>
          <p><a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/permit-outside.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5">Official Canada guidance <ExternalLink className="w-4 h-4" /></a></p>

          <h3>Australia</h3>
          <p>Australia's Skills in Demand visa (subclass 482) includes employer-sponsored streams. Core Skills applicants generally need an approved employer nomination, an eligible occupation, at least one year of relevant experience, the required English level and a skills assessment where applicable.</p>
          <p>For nominations lodged from 1 July 2026 to 30 June 2027, the Core Skills Income Threshold is A$79,423 a year, or the higher market salary rate.</p>
          <p><a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skills-in-demand-visa-subclass-482" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5">Official Australia guidance <ExternalLink className="w-4 h-4" /></a></p>

          <h3>Germany</h3>
          <p>Germany offers routes for qualified professionals and the EU Blue Card. Qualification recognition is important for many occupations. The expected 2027 Blue Card salary thresholds are €53,100 gross per year or €48,108.60 for eligible shortage occupations and applicants. Confirm current figures before applying.</p>
          <p>The Opportunity Card may allow eligible applicants to remain for up to one year while seeking work, subject to qualification, language and financial conditions.</p>
          <p><a href="https://www.make-it-in-germany.com/en/visa-residence/types/work-qualified-professionals" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5">Official Germany guidance <ExternalLink className="w-4 h-4" /></a></p>

          <h3>United States</h3>
          <p>The USA offers petition-based categories including H-1B, L-1, O-1 and H-2A/H-2B. For most temporary worker categories, the employer files a petition before the applicant applies for a visa.</p>
          <p>Since the FY 2027 H-1B season, cap-subject selection is weighted by wage level. Higher-paid offers have a better selection position. An additional $100,000 payment was also announced for certain new petitions; USCIS is not collecting it while a court order remains in effect. Check the latest status before accepting an offer.</p>
          <p><a href="https://travel.state.gov/content/travel/en/us-visas/employment/temporary-worker-visas.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5">Official US visa guidance <ExternalLink className="w-4 h-4" /></a></p>

          <h2>5. How to Apply for a Work Visa from India</h2>
          <ol>
            <li><strong>Choose the destination and visa category.</strong></li>
            <li><strong>Find a genuine job opportunity.</strong> Verify employers and avoid unexplained upfront payments.</li>
            <li><strong>Check eligibility.</strong> Review occupation, salary, experience and language requirements.</li>
            <li><strong>Collect documents.</strong> Prepare identity, employment, education and financial evidence.</li>
            <li><strong>Complete the employer process.</strong> Sponsorship, nomination, LMIA or petition steps may apply.</li>
            <li><strong>Submit the official visa application.</strong></li>
            <li><strong>Attend biometrics or medical examinations.</strong></li>
            <li><strong>Wait for the decision.</strong> Do not make irreversible travel arrangements before approval.</li>
          </ol>

          <h2>6. Common Work Visa Application Mistakes</h2>
          <ul>
            <li>Applying under the wrong visa category</li>
            <li>Accepting an unverified or misleading job offer</li>
            <li>Submitting incomplete employment or education records</li>
            <li>Providing inconsistent job dates, salary details or personal information</li>
            <li>Ignoring qualification recognition or professional licensing</li>
            <li>Submitting unclear scans or incorrect translations</li>
            <li>Relying on outdated thresholds, occupation lists or fees</li>
            <li>Providing false information or altered documents</li>
          </ul>

          <h2>7. How Yologen Can Help</h2>
          <p>Yologen can help organise supporting documents, identify documents that may need translation or verification and explain general application stages. Our guidance does not guarantee visa approval, a job offer or employment placement; immigration decisions are made solely by the relevant authority.</p>

          <h2>Frequently Asked Questions</h2>
          <div className="space-y-3 not-prose">
            {faqs.map(([question, answer], index) => (
              <details key={question} className="group rounded-xl border border-slate-200 px-5 py-4 open:border-[#c98fff] open:bg-[#fdfbff]">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-bold text-slate-900">
                  <span>{index + 1}. {question}</span>
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-[#8408FC] group-open:rotate-180 transition-transform" />
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>

          <h2>Official references</h2>
          <ul>
            <li><a href="https://www.gov.uk/skilled-worker-visa" target="_blank" rel="noopener noreferrer">UK Skilled Worker visa <ExternalLink className="inline w-3.5 h-3.5" /></a></li>
            <li><a href="https://www.gov.uk/government/publications/statement-of-changes-to-the-immigration-rules-hc-791-10-december-2026" target="_blank" rel="noopener noreferrer">UK immigration rule changes for 2027 <ExternalLink className="inline w-3.5 h-3.5" /></a></li>
            <li><a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/permit-outside.html" target="_blank" rel="noopener noreferrer">Canada work permits <ExternalLink className="inline w-3.5 h-3.5" /></a></li>
            <li><a href="https://www.canada.ca/en/employment-social-development/services/foreign-workers/refusal.html" target="_blank" rel="noopener noreferrer">Canada low-wage LMIA restrictions <ExternalLink className="inline w-3.5 h-3.5" /></a></li>
            <li><a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skills-in-demand-visa-subclass-482" target="_blank" rel="noopener noreferrer">Australia Skills in Demand visa (subclass 482) <ExternalLink className="inline w-3.5 h-3.5" /></a></li>
            <li><a href="https://www.make-it-in-germany.com/en/visa-residence/types/work-qualified-professionals" target="_blank" rel="noopener noreferrer">Germany work visa for qualified professionals <ExternalLink className="inline w-3.5 h-3.5" /></a></li>
            <li><a href="https://travel.state.gov/content/travel/en/us-visas/employment/temporary-worker-visas.html" target="_blank" rel="noopener noreferrer">US temporary worker visas <ExternalLink className="inline w-3.5 h-3.5" /></a></li>
            <li><a href="https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations" target="_blank" rel="noopener noreferrer">USCIS H-1B updates <ExternalLink className="inline w-3.5 h-3.5" /></a></li>
          </ul>

          <h2>Conclusion</h2>
          <p>Applying for a work visa from India in 2027 requires careful planning, the correct visa category and accurate supporting documents. The UK, Canada, Australia, Germany and the USA each have different employer and applicant requirements. Prepare early and verify official guidance before applying.</p>
          <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#8408FC] to-[#5e09aa] p-7 text-white">
            <h3 className="text-xl font-bold">Planning your next career step abroad?</h3>
            <p className="mt-2 text-white/80">Get guidance on visa preparation and documentation from Yologen.</p>
            <button onClick={() => setCallbackModalOpen(true)} className="mt-5 inline-flex px-5 py-3 rounded-full bg-white text-[#710bd3] text-sm font-bold cursor-pointer">
              Request guidance
            </button>
          </div>
          <p className="mt-8 text-sm text-slate-500"><strong>Disclaimer:</strong> This article provides general information for Indian applicants, reviewed on 22 December 2026, for 2027 planning. Immigration rules and requirements may change. It is not legal or immigration advice and does not guarantee visa approval or employment.</p>
        </article>
      </main>

      {callbackModalOpen && <CallbackModal isOpen={callbackModalOpen} onClose={() => setCallbackModalOpen(false)} />}

      <style>{`
        .article-copy h2 { margin-top: 2.5rem; margin-bottom: 1rem; color: #0f172a; font-size: 1.625rem; line-height: 2rem; font-weight: 800; }
        .article-copy h3 { margin-top: 1.75rem; margin-bottom: .75rem; color: #0f172a; font-size: 1.2rem; line-height: 1.75rem; font-weight: 800; }
        .article-copy p { margin: .85rem 0; }
        .article-copy ul, .article-copy ol { margin: .85rem 0; padding-left: 1.25rem; }
        .article-copy ul { list-style: disc; }
        .article-copy ol { list-style: decimal; }
        .article-copy li { margin: .45rem 0; padding-left: .25rem; }
        .article-copy a { color: #0645ad; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
        .article-copy a:visited { color: #0b0080; }
        .article-copy a:hover { color: #3366cc; }
      `}</style>
    </div>
  );
};
