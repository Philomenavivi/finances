import Link from "next/link";
import sublinks from "next/link";

export default function Header() {
    const MyLinks = [
        {
            name: 'About AAS',
            href: '/',
            sublinks: [
                { name: 'About us', href: '/' },
                { name: 'contact us', href: '/' },
                { name: 'whistleblow', href: '/' },
                { name: 'strategic plan', href: '/' },
            ]
        },
        {
            name: 'who we are',
            href: '/',
            sublinks: [
                { name: 'THE AAS', href: '/' },
                { name: 'About us', href: '/' },
                { name: 'our values', href: '/' },
            ]


        },

        { name: 'our fellows', href: '/' },

        {
            name: 'programmes',
            href: '/',
            sublinks: [
                { name: 'Media', href: '/' },
                { name: 'publication', href: '/' },
                { name: 'AAS Policies', href: '/' },
                { name: 'news', href: '/' },
                { name: 'AAS Newsletters', href: '/' },
            ]

        },

        {
            name: 'News& Events',
            href: '/',
            sublinks: [
                { name: 'Activities', href: '/' },
                { name: 'Events', href: '/' },
                { name: 'Activities', href: '/' },
                { name: 'Webinars', href: '/' },
            ]


        },
        {
            name: 'Opportunities',
            href: '/',
            sublinks: [
                { name: 'vacancies', href: '/' },
                { name: 'Tenders', href: '/' },
                { name: 'Funding', href: '/' },


            ]






        },


    ]
    return (

        <div className="flex flex-wrap bg-blue-500 py-1 px-2 items-center justify-between">
            <nav className="flex flex-wrap items-center gap-4">

                {MyLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="rounded group md:text-black p-6 gap-2 text-black hover:bg-green-500 relative">
                        {link.name}
                        {link.sublinks && (
                            <div className="hidden  group-hover:flex left-0 py-2  bg-gray-200 px-2 absolute top-10 sm:text-black flex flex-col ">
                                {link.sublinks.map((sublink) => (
                                    <Link
                                        key={sublink.name}
                                        href={sublink.href}
                                        className=" pt-4 pb-0 gap-0  hover:text-red-900">
                                        {sublink.name}

                                    </Link>
                                ))}
                            </div>
                        )}

                    </Link>
                ))}





            </nav>





        </div>

    )
}


