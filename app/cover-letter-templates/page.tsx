import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Free Cover Letter Templates: Professional Designs for Every Job",
  description: "Download free professional cover letter templates for every industry and job level. Choose from modern, classic, and minimalist designs. Customize with our AI cover letter generator.",
  keywords: [
    "cover letter templates",
    "free cover letter templates",
    "cover letter design",
    "professional templates",
    "cover letter format",
    "job application templates",
    "resume templates",
    "cover letter layout",
    "modern cover letter",
    "classic cover letter"
  ],
  openGraph: {
    title: "Free Cover Letter Templates: Professional Designs for Every Job",
    description: "Download free professional cover letter templates for every industry and job level. Choose from modern, classic, and minimalist designs.",
    type: "article",
  },
};

export default function CoverLetterTemplatesPage() {
  const templates = [
    {
      name: "Modern Gradient",
      description: "Contemporary design with subtle gradients perfect for tech and creative industries",
      features: ["Clean typography", "Subtle color accents", "Professional layout"],
      bestFor: ["Software Engineers", "Designers", "Marketing Professionals"],
      preview: "bg-gradient-to-br from-emerald-50 to-violet-50"
    },
    {
      name: "Classic Professional",
      description: "Traditional format with timeless elegance ideal for corporate and finance roles",
      features: ["Traditional layout", "Conservative styling", "Executive appeal"],
      bestFor: ["Finance Professionals", "Consultants", "Executive Roles"],
      preview: "bg-gray-50"
    },
    {
      name: "Minimalist",
      description: "Simple, elegant design that focuses on content for any industry",
      features: ["Clean lines", "Minimal styling", "Content-focused"],
      bestFor: ["All Industries", "Entry Level", "Career Changers"],
      preview: "bg-white border-2 border-gray-200"
    },
    {
      name: "Creative Portfolio",
      description: "Bold design with creative elements for artistic and creative professionals",
      features: ["Creative layout", "Bold typography", "Visual impact"],
      bestFor: ["Graphic Designers", "Artists", "Creative Directors"],
      preview: "bg-gradient-to-br from-purple-50 to-pink-50"
    },
    {
      name: "Healthcare Professional",
      description: "Trustworthy design with medical industry focus for healthcare workers",
      features: ["Professional tone", "Medical styling", "Trust-building"],
      bestFor: ["Nurses", "Doctors", "Healthcare Admin"],
      preview: "bg-blue-50"
    },
    {
      name: "Education Focused",
      description: "Academic-inspired design perfect for teachers and education professionals",
      features: ["Academic styling", "Educational focus", "Approachable design"],
      bestFor: ["Teachers", "Professors", "Education Admin"],
      preview: "bg-green-50"
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Free Professional Cover Letter Templates
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Choose from professionally designed cover letter templates for every industry. 
            Customize instantly with our AI cover letter generator.
          </p>
          <Link 
            href="/Dashboard" 
            className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Start Customizing Templates
          </Link>
        </div>

        {/* Template Categories */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="text-center p-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
            <div className="text-3xl mb-4">🎨</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Creative Industries</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">Modern designs for designers, artists, and creative professionals</p>
          </div>
          <div className="text-center p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="text-3xl mb-4">💼</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Corporate & Finance</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">Professional templates for business and financial roles</p>
          </div>
          <div className="text-center p-6 bg-violet-50 dark:bg-violet-900/20 rounded-lg">
            <div className="text-3xl mb-4">🏥</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Healthcare & Education</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">Trustworthy designs for healthcare and education professionals</p>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {templates.map((template, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              {/* Template Preview */}
              <div className={`h-32 ${template.preview} flex items-center justify-center`}>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-2">{template.name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Template Preview</div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {template.name}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  {template.description}
                </p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Features:</h4>
                  <ul className="space-y-1">
                    {template.features.map((feature, i) => (
                      <li key={i} className="text-sm text-gray-600 dark:text-gray-300 flex items-center">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Best For:</h4>
                  <div className="flex flex-wrap gap-2">
                    {template.bestFor.map((role, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
                
                <Link 
                  href="/Dashboard" 
                  className="block w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                  Use This Template
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Template Features */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Why Choose Our Templates?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6">
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Instant Customization</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">AI-powered customization based on your CV and job description</p>
            </div>
            <div className="text-center p-6">
              <div className="text-3xl mb-4">📱</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Mobile Optimized</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">All templates are responsive and look great on any device</p>
            </div>
            <div className="text-center p-6">
              <div className="text-3xl mb-4">🎯</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">ATS Friendly</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Designed to pass Applicant Tracking Systems</p>
            </div>
            <div className="text-center p-6">
              <div className="text-3xl mb-4">💎</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Professional Quality</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Created by professional designers and HR experts</p>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            How to Use Our Templates
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Choose Template</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Select the template that best fits your industry and role</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-violet-100 dark:bg-violet-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-violet-600 dark:text-violet-400">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Upload Your CV</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Our AI analyzes your experience and skills automatically</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Get Custom Letter</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Receive a personalized cover letter ready to send</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-emerald-500 to-violet-600 rounded-lg p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Create Your Cover Letter?</h2>
          <p className="text-lg mb-6 opacity-90">
            Choose from our professional templates and let our AI create a personalized 
            cover letter that gets you noticed by employers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/Dashboard" 
              className="inline-block bg-white text-emerald-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Start Now - It's Free
            </Link>
            <Link 
              href="/cover-letter-examples" 
              className="inline-block border-2 border-white text-white hover:bg-white hover:text-emerald-600 font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              View Examples
            </Link>
          </div>
        </div>

        {/* Related Resources */}
        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Related Resources</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/cover-letter-examples" className="block p-6 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Cover Letter Examples</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Browse professional cover letter examples for different industries and roles.</p>
            </Link>
            <Link href="/how-to-write-cover-letter" className="block p-6 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">How to Write Cover Letters</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Complete guide with step-by-step instructions and professional tips.</p>
            </Link>
            <Link href="/pricing" className="block p-6 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">AI Cover Letter Generator</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Create professional cover letters in seconds with our AI-powered tool.</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
