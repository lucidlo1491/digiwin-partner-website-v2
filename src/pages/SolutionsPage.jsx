import { Link } from 'react-router-dom';

const solutions = [
    {
        industry: 'Automotive & Auto Parts',
        icon: '🚗',
        description: 'For suppliers in the Eastern Economic Corridor serving Japanese and global OEMs.',
        challenges: [
            'Lot traceability for recall compliance',
            'JIT delivery pressure',
            'Mold and tool management',
            'Complex sub-contracting',
        ],
        howWeHelp: [
            'Serial/lot tracking from raw material to finished goods',
            'EDI integration with major OEMs',
            'Mold life tracking and preventive maintenance',
            'Sub-contractor portal with visibility',
        ],
    },
    {
        industry: 'Electronics & Electrical',
        icon: '💻',
        description: 'For PCB, cable, and component manufacturers facing quality and traceability demands.',
        challenges: [
            'Yield calculation accuracy',
            'Component substitution management',
            'RoHS and compliance tracking',
            'Rapid product lifecycle changes',
        ],
        howWeHelp: [
            'Automated yield calculation with variance analysis',
            'Approved vendor list enforcement',
            'Compliance documentation automation',
            'Fast BOM versioning and ECN management',
        ],
    },
    {
        industry: 'Plastics & Rubber',
        icon: '🏭',
        description: 'For injection molding and extrusion manufacturers managing tool complexity.',
        challenges: [
            'Mold scheduling and changeover',
            'Material colorant management',
            'Scrap and regrind tracking',
            'Multi-cavity production reporting',
        ],
        howWeHelp: [
            'Mold-machine matrix optimization',
            'Color recipe and batch management',
            'Regrind ratio enforcement',
            'Cavity-level production tracking',
        ],
    },
    {
        industry: 'Food & Beverage',
        icon: '🍜',
        description: 'For food processors navigating GMP, HACCP, and shelf-life complexity.',
        challenges: [
            'Expiry and shelf-life management',
            'Recipe and batch traceability',
            'Food safety compliance (GMP, HACCP)',
            'Seasonal demand variability',
        ],
        howWeHelp: [
            'FEFO enforcement and expiry alerts',
            'Full batch genealogy tracking',
            'Quality checkpoint workflows',
            'Flexible production scheduling',
        ],
    },
    {
        industry: 'Machinery & Equipment',
        icon: '⚙️',
        description: 'For make-to-order manufacturers with project-based production.',
        challenges: [
            'Engineer-to-order complexity',
            'Long lead time management',
            'Project cost tracking',
            'After-sales service management',
        ],
        howWeHelp: [
            'Configurable BOM with project variants',
            'Multi-level production scheduling',
            'Project-based costing and margin analysis',
            'Equipment service history and contracts',
        ],
    },
];

const uglyDetails = [
    {
        title: 'Sub-Contracting Chaos',
        problem: 'You send materials to an outside processor, they disappear into a black hole, and magically reappear (sometimes).',
        solution: 'Digiwin tracks materials through sub-contractor operations with visibility and alerts. Stop losing money to "shrinkage."',
    },
    {
        title: 'Rework & Scrap Reality',
        problem: 'Your clients hide rework in the numbers because the ERP punishes honesty. True costs stay invisible.',
        solution: 'Our MES makes rework tracking easy and non-punitive. Get real cost data without creating a culture of hiding.',
    },
    {
        title: 'Multi-Site Nightmare',
        problem: 'Before consolidation, someone in each plant spends 3 days massaging Excel. Nobody trusts the "group numbers."',
        solution: 'Real-time multi-site consolidation. One version of the truth. Finance closes in days, not weeks.',
    },
    {
        title: 'The 3PM Data Entry Death March',
        problem: 'At 3PM every day, someone goes to the floor with a clipboard to collect production data. Then types it until 7PM.',
        solution: 'eMES captures data at the machine in real-time. Your client\'s staff goes home at 5PM. Consultants stop babysitting.',
    },
];

