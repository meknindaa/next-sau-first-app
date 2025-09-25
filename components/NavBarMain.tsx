import Link from "next/link";

export default function NavBarMain(){
    return(
        <nav>
            <div className="flex justify-center gap-6 bg-amber-300 py-5"> 
                <Link className="hover:font-bold" href="/">หน้าหลัก</Link>
                <Link className="hover:font-bold" href="/about">About</Link>
                <Link className="hover:font-bold" href="/contact">Contact</Link>
                <Link className="hover:font-bold" href="faculty">Faculty</Link>
            </div>
        </nav>
    )
}