export default function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 py-8 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">

                {/* Copyright info */}
                <div>
                    <p className="text-sm">
                        &copy; {new Date().getFullYear()} MyDemoApp. All rights reserved.
                    </p>
                </div>

                {/* Footer links */}
                <div className="flex space-x-6 text-sm">
                    <a href="#" className="hover:text-white transition-colors duration-200">
                        Privacy Policy
                    </a>
                    <a href="#" className="hover:text-white transition-colors duration-200">
                        Terms of Service
                    </a>
                    <a href="#" className="hover:text-white transition-colors duration-200">
                        Contact Support
                    </a>
                </div>

            </div>
        </footer>
    );
}