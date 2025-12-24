import { Link } from 'react-router-dom';

const features = [
    {
        title: 'Process Workflow Automation',
        description: 'Visual workflow designer for approval chains, notifications, and escalations. No coding required.',
        icon: '🔀',
    },
    {
        title: 'Document Version Control',
        description: 'Never lose a document version again. Full history, compare, and rollback capabilities.',
        icon: '📄',
    },
    {
        title: 'SOP Digitalization',
        description: 'Convert paper procedures to digital workflows. Ensure compliance by making the right process the only process.',
        icon: '📋',
    },
    {
        title: 'Audit Trail & Compliance',
        description: 'Complete history of who did what, when. Essential for ISO, FDA, and automotive quality standards.',
        icon: '✅',
    },
];

const useCases = [
    {
        title: 'Engineering Change Management',
        description: 'Manage ECNs from request through approval to implementation. Track impact across BOM, routing, and documentation.',
    },
    {
        title: 'Quality Non-Conformance',
        description: 'Structured process for handling NCRs. Root cause analysis, corrective action tracking, effectiveness verification.',
    },
    {
        title: 'Purchase Requisition Approval',
        description: 'Multi-level approval workflows based on amount, category, or department. Mobile-friendly for on-the-go approvals.',
    },
    {
        title: 'New Product Introduction',
        description: 'Stage-gate process management from concept through production release. Nothing falls through the cracks.',
    },
];

export default function BMPPage() {
    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="gradient-hero text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-5xl">📋</span>
                            <div>
                                <h1 className="text-4xl md:text-5xl font-bold text-white">BMP</h1>
                                <p className="text-xl text-accent">The Institutional Memory</p>
                            </div>
                        </div>
                        <p className="text-xl text-white/90 leading-relaxed">
                            Digitalize SOPs so operational knowledge doesn't walk out the door when
                            key staff quit. BMP ensures processes work consistently — regardless of who's on shift.
                        </p>
                    </div>
                </div>
            </section>

            {/* The Problem */}
            <section className="py-16 bg-bg-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="section-title mb-6">The Knowledge Drain Problem</h2>
                        <p className="text-text-light leading-relaxed">
                            Your clients have 20 years of process knowledge in someone's head. When that person
                            calls in sick — or worse, resigns — chaos follows. Email chains become the "system of record."
                            Nobody knows who approved what or why decisions were made.
                        </p>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title">Make Process Stick</h2>
                        <p className="section-subtitle mx-auto">
                            BMP turns tribal knowledge into documented, enforced, auditable processes.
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

            {/* Use Cases */}
            <section className="py-20 bg-bg-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title">Common Use Cases</h2>
                        <p className="section-subtitle mx-auto">
                            Manufacturing processes that benefit most from BMP digitalization.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {useCases.map((useCase, index) => (
                            <div key={index} className="bg-white border border-gray-200 p-6">
                                <h3 className="text-lg font-bold text-primary mb-2">{useCase.title}</h3>
                                <p className="text-text-light text-sm">{useCase.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partner Value */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="section-title">Partner Value Proposition</h2>
                            <p className="text-text-light mb-6 leading-relaxed">
                                BMP is your consulting modernization story. Instead of just implementing ERP,
                                you're transforming how your client operates — capturing institutional knowledge,
                                enforcing best practices, preparing them for scale.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span><strong>Consulting expansion:</strong> BPM consulting services</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span><strong>Ongoing revenue:</strong> Workflow maintenance contracts</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span><strong>Differentiation:</strong> Beyond "just ERP"</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-primary text-white p-8">
                            <h3 className="text-2xl font-bold mb-6">The "Insurance" Story</h3>
                            <p className="text-white/80 mb-4">
                                Frame BMP as insurance against knowledge loss. Every client has experienced
                                the pain of a key person leaving. BMP is how you prevent that from becoming
                                a crisis.
                            </p>
                            <p className="text-accent font-semibold">
                                "What happens when your Production Manager retires next year?"
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 gradient-hero text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Ready to Capture Institutional Knowledge?
                    </h2>
                    <p className="text-xl text-white/80 mb-8">
                        See how BMP helps your clients preserve and enforce their best practices.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/contact" className="bg-white text-primary px-8 py-4 font-semibold hover:bg-gray-100 transition-colors">
                            Request BMP Demo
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