export default function SolutionsPage() {
    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="gradient-hero text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Industry Solutions That Win Deals
                        </h1>
                        <p className="text-xl text-white/90 leading-relaxed">
                            Pre-configured workflows for the industries your clients operate in.
                            Less customization. Faster deployment. Better margins.
                        </p>
                    </div>
                </div>
            </section>

            {/* Industry Solutions */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title">Industry-Specific Expertise</h2>
                        <p className="section-subtitle mx-auto">
                            Deep workflows for the manufacturing sectors that dominate the EEC and Thai industrial base.
                        </p>
                    </div>

                    <div className="space-y-12">
                        {solutions.map((solution, index) => (
                            <div key={index} className="border border-gray-200 bg-white">
                                <div className="p-8">
                                    <div className="flex items-start gap-4 mb-6">
                                        <div className="text-5xl">{solution.icon}</div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-primary">{solution.industry}</h3>
                                            <p className="text-text-light">{solution.description}</p>
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div>
                                            <h4 className="font-semibold text-primary mb-4 flex items-center gap-2">
                                                <span className="text-red-500">⚠️</span> Common Challenges
                                            </h4>
                                            <ul className="space-y-2">
                                                {solution.challenges.map((challenge, idx) => (
                                                    <li key={idx} className="flex items-start gap-2 text-text-light">
                                                        <span className="text-red-400 mt-1">•</span>
                                                        {challenge}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-primary mb-4 flex items-center gap-2">
                                                <span className="text-green-500">✓</span> How Digiwin Helps
                                            </h4>
                                            <ul className="space-y-2">
                                                {solution.howWeHelp.map((help, idx) => (
                                                    <li key={idx} className="flex items-start gap-2 text-text-light">
                                                        <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                        </svg>
                                                        {help}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* The Ugly Details Section */}
            <section className="py-20 bg-bg-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title">The "Ugly" Details We Actually Solve</h2>
                        <p className="section-subtitle mx-auto">
                            The real problems your clients face — the ones they're too embarrassed
                            to put in the RFP but keep them up at night.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {uglyDetails.map((detail, index) => (
                            <div key={index} className="bg-white border border-gray-200 p-6">
                                <h3 className="text-xl font-bold text-primary mb-4">{detail.title}</h3>
                                <div className="mb-4">
                                    <p className="text-sm text-red-600 font-medium mb-1">The Problem:</p>
                                    <p className="text-text-light">{detail.problem}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-accent font-medium mb-1">Our Solution:</p>
                                    <p className="text-text-light">{detail.solution}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Geographic Focus */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="section-title">EEC Focus</h2>
                            <p className="text-text-light mb-6 leading-relaxed">
                                The Eastern Economic Corridor (Chonburi, Rayong, Chachoengsao) is the
                                manufacturing heart of Thailand. We understand the unique dynamics of
                                this region — the Japanese OEM relationships, the supply chain
                                complexity, the talent challenges.
                            </p>
                            <p className="text-text-light mb-6 leading-relaxed">
                                Our solutions are proven in the EEC. We speak the language of
                                automotive Tier-1 suppliers and electronics contract manufacturers.
                            </p>
                            <div className="bg-accent/10 border-l-4 border-accent p-4">
                                <p className="text-primary font-medium">
                                    Join partners who are winning deals in Amata, Hemaraj, and WHA industrial estates.
                                </p>
                            </div>
                        </div>
                        <div className="bg-primary text-white p-8">
                            <h4 className="font-bold text-xl mb-6">Key Industries We Serve</h4>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">🚗</span>
                                    <span>Automotive & Auto Parts</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">💻</span>
                                    <span>Electronics & Electrical</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">🏭</span>
                                    <span>Plastics & Rubber</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">🍜</span>
                                    <span>Food & Beverage</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">⚙️</span>
                                    <span>Machinery & Equipment</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 gradient-hero text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Have a Specific Industry Challenge?
                    </h2>
                    <p className="text-xl text-white/80 mb-8">
                        Let's discuss how Digiwin can help you win more deals in your target industry.
                    </p>
                    <Link to="/contact" className="bg-white text-primary px-10 py-4 font-semibold hover:bg-gray-100 transition-colors inline-block">
                        Discuss Your Industry
                    </Link>
                </div>
            </section>
        </div>
    );
}
