-- Seed Categories
INSERT INTO categories (name, slug, description, seo_title, seo_description) VALUES
  ('Technology', 'technology', 'Latest tech news and insights', 'Technology Articles | TCB', 'Stay updated with the latest technology trends'),
  ('Business', 'business', 'Business strategies and market analysis', 'Business Insights | TCB', 'Expert business strategies and market analysis'),
  ('Design', 'design', 'UI/UX design trends and best practices', 'Design Articles | TCB', 'UI/UX design trends and best practices'),
  ('Engineering', 'engineering', 'Software engineering and development', 'Engineering Blog | TCB', 'Software engineering tutorials and insights'),
  ('Culture', 'culture', 'Company culture and workplace insights', 'Culture & Workplace | TCB', 'Company culture and workplace insights')
ON CONFLICT (slug) DO NOTHING;

-- Seed Admin User (password: admin123 - hashed with bcrypt)
INSERT INTO users (email, password_hash, name, slug, role, bio, avatar_url) VALUES
  ('admin@tcb.com', '$2b$10$rQZ9QRMz5JxVv8fJ5vMYb.5Yv3Y5Yv3Y5Yv3Y5Yv3Y5Yv3Y5Yv3', 'Admin User', 'admin-user', 'ADMIN', 'Platform administrator with full access', 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin')
ON CONFLICT (email) DO NOTHING;

-- Seed Editor User (password: editor123)
INSERT INTO users (email, password_hash, name, slug, role, bio, avatar_url) VALUES
  ('editor@tcb.com', '$2b$10$rQZ9QRMz5JxVv8fJ5vMYb.5Yv3Y5Yv3Y5Yv3Y5Yv3Y5Yv3Y5Yv3', 'Sarah Chen', 'sarah-chen', 'EDITOR', 'Senior content editor specializing in tech and design', 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah')
ON CONFLICT (email) DO NOTHING;

-- Seed Writer User (password: writer123)
INSERT INTO users (email, password_hash, name, slug, role, bio, avatar_url) VALUES
  ('writer@tcb.com', '$2b$10$rQZ9QRMz5JxVv8fJ5vMYb.5Yv3Y5Yv3Y5Yv3Y5Yv3Y5Yv3Y5Yv3', 'John Miller', 'john-miller', 'WRITER', 'Tech content writer passionate about emerging technologies', 'https://api.dicebear.com/7.x/avataaars/svg?seed=john')
ON CONFLICT (email) DO NOTHING;

-- Seed Sample Posts (using CTEs to get IDs)
WITH admin_user AS (SELECT id FROM users WHERE email = 'admin@tcb.com' LIMIT 1),
     tech_cat AS (SELECT id FROM categories WHERE slug = 'technology' LIMIT 1)
INSERT INTO posts (title, slug, excerpt, content, author_id, status, published_at, seo_title, seo_description, featured_image, reading_time_minutes)
SELECT 
  'The Future of AI in Enterprise Software',
  'future-ai-enterprise-software',
  'Exploring how artificial intelligence is transforming enterprise software development and business operations.',
  '[{"type":"heading","level":1,"text":"The Future of AI in Enterprise Software"},{"type":"paragraph","text":"Artificial intelligence is rapidly transforming how enterprises build and deploy software. From automated code review to intelligent testing, AI is becoming an integral part of the development lifecycle."},{"type":"heading","level":2,"text":"Key Trends"},{"type":"heading","level":3,"text":"1. Automated Code Generation"},{"type":"paragraph","text":"AI-powered tools are now capable of generating boilerplate code, reducing development time significantly."},{"type":"heading","level":3,"text":"2. Intelligent Testing"},{"type":"paragraph","text":"Machine learning algorithms can predict potential bugs and automatically generate test cases."},{"type":"heading","level":3,"text":"3. Smart Documentation"},{"type":"paragraph","text":"Natural language processing enables automatic documentation generation from codebases."},{"type":"heading","level":2,"text":"Conclusion"},{"type":"paragraph","text":"The integration of AI in enterprise software is not just a trend—it is becoming a necessity for staying competitive in today fast-paced market."}]'::jsonb,
  admin_user.id,
  'PUBLISHED',
  NOW() - INTERVAL '2 days',
  'Future of AI in Enterprise | TCB',
  'Discover how AI is revolutionizing enterprise software development',
  'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200',
  8
FROM admin_user, tech_cat
WHERE EXISTS (SELECT 1 FROM admin_user) AND EXISTS (SELECT 1 FROM tech_cat);

-- Link first post to technology category
WITH post AS (SELECT id FROM posts WHERE slug = 'future-ai-enterprise-software' LIMIT 1),
     cat AS (SELECT id FROM categories WHERE slug = 'technology' LIMIT 1)
INSERT INTO post_categories (post_id, category_id)
SELECT post.id, cat.id FROM post, cat
ON CONFLICT DO NOTHING;

-- Second post
WITH editor_user AS (SELECT id FROM users WHERE email = 'editor@tcb.com' LIMIT 1),
     design_cat AS (SELECT id FROM categories WHERE slug = 'design' LIMIT 1)
INSERT INTO posts (title, slug, excerpt, content, author_id, status, published_at, seo_title, seo_description, featured_image, reading_time_minutes)
SELECT 
  'Building Scalable Design Systems',
  'building-scalable-design-systems',
  'A comprehensive guide to creating and maintaining design systems that scale with your organization.',
  '[{"type":"heading","level":1,"text":"Building Scalable Design Systems"},{"type":"paragraph","text":"Design systems are the foundation of consistent user experiences across products. Here is how to build one that scales."},{"type":"heading","level":2,"text":"Core Principles"},{"type":"heading","level":3,"text":"Consistency"},{"type":"paragraph","text":"Every component should follow established patterns and guidelines."},{"type":"heading","level":3,"text":"Flexibility"},{"type":"paragraph","text":"Components must adapt to different contexts while maintaining visual coherence."},{"type":"heading","level":3,"text":"Documentation"},{"type":"paragraph","text":"Clear documentation ensures adoption across teams."},{"type":"heading","level":2,"text":"Implementation Steps"},{"type":"list","items":["Audit existing designs - Catalog all current UI patterns","Define tokens - Establish colors, typography, spacing","Build components - Create reusable UI components","Document everything - Write clear usage guidelines","Iterate continuously - Gather feedback and improve"]}]'::jsonb,
  editor_user.id,
  'PUBLISHED',
  NOW() - INTERVAL '5 days',
  'Scalable Design Systems Guide | TCB',
  'Learn how to build design systems that grow with your organization',
  'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200',
  12
FROM editor_user, design_cat
WHERE EXISTS (SELECT 1 FROM editor_user) AND EXISTS (SELECT 1 FROM design_cat);

-- Link second post to design category
WITH post AS (SELECT id FROM posts WHERE slug = 'building-scalable-design-systems' LIMIT 1),
     cat AS (SELECT id FROM categories WHERE slug = 'design' LIMIT 1)
INSERT INTO post_categories (post_id, category_id)
SELECT post.id, cat.id FROM post, cat
ON CONFLICT DO NOTHING;

-- Third post
WITH writer_user AS (SELECT id FROM users WHERE email = 'writer@tcb.com' LIMIT 1),
     culture_cat AS (SELECT id FROM categories WHERE slug = 'culture' LIMIT 1)
INSERT INTO posts (title, slug, excerpt, content, author_id, status, published_at, seo_title, seo_description, featured_image, reading_time_minutes)
SELECT 
  'Remote Work Best Practices for Engineering Teams',
  'remote-work-engineering-teams',
  'Proven strategies for maintaining productivity and collaboration in distributed engineering teams.',
  '[{"type":"heading","level":1,"text":"Remote Work Best Practices for Engineering Teams"},{"type":"paragraph","text":"The shift to remote work has fundamentally changed how engineering teams collaborate. Here are proven strategies for success."},{"type":"heading","level":2,"text":"Communication"},{"type":"heading","level":3,"text":"Asynchronous First"},{"type":"paragraph","text":"Default to async communication to respect time zones and focus time."},{"type":"heading","level":3,"text":"Document Decisions"},{"type":"paragraph","text":"Write down important decisions so everyone stays informed."},{"type":"heading","level":2,"text":"Maintaining Culture"},{"type":"paragraph","text":"Even remotely, team culture matters. Regular virtual social events, recognition and celebrations, open feedback channels, and mental health support are essential."},{"type":"heading","level":2,"text":"Productivity Tips"},{"type":"list","items":["Set clear working hours","Create a dedicated workspace","Take regular breaks","Stay connected with teammates"]}]'::jsonb,
  writer_user.id,
  'PUBLISHED',
  NOW() - INTERVAL '1 day',
  'Remote Work for Engineers | TCB',
  'Best practices for remote engineering team productivity',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200',
  6
FROM writer_user, culture_cat
WHERE EXISTS (SELECT 1 FROM writer_user) AND EXISTS (SELECT 1 FROM culture_cat);

-- Link third post to culture category
WITH post AS (SELECT id FROM posts WHERE slug = 'remote-work-engineering-teams' LIMIT 1),
     cat AS (SELECT id FROM categories WHERE slug = 'culture' LIMIT 1)
INSERT INTO post_categories (post_id, category_id)
SELECT post.id, cat.id FROM post, cat
ON CONFLICT DO NOTHING;

-- Fourth post - Business
WITH admin_user AS (SELECT id FROM users WHERE email = 'admin@tcb.com' LIMIT 1)
INSERT INTO posts (title, slug, excerpt, content, author_id, status, published_at, seo_title, seo_description, featured_image, reading_time_minutes)
SELECT 
  'Strategic Planning for Tech Startups in 2024',
  'strategic-planning-tech-startups-2024',
  'Essential strategies for tech startups navigating market challenges and growth opportunities in 2024.',
  '[{"type":"heading","level":1,"text":"Strategic Planning for Tech Startups in 2024"},{"type":"paragraph","text":"The startup landscape continues to evolve rapidly. Here are key strategies for success."},{"type":"heading","level":2,"text":"Market Analysis"},{"type":"paragraph","text":"Understanding your market position is crucial for sustainable growth."},{"type":"heading","level":2,"text":"Funding Strategies"},{"type":"paragraph","text":"Diversify funding sources and maintain strong relationships with investors."},{"type":"heading","level":2,"text":"Team Building"},{"type":"paragraph","text":"Invest in talent acquisition and retention as your competitive advantage."}]'::jsonb,
  admin_user.id,
  'PUBLISHED',
  NOW() - INTERVAL '3 days',
  'Startup Strategy 2024 | TCB',
  'Essential strategies for tech startup success in 2024',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200',
  10
FROM admin_user
WHERE EXISTS (SELECT 1 FROM admin_user);

-- Link fourth post to business category
WITH post AS (SELECT id FROM posts WHERE slug = 'strategic-planning-tech-startups-2024' LIMIT 1),
     cat AS (SELECT id FROM categories WHERE slug = 'business' LIMIT 1)
INSERT INTO post_categories (post_id, category_id)
SELECT post.id, cat.id FROM post, cat
ON CONFLICT DO NOTHING;

-- Fifth post - Engineering (Draft)
WITH editor_user AS (SELECT id FROM users WHERE email = 'editor@tcb.com' LIMIT 1)
INSERT INTO posts (title, slug, excerpt, content, author_id, status, seo_title, seo_description, featured_image, reading_time_minutes)
SELECT 
  'Introduction to Microservices Architecture',
  'introduction-microservices-architecture',
  'A beginner-friendly guide to understanding and implementing microservices architecture.',
  '[{"type":"heading","level":1,"text":"Introduction to Microservices Architecture"},{"type":"paragraph","text":"Microservices have become the de facto standard for building scalable applications."},{"type":"heading","level":2,"text":"What are Microservices?"},{"type":"paragraph","text":"Microservices are an architectural approach where applications are built as a collection of small, independent services."},{"type":"heading","level":2,"text":"Benefits"},{"type":"list","items":["Scalability","Technology flexibility","Independent deployment","Fault isolation"]}]'::jsonb,
  editor_user.id,
  'DRAFT',
  'Microservices Guide | TCB',
  'Learn the fundamentals of microservices architecture',
  'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200',
  15
FROM editor_user
WHERE EXISTS (SELECT 1 FROM editor_user);

-- Link fifth post to engineering category
WITH post AS (SELECT id FROM posts WHERE slug = 'introduction-microservices-architecture' LIMIT 1),
     cat AS (SELECT id FROM categories WHERE slug = 'engineering' LIMIT 1)
INSERT INTO post_categories (post_id, category_id)
SELECT post.id, cat.id FROM post, cat
ON CONFLICT DO NOTHING;
