import Link from "next/link";
export interface ViviButtonProps {
  name: string;
  href: string;
  className?: string;
}
export default function ViviButton({ name, href, className }: ViviButtonProps) {
  return (
    <div className={`bg-blue-500 flex justify-right  hover:bg-white hover:text-black  item-center rounded-full  ${className}`}>
      <Link href={href} className="cursor-default px-6 py-3">
        {name}
      </Link>
    </div>
  )
}
