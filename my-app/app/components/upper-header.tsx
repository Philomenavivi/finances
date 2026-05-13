import Link from "next/link";
import ViviButton from "./forms/button";

export default function UpperHeader() {
  // const MyLinks =[//

   
   
  

   //{ name: 'GFGF', href: '/' },//
   //  { name: 'Mentorship', href: '/' },//
  //{ name: 'Fellow login', href: '/' },//
  //{ name: 'Donate', href: '/' },//
  
  const MyLinks = [

    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Programmes', href: '/programmes' },
    { name: 'Events', href: '/events' },
    { name: 'Contact Us', href: '/contact-us' },
  ]
  return (
    <div className="flex flex-wrap justify-between  text-white py-2">

      <nav className="flex flex-wrap gap-2 items-center">
        {MyLinks.map((link) => (
          <Link key={link.name}

            href={link.href} className="rounded group  p-2 gap-2  hover:bg-green-500 ">
            {link.name}
          </Link>
        ))}
      </nav>
      <div className="flex gap-2">
        <ViviButton name="Fellows Login" href="/" className="" />
        <ViviButton name="Donate" href="/" className="bg-yellow-500" />

      </div>
    </div>
  )
}
