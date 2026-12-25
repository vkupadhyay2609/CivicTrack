
function Footer() {
    return (
        <footer className="border-t border-[#315447] bg-[#173f38] px-6 py-8 text-[#dce7df] md:px-10">

            <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">

                <div>
                    <h2 className="text-xl font-bold tracking-wide text-white">
                        CivicTrack
                    </h2>

                    <p className="mt-2 max-w-md text-sm leading-relaxed text-[#c0d2c6]">
                        Making cities better, one complaint at a time.
                    </p>
                </div>

                <div className="border-t border-[#426457] pt-5 md:border-t-0 md:pt-0 md:text-right">
                    <p className="text-xs text-[#c0d2c6]">
                        © {new Date().getFullYear()} CivicTrack. All rights reserved.
                    </p>
                    <p className="mt-2 text-xs text-[#91ad9b]">
                        Building better communities through civic participation.
                    </p>
                </div>

            </div>

        </footer>
    )
}

export default Footer
