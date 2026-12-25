
import { Link } from 'react-router-dom'

function Home() {
    return (
        <div className="bg-[#f4f5f1]">

            {/* Hero Section */}
            <section className="bg-[#173f38] text-white">

                <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-10 md:py-28">

                    <div>
                        <p className="mb-6 inline-block border border-[#668b75] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#d0ded4]">
                            Civic Service Portal
                        </p>

                        <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
                            Your City.
                            <span className="block text-[#a9c9ae]">
                                Your Voice.
                            </span>
                            Your Solution.
                        </h1>

                        <p className="mt-7 max-w-xl text-base leading-8 text-[#d0ded4] md:text-lg">
                            CivicTrack makes it easier to report civic issues,
                            track complaints, and connect citizens with the
                            departments working to improve their communities.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-4">

                            <Link
                                to="/register"
                                className="bg-[#dce9dc] px-7 py-3.5 text-sm font-semibold text-[#173f38] transition hover:bg-white"
                            >
                                Report an Issue
                            </Link>

                            <Link
                                to="/login"
                                className="border border-[#8ca99a] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#285b45]"
                            >
                                Track Complaint
                            </Link>

                        </div>
                    </div>

                    {/* Hero information panel */}
                    <div className="border border-[#426457] bg-[#204c40] p-7 md:p-9">

                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b7cdbd]">
                            A Better Way to Connect
                        </p>

                        <h2 className="mt-5 text-2xl font-bold leading-snug text-white md:text-3xl">
                            Small actions can make a lasting difference.
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-[#d0ded4]">
                            Every reported issue is an opportunity to improve
                            public spaces and strengthen accountability.
                        </p>

                        <div className="mt-8 border-t border-[#426457] pt-6">

                            <div className="flex items-center justify-between py-3">
                                <span className="text-sm text-[#d0ded4]">
                                    Citizens
                                </span>
                                <span className="text-sm font-semibold text-white">
                                    Report civic issues
                                </span>
                            </div>

                            <div className="flex items-center justify-between border-t border-[#426457] py-3">
                                <span className="text-sm text-[#d0ded4]">
                                    Departments
                                </span>
                                <span className="text-sm font-semibold text-white">
                                    Manage complaints
                                </span>
                            </div>

                            <div className="flex items-center justify-between border-t border-[#426457] py-3">
                                <span className="text-sm text-[#d0ded4]">
                                    Field Workers
                                </span>
                                <span className="text-sm font-semibold text-white">
                                    Resolve issues
                                </span>
                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* Introduction */}
            <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">

                <div className="max-w-3xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#66816f]">
                        How CivicTrack Helps
                    </p>

                    <h2 className="mt-3 text-3xl font-bold leading-tight text-[#263a32] md:text-4xl">
                        A more connected approach to civic problem solving.
                    </h2>

                    <p className="mt-5 text-base leading-8 text-[#718078]">
                        A transparent and simple platform connecting citizens,
                        municipal departments and field workers to improve
                        the way local issues are managed.
                    </p>
                </div>

                {/* Features */}
                <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">

                    <div className="border border-[#e3e7df] border-t-4 border-t-[#35684f] bg-white p-7">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#66816f]">
                            01 / Report
                        </p>

                        <h3 className="mt-5 text-xl font-bold text-[#263a32]">
                            Report Issues
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-[#718078]">
                            Report potholes, garbage problems, water leakage,
                            damaged streetlights and other civic issues easily.
                        </p>
                    </div>

                    <div className="border border-[#e3e7df] border-t-4 border-t-[#66816f] bg-white p-7">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#66816f]">
                            02 / Monitor
                        </p>

                        <h3 className="mt-5 text-xl font-bold text-[#263a32]">
                            Track Progress
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-[#718078]">
                            Monitor complaint status and stay informed about
                            updates until your reported issue is resolved.
                        </p>
                    </div>

                    <div className="border border-[#e3e7df] border-t-4 border-t-[#8a9b70] bg-white p-7">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#66816f]">
                            03 / Resolve
                        </p>

                        <h3 className="mt-5 text-xl font-bold text-[#263a32]">
                            Faster Resolution
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-[#718078]">
                            Connect municipal teams with citizens to improve
                            accountability and resolve issues efficiently.
                        </p>
                    </div>

                </div>

            </section>

            {/* How it works */}
            <section className="border-y border-[#e3e7df] bg-[#fafbf8]">

                <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">

                    <div className="mb-12 text-center">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#66816f]">
                            Simple Process
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-[#263a32]">
                            From Reporting to Resolution
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

                        <div className="text-center">
                            <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#b9cbbd] bg-[#edf4ed] text-lg font-bold text-[#285b45]">
                                1
                            </div>
                            <h3 className="mt-5 font-bold text-[#263a32]">
                                Submit a Complaint
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-[#718078]">
                                Register and share details about the civic issue.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#b9cbbd] bg-[#edf4ed] text-lg font-bold text-[#285b45]">
                                2
                            </div>
                            <h3 className="mt-5 font-bold text-[#263a32]">
                                Review and Assignment
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-[#718078]">
                                The concerned administration reviews and assigns the complaint.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#b9cbbd] bg-[#edf4ed] text-lg font-bold text-[#285b45]">
                                3
                            </div>
                            <h3 className="mt-5 font-bold text-[#263a32]">
                                Track Resolution
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-[#718078]">
                                Follow progress as the assigned team works on the issue.
                            </p>
                        </div>

                    </div>

                </div>

            </section>

            {/* Call to Action */}
            <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">

                <div className="bg-[#285b45] px-6 py-14 text-center md:px-12 md:py-16">

                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c0d7c5]">
                        Take the First Step
                    </p>

                    <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold leading-tight text-white md:text-4xl">
                        Together, We Can Build Better Cities
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#dce9dc] md:text-base">
                        Be part of the change. Report civic problems and help
                        make your community cleaner, safer and better.
                    </p>

                    <Link
                        to="/register"
                        className="mt-8 inline-block bg-[#edf4ed] px-8 py-3.5 text-sm font-semibold text-[#285b45] transition hover:bg-white"
                    >
                        Get Started Today
                    </Link>

                </div>

            </section>

        </div>
    )
}

export default Home
