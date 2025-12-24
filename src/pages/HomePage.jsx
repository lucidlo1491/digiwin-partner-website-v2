import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const valueProps = [
    {
        icon: '🔗',
        title: 'Close the Automation Gap',
        description: 'Pre-built OT+IT integration without hiring PLC engineers. Deploy connected ERP that captures shop floor data automatically.',
    },
    {
        icon: '⚡',
        title: 'Reduce Deployment Time by 30%',
        description: 'Pre-configured industry templates for Automotive & Electronics. Stop reinventing the wheel on every project.',
    },
    {
        icon: '📈',
        title: 'Build Recurring Revenue',
        description: 'Shift from one-time project fees to continuous add-on ecosystem. IoT modules, Analytics dashboards, MES integration.',
    },
];

const partnerBenefits = [
    {
        stat: '100%',
        label: 'Partner-First Model',
        description: 'We do NOT compete with you. Deal registration protects your margins.',
    },
    {
        stat: '30%',
        label: 'Faster Go-Live',
        description: 'Pre-built templates reduce deployment from 9 months to 6.',
    },
    {
        stat: '14pt',
        label: 'Margin Improvement',
        description: 'Partners report 14 percentage points better project margins.',
    },
];

export default function HomePage() {
    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="gradient-hero text-white py-24 lg:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                            Transform from a Seller of Man-Hours to a Partner in Smart Manufacturing
                        </h1>
                        <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
                            Stop the margin squeeze. Digiwin empowers ERP distributors to close the automation gap,
                            reduce deployment time, and build sustainable recurring revenue.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/contact" className="bg-white text-primary px-8 py-4 font-semibold hover:bg-gray-100 transition-colors text-center">
                                Discuss Your Project Margins
                            </Link>
                            <Link to="/why-digiwin" className="border-2 border-white text-white px-8 py-4 font-semibold hover:bg-white/10 transition-colors text-center">
                                Why Partner With Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pain Point Acknowledgment */}
            <section className="py-16 bg-bg-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center">
                        <p className="text-lg text-text-light leading-relaxed">
                            <span className="font-semibold text-primary">We understand your reality.</span> Your margins have compressed from 35% to 18%.
                            Your best consultants are burning out babysitting warehouse data entry.
                            Kingdee and Yonyou are capturing market share with IoT and traceability you can't deliver.
                        </p>
                        <p className="text-lg text-text-primary mt-4 font-medium">
                            It's time for a different approach.
                        </p>
                    </div>
                </div>
            </section>

            {/* Value Propositions */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title">Upgrade Your Business Model</h2>
                        <p className="section-subtitle mx-auto">
                            Move from service-heavy, low-margin delivery to a tech-enabled, high-margin practice.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {valueProps.map((prop, index) => (
                            <div key={index} className="card text-center">
                                <div className="text-5xl mb-6">{prop.icon}</div>
                                <h3 className="text-xl font-bold text-primary mb-4">{prop.title}</h3>
                                <p className="text-text-light">{prop.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partner Benefits Stats */}
            <section className="py-20 bg-primary text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Partner-First. Channel Integrity.
                        </h2>
                        <p className="text-xl text-white/80">
                            We respect your client ownership. We win when you grow.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {partnerBenefits.map((benefit, index) => (
                            <div key={index} className="text-center">
                                <div className="text-5xl md:text-6xl font-bold text-accent mb-2">
                                    {benefit.stat}
                                </div>
                                <div className="text-xl font-semibold mb-2">{benefit.label}</div>
                                <p className="text-white/70">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Product Ecosystem Preview */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title">The Digiwin OT+IT Ecosystem</h2>
                        <p className="section-subtitle mx-auto">
                            A complete suite that protects your clients' future — and your recurring revenue.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <ProductCard
                            icon="🏢"
                            title="T100"
                            tagline="The Enterprise Backbone"
                            description="Next-gen ERP for complex, multi-site groups. Win Big Fish clients without the SAP price tag."
                            href="/products/t100"
                        />
                        <ProductCard
                            icon="🏭"
                            title="eMES"
                            tagline="The Shop Floor Enforcer"
                            description="Capture production data directly from machines. Stop Shadow Excel in its tracks."
                            href="/products/emes"
                        />
                        <ProductCard
                            icon="📦"
                            title="WMS"
                            tagline="The Inventory Shield"
                            description="Advanced lot tracking and FIFO. Prevent Ghost Inventory and warehouse borrowing."
                            href="/products/wms"
                        />
                        <ProductCard
                            icon="📋"
                            title="BMP"
                            tagline="The Institutional Memory"
                            description="Digitalize SOPs so process doesn't break when key staff quit."
                            href="/products/bmp"
                        />
                        <ProductCard
                            icon="🚀"
                            title="Workflow AiGP"
                            tagline="The SME Engine"
                            description="Rapid-deployment ERP for Tier 2/3 market. Deeply localized for Thai tax and compliance."
                            href="/products/aigp"
                        />
                        <div className="card bg-bg-light border-dashed flex flex-col items-center justify-center text-center">
                            <p className="text-text-light mb-4">See the full ecosystem</p>
                            <Link to="/products" className="btn-primary">
                                Explore All Products
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Signals */}
            <section className="py-20 bg-bg-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="section-title">Built for Asian Manufacturing</h2>
                            <p className="text-text-light mb-6 leading-relaxed">
                                Digiwin isn't a Western ERP retrofitted for Asia. We're built from the ground up
                                for the realities of Thai manufacturing — daily chaos, sub-contracting complexity,
                                and the need for real-time visibility.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span><strong>Thai Localization:</strong> Language, VAT, compliance — already solved.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span><strong>Partner Council:</strong> Your voice shapes our product roadmap.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span><strong>R&D Investment:</strong> Smart Factory narratives your competitors can't match.</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-white p-8 border border-gray-200">
                            <blockquote className="text-lg text-text-primary italic mb-4">
                                "With Digiwin, we reduced our average deployment from 9 months to 5.5 months.
                                Our project margins improved by 14 points in the first year."
                            </blockquote>
                            <p className="text-sm text-text-light">
                                — ERP Distributor Partner, Rayong Automotive Cluster
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 gradient-hero text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Ready to Transform Your Practice?
                    </h2>
                    <p className="text-xl text-white/80 mb-8">
                        Discuss your project margins with our Country Manager.
                        No pressure — just a business conversation between peers.
                    </p>
                    <Link to="/contact" className="bg-white text-primary px-10 py-4 font-semibold hover:bg-gray-100 transition-colors inline-block">
                        Schedule a Conversation
                    </Link>
                </div>
            </section>
        </div>
    );
}
