"use client";
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/nextjs";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

const navItems = [
  { label: "Library", href: "/" },
  { label: "Add New", href: "/books/new" },
  { label: "Pricing", href: "/subscriptions" },
];

const Navbar = () => {
  const pathName = usePathname();
  const { user } = useUser();

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-[var(--bg-primary)]">
      <div className="navbar-wrapper navbar-height py-4 flex justify-between items-center gap-2 sm:gap-3">
        <Link href={"/"} className="flex shrink-0 gap-0.5 items-center">
          <Image
            src={"/assets/logo.png"}
            alt="Bookfied"
            width={42}
            height={26}
          />
          <span className="logo-text">Bookified</span>
        </Link>
        <nav className="flex w-fit shrink-0 items-center gap-2 sm:gap-5 md:gap-7.5">
          {navItems.map(({ label, href }) => {
            const isActive =
              pathName === href || (href !== "/" && pathName.startsWith(href));
            return (
              <Link
                href={href}
                key={label}
                className={cn(
                  "nav-link-base whitespace-nowrap",
                  isActive ? "nav-link-active" : "text-black hover:opacity-70",
                )}
              >
                {label}
              </Link>
            );
          })}
          <div className="flex shrink-0 items-center gap-2 sm:gap-5 md:gap-7.5">
            <Suspense>
              <Show when="signed-out">
                <SignInButton mode="modal" />
                <SignUpButton />
              </Show>
              <Show when="signed-in">
                <div className="nav-user-link">
                  <UserButton />
                  {user?.firstName && (
                    <Link href={"/subscriptions"} className="nav-user-name">
                      {user.firstName}
                    </Link>
                  )}
                </div>
              </Show>
            </Suspense>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
