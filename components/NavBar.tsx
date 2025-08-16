import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <ul>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/games">Games</Link></li>
        <li><Link href="/developers">Developers</Link></li>
        <li><Link href="/favorites">Favorites</Link></li>
      </ul>
    </nav>
  );
}
