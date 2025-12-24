import { Link } from 'react-router-dom';

const features = [
    {
        title: 'Real-Time Production Tracking',
        description: 'Capture production data the moment it happens. No more end-of-shift data entry marathons.',
        icon: '📊',
    },
    {
        title: 'Machine Integration & OEE',
        description: 'Connect directly to PLCs and machines. Calculate OEE automatically. Identify bottlenecks instantly.',
        icon: '🔌',
    },
    {
        title: 'Quality Control Enforcement',
        description: 'Inline quality checks that operators can\'t skip. Catch defects at the source, not at shipping.',
        icon: '✅',
    },
    {
        title: 'Operator-Friendly Interface',
        description: 'Touchscreen UI designed for the shop floor. Minimal training required. Works with gloves.',
        icon: '👆',
    },
];

const painPoints = [
    {
        problem: 'Shadow Excel',
        description: 'Operators keep their own spreadsheets because the ERP is too slow or complicated.',
        solution: 'eMES is fast enough for real-time entry and simple enough that operators actually use it.',
    },
    {
        problem: '3PM Data Entry Death March',
        description: 'Someone spends hours every day transcribing paper records into the system.',
        solution: 'Data captured at the machine in real-time. No paper. No transcription.',
    },
    {
        problem: 'OEE Guesswork',
        description: 'You know OEE matters but nobody trusts the numbers because they\'re based on manual entry.',
        solution: 'Machine-connected OEE that updates in real-time. Numbers everyone believes.',
    },
];

export default function EMESPage() {
    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="gradient-hero text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-5xl">🏭</span>
                            <div>
                                <h1 className="text-4xl md:text-5xl font-bold text-white">eMES</h1>
                                <p className="text-xl text-accent">The Shop Floor Enforcer</p>
                            </div>
                        </div>
                        <p className="text-xl text-white/90 leading-relaxed">
                            Stop "Shadow Excel" in its tracks. eMES captures production data directly
                            from machines and operators — in real-time. No more babysitting data entry.
                        </p>
                    </div>
                </div>
            </section>

            {/* Pain Points */}
            <section className="py-16 bg-bg-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title">The Shop Floor Reality Check</h2>
                        <p className="section-subtitle mx-auto">
                            You know these problems. Your clients live them every day.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {painPoints.map((point, index) => (
                            <div key={index} className="bg-white border border-gray-200 p-6">
                                <h3 className="text-xl font-bold text-red-600 mb-2">{point.problem}</h3>
                                <p className="text-text-light mb-4">{point.description}</p>
                                <div className="border-t border-gray-100 pt-4">
                                    <p className="text-sm text-accent font-medium mb-1">How eMES Helps:</p>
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
                        <h2 className="section-title">Make Data Discipline Easy</h2>
                        <p className="section-subtitle mx-auto">
                            eMES is designed to make the right thing the easy thing for shop floor operators.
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

            {/* Partner Benefit */}
            <section className="py-20 bg-primary text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-6">Why Partners Love eMES</h2>
                            <p className="text-white/80 mb-6 leading-relaxed">
                                eMES is your secret weapon for the Industry 4.0 conversation. When clients ask about
                                IoT, smart factory, or real-time visibility — you have an answer that actually delivers.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Close the "automation gap" without hiring PLC engineers</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Natural upsell from ERP projects — recurring revenue</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Differentiate from competitors stuck in "traditional ERP"</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Reduce post-go-live support calls (no more data cleanup)</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-white/10 p-8">
                            <h3 className="text-2xl font-bold mb-4">The Consultant Relief</h3>
                            <p className="text-white/80 mb-6">
                                Your best consultants are currently spending hours babysitting
                                warehouse data entry at client sites. eMES sets them free
                                to do higher-value work — and makes your practice more profitable.
                            </p>
                            <p className="text-accent font-semibold text-lg">
                                Less babysitting. Better margins. Happier team.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 gradient-hero text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Ready to Stop the Shadow Excel?
                    </h2>
                    <p className="text-xl text-white/80 mb-8">
                        See how eMES delivers real-time shop floor visibility for your clients.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/contact" className="bg-white text-primary px-8 py-4 font-semibold hover:bg-gray-100 transition-colors">
                            Request eMES Demo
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
