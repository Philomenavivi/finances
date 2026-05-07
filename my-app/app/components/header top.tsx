import Link from "next/link";

export default function Header() {
    const MyLinks = [

        { name: 'GFGF', href: '/' },
        { name: 'Mentorship', href: '/' },
        { name: 'Fellow login', href: '/' },
        { name: 'Donate', href: '/' },
    ]
    return (
        <>
            <div className="flex flex-wrap justify-between bg-blue-500 py-2 px-4  gap-0">

                <nav className="flex flex-wrap gap-2 items-center">
                    {MyLinks.map((link) => (
                        <Link key={link.name}

                            href={link.href} className="rounded group md:text-black p-6 gap-2 text-black hover:bg-green-500 ">
                            {link.name}
                        </Link>
                    ))}
                </nav>
                <button className="bg-blue-900 flex justify-right m-4 hover:bg-white text-black px-6 py-3 item-center rounded-full border">fellow login</button>
                <button className=" cursor-default hover:bg-white bg-yellow-500 m-4 text-black px-6 py-3 rounded-full border">Donate</button>

            </div>
        </>
    )
}