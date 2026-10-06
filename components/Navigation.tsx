import Link from "next/link";
const Navigation=()=>{
    return(
        <nav className ="buttons">
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/skills">Skills</Link>
        </nav>
    )
}

export default Navigation