import Link from "next/link";
import sublinks from "next/link";

export default function Header() {
    const MyLinks = [
        {
            name: 'About AAS',
            href: '/',
            sublinks: [
                { name: 'GFGP', href: '/' },
                { name: 'Mentorship', href: '/' },
                { name: 'Arise', href: '/' },
            ]
        },
        { name: 'who we are', href: '/' },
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
            <nav className="flex flex-wrap items-center gap-6">

                {MyLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="rounded group md:text-black p-10 gap-4 mx-auto text-gray-600 hover:bg-green-900 relative">
                        {link.name}
                        {link.sublinks && (
                            <div className="hidden  group-hover:block left-0 py-4 max-w-[200px] bg-white px-2 relative top-20 rounded md:text-black flex flex-col gap-2">
                                {link.sublinks.map((sublink) => (
                                    <Link
                                        key={sublink.name}
                                        href={sublink.href}
                                        className=" px-4 py-2 hover:text-red-900">
                                            {sublink.name}
                                
                                    </Link>
                                ))}
                            </div>
                        )}

                    </Link>
                ))}





            </nav>
            <button className="bg-blue-900 text-white px-4 py-2 rounded-full border">fellow login</button>
            <button className="bg-blue-900 text-white px-4 py-2  pointer-cursor rounded-full border">donate</button>




        </div>

    )
}


