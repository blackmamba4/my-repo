import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cover Letter Examples: Professional Templates for Every Industry",
  description: "Browse professional cover letter examples for different industries, job levels, and career transitions. Get inspired and create your own with our AI cover letter generator.",
  keywords: [
    "cover letter examples",
    "professional cover letter examples",
    "cover letter samples",
    "cover letter templates",
    "job application examples",
    "cover letter format",
    "industry cover letters",
    "entry level cover letter",
    "senior level cover letter",
    "career change cover letter"
  ],
  openGraph: {
    title: "Cover Letter Examples: Professional Templates for Every Industry",
    description: "Browse professional cover letter examples for different industries, job levels, and career transitions. Get inspired and create your own with our AI cover letter generator.",
    type: "article",
  },
};

export default function CoverLetterExamplesPage() {
  const examples = [
    {
      title: "Software Engineer Cover Letter",
      industry: "Technology",
      level: "Mid-Level",
      description: "Perfect for developers with 2-5 years of experience applying to tech companies.",
      highlights: ["Technical skills", "Project experience", "Problem-solving"]
    },
    {
      title: "Marketing Manager Cover Letter",
      industry: "Marketing",
      level: "Senior",
      description: "Ideal for marketing professionals seeking leadership roles in growing companies.",
      highlights: ["Campaign results", "Team leadership", "ROI metrics"]
    },
    {
      title: "Entry-Level Sales Cover Letter",
      industry: "Sales",
      level: "Entry-Level",
      description: "Great template for recent graduates or career changers entering sales.",
      highlights: ["Transferable skills", "Enthusiasm", "Learning ability"]
    },
    {
      title: "Nurse Cover Letter",
      industry: "Healthcare",
      level: "Experienced",
      description: "Professional template for healthcare workers with clinical experience.",
      highlights: ["Patient care", "Medical expertise", "Compassion"]
    },
    {
      title: "Teacher Cover Letter",
      industry: "Education",
      level: "Mid-Level",
      description: "Effective template for educators applying to schools and institutions.",
      highlights: ["Teaching philosophy", "Student outcomes", "Curriculum development"]
    },
    {
      title: "Career Change Cover Letter",
      industry: "General",
      level: "Career Transition",
      description: "Perfect for professionals switching industries or career paths.",
      highlights: ["Transferable skills", "Motivation", "Relevant experience"]
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Cover Letter Examples for Every Industry
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Professional cover letter examples to inspire your job applications. 
            Get started with our AI cover letter generator for personalized results.
          </p>
          <Link 
            href="/Dashboard" 
            className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Generate Your Cover Letter
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="text-center p-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
            <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">50+</div>
            <div className="text-gray-600 dark:text-gray-300">Industry Examples</div>
          </div>
          <div className="text-center p-6 bg-violet-50 dark:bg-violet-900/20 rounded-lg">
            <div className="text-3xl font-bold text-violet-600 dark:text-violet-400 mb-2">95%</div>
            <div className="text-gray-600 dark:text-gray-300">Success Rate</div>
          </div>
          <div className="text-center p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">30s</div>
            <div className="text-gray-600 dark:text-gray-300">Generation Time</div>
          </div>
        </div>

        {/* Examples Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {examples.map((example, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm font-medium rounded-full">
                  {example.industry}
                </span>
                <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-full">
                  {example.level}
                </span>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {example.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                {example.description}
              </p>
              
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Key Highlights:</h4>
                <ul className="space-y-1">
                  {example.highlights.map((highlight, i) => (
                    <li key={i} className="text-sm text-gray-600 dark:text-gray-300 flex items-center">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
              
              <Link 
                href="/Dashboard" 
                className="block w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Use This Template
              </Link>
            </div>
          ))}
        </div>

        {/* Detailed Example Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Complete Cover Letter Example
          </h2>
          
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8">
            <div className="max-w-3xl mx-auto">
              <div className="bg-white dark:bg-gray-900 rounded-lg p-8 shadow-sm">
                <div className="text-right text-sm text-gray-500 dark:text-gray-400 mb-6">
                  March 15, 2024
                </div>
                
                <div className="space-y-4 text-sm text-gray-700 dark:text-gray-300">
                  <p>
                    <strong>Sarah Johnson</strong><br/>
                    Software Engineer<br/>
                    sarah.johnson@email.com<br/>
                    (555) 123-4567<br/>
                    linkedin.com/in/sarahjohnson
                  </p>
                  
                  <p>
                    <strong>Hiring Manager</strong><br/>
                    TechCorp Inc.<br/>
                    123 Innovation Drive<br/>
                    San Francisco, CA 94105
                  </p>
                  
                  <p>
                    <strong>Dear Hiring Manager,</strong>
                  </p>
                  
                  <p>
                    I am writing to express my strong interest in the Senior Software Engineer position 
                    at TechCorp. With 5 years of experience in full-stack development and a passion for 
                    building scalable applications, I am excited about the opportunity to contribute to 
                    your innovative platform.
                  </p>
                  
                  <p>
                    In my current role at StartupXYZ, I led the development of a microservices architecture 
                    that improved system performance by 40% and reduced deployment time by 60%. I also 
                    mentored three junior developers and implemented automated testing that increased code 
                    quality by 25%. My experience with React, Node.js, and AWS aligns perfectly with 
                    TechCorp's technology stack.
                  </p>
                  
                  <p>
                    I am particularly drawn to TechCorp's mission of democratizing technology access. 
                    My experience building scalable solutions for diverse user bases, combined with my 
                    commitment to inclusive design, makes me an ideal fit for your team.
                  </p>
                  
                  <p>
                    I would welcome the opportunity to discuss how my technical skills and passion for 
                    innovation can contribute to TechCorp's continued success. Thank you for your 
                    consideration, and I look forward to hearing from you.
                  </p>
                  
                  <p>
                    <strong>Sincerely,</strong><br/>
                    Sarah Johnson
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-emerald-500 to-violet-600 rounded-lg p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Create Your Own Cover Letter?</h2>
          <p className="text-lg mb-6 opacity-90">
            Don't spend hours crafting the perfect cover letter. Our AI analyzes your CV and job 
            descriptions to create personalized, professional cover letters in seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/Dashboard" 
              className="inline-block bg-white text-emerald-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Generate Cover Letter
            </Link>
            <Link 
              href="/how-to-write-cover-letter" 
              className="inline-block border-2 border-white text-white hover:bg-white hover:text-emerald-600 font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Learn How to Write Cover Letters
            </Link>
          </div>
        </div>

        {/* Related Resources */}
        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Related Resources</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/how-to-write-cover-letter" className="block p-6 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">How to Write a Cover Letter</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Complete guide with step-by-step instructions and pro tips.</p>
            </Link>
            <Link href="/cover-letter-templates" className="block p-6 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Cover Letter Templates</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Free downloadable templates for different industries and roles.</p>
            </Link>
            <Link href="/pricing" className="block p-6 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">AI Cover Letter Generator</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Create professional cover letters in seconds with our AI tool.</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
