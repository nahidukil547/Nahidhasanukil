
export default function Navbar(){
    const navLinks= [
        {href : '#home', label:"Home"},
        {href : '#about', label:"About"},
        {href : '#experience', label:"Experience"},
        {href : '#contact', label:"Contact"}
    ]
    return(
        <>
            <header className="fixed top-0 left-0 right-0 py-5 max-w-[50%]">
                <nav className="container mx-auto px-5 flex items-center justify-between">
                    <a href="" className="text-2xl font-bold tracking-tight">UN<span className="text-xl ">.</span></a>

                    {/* DeskTop Navbar */}
                    <div>
                        <div className="text-header-font-dark">
                            {navLinks.map((link, index) => (
                                <a
                                href={link.href}
                                key={index}
                                className="
                                    relative px-5 z-0
                                    transition-all duration-300 ease-out
                                    hover:tracking-wide
                                    hover:text-regular-font-dark
                                    after:content-['']
                                    after:absolute
                                    after:left-0
                                    after:top-0
                                    after:w-full
                                    after:h-full
                                    after:bg-action-font-dark
                                    after:scale-x-0
                                    after:origin-left
                                    after:transition-transform
                                    after:duration-500
                                    after:ease-out
                                    after:-z-10
                                    hover:after:scale-x-100
                                "
                                >
                                {link.label}
                                <span className="text-xl">.</span>
                                </a>
                            ))}
                            </div>
                    </div>
                </nav>      
            </header>
        </>
    )
}