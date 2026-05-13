import Link from "next/link";
import sublinks from "next/link";

export default function Bottom() {
    const MyLinks = [
        
            
    
        



        {
            name: 'About AAS',
            href: '/',

            sublinks: [
                { name: 'Who we are', path: '/' },
                { name: 'Governing council', path: '/' },
                { name: 'secretariat', path: '/' },
                { name: 'Tel: +254 123 456 789/100/101/102/103', path: '/' },
                { name: 'Email: communications@aas.org', path: '/' }
            ]
        },
        {
            name: 'main pages',
            href: '/',

            sublinks: [
                { name: 'programmes', path: '/' },
                { name: 'publications', path: '/' },
                { name: 'news', path: '/' },
                { name: 'fellows', path: '/' },

            ]
        },
        {
            name: 'opportunities',
            href: '/',

            sublinks: [
                { name: 'Funding', path: '/' },
                { name: 'events', path: '/' },
                { name: 'tender', path: '/' },
                { name: 'vacancies', path: '/' },
            ]

        },
        {
            name: 'oursites',
            href: '/',
            sublinks: [
                { name: 'We are located at:8Miotoni lane, Karen Nairobi,Kenya', path: '/' },
                { name: '@1985-2026 poweredby The African Academy of Sciences Alright Reserved/private policy /terms and condition', path: '/' },
                
                

            ],
        }
        
        











    ];

    return (
        <div className="max-w-7xl mx-auto bg-gray-800 text-white flex items-center justify-center">
            <div className="flex flex-col md:flex-row gap-8 p-6">
                {MyLinks.map((link) => (
                    <div key={link.name}>
                        <Link href={link.href} className="hover:text-blue-500">
                            {link.name}
                        </Link>
                        {link.sublinks && (
                            <div className="mt-2">
                                {link.sublinks.map((sublink) => (
                                    <Link
                                        key={sublink.name}
                                        href={sublink.path}
                                        className="block hover:text-blue-500"
                                    >
                                        {sublink.name}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}










































