'use client';

interface Technology {
  name: string;
  icon: string;
  category: string;
  description: string;
}

const technologies: Technology[] = [
  { name: 'Next.js 14', icon: '⚡', category: 'Frontend', description: 'React framework for production' },
  { name: 'Oracle Database', icon: '🗄️', category: 'Database', description: 'Enterprise-grade RDBMS' },
  { name: 'TypeScript', icon: '📘', category: 'Language', description: 'Type-safe JavaScript' },
  { name: 'AI/ML Models', icon: '🤖', category: 'AI', description: 'GPT-4, Claude, custom models' },
  { name: 'PostgreSQL', icon: '🐘', category: 'Database', description: 'Open-source relational DB' },
  { name: 'Edge Computing', icon: '🌐', category: 'Infrastructure', description: 'Global CDN deployment' },
  { name: 'Docker', icon: '🐳', category: 'DevOps', description: 'Containerization platform' },
  { name: 'Kubernetes', icon: '☸️', category: 'DevOps', description: 'Container orchestration' },
  { name: 'Prisma ORM', icon: '🔷', category: 'Backend', description: 'Next-gen ORM for Node.js' },
  { name: 'Redis', icon: '🔴', category: 'Cache', description: 'In-memory data structure' },
  { name: 'GraphQL', icon: '◈', category: 'API', description: 'Query language for APIs' },
  { name: 'Tailwind CSS', icon: '🎨', category: 'Styling', description: 'Utility-first CSS framework' }
];

const categories = ['All', 'Frontend', 'Backend', 'Database', 'AI', 'DevOps', 'Infrastructure'];

export default function TechStack() {
  return (
    <section className="py-20 bg-gradient-to-br from-indigo-900/20 to-purple-900/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-300 text-sm font-semibold">
            ⚙️ Technology Stack
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-6 mb-4">
            Powered by Industry Leaders
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We use cutting-edge technologies to build robust, scalable solutions
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-indigo-500/50 transition-all cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/0 to-purple-600/0 group-hover:from-indigo-600/10 group-hover:to-purple-600/10 rounded-xl transition-all"></div>
              
              <div className="relative text-center">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {tech.icon}
                </div>
                <h3 className="text-white font-bold text-sm mb-1 group-hover:text-indigo-300 transition-colors">
                  {tech.name}
                </h3>
                <p className="text-xs text-gray-400">{tech.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications & Partnerships */}
        <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Certifications & Partnerships
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            <div className="text-center">
              <div className="text-3xl mb-2">🏆</div>
              <p className="text-sm text-gray-300 font-semibold">Oracle Certified</p>
              <p className="text-xs text-gray-500">Professional DBA</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">✅</div>
              <p className="text-sm text-gray-300 font-semibold">ISO 27001</p>
              <p className="text-xs text-gray-500">Information Security</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🔒</div>
              <p className="text-sm text-gray-300 font-semibold">GDPR Compliant</p>
              <p className="text-xs text-gray-500">Data Protection</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">⚡</div>
              <p className="text-sm text-gray-300 font-semibold">Vercel Partner</p>
              <p className="text-xs text-gray-500">Edge Deployment</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
