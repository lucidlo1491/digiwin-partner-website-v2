import { Link } from 'react-router-dom';

export default function ProductCard({ icon, title, tagline, description, href, benefits }) {
    return (
        <div className="card group hover:border-accent">
            <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/10 transition-colors">
                    <span className="text-2xl">{icon}</span>
                </div>
                <div>
                    <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">
                        {title}
                    </h3>
                    <p className="text-sm text-accent font-medium">{tagline}</p>
                </div>
            </div>

            <p className="text-text-light mb-4 leading-relaxed">
                {description}
            </p>

            {benefits && (
                <ul className="space-y-2 mb-6">
                    {benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-text-light">
                            <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {benefit}
                        </li>
                    ))}
                </ul>
            )}

            <Link
                to={href}
                className="inline-flex items-center gap-2 text-accent font-medium hover:gap-3 transition-all"
            >
                Learn More
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </Link>
        </div>
    );
}
