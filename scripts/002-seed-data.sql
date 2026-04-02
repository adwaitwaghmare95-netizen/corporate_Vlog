-- Seed Categories
INSERT INTO categories (id, name, slug, description) VALUES
  (gen_random_uuid(), 'Technology', 'technology', 'Latest tech news and insights'),
  (gen_random_uuid(), 'Business', 'business', 'Business strategies and market analysis'),
  (gen_random_uuid(), 'Design', 'design', 'UI/UX design trends and best practices'),
  (gen_random_uuid(), 'Engineering', 'engineering', 'Software engineering and development'),
  (gen_random_uuid(), 'Culture', 'culture', 'Company culture and workplace insights')
ON CONFLICT (slug) DO NOTHING;

-- Seed Admin User (password: admin123)
INSERT INTO users (id, email, password_hash, name, role, bio) VALUES
  (gen_random_uuid(), 'admin@tcb.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4q5X5q5X5q5X5q5W', 'Admin User', 'admin', 'Platform administrator')
ON CONFLICT (email) DO NOTHING;

-- Seed Editor User (password: editor123)
INSERT INTO users (id, email, password_hash, name, role, bio) VALUES
  (gen_random_uuid(), 'editor@tcb.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4q5X5q5X5q5X5q5W', 'Sarah Editor', 'editor', 'Senior content editor')
ON CONFLICT (email) DO NOTHING;

-- Seed Writer User (password: writer123)
INSERT INTO users (id, email, password_hash, name, role, bio) VALUES
  (gen_random_uuid(), 'writer@tcb.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4q5X5q5X5q5X5q5W', 'John Writer', 'writer', 'Tech content writer')
ON CONFLICT (email) DO NOTHING;

-- Seed Sample Posts
INSERT INTO posts (id, title, slug, excerpt, content, author_id, category_id, status, published_at, meta_title, meta_description)
SELECT 
  gen_random_uuid(),
  'The Future of AI in Enterprise Software',
  'future-ai-enterprise-software',
  'Exploring how artificial intelligence is transforming enterprise software development and business operations.',
  '# The Future of AI in Enterprise Software

Artificial intelligence is rapidly transforming how enterprises build and deploy software. From automated code review to intelligent testing, AI is becoming an integral part of the development lifecycle.

## Key Trends

### 1. Automated Code Generation
AI-powered tools are now capable of generating boilerplate code, reducing development time significantly.

### 2. Intelligent Testing
Machine learning algorithms can predict potential bugs and automatically generate test cases.

### 3. Smart Documentation
Natural language processing enables automatic documentation generation from codebases.

## Conclusion

The integration of AI in enterprise software is not just a trend—it''s becoming a necessity for staying competitive in today''s fast-paced market.',
  (SELECT id FROM users WHERE email = 'admin@tcb.com' LIMIT 1),
  (SELECT id FROM categories WHERE slug = 'technology' LIMIT 1),
  'published',
  NOW() - INTERVAL '2 days',
  'Future of AI in Enterprise | TCB',
  'Discover how AI is revolutionizing enterprise software development'
WHERE EXISTS (SELECT 1 FROM users WHERE email = 'admin@tcb.com')
  AND EXISTS (SELECT 1 FROM categories WHERE slug = 'technology')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO posts (id, title, slug, excerpt, content, author_id, category_id, status, published_at, meta_title, meta_description)
SELECT 
  gen_random_uuid(),
  'Building Scalable Design Systems',
  'building-scalable-design-systems',
  'A comprehensive guide to creating and maintaining design systems that scale with your organization.',
  '# Building Scalable Design Systems

Design systems are the foundation of consistent user experiences across products. Here''s how to build one that scales.

## Core Principles

### Consistency
Every component should follow established patterns and guidelines.

### Flexibility
Components must adapt to different contexts while maintaining visual coherence.

### Documentation
Clear documentation ensures adoption across teams.

## Implementation Steps

1. **Audit existing designs** - Catalog all current UI patterns
2. **Define tokens** - Establish colors, typography, spacing
3. **Build components** - Create reusable UI components
4. **Document everything** - Write clear usage guidelines
5. **Iterate continuously** - Gather feedback and improve

## Tools We Recommend

- Figma for design
- Storybook for documentation
- Tailwind CSS for implementation',
  (SELECT id FROM users WHERE email = 'editor@tcb.com' LIMIT 1),
  (SELECT id FROM categories WHERE slug = 'design' LIMIT 1),
  'published',
  NOW() - INTERVAL '5 days',
  'Scalable Design Systems Guide | TCB',
  'Learn how to build design systems that grow with your organization'
WHERE EXISTS (SELECT 1 FROM users WHERE email = 'editor@tcb.com')
  AND EXISTS (SELECT 1 FROM categories WHERE slug = 'design')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO posts (id, title, slug, excerpt, content, author_id, category_id, status, published_at, meta_title, meta_description)
SELECT 
  gen_random_uuid(),
  'Remote Work Best Practices for Engineering Teams',
  'remote-work-engineering-teams',
  'Proven strategies for maintaining productivity and collaboration in distributed engineering teams.',
  '# Remote Work Best Practices for Engineering Teams

The shift to remote work has fundamentally changed how engineering teams collaborate. Here are proven strategies for success.

## Communication

### Asynchronous First
Default to async communication to respect time zones and focus time.

### Document Decisions
Write down important decisions so everyone stays informed.

## Collaboration Tools

- **Slack/Teams** - Real-time communication
- **Notion/Confluence** - Documentation
- **GitHub** - Code collaboration
- **Figma** - Design collaboration

## Maintaining Culture

Even remotely, team culture matters:

1. Regular virtual social events
2. Recognition and celebrations
3. Open feedback channels
4. Mental health support

## Productivity Tips

- Set clear working hours
- Create a dedicated workspace
- Take regular breaks
- Stay connected with teammates',
  (SELECT id FROM users WHERE email = 'writer@tcb.com' LIMIT 1),
  (SELECT id FROM categories WHERE slug = 'culture' LIMIT 1),
  'published',
  NOW() - INTERVAL '1 day',
  'Remote Work for Engineers | TCB',
  'Best practices for remote engineering team productivity'
WHERE EXISTS (SELECT 1 FROM users WHERE email = 'writer@tcb.com')
  AND EXISTS (SELECT 1 FROM categories WHERE slug = 'culture')
ON CONFLICT (slug) DO NOTHING;
