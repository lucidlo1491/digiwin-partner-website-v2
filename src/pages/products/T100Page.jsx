import { Link } from 'react-router-dom';

const features = [
    {
        title: 'Multi-Site, Multi-Company',
        description: 'Consolidate financials across plants, subsidiaries, and regions. One version of the truth.',
        icon: '🏢',
    },
    {
        title: 'Advanced Manufacturing',
        description: 'Complex BOM structures, multiple routings, and shop floor control for discrete and process manufacturing.',
        icon: '⚙️',
    },
    {
        title: 'Financial Integration',
        description: 'Real-time cost tracking, multi-currency, and consolidated reporting. No more month-end reconciliation nightmares.',
        icon: '💰',
    },
    {
        title: 'Supply Chain Excellence',
        description: 'Demand planning, MRP, procurement optimization. Reduce inventory while improving fill rates.',
        icon: '🔗',
    },
];

const partnerBenefits = [
    'Win "Big Fish" clients who need SAP-level capabilities',
    'Premium project value and margins',
    'Long-term relationship with complex, sticky clients',
    'Expansion path to full ecosystem (MES, WMS, BMP)',
    'Prestige projects that attract more enterprise clients',
];

export default function T100Page() {
    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="gradient-hero text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-5xl">🏢</span>
                            <div>
                                <h1 className="text-4xl md:text-5xl font-bold text-white">T100</h1>
                                <p className="text-xl text-accent">The Enterprise Backbone</p>
                            </div>
                        </div>
                        <p className="text-xl text-white/90 leading-relaxed">
                            Next-generation ERP for complex, multi-site manufacturing groups.
                            Win the "Big Fish" clients who need Tier-1 capabilities —
                            without the SAP/Oracle price tag and implementation risk.
                        </p>
                    </div>
                </div>
            </section>

            {/* The Problem */}
            <section className="py-16 bg-bg-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="section-title mb-6">The Enterprise Client Challenge</h2>
                        <p className="text-text-light leading-relaxed">
                            Large manufacturing groups need sophisticated ERP capabilities — multi-site consolidation,
                            complex BOM management, real-time financial visibility. But SAP and Oracle are expensive,
                            risky, and often overkill. Your clients want enterprise power at mid-market prices.
                        </p>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title">Enterprise Capabilities, Practical Implementation</h2>
                        <p className="section-subtitle mx-auto">
                            T100 delivers the functionality of Tier-1 ERP with the implementation approach of mid-market.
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

            {/* Technical Specs */}
            <section className="py-20 bg-bg-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="section-title">Technical Foundation</h2>
                            <ul className="space-y-4 mt-8">
                                <li className="flex items-center gap-3">
                                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Scalable to 1000+ concurrent users</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Cloud-ready and on-premise options</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>RESTful API for integration</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Pre-built connectors to eMES, WMS, BMP</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Multi-language, multi-currency native</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-primary text-white p-8">
                            <h3 className="text-2xl font-bold mb-6">Partner Benefits</h3>
                            <ul className="space-y-4">
                                {partnerBenefits.map((benefit, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 gradient-hero text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Ready to Win Enterprise Deals?
                    </h2>
                    <p className="text-xl text-white/80 mb-8">
                        Learn how T100 can help you compete for larger clients with confidence.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/contact" className="bg-white text-primary px-8 py-4 font-semibold hover:bg-gray-100 transition-colors">
                            Request T100 Demo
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
