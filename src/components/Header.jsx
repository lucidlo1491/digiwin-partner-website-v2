import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Why Digiwin', href: '/why-digiwin' },
    {
        name: 'Products',
        href: '/products',
        children: [
            { name: 'T100 — Enterprise ERP', href: '/products/t100' },
            { name: 'eMES — Shop Floor', href: '/products/emes' },
            { name: 'WMS — Warehouse', href: '/products/wms' },
            { name: 'BMP — Process Management', href: '/products/bmp' },
            { name: 'Workflow AiGP — SME', href: '/products/aigp' },
        ]
    },
    { name: 'Solutions', href: '/solutions' },
    { name: 'Contact', href: '/contact' },
];

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [productsOpen, setProductsOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-white/95'
                }`}
        >
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex-shrink-0">
                        <img
                            src="https://static.digiwin.com.tw/upload/admin/20241122/767198509feb8ceee16567f0876e38fa.png"
                            alt="Digiwin"
                            className="h-10 w-auto"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-8">
                        {navigation.map((item) => (
                            <div key={item.name} className="relative">
                                {item.children ? (
                                    <div
                                        className="relative group"
                                        onMouseEnter={() => setProductsOpen(true)}
                                        onMouseLeave={() => setProductsOpen(false)}
                                    >
                                        <Link
                                            to={item.href}
                                            className={`nav-link flex items-center gap-1 py-2 ${location.pathname.startsWith('/products') ? 'text-accent' : ''
                                                }`}
                                        >
                                            {item.name}
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </Link>

                                        {productsOpen && (
                                            <div className="absolute top-full left-0 pt-2">
                                                <div className="w-64 bg-white shadow-lg border border-gray-100 py-2">
                                                    {item.children.map((child) => (
                                                        <Link
                                                            key={child.name}
                                                            to={child.href}
                                                            className="block px-4 py-2 text-sm text-text-primary hover:bg-bg-light hover:text-accent transition-colors"
                                                        >
                                                            {child.name}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <Link
                                        to={item.href}
                                        className={`nav-link ${location.pathname === item.href ? 'text-accent' : ''}`}
                                    >
                                        {item.name}
                                    </Link>
                                )}
                            </div>
                        ))}

                        <Link to="/contact" className="btn-primary">
                            Partner With Us
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        className="lg:hidden p-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="lg:hidden py-4 border-t border-gray-100">
                        {navigation.map((item) => (
                            <div key={item.name}>
                                <Link
                                    to={item.href}
                                    className="block py-3 text-text-primary hover:text-accent font-medium"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                                {item.children && (
                                    <div className="pl-4 border-l-2 border-gray-100 ml-2">
                                        {item.children.map((child) => (
                                            <Link
                                                key={child.name}
                                                to={child.href}
                                                className="block py-2 text-sm text-text-light hover:text-accent"
                                                onClick={() => setMobileMenuOpen(false)}
                                            >
                                                {child.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                        <Link
                            to="/contact"
                            className="btn-primary w-full mt-4 text-center"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Partner With Us
                        </Link>
                    </div>
                )}
            </nav>
        </header>
    );
}
