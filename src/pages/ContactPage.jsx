import { useState } from 'react';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        message: '',
        interests: [],
    });
    const [submitted, setSubmitted] = useState(false);

    const interestOptions = [
        'T100 Enterprise ERP',
        'eMES Shop Floor',
        'WMS Warehouse',
        'BMP Process Management',
        'Workflow AiGP (SME)',
        'Full Partner Program',
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, this would send to a backend
        console.log('Form submitted:', formData);
        setSubmitted(true);
    };

    const handleInterestChange = (option) => {
        setFormData(prev => ({
            ...prev,
            interests: prev.interests.includes(option)
                ? prev.interests.filter(i => i !== option)
                : [...prev.interests, option]
        }));
    };

    if (submitted) {
        return (
            <div className="pt-20 min-h-screen flex items-center justify-center">
                <div className="max-w-xl mx-auto px-4 text-center">
                    <div className="text-6xl mb-6">✅</div>
                    <h1 className="text-3xl font-bold text-primary mb-4">
                        Thank You for Reaching Out
                    </h1>
                    <p className="text-text-light mb-8">
                        Our Country Manager will review your message and respond within 1-2 business days.
                        We look forward to discussing how Digiwin can help transform your practice.
                    </p>
                    <a href="/" className="btn-primary">
                        Return to Home
                    </a>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="gradient-hero text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Discuss Your Project Margins
                        </h1>
                        <p className="text-xl text-white/90 leading-relaxed">
                            No pressure pitch. Just a business conversation between peers about
                            whether Digiwin is the right fit for your practice.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16">
                        {/* Form */}
                        <div>
                            <h2 className="text-2xl font-bold text-primary mb-6">
                                Start a Conversation
                            </h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-text-primary mb-2">
                                            Your Name *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
                                            placeholder="Somchai Panich"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-primary mb-2">
                                            Company Name *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.company}
                                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
                                            placeholder="Your consultancy name"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-text-primary mb-2">
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
                                            placeholder="you@company.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-primary mb-2">
                                            Phone
                                        </label>
                                        <input
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
                                            placeholder="+66 XX XXX XXXX"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-text-primary mb-2">
                                        Products of Interest
                                    </label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {interestOptions.map((option) => (
                                            <label key={option} className="flex items-center gap-2 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={formData.interests.includes(option)}
                                                    onChange={() => handleInterestChange(option)}
                                                    className="w-4 h-4 text-accent border-gray-300 rounded focus:ring-accent"
                                                />
                                                <span className="text-sm text-text-light">{option}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-text-primary mb-2">
                                        Tell Us About Your Practice
                                    </label>
                                    <textarea
                                        rows={5}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors resize-none"
                                        placeholder="What industries do you serve? What challenges are you facing? What would success look like for you?"
                                    />
                                </div>

                                <button type="submit" className="btn-primary w-full md:w-auto">
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-8">
                            <div className="bg-bg-light p-8">
                                <h3 className="text-xl font-bold text-primary mb-4">
                                    What to Expect
                                </h3>
                                <ul className="space-y-4">
                                    <li className="flex items-start gap-3">
                                        <div className="w-8 h-8 bg-accent text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">1</div>
                                        <div>
                                            <p className="font-medium text-text-primary">Initial Response</p>
                                            <p className="text-sm text-text-light">Within 1-2 business days</p>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="w-8 h-8 bg-accent text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">2</div>
                                        <div>
                                            <p className="font-medium text-text-primary">Discovery Call</p>
                                            <p className="text-sm text-text-light">30-45 min conversation about your practice</p>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="w-8 h-8 bg-accent text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">3</div>
                                        <div>
                                            <p className="font-medium text-text-primary">Product Demo</p>
                                            <p className="text-sm text-text-light">Tailored to your industry focus</p>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="w-8 h-8 bg-accent text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">4</div>
                                        <div>
                                            <p className="font-medium text-text-primary">Partnership Discussion</p>
                                            <p className="text-sm text-text-light">Terms, territories, and mutual fit</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>

                            <div className="border border-gray-200 p-8">
                                <h3 className="text-xl font-bold text-primary mb-4">
                                    Thailand Office
                                </h3>
                                <p className="text-text-light mb-4">
                                    Bangkok Metropolitan Region
                                </p>
                                <p className="text-sm text-text-light">
                                    Serving partners across Thailand with focus on <br />
                                    the Eastern Economic Corridor (EEC).
                                </p>
                            </div>

                            <div className="bg-primary text-white p-8">
                                <h3 className="text-xl font-bold mb-4">
                                    Prefer a Direct Call?
                                </h3>
                                <p className="text-white/80 mb-4">
                                    Reach our Country Manager directly for urgent partnership inquiries.
                                </p>
                                <p className="text-accent font-semibold">
                                    Response within 24 hours
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
