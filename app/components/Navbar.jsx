"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/20/solid'

export default function Navbar() {
  const pathname = usePathname().replace(/\/$/, "");
  const { data: session, status } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);


  const browseLinks = [
    { href: "/stats", label: "Stats" },
    { href: "/games", label: "Games" },
    { href: "/players", label: "Players" },
    { href: "/teams", label: "Teams" },
  ];

  const addLinks = [
    { href: "/addStats", label: "Add Stats" },
    { href: "/addGame", label: "Add Game" },
    { href: "/addPlayer", label: "Add Player" },
    { href: "/addTeam", label: "Add Team" },
  ]


  const links = [
    { href: "/teams", label: "Teams" },
    { href: "/players", label: "Players" },
    { href: "/stats", label: "Stats" },
    { href: "/addStats", label: "Add Stats" },
    { href: "/addPlayer", label: "Add Player" },
    { href: "/addTeam", label: "Add Team" },
    { href: "/addGame", label: "Add Game" },
    { href: "/games", label: "Games" },
  ];

  const handleLogout = async () => {
    await signOut({ redirect: true, callbackUrl: "/login" });
  };

  return (
    <div className="navbar bg-base-100 shadow-md">
      <div className="flex-1">
        <Link href="/" className="btn btn-ghost normal-case text-xl">
          Volleyball Stats
        </Link>
      </div>

      <div className="navbar-end gap-4">
        {status === "authenticated" && (
          <>
            <Menu as="div" className="relative inline-block">
              <MenuButton className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring-1 inset-ring-gray-300 hover:bg-gray-50">
                Add
                <ChevronDownIcon aria-hidden="true" className="-mr-1 size-5 text-gray-400" />
              </MenuButton>

              <MenuItems
                transition
                className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg outline-1 outline-black/5 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
              >
                <div className="py-1">
                    {
                      addLinks.map((link) => (
                        <MenuItem key={link.href}>
                          <Link
                            href={link.href}
                            className="block px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
                          >
                          {link.label}
                          </Link>
                        </MenuItem>
                      ))

                    }
              
                </div>
              </MenuItems>
            </Menu>
            <Menu as="div" className="relative inline-block">
              <MenuButton className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring-1 inset-ring-gray-300 hover:bg-gray-50">
                Browse
                <ChevronDownIcon aria-hidden="true" className="-mr-1 size-5 text-gray-400" />
              </MenuButton>

              <MenuItems
                transition
                className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg outline-1 outline-black/5 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
              >
                <div className="py-1">
                    {
                      browseLinks.map((link) => (
                        <MenuItem key={link.href}>
                          <Link
                            href={link.href}
                            className="block px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
                          >
                          {link.label}
                          </Link>
                        </MenuItem>
                      ))

                    }
                 
              
                </div>
              </MenuItems>
            </Menu>

            <div className="dropdown dropdown-end">
              <div tabIndex={0} className="btn btn-ghost gap-2">
                <span className="text-sm">{session?.user?.email}</span>
                <svg
                  className="w-4 h-4"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow"
              >
                <li>
                  <button
                    onClick={handleLogout}
                    className="text-red-600 hover:bg-red-100"
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </>
        )}

        {status === "unauthenticated" && (
          <div className="gap-2 flex">
            <Link href="/login" className="btn btn-outline btn-sm">
              Login
            </Link>
            <Link href="/register" className="btn btn-primary btn-sm">
              Register
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
