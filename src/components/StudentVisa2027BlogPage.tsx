import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock3, ExternalLink } from "lucide-react";
import { Navbar } from "./Navbar";
import { CallbackModal } from "./Modals";
import { usePageMeta } from "../hooks/usePageMeta";

const officialReferences = [
  ["USA student visa", "U.S. Department of State", "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html"],
  ["UK Student visa", "GOV.UK: overview and fees", "https://www.gov.uk/student-visa"],
  ["UK money requirement", "GOV.UK: money you need", "https://www.gov.uk/student-visa/money"],
  ["UK English requirement", "GOV.UK: knowledge of English", "https://www.gov.uk/student-visa/knowledge-of-english"],
  ["Canada funds", "IRCC: proof of financial support", "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html"],
  ["Australia Genuine Student", "Home Affairs: Genuine Student requirement", "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500/genuine-student-requirement"],
  ["Australia visa charge", "Study Australia: visa application", "https://www.studyaustralia.gov.au/en/plan-your-move/visa-application"],
  ["Germany student visa checklist", "German Missions in India", "https://india.diplo.de/in-en/service/visa/studium-1675340"],
  ["Germany financial proof", "German Missions in India", "https://india.diplo.de/in-en/service/visa/studium-1675340"],
  ["APS India", "Academic Evaluation Centre", "https://aps-india.de/"],
];

const faqs = [
  ["Can I get a student visa without IELTS?", "Often yes, if your university and visa route accept another test or an exemption. Check the requirements for your course and destination before booking a test."],
  ["How many months of bank statements do I need?", "It differs by country. The UK requires funds to be held for 28 consecutive days. Follow the current official checklist for your destination."],
  ["Can I use my parents’ money?", "In many cases, yes, with relationship proof and their written consent or sponsorship, as required by the country."],
  ["Is an SOP compulsory?", "Not everywhere. Australia uses Genuine Student questions, while other routes may ask for a study plan or motivation letter."],
  ["Can incomplete documents lead to refusal?", "Yes. Missing or inconsistent documents can lead to delays or refusal."],
  ["Can Yologen guarantee my visa?", "No. Visa decisions are made only by the relevant government authority; no consultancy can guarantee a visa."],
];

