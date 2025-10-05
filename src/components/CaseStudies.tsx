'use client';

import { useState } from 'react';

interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  metrics: { label: string; value: string; }[];
  tags: string[];
  color: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: '1',
    title: 'Database Performance Optimization',
    client: 'TechCorp Serbia',
    industry: 'Technology',
    challenge: 'Legacy Oracle database running slow, affecting critical business operations. Query response times exceeded 30 seconds.',
    solution: 'Comprehensive database audit, index optimization, query rewriting, and implementation of partitioning strategy.',
    results: [
      'Query performance improved by 400%',
      'Database downtime reduced from 12h/month to 15min/month',
      'Cost savings of $120K annually on hardware',
      'User satisfaction increased by 85%'
    ],
    metrics: [
      { label: 'Performance Gain', value: '400%' },
      { label: 'Cost Savings', value: '$120K' },
      { label: 'Downtime Reduced', value: '98%' }
    ],
    tags: ['Oracle', 'Performance', 'Optimization'],
    color: 'from-orange-500 to-red-600'
  },
  {
    id: '2',
    title: 'Insurance Policy Automation',
    client: 'Delta Insurance',
    industry: 'Insurance',
    challenge: 'Manual policy signing process taking 2+ hours per policy, high error rate, regulatory compliance issues.',
    solution: 'Implemented XML Digital Signature solution with automated workflows and regulatory compliance checks.',
    results: [
      'Processing time reduced from 2 hours to 5 minutes',
      'Error rate dropped from 12% to 0.3%',
      'Full regulatory compliance achieved',
      'Processing capacity increased 20x'
    ],
    metrics: [
      { label: 'Time Saved', value: '96%' },
      { label: 'Error Reduction', value: '97%' },
      { label: 'Capacity Increase', value: '20x' }
    ],
    tags: ['Insurance', 'Automation', 'Compliance'],
    color: 'from-blue-500 to-cyan-600'
  },
  {
    id: '3',
    title: 'Modern CMS Migration',
    client: 'StartupHub',
    industry: 'SaaS',
    challenge: 'WordPress site slow, vulnerable to attacks, difficult content management, high hosting costs.',
    solution: 'Migrated to NONNO CMS with AI-powered content generation, edge deployment, and modern architecture.',
    results: [
      'Page load time reduced from 4.2s to 0.8s',
      'Hosting costs cut by 70%',
      'Content creation time reduced by 60% with AI',
      'SEO rankings improved by 40%'
    ],
    metrics: [
      { label: 'Speed Increase', value: '5x' },
      { label: 'Cost Reduction', value: '70%' },
      { label: 'SEO Boost', value: '40%' }
    ],
    tags: ['CMS', 'Migration', 'AI'],
    color: 'from-indigo-500 to-purple-600'
  }
];

export default function CaseStudies() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  return (
    <section id="case-studies" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-300 text-sm font-semibold">
            📊 Case Studies
          </span>
          <h2 className="text-5xl font-black text-white mt-6 mb-4">
            Real Results, Real Impact
          </h2>
          <p className="text-xl text-gray-300">
            See how we've helped businesses transform with technology
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <div 
              key={study.id}
              className="group relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-indigo-500/50 transition-all cursor-pointer"
              onClick={() => setSelectedStudy(study)}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${study.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-all`}></div>
              
              <div className="relative">
                {/* Industry Badge */}
                <div className="mb-4">
                  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-400">
                    {study.industry}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                  {study.title}
                </h3>

                {/* Client */}
                <p className="text-indigo-300 mb-4 font-semibold">
                  {study.client}
                </p>

                {/* Challenge Preview */}
                <p className="text-gray-400 mb-6 text-sm leading-relaxed line-clamp-3">
                  {study.challenge}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {study.metrics.map((metric, i) => (
                    <div key={i} className="text-center">
                      <div className={`text-2xl font-black bg-gradient-to-r ${study.color} bg-clip-text text-transparent mb-1`}>
                        {metric.value}
                      </div>
                      <div className="text-xs text-gray-500">{metric.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {study.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-1 bg-white/5 rounded text-xs text-gray-400">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Read More */}
                <div className="flex items-center gap-2 text-indigo-300 group-hover:text-indigo-200 transition-colors font-semibold">
                  <span>Read Full Case Study</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal would go here for full case study details */}
        {selectedStudy && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6" onClick={() => setSelectedStudy(null)}>
            <div className="bg-slate-900 border border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-black text-white mb-2">{selectedStudy.title}</h2>
                  <p className="text-indigo-300 font-semibold">{selectedStudy.client} - {selectedStudy.industry}</p>
                </div>
                <button onClick={() => setSelectedStudy(null)} className="text-gray-400 hover:text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">The Challenge</h3>
                  <p className="text-gray-300 leading-relaxed">{selectedStudy.challenge}</p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Our Solution</h3>
                  <p className="text-gray-300 leading-relaxed">{selectedStudy.solution}</p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Results</h3>
                  <ul className="space-y-3">
                    {selectedStudy.results.map((result, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300">
                        <svg className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                  {selectedStudy.metrics.map((metric, i) => (
                    <div key={i} className="text-center">
                      <div className={`text-4xl font-black bg-gradient-to-r ${selectedStudy.color} bg-clip-text text-transparent mb-2`}>
                        {metric.value}
                      </div>
                      <div className="text-sm text-gray-400">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
