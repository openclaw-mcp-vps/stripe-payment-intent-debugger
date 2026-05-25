export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Stripe Debugger
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Debug Failed Stripe Payments{' '}
          <span className="text-[#58a6ff]">Instantly</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Paste a payment intent ID and get a plain-English explanation of why it failed, an exact fix, and a ready-to-send customer email — in seconds.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Debugging — $15/mo
        </a>
        <p className="text-xs text-[#484f58] mt-3">Cancel anytime. Instant access after payment.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: '🔍', title: 'Root Cause Analysis', desc: 'Understand exactly why each payment failed — card declined, fraud block, expired, and 30+ more codes.' },
          { icon: '🛠️', title: 'Actionable Fixes', desc: 'Step-by-step instructions to resolve the issue on your end or guide the customer through it.' },
          { icon: '✉️', title: 'Email Templates', desc: 'Copy-paste customer emails tailored to each failure type. Professional, empathetic, on-brand.' },
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1 text-sm">{f.title}</h3>
            <p className="text-[#8b949e] text-xs leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] text-sm mb-6">/month</p>
          <ul className="text-left space-y-2 mb-8">
            {[
              'Unlimited payment intent lookups',
              'Full error code library (30+ codes)',
              'Customer email templates',
              'Failure pattern dashboard',
              'Stripe API key vault (encrypted)',
              'Priority email support',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg text-sm transition-colors"
          >
            Get Instant Access
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Is my Stripe API key safe?',
              a: 'Yes. Your key is encrypted at rest using AES-256 and never logged. We only use it to fetch payment intent data on your behalf.',
            },
            {
              q: 'Which Stripe failure codes do you support?',
              a: 'We cover all standard Stripe decline codes including card_declined, insufficient_funds, expired_card, incorrect_cvc, fraudulent, and 30+ more with tailored explanations for each.',
            },
            {
              q: 'Can I cancel my subscription anytime?',
              a: 'Absolutely. Cancel with one click from your billing portal. You keep access until the end of your billing period — no questions asked.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold text-sm mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} Stripe Payment Intent Debugger. Not affiliated with Stripe, Inc.
      </footer>
    </main>
  )
}
