"use client"

import { useEffect } from "react"

export default function DailyReports() {
  useEffect(() => {
    document.title = "Daily Reports - The Corporate Blog Project"
  }, [])

  const reports = [
    {
      day: 1,
      date: "March 27, 2026",
      title: "Project Setup & Requirements Analysis",
      tasks: [
        "Received project brief and requirements documentation",
        "Analyzed functional and non-functional requirements",
        "Set up development environment (Node.js, VS Code, Git)",
        "Created project repository and initialized Next.js 15 project",
        "Configured TypeScript, ESLint, and Tailwind CSS",
      ],
      challenges: "Understanding the full scope of the SEO requirements and deciding on the optimal caching strategy.",
      learnings: "Learned about ISR (Incremental Static Regeneration) in Next.js 15 and how it differs from SSR and SSG.",
      nextSteps: "Design database schema and set up PostgreSQL integration.",
    },
    {
      day: 2,
      date: "March 28, 2026",
      title: "Database Design & Implementation",
      tasks: [
        "Designed normalized database schema with 7 tables",
        "Created PostgreSQL enums for user roles and post statuses",
        "Set up Neon serverless PostgreSQL integration",
        "Wrote and executed migration scripts",
        "Created seed data for testing (users, categories, posts)",
      ],
      challenges: "Deciding between a junction table vs JSON array for post-category relationships. Chose junction table for query flexibility.",
      learnings: "Understood the benefits of serverless PostgreSQL and connection pooling with Neon.",
      nextSteps: "Build authentication system with JWT.",
    },
    {
      day: 3,
      date: "March 29, 2026",
      title: "Authentication System Development",
      tasks: [
        "Implemented JWT-based authentication using jose library",
        "Created secure password hashing with bcryptjs",
        "Built login/logout API endpoints",
        "Implemented HTTP-only cookie storage for tokens",
        "Created role-based access control middleware",
      ],
      challenges: "Ensuring proper token refresh strategy and handling edge cases for expired tokens.",
      learnings: "Learned best practices for secure cookie configuration (httpOnly, secure, sameSite).",
      nextSteps: "Build public blog pages with SEO optimization.",
    },
    {
      day: 4,
      date: "March 30, 2026",
      title: "Public Blog Development",
      tasks: [
        "Built responsive homepage with featured posts section",
        "Created dynamic post pages with [slug] routing",
        "Implemented category and author archive pages",
        "Added SEO metadata and OpenGraph tags",
        "Created reusable PostCard component",
      ],
      challenges: "Optimizing image loading and ensuring proper meta tag generation for social sharing.",
      learnings: "Implemented JSON-LD structured data for better search engine understanding.",
      nextSteps: "Build admin dashboard and CMS functionality.",
    },
    {
      day: 5,
      date: "March 31, 2026",
      title: "Admin Dashboard & CMS",
      tasks: [
        "Designed and built admin dashboard layout",
        "Created sidebar navigation with role-based menu items",
        "Implemented posts listing with status filters",
        "Built post editor with rich metadata fields",
        "Created categories and users management pages",
      ],
      challenges: "Managing state between the post editor form and API calls while handling optimistic updates.",
      learnings: "Improved understanding of client-side state management and form handling in React.",
      nextSteps: "Add SEO features (sitemap, RSS, robots.txt).",
    },
    {
      day: 6,
      date: "April 1, 2026",
      title: "SEO Features & API Routes",
      tasks: [
        "Generated dynamic sitemap.xml from database",
        "Created RSS feed for content syndication",
        "Configured robots.txt for search engine crawling",
        "Built complete REST API for posts CRUD operations",
        "Added proper caching headers for static assets",
      ],
      challenges: "Ensuring sitemap generation is efficient and doesn&apos;t impact page load times.",
      learnings: "Learned about Next.js sitemap and robots.ts conventions and their SEO benefits.",
      nextSteps: "Testing, debugging, and documentation.",
    },
    {
      day: 7,
      date: "April 2, 2026",
      title: "Testing, Documentation & Deployment",
      tasks: [
        "Fixed build errors and resolved type issues",
        "Tested all API endpoints with various scenarios",
        "Deployed application to Vercel",
        "Created technical documentation",
        "Prepared daily progress reports",
        "Final code review and cleanup",
      ],
      challenges: "Ensuring all environment variables are properly configured in production.",
      learnings: "Gained experience with Vercel deployment workflow and environment variable management.",
      nextSteps: "Project submission and presentation preparation.",
    },
  ]

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white text-black print:p-4">
      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .no-print { display: none !important; }
          .page-break { page-break-before: always; }
        }
      `}</style>

      {/* Header */}
      <div className="text-center border-b-2 border-gray-800 pb-6 mb-8">
        <h1 className="text-3xl font-bold mb-2">Daily Progress Reports</h1>
        <h2 className="text-xl text-gray-600 mb-4">The Corporate Blog (TCB) - Internship Project</h2>
        <div className="text-sm text-gray-500">
          <p><strong>Intern Name:</strong> [Your Name]</p>
          <p><strong>Project Duration:</strong> March 27 - April 2, 2026</p>
          <p><strong>Supervisor:</strong> [Supervisor Name]</p>
        </div>
      </div>

      {/* Executive Summary */}
      <section className="mb-8 p-4 bg-gray-50 rounded-lg print:bg-gray-100">
        <h2 className="text-xl font-bold mb-3">Executive Summary</h2>
        <p className="leading-relaxed mb-3">
          This document summarizes the daily progress made during the development of The Corporate Blog (TCB) project. 
          Over the course of 7 working days, a complete production-grade blogging platform was developed from scratch, 
          including database design, authentication, public-facing blog, admin CMS, and SEO optimization.
        </p>
        <div className="grid grid-cols-3 gap-4 text-center text-sm mt-4">
          <div className="bg-white p-3 rounded shadow-sm">
            <div className="text-2xl font-bold text-blue-600">7</div>
            <div className="text-gray-600">Days</div>
          </div>
          <div className="bg-white p-3 rounded shadow-sm">
            <div className="text-2xl font-bold text-green-600">40+</div>
            <div className="text-gray-600">Files Created</div>
          </div>
          <div className="bg-white p-3 rounded shadow-sm">
            <div className="text-2xl font-bold text-purple-600">100%</div>
            <div className="text-gray-600">Complete</div>
          </div>
        </div>
      </section>

      {/* Daily Reports */}
      {reports.map((report, index) => (
        <section key={report.day} className={`mb-8 ${index > 0 && index % 2 === 0 ? 'page-break' : ''}`}>
          <div className="border-l-4 border-blue-600 pl-4 mb-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Day {report.day}: {report.title}</h2>
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">{report.date}</span>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Tasks Completed:</h3>
              <ul className="list-disc list-inside ml-4 space-y-1 text-sm">
                {report.tasks.map((task, i) => (
                  <li key={i}>{task}</li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-yellow-50 p-3 rounded border border-yellow-200">
                <h3 className="font-semibold text-yellow-800 mb-1 text-sm">Challenges Faced:</h3>
                <p className="text-sm text-yellow-700">{report.challenges}</p>
              </div>
              <div className="bg-green-50 p-3 rounded border border-green-200">
                <h3 className="font-semibold text-green-800 mb-1 text-sm">Key Learnings:</h3>
                <p className="text-sm text-green-700">{report.learnings}</p>
              </div>
            </div>

            <div className="bg-blue-50 p-3 rounded border border-blue-200">
              <h3 className="font-semibold text-blue-800 mb-1 text-sm">Next Steps:</h3>
              <p className="text-sm text-blue-700">{report.nextSteps}</p>
            </div>
          </div>
        </section>
      ))}

      {/* Skills Acquired */}
      <section className="mb-8 page-break">
        <h2 className="text-2xl font-bold border-b pb-2 mb-4">Skills Acquired</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold mb-2">Technical Skills</h3>
            <ul className="list-disc list-inside ml-4 text-sm space-y-1">
              <li>Next.js 15 App Router architecture</li>
              <li>React Server Components</li>
              <li>TypeScript for type-safe development</li>
              <li>PostgreSQL database design</li>
              <li>JWT authentication implementation</li>
              <li>REST API development</li>
              <li>SEO optimization techniques</li>
              <li>Vercel deployment workflow</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Soft Skills</h3>
            <ul className="list-disc list-inside ml-4 text-sm space-y-1">
              <li>Project planning and estimation</li>
              <li>Technical documentation</li>
              <li>Problem-solving and debugging</li>
              <li>Time management</li>
              <li>Self-directed learning</li>
              <li>Code organization and architecture</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold border-b pb-2 mb-4">Conclusion</h2>
        <p className="leading-relaxed mb-4">
          The Corporate Blog project was successfully completed within the planned timeline. All primary requirements 
          were implemented, including the SEO-optimized public blog, role-based admin CMS, secure authentication system, 
          and comprehensive API endpoints. The project provided valuable hands-on experience with modern web development 
          technologies and best practices.
        </p>
        <p className="leading-relaxed">
          The application is now deployed and production-ready, demonstrating full-stack development capabilities 
          from database design to deployment. This internship project has significantly enhanced my understanding 
          of building scalable, secure, and maintainable web applications.
        </p>
      </section>

      {/* Signature */}
      <section className="border-t-2 border-gray-800 pt-6 mt-8">
        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="text-sm text-gray-500 mb-8">Intern Signature:</p>
            <div className="border-b border-gray-400 mb-2"></div>
            <p className="text-sm">[Your Name]</p>
            <p className="text-xs text-gray-500">Date: April 2, 2026</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-8">Supervisor Signature:</p>
            <div className="border-b border-gray-400 mb-2"></div>
            <p className="text-sm">[Supervisor Name]</p>
            <p className="text-xs text-gray-500">Date: _______________</p>
          </div>
        </div>
      </section>

      {/* Print Button */}
      <div className="no-print fixed bottom-4 right-4">
        <button 
          onClick={() => window.print()}
          className="bg-black text-white px-6 py-3 rounded-lg shadow-lg hover:bg-gray-800 transition"
        >
          Print / Save as PDF
        </button>
      </div>
    </div>
  )
}
