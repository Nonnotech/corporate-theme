'use client';

import { useEffect, useState } from 'react';

interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: string;
  color: string;
}

const stats: Stat[] = [
  { value: 10, suffix: '+', label: 'Years Experience', icon: '📅', color: 'from-indigo-400 to-purple-400' },
  { value: 500, suffix: '+', label: 'Happy Clients', icon: '🎯', color: 'from-blue-400 to-cyan-400' },
  { value: 99.9, suffix: '%', label: 'Uptime SLA', icon: '⚡', color: 'from-green-400 to-emerald-400' },
  { value: 24, suffix: '/7', label: 'Support Available', icon: '💬', color: 'from-orange-400 to-red-400' }
];

function useCountUp(end: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasAnimated(true);
          let startTime: number | null = null;
          const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            
            setCount(Math.floor(progress * end));
            
            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(end);
            }
          };
          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    const element = document.getElementById('stats-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [end, duration, hasAnimated]);

  return count;
}

function StatCard({ stat }: { stat: Stat }) {
  const count = useCountUp(stat.value);

  return (
    <div className="group relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-indigo-500/50 transition-all">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/0 to-purple-600/0 group-hover:from-indigo-600/10 group-hover:to-purple-600/10 rounded-2xl transition-all"></div>
      
      <div className="relative text-center">
        <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
          {stat.icon}
        </div>
        <div className={`text-5xl md:text-6xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
          {count === stat.value ? stat.value : count}{stat.suffix}
        </div>
        <div className="text-gray-400 font-semibold">{stat.label}</div>
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section id="stats-section" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-300 text-sm font-semibold">
            📊 By The Numbers
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-6 mb-4">
            Proven Track Record
          </h2>
          <p className="text-xl text-gray-300">
            Numbers that speak for themselves
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} />
          ))}
        </div>

        {/* Additional Metrics */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center">
            <div className="text-3xl font-black text-white mb-2">$100M+</div>
            <div className="text-sm text-gray-400">Client Revenue Generated</div>
          </div>
          <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center">
            <div className="text-3xl font-black text-white mb-2">95%</div>
            <div className="text-sm text-gray-400">Client Retention Rate</div>
          </div>
          <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center">
            <div className="text-3xl font-black text-white mb-2">&lt; 1hr</div>
            <div className="text-sm text-gray-400">Average Response Time</div>
          </div>
        </div>
      </div>
    </section>
  );
}
