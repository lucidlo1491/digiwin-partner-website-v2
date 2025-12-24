import { Link } from 'react-router-dom';

const differentiators = [
    {
        icon: '🇹🇭',
        title: 'Thai Localization — Already Solved',
        description: 'Language, VAT, labor laws, compliance requirements. We\'ve already done the localization work so you don\'t have to build it yourself.',
        details: [
            'Full Thai language interface (natural, not machine-translated)',
            'Thai tax and VAT compliance built-in',
            'Local regulatory requirements pre-configured',
            'Thai business process templates',
        ],
    },
    {
        icon: '🔌',
        title: 'OT+IT Integration — Close the Automation Gap',
        description: 'Pre-built MES integrations and IoT connectivity without requiring you to hire PLC engineers. Your clients get the Industry 4.0 capabilities they demand.',
        details: [
            'Pre-built connections to common shop floor systems',
            'Real-time production data capture',
            'IoT sensor data integration',
            'Predictive maintenance capabilities',
        ],
    },
    {
        icon: '🤝',
        title: 'Partner-First DNA — We Do NOT Compete With You',
        description: 'Manufacturing ERP is a relationship business. Factories hire YOU, not just software. We empower your business, not replace it.',
        details: [
            'Deal registration protects your margins',
            'Territory rights and channel integrity',
            'No direct sales team competing for your clients',
            'Partner Council shapes our roadmap',
        ],
    },
    {
        icon: '📊',
        title: 'Partner Economics — Better Margins, Less Stress',
        description: 'Our platform is designed to make your consulting practice more profitable — faster deployments, less customization, recurring revenue streams.',
        details: [
            'Pre-configured templates reduce project time by 30%',
            'Flexible standard flows minimize custom coding',
            'Add-on ecosystem creates recurring revenue',
            'Lower post-go-live support burden',
        ],
    },
];

const comparisonPoints = [
    { category: 'Thai Localization', digiwin: 'Native', competitors: 'Retrofitted' },
    { category: 'Partner Channel Model', digiwin: '100% Partner-First', competitors: 'Mixed (Direct + Channel)' },
    { category: 'MES/IoT Integration', digiwin: 'Pre-built', competitors: 'Custom Development' },
    { category: 'Average Deployment Time', digiwin: '5-6 months', competitors: '8-12 months' },
    { category: 'Customization Required', digiwin: '<30%', competitors: '50-70%' },
    { category: 'Local Support', digiwin: 'Thailand-based', competitors: 'Regional Hub' },
];

export default function WhyDigiwinPage() {
    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="gradient-hero text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Why Partner With Digiwin?
                        </h1>
                        <p className="text-xl text-white/90 leading-relaxed">
                            We're not just another ERP vendor. We're a strategic principal that empowers
                            your business growth — helping you move from service-heavy, low-margin delivery
                            to a tech-enabled, high-margin practice.
                        </p>
                    </div>
                </div>
            </section>

            {/* Key Differentiators */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title">What Makes Us Different</h2>
                        <p className="section-subtitle mx-auto">
                            Built for the realities of Asian manufacturing and designed for partner success.
                        </p>
                    </div>

                    <div className="space-y-12">
                        {differentiators.map((item, index) => (
                            <div key={index} className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                                    <div className="text-5xl mb-4">{item.icon}</div>
                                    <h3 className="text-2xl font-bold text-primary mb-4">{item.title}</h3>
                                    <p className="text-text-light mb-6 leading-relaxed">{item.description}</p>
                                    <ul className="space-y-3">
                                        {item.details.map((detail, idx) => (
                                            <li key={idx} className="flex items-start gap-3">
                                                <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                <span className="text-text-primary">{detail}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className={`bg-bg-light p-8 h-full flex items-center justify-center ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                                    <div className="text-9xl opacity-20">{item.icon}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Comparison Table */}
            <section className="py-20 bg-bg-light">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title">How We Compare</h2>
                        <p className="section-subtitle mx-auto">
                            The honest comparison against SAP/Oracle mega-vendors and Kingdee/Yonyou alternatives.
                        </p>
                    </div>

                    <div className="bg-white border border-gray-200 overflow-hidden">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-primary text-white">
                                    <th className="text-left py-4 px-6 font-semibold">Criteria</th>
                                    <th className="text-center py-4 px-6 font-semibold">Digiwin</th>
                                    <th className="text-center py-4 px-6 font-semibold">Competitors</th>
                                </tr>
                            </thead>
                            <tbody>
                                {comparisonPoints.map((point, index) => (
                                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-bg-light'}>
                                        <td className="py-4 px-6 font-medium text-text-primary">{point.category}</td>
                                        <td className="py-4 px-6 text-center text-accent font-semibold">{point.digiwin}</td>
                                        <td className="py-4 px-6 text-center text-text-light">{point.competitors}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Channel Integrity Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="section-title">Channel Integrity Guaranteed</h2>
                            <p className="text-text-light mb-6 leading-relaxed">
                                We understand your deepest fear: that most principals just want to use you for
                                market entry and then go direct (disintermediation). That's not us.
                            </p>
                            <p className="text-text-light mb-6 leading-relaxed">
                                Digiwin is 100% committed to the partner model. We don't have a direct sales
                                team competing for your clients. Your relationships are YOUR relationships.
                            </p>
                            <div className="bg-accent/10 border-l-4 border-accent p-6">
                                <p className="text-primary font-semibold">
                                    "We respect your client ownership. Our deal registration system guarantees
                                    your margins. We win when you grow."
                                </p>
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="card">
                                <h4 className="font-bold text-primary mb-2">Deal Registration</h4>
                                <p className="text-text-light text-sm">
                                    Register opportunities and lock in your margin protection. No surprises.
                                </p>
                            </div>
                            <div className="card">
                                <h4 className="font-bold text-primary mb-2">Territory Rights</h4>
                                <p className="text-text-light text-sm">
                                    Clear geographic and industry segmentation. Invest confidently in your market.
                                </p>
                            </div>
                            <div className="card">
                                <h4 className="font-bold text-primary mb-2">Partner Council</h4>
                                <p className="text-text-light text-sm">
                                    Your market feedback shapes our product roadmap. You have a voice.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 gradient-hero text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Ready to Explore a Partnership?
                    </h2>
                    <p className="text-xl text-white/80 mb-8">
                        Let's have an honest conversation about your business and whether Digiwin is the right fit.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/products" className="bg-white text-primary px-8 py-4 font-semibold hover:bg-gray-100 transition-colors">
                            Explore Products
                        </Link>
                        <Link to="/contact" className="border-2 border-white text-white px-8 py-4 font-semibold hover:bg-white/10 transition-colors">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