export const StudentVisa2027BlogPage: React.FC = () => {
  const [callbackModalOpen, setCallbackModalOpen] = useState(false);
  const [searchParams] = useSearchParams();
  const isEmbedded = searchParams.get("embedded") === "true";
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  usePageMeta({
    title: "Student Visa Documents Checklist for Indians in 2027",
    description: "Student visa checklist for Indians in 2027: documents, proof of funds and fees for the USA, UK, Canada, Australia and Germany.",
    canonical: "https://yologen.in/blogs/student-visa-documents-checklist-for-indians",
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
          <p className="mt-8 inline-flex px-3 py-1.5 rounded-full bg-white/12 border border-white/20 text-xs font-bold">Student Visa</p>
          <h1 className="mt-5 text-3xl sm:text-5xl font-extrabold leading-tight">
            Student Visa Documents Checklist for Indians in 2027
          </h1>
          <p className="mt-5 max-w-3xl text-white/80 text-base sm:text-lg">
            USA, UK, Canada, Australia and Germany: what to prepare, how to show funds and what to check before applying.
          </p>
          <div className="mt-6 flex flex-wrap gap-5 text-sm text-white/75">
            <span className="inline-flex items-center gap-2"><CalendarDays className="w-4 h-4" /> 28 December 2026</span>
            <span className="inline-flex items-center gap-2"><Clock3 className="w-4 h-4" /> 10 min read</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <article className="article-copy leading-7 text-slate-700">
          <p>One missing bank statement can cost you a whole intake. Before you plan your flight, make sure your paperwork is ready.</p>
          <p>This guide from Yologen shows what to collect, how much money you may need to show, and what has changed for 2027. Figures were checked on 23 December 2026.</p>
          <p>Which country are you aiming for? Compare all five below, then jump to your destination.</p>

          <h2>At a glance</h2>
          <div className="not-prose overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead className="bg-[#f8f0ff] text-slate-900"><tr>
                <th className="p-3 font-bold">Country</th><th className="p-3 font-bold">Key admission document</th><th className="p-3 font-bold">Living funds (one student)</th><th className="p-3 font-bold">Main government visa fees</th>
              </tr></thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3 font-semibold">USA</td><td className="p-3">Form I-20</td><td className="p-3">As per Form I-20 (tuition and living costs)</td><td className="p-3">US$185 visa + US$350 SEVIS</td></tr>
                <tr><td className="p-3 font-semibold">UK</td><td className="p-3">CAS</td><td className="p-3">£1,570/month in London, £1,203 elsewhere, up to 9 months</td><td className="p-3">£558, plus health surcharge</td></tr>
                <tr><td className="p-3 font-semibold">Canada</td><td className="p-3">Letter of Acceptance</td><td className="p-3">CA$23,448 a year (outside Quebec)</td><td className="p-3">CA$150, plus CA$85 biometrics</td></tr>
                <tr><td className="p-3 font-semibold">Australia</td><td className="p-3">Confirmation of Enrolment (CoE)</td><td className="p-3">A$29,710 a year</td><td className="p-3">A$2,500 (most applicants)</td></tr>
                <tr><td className="p-3 font-semibold">Germany</td><td className="p-3">University admission letter</td><td className="p-3">€11,904 for the first year</td><td className="p-3">€75</td></tr>
              </tbody>
            </table>
          </div>
          <p>Tuition and travel costs may be needed in addition to the living funds shown. Fees and exchange rates change.</p>

          <h2>Your basic checklist (all countries)</h2>
          <h3>Identity</h3>
          <Checklist items={["Valid passport, plus old passports and visas if any", "Photographs meeting the destination’s rules", "Proof of name change, if applicable"]} />
          <h3>Academics</h3>
          <Checklist items={["Class 10 and Class 12 marksheets and certificates", "Degree or diploma certificates and semester transcripts", "Backlog and school-leaving certificates, if requested", "Entrance test scores, if required"]} />
          <h3>Admission and language</h3>
          <Checklist items={["Offer letter and the country’s admission document", "Tuition fee receipt, if paid", "English test result accepted for your country and course"]} />
          <h3>Money</h3>
          <Checklist items={["Bank statements", "Education loan sanction letter or scholarship letter", "Sponsor’s income proof, tax returns and relationship proof"]} />
          <h3>Supporting papers</h3>
          <Checklist items={["Statement of Purpose, study plan or written answers, where required", "CV, work experience and gap explanation letters", "Medical, police and insurance documents, where required", "Certified translations, if needed"]} />
          <p>Not every item is compulsory for every student. Your official checklist always comes first.</p>

          <h2>1. USA: F-1 student visa</h2>
          <Checklist items={["Form I-20 from a SEVP-certified institution", "DS-160 confirmation page", "SEVIS I-901 fee receipt (US$350)", "Visa application fee receipt (US$185)", "Photograph, academic records and test scores", "Proof of funds, scholarship or loan"]} />
          <p><strong>Steps:</strong> Get admission and your I-20, pay the SEVIS fee, complete the DS-160, book your interview, then attend it.</p>
          <p><strong>Did you know?</strong> F-1 applicants may be asked to make social media profiles public for screening. A new student visa can be issued up to 365 days before the course starts, but you can enter the US only up to 30 days before.</p>

          <h2>2. UK: Student visa</h2>
          <Checklist items={["Confirmation of Acceptance for Studies (CAS)", "Proof of funds, held for at least 28 days in a row, ending within 31 days of applying", "Proof of English (B2 for degree level and above)", "Tuberculosis (TB) test certificate, generally needed from India for courses over 6 months", "ATAS certificate, if your course needs it", "Parental consent, if you are 16 or 17"]} />
          <p><strong>Money:</strong> Unpaid course fees for up to one academic year, plus £1,570 a month in London or £1,203 elsewhere, for up to 9 months. These rates apply to applications from 30 November 2026.</p>
          <p><strong>Steps:</strong> Accept your offer, get your CAS, arrange funds, apply online, verify your identity and wait for the decision.</p>
          <p><strong>Important for 2027:</strong> The Graduate visa for bachelor’s and master’s students drops from 2 years to 18 months for applications made on or after 1 January 2027. PhD graduates get 3 years.</p>

          <h2>3. Canada: Study permit</h2>
          <Checklist items={["Letter of Acceptance from a Designated Learning Institution (DLI)", "Provincial or Territorial Attestation Letter (PAL/TAL), if required", "Quebec Acceptance Certificate (CAQ), for Quebec", "Proof of funds", "Study plan or letter of explanation", "Biometrics, plus medical exam or police certificate if required"]} />
          <p><strong>Money:</strong> CA$23,448 for living costs for one student outside Quebec (applications from 1 September 2026), plus tuition and travel.</p>
          <p><strong>Steps:</strong> Get your acceptance letter, obtain a PAL/TAL if needed, apply online, pay fees and give biometrics.</p>
          <p><strong>Did you know?</strong> Master’s and doctoral students at public DLIs do not need a PAL/TAL.</p>

          <h2>4. Australia: Student visa (subclass 500)</h2>
          <Checklist items={["Confirmation of Enrolment (CoE)", "Overseas Student Health Cover (OSHC)", "Genuine Student answers with supporting evidence", "Proof of funds", "English test result, unless exempt", "Health and character documents, if requested"]} />
          <p><strong>Money:</strong> A$29,710 for 12 months of living costs for the main applicant, plus tuition and travel. The visa charge is A$2,500 for most applicants from 1 July 2026.</p>
          <p><strong>Steps:</strong> Accept your offer, get your CoE, arrange OSHC, apply online and complete health or identity checks.</p>

          <h2>5. Germany: National visa for studies</h2>
          <Checklist items={["University admission letter and national visa application", "APS certificate, unless you are exempt", "Blocked account (€11,904), scholarship or formal sponsor declaration", "Language proof accepted by the German mission", "Health insurance, CV and motivation letter", "Tuition payment proof, education loan or extra deposit, if asked"]} />
          <p><strong>Money:</strong> A blocked account for the first year holds €11,904, and you can withdraw up to €992 a month.</p>
          <p><strong>Check before booking a test:</strong> The German missions in India do not recognise Duolingo, PTE or TOEFL Home Edition for these visa applications.</p>
          <p><strong>New for some Master’s applicants:</strong> From the summer semester 2027, selected subject backgrounds also need a dMAT certificate for APS. Check the APS India website.</p>

          <h2>Getting your money proof right</h2>
          <ul>
            <li>Keep the full amount for as long as your country requires. For the UK, do not let the balance fall below it for even one day of the 28.</li>
            <li>Be ready to explain large or recent deposits with documents.</li>
            <li>If a parent sponsors you, keep relationship proof, income proof and a consent or sponsorship letter.</li>
            <li>There is no single bank balance that works for every country.</li>
          </ul>

          <h2>Organise in five steps</h2>
          <ol>
            <li>Make folders for identity, academics, admission and money.</li>
            <li>Match your name, date of birth and passport number everywhere.</li>
            <li>Scan clearly and name each file, for example Passport_YourName.pdf.</li>
            <li>Check expiry dates for your passport, test score and bank statements.</li>
            <li>Compare everything with the official checklist before you submit.</li>
          </ol>

          <h2>Mistakes that delay or sink applications</h2>
          <ul>
            <li>Missing pages or unreadable scans</li><li>Details that do not match across documents</li>
            <li>Unexplained deposits or not enough funds</li><li>An English test that your visa route does not accept</li>
            <li>Fake or altered documents, which can lead to a ban</li><li>Leaving visa appointments to the last week</li>
          </ul>

          <h2>When should you start?</h2>
          <div className="not-prose overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[500px] border-collapse text-left text-sm">
              <thead className="bg-[#f8f0ff] text-slate-900"><tr><th className="p-3 font-bold">Before your intake</th><th className="p-3 font-bold">What to do</th></tr></thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3 font-semibold">9–12 months</td><td className="p-3">Choose countries and universities; check passport</td></tr>
                <tr><td className="p-3 font-semibold">6–9 months</td><td className="p-3">Take language tests; collect academic papers; start APS for Germany</td></tr>
                <tr><td className="p-3 font-semibold">4–6 months</td><td className="p-3">Secure admission; arrange funds or loan</td></tr>
                <tr><td className="p-3 font-semibold">2–4 months</td><td className="p-3">Apply for your visa</td></tr>
                <tr><td className="p-3 font-semibold">Before departure</td><td className="p-3">Arrange travel, housing and insurance</td></tr>
              </tbody>
            </table>
          </div>
          <p>This is a planning guide, not an official processing time. Some cases need longer.</p>

          <h2>How Yologen can help</h2>
          <p>Yologen offers guidance on student visa documentation for students planning to study abroad, with a head office in Hyderabad and branches in Bangalore, Chennai, Vijayawada and Kochi.</p>
          <ul><li>Building your country-wise document checklist</li><li>Organising academic, admission and financial papers</li><li>Understanding the application steps</li><li>Preparing for your visa interview, where applicable</li></ul>
          <p>Ready to start? Tell us your country and intake. Call <a href="tel:+919703962596">9703962596</a> or visit <a href="https://yologen.in/" target="_blank" rel="noopener noreferrer">yologen.in</a>. Visa decisions are made only by the government concerned.</p>

          <h2>Frequently asked questions</h2>
          <div className="space-y-3 not-prose">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group rounded-xl border border-slate-200 px-5 py-4 open:border-[#c98fff] open:bg-[#fdfbff]">
                <summary className="cursor-pointer list-none font-bold text-slate-900">{question}</summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>

          <h2>Final word</h2>
          <p>Start early, keep your records honest and consistent, and check the official page again on the day you apply. Good preparation gives you one less thing to worry about.</p>

          <h2>Official references</h2>
          <ul>
            {officialReferences.map(([label, description, url]) => (
              <li key={label}><a href={url} target="_blank" rel="noopener noreferrer">{label}: {description} <ExternalLink className="inline w-3.5 h-3.5" /></a></li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-slate-500"><strong>Disclaimer:</strong> This article is general information, checked on 23 December 2026, and is not legal or immigration advice. Rules, fees and amounts can change without notice. Verify them on official websites before applying. Guidance from Yologen does not guarantee visa approval.</p>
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

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="list-none pl-0">
      {items.map((item) => <li key={item} className="before:content-['☐'] before:mr-2 before:text-[#710bd3]">{item}</li>)}
    </ul>
  );
}
