import { Link } from 'react-router-dom';

const features = [
    {
        title: 'Rapid Deployment',
        description: 'Get clients live in 4-8 weeks, not 9+ months. Pre-configured for Thai business practices.',
        icon: '⚡',
    },
    {
        title: 'Thai Localization Native',
        description: 'Thai language, VAT, withholding tax, labor laws — all built-in, not bolted-on.',
        icon: '🇹🇭',
    },
    {
        title: 'All-in-One for SMEs',
        description: 'Finance, inventory, production, and purchasing in one integrated package. No complex modules to stitch together.',
        icon: '📦',
    },
    {
        title: 'Cloud-Ready',
        description: 'Flexible deployment options. Start in the cloud, move on-premise, or hybrid. Your client\'s choice.',
        icon: '☁️',
    },
];

const comparison = [
    { aspect: 'Implementation Time', aigp: '4-8 weeks', traditional: '6-12 months' },
    { aspect: 'Thai Localization', aigp: 'Native', traditional: 'Customized' },
    { aspect: 'Total Cost of Ownership', aigp: 'SME-appropriate', traditional: 'Enterprise-level' },
    { aspect: 'Training Required', aigp: '1-2 days', traditional: '1-2 weeks' },
    { aspect: 'Go-Live Risk', aigp: 'Low', traditional: 'Medium-High' },
];

export default function AiGPPage() {
    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="gradient-hero text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-5xl">🚀</span>
                            <div>
                                <h1 className="text-4xl md:text-5xl font-bold text-white">Workflow AiGP</h1>
                                <p className="text-xl text-accent">The SME Engine</p>
                            </div>
                        </div>
                        <p className="text-xl text-white/90 leading-relaxed">
                            Rapid-deployment ERP for the Tier 2/3 market. Deeply localized for Thai
                            manufacturing. Get your smaller clients live in weeks, not months —
                            and unlock a massive underserved market.
                        </p>
                    </div>
                </div>
            </section>

            {/* Market Opportunity */}
            <section className="py-16 bg-bg-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="section-title mb-6">The Underserved SME Market</h2>
                        <p className="text-text-light leading-relaxed">
                            For every "Big Fish" enterprise client, there are 10 smaller manufacturers struggling
                            with Excel and legacy systems. They can't afford 9-month implementations or enterprise
                            pricing. But they desperately need ERP. Workflow AiGP is how you serve them profitably.
                        </p>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title">Built for Speed and Simplicity</h2>
                        <p className="section-subtitle mx-auto">
                            Everything an SME needs, nothing they don't. No feature bloat.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="card">
                                <div className="flex items-start gap-4">
                                    <div className="text-4xl">{feature.icon}</div>
                                    <div>
                                        <h3 className="text-xl font-bold text-primary mb-2">{feature.title}</h3>
                                        <p className="text-text-light">{feature.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Comparison */}
            <section className="py-20 bg-bg-light">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title">SME Reality vs. Enterprise Approach</h2>
                        <p className="section-subtitle mx-auto">
                            Why traditional ERP doesn't work for smaller manufacturers.
                        </p>
                    </div>

                    <div className="bg-white border border-gray-200 overflow-hidden">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-primary text-white">
                                    <th className="text-left py-4 px-6 font-semibold">Aspect</th>
                                    <th className="text-center py-4 px-6 font-semibold">Workflow AiGP</th>
                                    <th className="text-center py-4 px-6 font-semibold">Traditional ERP</th>
                                </tr>
                            </thead>
                            <tbody>
                                {comparison.map((row, index) => (
                                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-bg-light'}>
                                        <td className="py-4 px-6 font-medium text-text-primary">{row.aspect}</td>
                                        <td className="py-4 px-6 text-center text-accent font-semibold">{row.aigp}</td>
                                        <td className="py-4 px-6 text-center text-text-light">{row.traditional}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Partner Business Model */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="section-title">The Volume Play</h2>
                            <p className="text-text-light mb-6 leading-relaxed">
                                With traditional ERP, you can handle maybe 3-4 projects per year per team.
                                With Workflow AiGP's rapid deployment model, the same team can handle 8-10.
                                Lower project value, but higher volume and velocity.
                            </p>
                            <div className="space-y-4">
                                <div className="bg-accent/10 p-4">
                                    <p className="text-primary font-semibold">Traditional Model</p>
                                    <p className="text-sm text-text-light">4 projects × ฿2M = ฿8M revenue</p>
                                </div>
                                <div className="bg-accent/10 p-4">
                                    <p className="text-primary font-semibold">Volume Model with AiGP</p>
                                    <p className="text-sm text-text-light">10 projects × ฿800K = ฿8M revenue</p>
                                    <p className="text-xs text-accent mt-1">Same revenue, more clients, less concentration risk</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-primary text-white p-8">
                            <h3 className="text-2xl font-bold mb-6">Partner Benefits</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Capture the massive SME market</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Training ground for junior consultants</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Lower project risk = better cash flow</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>SME clients grow into T100 candidates</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Diversify revenue away from big-project dependency</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 gradient-hero text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Ready to Capture the SME Market?
                    </h2>
                    <p className="text-xl text-white/80 mb-8">
                        See how Workflow AiGP lets you serve smaller manufacturers profitably.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/contact" className="bg-white text-primary px-8 py-4 font-semibold hover:bg-gray-100 transition-colors">
                            Request AiGP Demo
                        </Link>
                        <Link to="/products" className="border-2 border-white text-white px-8 py-4 font-semibold hover:bg-white/10 transition-colors">
                            Back to Products
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
