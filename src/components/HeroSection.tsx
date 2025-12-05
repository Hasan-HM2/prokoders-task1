export default function HeroSection() {
    return (
        <section className="min-h-screen bg-white rounded-2xl shadow-md px-6 py-12 md:px-16 md:py-20">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
                {/* Left column*/}
                <div className="w-full md:w-1/2">
                    <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900">
                        UNLOCK YOUR CREATIVE FLOW
                    </h1>

                    <p className="mt-4 text-lg text-gray-600 max-w-xl">
                        Simplify your projects, collaborate effortlessly, and bring ideas to life with our intuitive platform
                    </p>

                    <div className="mt-6 flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={() => console.log('Get Started clicked')}
                            className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-medium shadow-sm transform transition-transform hover:-translate-y-0.5
                         bg-gradient-to-r from-blue-500 to-indigo-500 text-white"
                        >
                            Get Started
                        </button>

                        <button
                            onClick={() => console.log('Watch Demo clicked')}
                            className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-medium border border-gray-200 bg-white text-gray-800 shadow-sm hover:shadow-md transition"
                        >
                            Watch Demo
                        </button>
                    </div>
                </div>

                {/* Right column*/}
                <div className="w-full md:w-1/2 flex justify-center md:justify-end">
                    <div className="w-full max-w-md md:max-w-lg">
                        <img
                            src="src/assets/team.avif"
                            alt="Hero illustration"
                            className="w-full h-auto rounded-xl object-contain shadow-lg"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}