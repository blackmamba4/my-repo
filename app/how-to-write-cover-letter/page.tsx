import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Write a Cover Letter: Complete Guide with AI Generator",
  description: "Learn how to write a professional cover letter that gets you hired. Step-by-step guide with examples, templates, and our AI-powered cover letter generator to create personalized letters in seconds.",
  keywords: [
    "how to write a cover letter",
    "cover letter guide",
    "cover letter examples",
    "cover letter template",
    "professional cover letter",
    "cover letter format",
    "cover letter tips",
    "cover letter generator",
    "AI cover letter",
    "job application letter"
  ],
  openGraph: {
    title: "How to Write a Cover Letter: Complete Guide with AI Generator",
    description: "Learn how to write a professional cover letter that gets you hired. Step-by-step guide with examples, templates, and our AI-powered cover letter generator.",
    type: "article",
  },
};

export default function HowToWriteCoverLetterPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            How to Write a Cover Letter That Gets You Hired
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Complete guide with examples, templates, and our AI-powered cover letter generator
          </p>
          <Link 
            href="/Dashboard" 
            className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Generate Your Cover Letter Now
          </Link>
        </div>

        {/* Table of Contents */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Table of Contents</h2>
          <ul className="space-y-2 text-gray-600 dark:text-gray-300">
            <li><a href="#what-is-cover-letter" className="hover:text-emerald-600">What is a Cover Letter?</a></li>
            <li><a href="#cover-letter-structure" className="hover:text-emerald-600">Cover Letter Structure</a></li>
            <li><a href="#cover-letter-examples" className="hover:text-emerald-600">Cover Letter Examples</a></li>
            <li><a href="#cover-letter-tips" className="hover:text-emerald-600">Pro Tips for Writing Cover Letters</a></li>
            <li><a href="#cover-letter-templates" className="hover:text-emerald-600">Free Cover Letter Templates</a></li>
            <li><a href="#ai-cover-letter-generator" className="hover:text-emerald-600">AI Cover Letter Generator</a></li>
          </ul>
        </div>

        {/* Main Content */}
        <article className="prose prose-lg max-w-none">
          <section id="what-is-cover-letter" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">What is a Cover Letter?</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              A cover letter is a one-page document that accompanies your resume when applying for a job. 
              It introduces you to the employer, highlights your most relevant qualifications, and explains 
              why you're the perfect fit for the position.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Unlike a resume that lists your experience, a cover letter tells your story and connects 
              your skills to the specific job requirements. It's your chance to show personality, 
              enthusiasm, and demonstrate how you can solve the company's problems.
            </p>
            <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-emerald-800 dark:text-emerald-200 mb-3">
                💡 Pro Tip: Use Our AI Cover Letter Generator
              </h3>
              <p className="text-emerald-700 dark:text-emerald-300 mb-4">
                Writing a cover letter from scratch can be time-consuming. Our AI-powered cover letter 
                generator analyzes your CV and the job description to create personalized, professional 
                cover letters in seconds.
              </p>
              <Link 
                href="/Dashboard" 
                className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
              >
                Try Our Cover Letter Generator
              </Link>
            </div>
          </section>

          <section id="cover-letter-structure" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Cover Letter Structure</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              A well-structured cover letter follows a clear format that makes it easy for hiring managers to read:
            </p>
            
            <div className="space-y-6">
              <div className="border-l-4 border-emerald-500 pl-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">1. Header</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Include your contact information (name, phone, email, LinkedIn) and the date. 
                  Match the formatting to your resume for consistency.
                </p>
              </div>
              
              <div className="border-l-4 border-emerald-500 pl-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">2. Greeting</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Address the hiring manager by name if possible. "Dear Hiring Manager" is acceptable 
                  if you can't find a specific name.
                </p>
              </div>
              
              <div className="border-l-4 border-emerald-500 pl-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">3. Opening Paragraph</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  State the position you're applying for, where you found the job posting, and 
                  include a compelling hook that makes them want to keep reading.
                </p>
              </div>
              
              <div className="border-l-4 border-emerald-500 pl-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">4. Body Paragraphs</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Highlight 2-3 relevant achievements or experiences that match the job requirements. 
                  Use specific examples and quantify your impact when possible.
                </p>
              </div>
              
              <div className="border-l-4 border-emerald-500 pl-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">5. Closing Paragraph</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Reiterate your interest, mention your availability for an interview, and thank 
                  them for their consideration.
                </p>
              </div>
              
              <div className="border-l-4 border-emerald-500 pl-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">6. Signature</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  End with "Sincerely" or "Best regards" followed by your typed name.
                </p>
              </div>
            </div>
          </section>

          <section id="cover-letter-examples" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Cover Letter Examples</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Here are some effective cover letter examples for different industries:
            </p>
            
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Software Engineer Cover Letter Example</h3>
              <div className="text-sm text-gray-600 dark:text-gray-300 space-y-2">
                <p><strong>Dear Hiring Manager,</strong></p>
                <p>
                  I am writing to express my strong interest in the Software Engineer position at TechCorp. 
                  With 3 years of experience in React, Node.js, and cloud technologies, I am excited about 
                  the opportunity to contribute to your innovative platform.
                </p>
                <p>
                  In my current role at StartupXYZ, I led the development of a microservices architecture 
                  that improved system performance by 40% and reduced deployment time by 60%. I also 
                  mentored junior developers and implemented automated testing that increased code quality 
                  by 25%.
                </p>
                <p>
                  I am particularly drawn to TechCorp's mission of democratizing technology access. 
                  My experience building scalable solutions for diverse user bases aligns perfectly with 
                  your company's goals.
                </p>
                <p>
                  I would welcome the opportunity to discuss how my technical skills and passion for 
                  innovation can contribute to TechCorp's continued success. Thank you for your consideration.
                </p>
                <p><strong>Sincerely,<br/>John Smith</strong></p>
              </div>
            </div>

            <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-emerald-800 dark:text-emerald-200 mb-3">
                🚀 Generate Custom Cover Letters Instantly
              </h3>
              <p className="text-emerald-700 dark:text-emerald-300 mb-4">
                Don't spend hours crafting the perfect cover letter. Our AI analyzes your CV and the 
                job description to create personalized cover letters tailored to each position.
              </p>
              <Link 
                href="/Dashboard" 
                className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
              >
                Create Your Cover Letter Now
              </Link>
            </div>
          </section>

          <section id="cover-letter-tips" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Pro Tips for Writing Cover Letters</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Do's</h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li>✅ Research the company and role thoroughly</li>
                  <li>✅ Use specific examples and metrics</li>
                  <li>✅ Match your skills to job requirements</li>
                  <li>✅ Keep it concise (3-4 paragraphs)</li>
                  <li>✅ Proofread multiple times</li>
                  <li>✅ Use a professional tone</li>
                  <li>✅ Customize for each application</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Don'ts</h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li>❌ Don't repeat your resume verbatim</li>
                  <li>❌ Don't use generic templates</li>
                  <li>❌ Don't mention salary expectations</li>
                  <li>❌ Don't include irrelevant information</li>
                  <li>❌ Don't use clichés or buzzwords</li>
                  <li>❌ Don't exceed one page</li>
                  <li>❌ Don't forget to include contact info</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="cover-letter-templates" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Free Cover Letter Templates</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Our AI cover letter generator provides multiple professional templates for different industries:
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Modern Gradient</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  Clean, contemporary design perfect for tech and creative industries
                </p>
                <Link href="/Dashboard" className="text-emerald-600 hover:text-emerald-700 font-medium">
                  Use Template →
                </Link>
              </div>
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Classic Professional</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  Traditional format ideal for corporate and finance roles
                </p>
                <Link href="/Dashboard" className="text-emerald-600 hover:text-emerald-700 font-medium">
                  Use Template →
                </Link>
              </div>
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Minimalist</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  Simple, elegant design for any industry
                </p>
                <Link href="/Dashboard" className="text-emerald-600 hover:text-emerald-700 font-medium">
                  Use Template →
                </Link>
              </div>
            </div>
          </section>

          <section id="ai-cover-letter-generator" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">AI Cover Letter Generator</h2>
            <div className="bg-gradient-to-r from-emerald-500 to-violet-600 rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Create Professional Cover Letters in Seconds</h3>
              <p className="text-lg mb-6 opacity-90">
                Our AI-powered cover letter generator analyzes your CV and job descriptions to create 
                personalized, professional cover letters that get you noticed.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-3xl mb-2">📄</div>
                  <h4 className="font-semibold mb-2">Upload Your CV</h4>
                  <p className="text-sm opacity-80">AI analyzes your experience and skills</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">🔗</div>
                  <h4 className="font-semibold mb-2">Paste Job Description</h4>
                  <p className="text-sm opacity-80">AI matches your skills to requirements</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">✨</div>
                  <h4 className="font-semibold mb-2">Get Perfect Letter</h4>
                  <p className="text-sm opacity-80">Personalized cover letter ready in seconds</p>
                </div>
              </div>
              <div className="text-center">
                <Link 
                  href="/Dashboard" 
                  className="inline-block bg-white text-emerald-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition-colors"
                >
                  Start Generating Cover Letters
                </Link>
              </div>
            </div>
          </section>
        </article>

        {/* Related Articles */}
        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Related Articles</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Link href="/cover-letter-examples" className="block p-6 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Cover Letter Examples by Industry</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Browse professional cover letter examples for different industries and job levels.</p>
            </Link>
            <Link href="/cover-letter-templates" className="block p-6 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Free Cover Letter Templates</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Download professional cover letter templates and customize them for your applications.</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
