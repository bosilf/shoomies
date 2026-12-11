"use client";
import Image from "next/image";

import { useState } from "react";
import MenuHoles from "./MenuHoles";
import Link from "next/link";
import { SignOut } from "@/actions/signout-action";
import { useAppContext } from "@/components/contexts/AppContext";

type Links = {
  href: string;
  label: string;
};

type Decorations = {
  src: string;
  styling: string;
};

type TabId = "add" | "profile" | "menu";

type MenuTab = {
  id: TabId;
  label: string;
  color: string;
  links: Links[];
  images?: Decorations[] | null;
};

const tabs: MenuTab[] = [
  {
    id: "add",
    label: "+",
    color: "bg-blue-200",
    links: [
      {
        href: "/create",
        label: "create a post",
      },
    ],
  },
  {
    id: "profile",
    label: "profile",
    color: "bg-yellow-300",
    links: [],
  },
  {
    id: "menu",
    label: "menu",
    color: "bg-red-300",
    links: [
      {
        href: "/",
        label: "community posts",
      },
      {
        href: "/categories",
        label: "categories",
      },
      {
        href: "/category/general",
        label: "general posts",
      },
      {
        href: "/category/news",
        label: "news posts",
      },
      {
        href: "/category/discussion",
        label: "discussion posts",
      },
    ],
    images: [
      {
        src: "/smiley.svg",
        styling: "col-start-1 col-span-2 row-start-4 row-span-1 m-auto",
      },
      {
        src: "/warning-3.svg",
        styling: "col-span-3 col-start-1 row-start-3 row-span-1 m-auto",
      },
      {
        src: "/heart.svg",
        styling: "col-span-1 col-start-5 row-start-1 row-span-1 m-auto",
      },
      {
        src: "/star.svg",
        styling: "col-span-1 col-start-5 row-start-3 row-span-1 m-auto",
      },
      {
        src: "/heart-jd.svg",
        styling: "col-span-1 col-start-1 row-start-1 row-span-1 m-auto",
      },
    ],
  },
];

export default function Menu({
  username,
  posts = [],
  isLoggedIn,
}: {
  username: string | null;
  posts?: { id: string; title: string; href: string }[];
  isLoggedIn: boolean;
}) {
  const [activeTab, setActiveTab] = useState<TabId | null>(null);
  const { savedPosts } = useAppContext();
  const visibleTabs = tabs.filter((tab) => isLoggedIn || tab.id === "menu");

  function selectTab(id: TabId) {
    setActiveTab((current) => (current === id ? null : id));
  }

  return (
    <div
      className={`fixed z-9000 transition-all duration-300 ease-in-out left-0  h-screen w-screen grid-rows-[1fr_10fr] grid grid-cols-[1fr_9fr] drop-shadow-md/50 pt-3
    ${activeTab !== null ? "top-0" : "top-[85%]"}
    `}
    >
      <MenuHoles />
      <nav className="relative text-black col-start-2 h-full ml-auto w-fit flex justify-end pr-6">
        {visibleTabs.map((tab) => (
          <button
            aria-expanded={activeTab === tab.id}
            key={tab.id}
            onClick={() => selectTab(tab.id)}
            className={`
          rounded-t-md flex ${tab.color} mt-auto -ml-2 pt-2 px-4 border-white/10 border-t
          ${activeTab === tab.id ? "h-full" : "h-[70%]"}
        `}
          >
            {tab.label}
          </button>
        ))}
      </nav>
      <div className="col-start-2 z-3 row-start-2 overflow-hidden bg-white h-full rounded-tr-md border-r-stone-300 outline-r-stone-800 mr-auto w-[98%]">
        {visibleTabs.map((page) => (
          <div
            aria-label={page.id}
            key={page.id}
            className={`relative h-full w-full
            ${activeTab === page.id ? "block" : "hidden"}
            `}
          >
            <div className="absolute p-2 gap-4 pb-9 w-full h-full grid grid-cols-5 grid-rows-[1fr_5fr_1fr_1fr]">
              {page.images &&
                page.images.map((image, index) => (
                  <Image
                    src={image.src}
                    alt=""
                    key={index}
                    className={`object-contain ${image.styling}`}
                    fill
                  />
                ))}
              <ul className="p-6 text-black text-2xl col-span-full row-start-2">
                {page.id === "menu" && !isLoggedIn && (
                  <>
                    <li>
                      <Link
                        href="/auth/login"
                        onClick={() => setActiveTab(null)}
                      >
                        log in
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/auth/signup"
                        onClick={() => setActiveTab(null)}
                      >
                        sign up
                      </Link>
                    </li>
                  </>
                )}
                {page.id === "profile" && username && <li>user: {username}</li>}
                {page.id === "profile" && (
                  <li className="mt-4">
                    <p>Saved posts</p>
                    {savedPosts.length ? (
                      <ul className="pl-4">
                        {savedPosts.map((post) => (
                          <li key={post.id}>
                            <Link
                              href={post.href}
                              onClick={() => setActiveTab(null)}
                            >
                              {post.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="pl-4">No saved posts yet.</p>
                    )}
                  </li>
                )}
                {page.id === "profile" && (
                  <li className="mt-4">
                    <form action={SignOut}>
                      <button
                        type="submit"
                        className="cursor-pointer hover:underline"
                        onClick={() => setActiveTab(null)}
                      >
                        Log out
                      </button>
                    </form>
                  </li>
                )}
                {page.links.map((link, index) => (
                  <li key={index}>
                    <Link href={link.href} onClick={() => setActiveTab(null)}>
                      {link.label}
                    </Link>
                  </li>
                ))}
                {page.id === "add" && posts.length > 0 && (
                  <li className="mt-4">
                    <p>Edit posts</p>
                    <ul className="pl-4">
                      {posts.map((post) => (
                        <li key={post.id}>
                          <Link
                            href={post.href}
                            onClick={() => setActiveTab(null)}
                          >
                            {post.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                )}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
