import { Link } from 'react-router-dom';

const features = [
    {
        title: 'Barcode & RFID Ready',
        description: 'Full barcode and RFID support. Eliminate manual pick lists and reduce human error.',
        icon: '📱',
    },
    {
        title: 'Lot Traceability',
        description: 'Track materials from receiving to shipping. Essential for automotive and food manufacturing compliance.',
        icon: '🔍',
    },
    {
        title: 'FIFO/FEFO Enforcement',
        description: 'System-directed picking ensures oldest stock moves first. No more expired materials discovered at audit time.',
        icon: '📋',
    },
    {
        title: 'Real-Time Visibility',
        description: 'Know exactly what\'s in stock, where it is, and what\'s committed. Stop the "location hunting" expedition.',
        icon: '👁️',
    },
];

const painPoints = [
    {
        problem: 'Ghost Inventory',
        description: 'The system says you have 500 units. The shelf has 50. Nobody knows where the rest went.',
        solution: 'Every transaction captured in real-time. Discrepancies surface immediately, not at month-end.',
    },
    {
        problem: 'Warehouse Borrowing',
        description: 'Production "borrows" materials without paperwork. Planning schedules around phantom inventory.',
        solution: 'Transaction enforcement at point-of-use. No more undocumented warehouse raids.',
    },
    {
        problem: 'Cycle Count Nightmares',
        description: 'Cycle counts are dreaded because they always reveal major variances.',
        solution: 'Continuous accuracy from proper transaction discipline. Cycle counts become quick verification.',
    },
];

export default function WMSPage() {
    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="gradient-hero text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-5xl">📦</span>
                            <div>
                                <h1 className="text-4xl md:text-5xl font-bold text-white">WMS</h1>
                                <p className="text-xl text-accent">The Inventory Shield</p>
                            </div>
                        </div>
                        <p className="text-xl text-white/90 leading-relaxed">
                            Prevent "Ghost Inventory" and warehouse borrowing. Advanced lot tracking,
                            FIFO enforcement, and real-time visibility that your clients' auditors will love.
                        </p>
                    </div>
                </div>
            </section>

            {/* Pain Points */}
            <section className="py-16 bg-bg-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title">The Inventory Accuracy Problem</h2>
                        <p className="section-subtitle mx-auto">
                            Every manufacturer struggles with inventory accuracy. Here's how it usually plays out.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {painPoints.map((point, index) => (
                            <div key={index} className="bg-white border border-gray-200 p-6">
                                <h3 className="text-xl font-bold text-red-600 mb-2">{point.problem}</h3>
                                <p className="text-text-light mb-4">{point.description}</p>
                                <div className="border-t border-gray-100 pt-4">
                                    <p className="text-sm text-accent font-medium mb-1">How WMS Helps:</p>
                                    <p className="text-sm text-text-primary">{point.solution}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title">Control That Scales</h2>
                        <p className="section-subtitle mx-auto">
                            From single-site to multi-warehouse operations, WMS brings discipline to inventory management.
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

            {/* Industry Focus */}
            <section className="py-20 bg-bg-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="section-title">Industry-Specific Capabilities</h2>
                            <div className="space-y-6 mt-8">
                                <div className="border-l-4 border-accent pl-4">
                                    <h4 className="font-bold text-primary">Automotive</h4>
                                    <p className="text-text-light text-sm">
                                        Lot traceability for recall readiness. PPAP documentation support. JIT staging areas.
                                    </p>
                                </div>
                                <div className="border-l-4 border-accent pl-4">
                                    <h4 className="font-bold text-primary">Food & Beverage</h4>
                                    <p className="text-text-light text-sm">
                                        FEFO for perishables. Shelf-life management. GMP-compliant handling procedures.
                                    </p>
                                </div>
                                <div className="border-l-4 border-accent pl-4">
                                    <h4 className="font-bold text-primary">Electronics</h4>
                                    <p className="text-text-light text-sm">
                                        Component moisture sensitivity handling. Anti-static area management. RoHS compliance.
                                    </p>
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
                                    <span>Solve the #1 reason ERP projects fail: bad inventory data</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Natural upsell from ERP projects</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Hardware integration opportunity (scanners, RFID)</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Reduce post-go-live support from inventory issues</span>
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
                        Ready to Eliminate Ghost Inventory?
                    </h2>
                    <p className="text-xl text-white/80 mb-8">
                        See how WMS brings inventory accuracy to your clients' operations.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/contact" className="bg-white text-primary px-8 py-4 font-semibold hover:bg-gray-100 transition-colors">
                            Request WMS Demo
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
