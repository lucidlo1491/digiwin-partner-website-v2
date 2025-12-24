import { Link } from 'react-router-dom';

const footerLinks = {
    products: [
        { name: 'T100 Enterprise ERP', href: '/products/t100' },
        { name: 'eMES Shop Floor', href: '/products/emes' },
        { name: 'WMS Warehouse', href: '/products/wms' },
        { name: 'BMP Process Management', href: '/products/bmp' },
        { name: 'Workflow AiGP', href: '/products/aigp' },
    ],
    company: [
        { name: 'Why Digiwin', href: '/why-digiwin' },
        { name: 'Solutions', href: '/solutions' },
        { name: 'Partner Program', href: '/contact' },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-bg-dark text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <img
                            src="https://static.digiwin.com.tw/upload/admin/20241122/767198509feb8ceee16567f0876e38fa.png"
                            alt="Digiwin"
                            className="h-10 w-auto mb-6 brightness-0 invert"
                        />
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Empowering ERP distributors to transform from sellers of man-hours
                            to partners in smart manufacturing.
                        </p>
                        <p className="text-gray-400 text-sm">
                            Partner-First. Asia-Focused. Manufacturing-Native.
                        </p>
                    </div>

                    {/* Products Column */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6">Product Ecosystem</h4>
                        <ul className="space-y-3">
                            {footerLinks.products.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.href}
                                        className="text-gray-400 hover:text-accent transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6">Company</h4>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.href}
                                        className="text-gray-400 hover:text-accent transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6">Partner With Us</h4>
                        <p className="text-gray-400 text-sm mb-4">
                            Ready to discuss your project margins?
                        </p>
                        <Link to="/contact" className="btn-primary text-sm">
                            Contact Country Manager
                        </Link>

                        <div className="mt-8">
                            <h5 className="text-sm font-semibold mb-3">Thailand Office</h5>
                            <p className="text-gray-400 text-sm">
                                Bangkok Metropolitan Region
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-700 mt-12 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-500 text-sm">
                            © {new Date().getFullYear()} Digiwin. All rights reserved.
                        </p>
                        <div className="flex items-center gap-6">
                            <span className="text-gray-500 text-sm">
                                鼎新數智 | Smart Manufacturing Partner
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
