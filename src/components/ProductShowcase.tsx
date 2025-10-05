'use client';

interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  features: string[];
  pricing: {
    type: 'subscription' | 'enterprise' | 'custom';
    amount?: string;
    period?: string;
    label: string;
  };
  cta: {
    text: string;
    link: string;
  };
  badge?: string;
}

const products: Product[] = [
  {
    id: 'cms',
    name: 'NONNO CMS',
    tagline: 'AI-Powered Content Management',
    description: 'Revolutionary CMS that\'s 10x faster than WordPress. Built with Next.js, powered by AI, optimized for edge computing.',
    icon: '🤖',
    color: 'from-indigo-500 to-purple-600',
    features: [
      'AI content generation & optimization',
      'Edge-first global deployment',
      'Multi-language support (50+ languages)',
      'Visual page builder',
      'Advanced SEO tools',
      'Real-time collaboration',
      'Plugin marketplace',
      'White-label ready'
    ],
    pricing: {
      type: 'subscription',
      amount: '$29',
      period: 'month',
      label: 'Starting at $29/month'
    },
    cta: {
      text: 'Try Free for 14 Days',
      link: '/admin'
    },
    badge: 'Most Popular'
  },
  {
    id: 'xml-signature',
    name: 'XML Digital Signature',
    tagline: 'Insurance Policy Automation',
    description: 'Compliant digital signing solution for auto insurance policies. Approved for use in Serbia and Republika Srpska.',
    icon: '🔐',
    color: 'from-blue-500 to-cyan-600',
    features: [
      'Regulatory compliance (Serbia & RS)',
      'Batch policy processing',
      'Automated workflows',
      'Audit trail & reporting',
      'API integration',
      'Cloud or on-premise',
      'Real-time validation',
      '99.99% uptime SLA'
    ],
    pricing: {
      type: 'enterprise',
      label: 'Enterprise Pricing'
    },
    cta: {
      text: 'Request Demo',
      link: '#contact'
    }
  },
  {
    id: 'oracle-consulting',
    name: 'Oracle Consulting',
    tagline: 'Expert Database Solutions',
    description: 'Enterprise Oracle database consulting, optimization, and migration services. 10+ years of proven expertise.',
    icon: '🎯',
    color: 'from-orange-500 to-red-600',
    features: [
      'Performance tuning & optimization',
      'Database migration (any version)',
      'Disaster recovery planning',
      'Security hardening',
      'High availability setup',
      'Custom PL/SQL development',
      'Training & knowledge transfer',
      '24/7 emergency support'
    ],
    pricing: {
      type: 'custom',
      label: 'Custom Quotes'
    },
    cta: {
      text: 'Get Quote',
      link: '#contact'
    }
  }
];

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-indigo-500/50 transition-all h-full flex flex-col">
      <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-all`}></div>
      
      <div className="relative flex-1 flex flex-col">
        {/* Badge */}
        {product.badge && (
          <div className="absolute -top-4 -right-4">
            <span className="px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold rounded-full shadow-lg">
              {product.badge}
            </span>
          </div>
        )}

        {/* Icon */}
        <div className={`w-16 h-16 bg-gradient-to-br ${product.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
          <span className="text-4xl">{product.icon}</span>
        </div>

        {/* Header */}
        <h3 className="text-2xl font-black text-white mb-2">{product.name}</h3>
        <p className="text-indigo-300 font-semibold mb-4">{product.tagline}</p>
        <p className="text-gray-300 mb-6 leading-relaxed">{product.description}</p>

        {/* Features */}
        <div className="space-y-2 mb-6 flex-1">
          {product.features.map((feature, i) => (
            <div key={i} className="flex items-start gap-2 text-sm">
              <svg className={`w-5 h-5 bg-gradient-to-r ${product.color} bg-clip-text text-transparent flex-shrink-0 mt-0.5`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-gray-300">{feature}</span>
            </div>
          ))}
        </div>

        {/* Pricing */}
        <div className="border-t border-white/10 pt-6 mt-auto">
          <div className="flex items-baseline gap-2 mb-4">
            {product.pricing.amount && (
              <>
                <span className="text-4xl font-black text-white">{product.pricing.amount}</span>
                <span className="text-gray-400">/ {product.pricing.period}</span>
              </>
            )}
            {!product.pricing.amount && (
              <span className="text-2xl font-bold text-white">{product.pricing.label}</span>
            )}
          </div>

          {/* CTA Button */}
          <a
            href={product.cta.link}
            className={`block w-full text-center px-6 py-3 bg-gradient-to-r ${product.color} text-white rounded-xl font-semibold hover:shadow-lg transition-all`}
          >
            {product.cta.text}
          </a>
        </div>
      </div>
    </div>
  );
}

export default function ProductShowcase() {
  return (
    <section id="products" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-300 text-sm font-semibold">
            🚀 Our Products
          </span>
          <h2 className="text-5xl font-black text-white mt-6 mb-4">
            Enterprise-Grade Solutions
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Powerful tools and services designed to transform your business operations
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-white/10 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">Need a Custom Solution?</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            We specialize in building tailored enterprise solutions. From custom integrations to full-stack applications, our team can bring your vision to life.
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-bold hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg"
          >
            Discuss Your Project
          </a>
        </div>
      </div>
    </section>
  );
}

export { products };
