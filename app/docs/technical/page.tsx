"use client"

import { useEffect } from "react"

export default function TechnicalDocumentation() {
  useEffect(() => {
    document.title = "Technical Documentation - The Corporate Blog"
  }, [])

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
        <h1 className="text-3xl font-bold mb-2">Technical Documentation</h1>
        <h2 className="text-xl text-gray-600 mb-4">The Corporate Blog (TCB)</h2>
        <p className="text-sm text-gray-500">
          Production-Grade SEO-First Blogging Platform<br />
          Version 1.0.0 | April 2026
        </p>
      </div>

      {/* Table of Contents */}
      <div className="mb-8 p-4 bg-gray-50 rounded-lg print:bg-gray-100">
        <h3 className="font-bold text-lg mb-3">Table of Contents</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li>Project Overview</li>
          <li>Technology Stack</li>
          <li>System Architecture</li>
          <li>Database Schema</li>
          <li>API Documentation</li>
          <li>Authentication & Security</li>
          <li>SEO Implementation</li>
          <li>Deployment Guide</li>
        </ol>
      </div>

      {/* Section 1 */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold border-b pb-2 mb-4">1. Project Overview</h2>
        <p className="mb-4 leading-relaxed">
          The Corporate Blog (TCB) is a production-grade, SEO-first blogging platform built with modern web technologies. 
          It provides a complete content management system with role-based access control, optimized for search engine visibility 
          and performance.
        </p>
        <h3 className="font-semibold text-lg mb-2">Key Features</h3>
        <ul className="list-disc list-inside space-y-1 ml-4">
          <li>SEO-optimized public blog with ISR (Incremental Static Regeneration)</li>
          <li>Full-featured CMS dashboard for content management</li>
          <li>Role-based access control (Admin, Editor, Writer)</li>
          <li>JWT-based authentication with secure HTTP-only cookies</li>
          <li>Dynamic sitemap, RSS feed, and structured data (JSON-LD)</li>
          <li>Responsive design with mobile-first approach</li>
        </ul>
      </section>

      {/* Section 2 */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold border-b pb-2 mb-4">2. Technology Stack</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold mb-2">Frontend</h3>
            <ul className="list-disc list-inside ml-4 text-sm space-y-1">
              <li>Next.js 15 (App Router)</li>
              <li>React 19</li>
              <li>TypeScript 5</li>
              <li>Tailwind CSS 4</li>
              <li>Lucide React Icons</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Backend</h3>
            <ul className="list-disc list-inside ml-4 text-sm space-y-1">
              <li>Next.js API Routes</li>
              <li>Neon PostgreSQL (Serverless)</li>
              <li>jose (JWT Library)</li>
              <li>bcryptjs (Password Hashing)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="mb-8 page-break">
        <h2 className="text-2xl font-bold border-b pb-2 mb-4">3. System Architecture</h2>
        <div className="bg-gray-50 p-4 rounded-lg font-mono text-sm mb-4">
          <pre>{`
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │  Public Blog │  │ Admin CMS    │  │  Auth Pages  │       │
│  │  (SSR/ISR)   │  │  (Client)    │  │  (Client)    │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     NEXT.JS SERVER                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │  API Routes  │  │  Server      │  │  Middleware  │       │
│  │  /api/*      │  │  Components  │  │  (Auth)      │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   NEON POSTGRESQL                           │
│  ┌──────────────────────────────────────────────────┐       │
│  │  users │ posts │ categories │ images │ audit_logs│       │
│  └──────────────────────────────────────────────────┘       │
└─────────────────────────────────────────────────────────────┘
          `}</pre>
        </div>
        <h3 className="font-semibold mb-2">Directory Structure</h3>
        <div className="bg-gray-50 p-4 rounded-lg font-mono text-xs">
          <pre>{`
/app
  /api                    # REST API endpoints
    /auth                 # Authentication routes
    /posts                # CRUD operations for posts
  /admin                  # CMS dashboard pages
  /post/[slug]            # Dynamic post pages
  /category/[slug]        # Category listing pages
  /author/[slug]          # Author profile pages
  /login                  # Authentication page
  sitemap.ts              # Dynamic sitemap
  robots.ts               # SEO robots.txt
  feed.xml/route.ts       # RSS feed

/components
  /admin                  # Admin dashboard components
  /ui                     # Reusable UI components
  header.tsx              # Site header
  footer.tsx              # Site footer
  post-card.tsx           # Blog post card

/lib
  db.ts                   # Database connection
  auth.ts                 # JWT authentication utilities
  queries.ts              # Database query functions
  types.ts                # TypeScript type definitions
          `}</pre>
        </div>
      </section>

      {/* Section 4 */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold border-b pb-2 mb-4">4. Database Schema</h2>
        <p className="mb-4">The database uses PostgreSQL with the following normalized schema:</p>
        
        <h3 className="font-semibold mb-2">Entity Relationship</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-gray-300 mb-4">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 p-2 text-left">Table</th>
                <th className="border border-gray-300 p-2 text-left">Description</th>
                <th className="border border-gray-300 p-2 text-left">Key Fields</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-2 font-mono">users</td>
                <td className="border border-gray-300 p-2">User accounts and profiles</td>
                <td className="border border-gray-300 p-2 text-xs">id, email, password_hash, role, slug</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 font-mono">posts</td>
                <td className="border border-gray-300 p-2">Blog post content</td>
                <td className="border border-gray-300 p-2 text-xs">id, title, slug, content, status, author_id</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 font-mono">categories</td>
                <td className="border border-gray-300 p-2">Post categories</td>
                <td className="border border-gray-300 p-2 text-xs">id, name, slug, description</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 font-mono">post_categories</td>
                <td className="border border-gray-300 p-2">Many-to-many junction</td>
                <td className="border border-gray-300 p-2 text-xs">post_id, category_id</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 font-mono">images</td>
                <td className="border border-gray-300 p-2">Media assets</td>
                <td className="border border-gray-300 p-2 text-xs">id, url, alt_text, post_id</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 font-mono">post_views</td>
                <td className="border border-gray-300 p-2">Analytics tracking</td>
                <td className="border border-gray-300 p-2 text-xs">id, post_id, viewed_at, ip_hash</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 font-mono">audit_logs</td>
                <td className="border border-gray-300 p-2">Action history</td>
                <td className="border border-gray-300 p-2 text-xs">id, user_id, action, entity_type</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-semibold mb-2">Enumerations</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-gray-50 p-3 rounded">
            <strong>user_role:</strong> ADMIN, EDITOR, WRITER
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <strong>post_status:</strong> DRAFT, PUBLISHED, ARCHIVED
          </div>
        </div>
      </section>

      {/* Section 5 */}
      <section className="mb-8 page-break">
        <h2 className="text-2xl font-bold border-b pb-2 mb-4">5. API Documentation</h2>
        
        <h3 className="font-semibold mb-3">Authentication Endpoints</h3>
        <div className="space-y-3 mb-6">
          <div className="bg-gray-50 p-3 rounded">
            <code className="text-green-700">POST</code> <code>/api/auth/login</code>
            <p className="text-sm text-gray-600 mt-1">Authenticate user and set JWT cookie</p>
            <p className="text-xs mt-1"><strong>Body:</strong> {`{ email, password }`}</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <code className="text-red-700">POST</code> <code>/api/auth/logout</code>
            <p className="text-sm text-gray-600 mt-1">Clear authentication cookie</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <code className="text-blue-700">GET</code> <code>/api/auth/me</code>
            <p className="text-sm text-gray-600 mt-1">Get current authenticated user</p>
          </div>
        </div>

        <h3 className="font-semibold mb-3">Posts Endpoints</h3>
        <div className="space-y-3">
          <div className="bg-gray-50 p-3 rounded">
            <code className="text-blue-700">GET</code> <code>/api/posts</code>
            <p className="text-sm text-gray-600 mt-1">List posts with optional filters</p>
            <p className="text-xs mt-1"><strong>Query:</strong> status, category, author, page, limit</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <code className="text-green-700">POST</code> <code>/api/posts</code>
            <p className="text-sm text-gray-600 mt-1">Create new post (Auth required)</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <code className="text-blue-700">GET</code> <code>/api/posts/[id]</code>
            <p className="text-sm text-gray-600 mt-1">Get single post by ID</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <code className="text-yellow-700">PUT</code> <code>/api/posts/[id]</code>
            <p className="text-sm text-gray-600 mt-1">Update post (Auth required)</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <code className="text-red-700">DELETE</code> <code>/api/posts/[id]</code>
            <p className="text-sm text-gray-600 mt-1">Delete post (Admin only)</p>
          </div>
        </div>
      </section>

      {/* Section 6 */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold border-b pb-2 mb-4">6. Authentication & Security</h2>
        
        <h3 className="font-semibold mb-2">JWT Implementation</h3>
        <ul className="list-disc list-inside ml-4 space-y-1 mb-4">
          <li>Tokens signed using HS256 algorithm with secret key</li>
          <li>24-hour expiration for session tokens</li>
          <li>Stored in HTTP-only cookies to prevent XSS attacks</li>
          <li>Secure flag enabled in production</li>
        </ul>

        <h3 className="font-semibold mb-2">Password Security</h3>
        <ul className="list-disc list-inside ml-4 space-y-1 mb-4">
          <li>Passwords hashed using bcrypt with cost factor 12</li>
          <li>Plain text passwords never stored or logged</li>
          <li>Minimum 8 character requirement</li>
        </ul>

        <h3 className="font-semibold mb-2">Role-Based Access Control</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 p-2">Role</th>
                <th className="border border-gray-300 p-2">Create</th>
                <th className="border border-gray-300 p-2">Edit Own</th>
                <th className="border border-gray-300 p-2">Edit All</th>
                <th className="border border-gray-300 p-2">Delete</th>
                <th className="border border-gray-300 p-2">Manage Users</th>
              </tr>
            </thead>
            <tbody className="text-center">
              <tr>
                <td className="border border-gray-300 p-2">WRITER</td>
                <td className="border border-gray-300 p-2">Yes</td>
                <td className="border border-gray-300 p-2">Yes</td>
                <td className="border border-gray-300 p-2">No</td>
                <td className="border border-gray-300 p-2">No</td>
                <td className="border border-gray-300 p-2">No</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2">EDITOR</td>
                <td className="border border-gray-300 p-2">Yes</td>
                <td className="border border-gray-300 p-2">Yes</td>
                <td className="border border-gray-300 p-2">Yes</td>
                <td className="border border-gray-300 p-2">No</td>
                <td className="border border-gray-300 p-2">No</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2">ADMIN</td>
                <td className="border border-gray-300 p-2">Yes</td>
                <td className="border border-gray-300 p-2">Yes</td>
                <td className="border border-gray-300 p-2">Yes</td>
                <td className="border border-gray-300 p-2">Yes</td>
                <td className="border border-gray-300 p-2">Yes</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 7 */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold border-b pb-2 mb-4">7. SEO Implementation</h2>
        <ul className="list-disc list-inside ml-4 space-y-2">
          <li><strong>Dynamic Sitemap:</strong> Auto-generated at /sitemap.xml with all posts, categories, and authors</li>
          <li><strong>RSS Feed:</strong> Available at /feed.xml for syndication</li>
          <li><strong>Structured Data:</strong> JSON-LD schema for articles, authors, and organization</li>
          <li><strong>Meta Tags:</strong> OpenGraph and Twitter Card meta tags on all pages</li>
          <li><strong>Canonical URLs:</strong> Proper canonical links to prevent duplicate content</li>
          <li><strong>ISR Caching:</strong> 60-second revalidation for optimal freshness vs performance</li>
        </ul>
      </section>

      {/* Section 8 */}
      <section className="mb-8 page-break">
        <h2 className="text-2xl font-bold border-b pb-2 mb-4">8. Deployment Guide</h2>
        
        <h3 className="font-semibold mb-2">Prerequisites</h3>
        <ul className="list-disc list-inside ml-4 space-y-1 mb-4">
          <li>Node.js 18+ installed</li>
          <li>Neon PostgreSQL database</li>
          <li>Vercel account (recommended)</li>
        </ul>

        <h3 className="font-semibold mb-2">Environment Variables</h3>
        <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-sm mb-4">
          <pre>{`DATABASE_URL=postgresql://...
JWT_SECRET=your-secret-key-min-32-chars
NEXT_PUBLIC_SITE_URL=https://your-domain.com`}</pre>
        </div>

        <h3 className="font-semibold mb-2">Installation Steps</h3>
        <ol className="list-decimal list-inside ml-4 space-y-2">
          <li>Clone the repository</li>
          <li>Run <code className="bg-gray-100 px-1 rounded">pnpm install</code></li>
          <li>Set up environment variables</li>
          <li>Run database migrations from /scripts folder</li>
          <li>Run <code className="bg-gray-100 px-1 rounded">pnpm dev</code> for development</li>
          <li>Deploy to Vercel with <code className="bg-gray-100 px-1 rounded">vercel --prod</code></li>
        </ol>
      </section>

      {/* Footer */}
      <div className="border-t-2 border-gray-800 pt-4 mt-8 text-center text-sm text-gray-500">
        <p>The Corporate Blog - Technical Documentation</p>
        <p>Generated April 2026</p>
      </div>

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
