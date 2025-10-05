'use client';

import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQItem[] = [
  {
    question: "What makes NonnoTech different from other consulting firms?",
    answer: "We combine deep technical expertise with real-world business understanding. Our team has 10+ years of hands-on experience with Oracle, modern web technologies, and insurance industry solutions. We don't just consult - we deliver working solutions.",
    category: "General"
  },
  {
    question: "How much does NONNO CMS cost?",
    answer: "NONNO CMS starts at $29/month for the Starter plan. We also offer Professional ($99/month) and Enterprise (custom pricing) plans. All plans include a 14-day free trial with no credit card required.",
    category: "NONNO CMS"
  },
  {
    question: "Can I migrate from WordPress to NONNO CMS?",
    answer: "Absolutely! We provide free migration assistance for all Professional and Enterprise plans. Our team will handle the entire migration process, including content, media, and SEO preservation. Most migrations complete within 48 hours.",
    category: "NONNO CMS"
  },
  {
    question: "Is the XML Digital Signature solution compliant with Serbian regulations?",
    answer: "Yes, our solution is fully compliant with both Serbian and Republika Srpska insurance regulations. We stay updated with all regulatory changes and ensure continuous compliance. All signatures are legally binding and audit-ready.",
    category: "XML Signature"
  },
  {
    question: "Do you provide 24/7 support?",
    answer: "Yes! All Enterprise plans include 24/7 priority support via phone, email, and chat. Professional plans have business hours support (9am-6pm CET). We guarantee response times under 1 hour for critical issues.",
    category: "Support"
  },
  {
    question: "What Oracle database versions do you support?",
    answer: "We support Oracle Database versions 11g, 12c, 18c, 19c, and 21c. Our team specializes in performance tuning, migration, disaster recovery, and database optimization across all major Oracle platforms.",
    category: "Oracle"
  },
  {
    question: "Can you handle urgent/emergency projects?",
    answer: "Yes, we offer rush service for critical projects. Contact our sales team for emergency consulting rates. We've successfully delivered urgent database recovery, performance fixes, and compliance solutions with 24-48 hour turnarounds.",
    category: "General"
  },
  {
    question: "Do you offer training for our team?",
    answer: "Yes! We provide customized training programs for NONNO CMS, Oracle administration, and our XML signature solution. Training can be on-site or remote, tailored to your team's skill level and needs.",
    category: "Support"
  },
  {
    question: "What's your typical project timeline?",
    answer: "Small projects (CMS setup, basic consulting): 1-2 weeks. Medium projects (database migration, custom development): 4-8 weeks. Large enterprise projects: 3-6 months. We provide detailed timelines during initial consultation.",
    category: "General"
  },
  {
    question: "Do you sign NDAs and data protection agreements?",
    answer: "Absolutely. We routinely sign NDAs, DPAs, and custom confidentiality agreements. All client data is handled with strict security protocols. We're GDPR compliant and follow industry best practices for data protection.",
    category: "Security"
  }
];

const categories = ["All", "General", "NONNO CMS", "Oracle", "XML Signature", "Support", "Security"];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filteredFAQs = activeCategory === "All" 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  return (
    <section className="py-20 bg-gradient-to-br from-slate-950 via-indigo-950/30 to-slate-950">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-300 text-sm font-semibold">
            ❓ FAQ
          </span>
          <h2 className="text-5xl font-black text-white mt-6 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-300">
            Everything you need to know about our services
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFAQs.map((faq, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-indigo-500/50 transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 text-left flex justify-between items-center gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="px-2 py-1 bg-indigo-500/20 text-indigo-300 text-xs rounded">
                      {faq.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{faq.question}</h3>
                </div>
                <svg
                  className={`w-6 h-6 text-indigo-400 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-300 mb-6">Still have questions?</p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-bold hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg hover:shadow-indigo-500/50"
          >
            Contact Our Team
          </a>
        </div>
      </div>
    </section>
  );
}
