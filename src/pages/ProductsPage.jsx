import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const products = [
    {
        icon: '🏢',
        title: 'T100',
        tagline: 'The Enterprise Backbone',
        description: 'Next-generation ERP for complex, multi-site manufacturing groups. Win "Big Fish" clients who need Tier-1 capabilities without the SAP/Oracle price tag.',
        href: '/products/t100',
        benefits: [
            'Multi-site, multi-company consolidation',
            'Advanced BOM and routing',
            'Real-time financial consolidation',
            'Scalable to 1000+ concurrent users',
        ],
    },
    {
        icon: '🏭',
        title: 'eMES',
        tagline: 'The Shop Floor Enforcer',
        description: 'Manufacturing Execution System that captures production data directly from machines. Stop "Shadow Excel" and enforce data discipline on the factory floor.',
        href: '/products/emes',
        benefits: [
            'Real-time production tracking',
            'Machine integration & OEE',
            'Quality control enforcement',
            'Operator-friendly touchscreen UI',
        ],
    },
    {
        icon: '📦',
        title: 'WMS',
        tagline: 'The Inventory Shield',
        description: 'Advanced warehouse management with lot tracking, FIFO enforcement, and real-time visibility. Prevent "Ghost Inventory" and warehouse borrowing.',
        href: '/products/wms',
        benefits: [
            'Barcode/RFID enabled',
            'Lot traceability & expiry',
            'FIFO/FEFO enforcement',
            'Real-time stock visibility',
        ],
    },
    {
        icon: '📋',
        title: 'BMP',
        tagline: 'The Institutional Memory',
        description: 'Business Process Management platform. Digitalize SOPs so operational knowledge doesn\'t walk out the door when key staff quit.',
        href: '/products/bmp',
        benefits: [
            'Process workflow automation',
            'Document version control',
            'Approval chain management',
            'Audit trail & compliance',
        ],
    },
    {
        icon: '🚀',
        title: 'Workflow AiGP',
        tagline: 'The SME Engine',
        description: 'Rapid-deployment ERP for the Tier 2/3 market. Deeply localized for Thai tax, compliance, and business practices. Get SMEs live in weeks, not months.',
        href: '/products/aigp',
        benefits: [
            'Pre-configured Thai localization',
            'Fast implementation (4-8 weeks)',
            'Affordable TCO for SMEs',
            'Cloud-ready deployment',
        ],
    },
];

export default function ProductsPage() {
    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="gradient-hero text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            The Digiwin OT+IT Ecosystem
                        </h1>
                        <p className="text-xl text-white/90 leading-relaxed">
                            A complete suite that connects the shop floor to the top floor.
                            Pre-built integrations, not custom code. Industry 4.0 capabilities
                            your competitors can't offer.
                        </p>
                    </div>
                </div>
            </section>

            {/* Ecosystem Visual */}
            <section className="py-16 bg-bg-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title">From Shop Floor to Top Floor</h2>
                        <p className="section-subtitle mx-auto">
                            The complete OT (Operational Technology) + IT (Information Technology) stack
                            for modern manufacturing.
                        </p>
                    </div>

                    {/* Visual Stack */}
                    <div className="max-w-4xl mx-auto">
                        <div className="space-y-4">
                            {/* Top Floor */}
                            <div className="bg-primary text-white p-6 text-center">
                                <h3 className="font-bold text-lg mb-2">🏢 Enterprise Layer</h3>
                                <p className="text-white/80 text-sm">T100 ERP — Finance, Planning, Multi-Site</p>
                            </div>

                            {/* Middle Layer */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-accent text-white p-6 text-center">
                                    <h3 className="font-bold mb-2">📋 Process Layer</h3>
                                    <p className="text-white/80 text-sm">BMP — Workflows, SOPs</p>
                                </div>
                                <div className="bg-accent text-white p-6 text-center">
                                    <h3 className="font-bold mb-2">📦 Logistics Layer</h3>
                                    <p className="text-white/80 text-sm">WMS — Inventory, Traceability</p>
                                </div>
                            </div>

                            {/* Shop Floor */}
                            <div className="bg-gray-700 text-white p-6 text-center">
                                <h3 className="font-bold text-lg mb-2">🏭 Shop Floor Layer</h3>
                                <p className="text-white/80 text-sm">eMES — Production, Quality, OEE</p>
                            </div>

                            {/* SME Alternative */}
                            <div className="border-2 border-dashed border-gray-300 p-6 text-center bg-white">
                                <h3 className="font-bold text-primary mb-2">🚀 SME Alternative</h3>
                                <p className="text-text-light text-sm">Workflow AiGP — All-in-one for Tier 2/3</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Product Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title">Explore Each Product</h2>
                        <p className="section-subtitle mx-auto">
                            Click through to learn how each product strengthens your practice and
                            expands your addressable market.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map((product, index) => (
                            <ProductCard key={index} {...product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Integration Story */}
            <section className="py-20 bg-bg-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="section-title">Pre-Built Integration, Not Custom Code</h2>
                            <p className="text-text-light mb-6 leading-relaxed">
                                The Digiwin ecosystem is designed to work together out of the box.
                                MES data flows to ERP. WMS syncs with production planning. BMP
                                orchestrates approvals across systems.
                            </p>
                            <p className="text-text-light mb-6 leading-relaxed">
                                This means less custom integration work for you, faster project
                                delivery, and lower risk of post-go-live issues.
                            </p>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-text-primary">Pre-built APIs between all modules</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-text-primary">Unified master data model</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-text-primary">Single-vendor accountability</span>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-8 border border-gray-200">
                            <h4 className="font-bold text-primary mb-4">Partner Benefit</h4>
                            <p className="text-text-light leading-relaxed">
                                Each additional module is an upsell opportunity. Start with ERP,
                                expand to MES, then WMS. Build recurring revenue through a natural
                                expansion path — not one-time projects.
                            </p>
                            <div className="mt-6 pt-6 border-t border-gray-100">
                                <p className="text-sm text-accent font-semibold">
                                    Average partner realizes 3+ modules per enterprise client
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
                        Want a Demo of the Full Ecosystem?
                    </h2>
                    <p className="text-xl text-white/80 mb-8">
                        See how T100, eMES, WMS, and BMP work together in a live environment.
                    </p>
                    <Link to="/contact" className="bg-white text-primary px-10 py-4 font-semibold hover:bg-gray-100 transition-colors inline-block">
                        Request a Demo
                    </Link>
                </div>
            </section>
        </div>
    );
}
