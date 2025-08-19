import Link from "next/link";

export default function Navbar() {
    return (
        <nav style={{ display: 'flex', gap: '1rem', padding: '1rem', background: '#000' }}>
            <Link href="/">Home</Link>
            <Link href="/occasions">Occasions</Link>
            <Link href="/personalized-gift">Personalized Gift</Link>
            <Link href="/corporate-gift">Corporate Gift</Link>
            <Link href="/custom-box">Custom Box</Link>
            <Link href="/account">Account</Link>
        </nav>
    )
};