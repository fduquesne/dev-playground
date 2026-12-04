import Link from "next/link";
import NavItem from "../_components/layouts/nav-item";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex flex-col flex-1 bg-neutral-900 text-neutral-50 font-sans">
      <header className="flex items-center h-20 px-10">
        <div className="flex flex-1 items-center">
          <div className="mr-8 text-xl font-semibold">
            <Link className="px-2 py-1 rounded-lg" href="/">
              Atlas
            </Link>
          </div>
          <nav>
            <ul>
              <NavItem href="/about">About</NavItem>
            </ul>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="flex items-center h-16 px-10 border-t border-neutral-700 text-neutral-400">
        Atlas - a Next.js routing exercise
      </footer>
    </div>
  );
}
