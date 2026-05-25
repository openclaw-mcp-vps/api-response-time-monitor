export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Monitor API Response Times{' '}
          <span className="text-[#58a6ff]">From Every Corner of the Globe</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Test your API endpoints from multiple geographic locations. Track latency, uptime, and get instant webhook alerts the moment performance degrades — before your users notice.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start Monitoring — $14/mo
          </a>
          <a href="#faq" className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg transition-colors">
            Learn More
          </a>
        </div>
        <div className="mt-14 grid grid-cols-3 gap-6 max-w-xl mx-auto">
          {[['99.9%', 'Uptime Tracked'], ['<50ms', 'Check Interval'], ['10+', 'Global Regions']].map(([val, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{val}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#30363d] bg-[#161b22] py-10">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            ['Global Probes', 'Workers deployed across US, EU, Asia, and more test your endpoints continuously.'],
            ['Instant Alerts', 'Webhook notifications fire the moment latency spikes or your endpoint goes down.'],
            ['Historical Charts', 'Visualize response time trends over time to spot regressions before they escalate.']
          ].map(([title, desc]) => (
            <div key={title as string}>
              <div className="text-[#58a6ff] font-bold text-base mb-2">{title}</div>
              <div className="text-[#8b949e] text-sm">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Simple, Honest Pricing</h2>
        <p className="text-[#8b949e] mb-12">One plan. Everything included. No hidden fees.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$14<span className="text-xl text-[#8b949e] font-normal">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to keep your APIs healthy</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited API endpoints',
              '10+ global probe locations',
              '60-second check intervals',
              'Webhook & email alerts',
              'Response time history (90 days)',
              'Uptime SLA reports'
            ].map(f => (
              <li key={f} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>{f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            [
              'How does global monitoring work?',
              'We deploy lightweight workers in data centers across North America, Europe, and Asia-Pacific. Each worker independently pings your endpoints on a schedule and reports latency and status back to the dashboard.'
            ],
            [
              'What triggers an alert?',
              'You set your own thresholds — e.g., alert if response time exceeds 500ms or if the endpoint returns a non-2xx status. Alerts fire via webhook to Slack, PagerDuty, or any HTTP endpoint you configure.'
            ],
            [
              'Can I cancel anytime?',
              'Yes. Cancel from your billing portal at any time. You keep access until the end of your billing period with no questions asked.'
            ]
          ].map(([q, a]) => (
            <div key={q as string} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-[#8b949e] text-sm">
        © {new Date().getFullYear()} API Response Time Monitor. All rights reserved.
      </footer>
    </main>
  )
}
