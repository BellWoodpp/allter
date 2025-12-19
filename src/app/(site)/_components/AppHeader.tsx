import Image from "next/image";
import Link from "next/link";

export default function AppHeader() {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <Link href="/" className="app-header__brand">
          <Image
            src="https://r2bucket.aletterboxedanswers.com/logo/letteranswers.ico"
            alt=""
            className="app-header__brand-logo"
            width={32}
            height={32}
            priority
          />
          <span>Letter Boxed Answers</span>
        </Link>
        <nav className="app-header__nav" aria-label="Primary navigation">
          <Link href="/" className="app-header__link">
            Home
          </Link>
          <Link href="/letter-boxed-answers" className="app-header__link">
            Solver
          </Link>
          <Link href="/#how-to-play" className="app-header__link">
            How It Works
          </Link>
        </nav>
      </div>
    </header>
  );
}
