"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Blog from "@/app/models/Blog";
import { connectToDatabase } from "@/lib/mongodb";

interface Blog {
    _id: string;
    title: string;
    slug: string;
}

const socials = [
    {
        name: "GitHub",
        href: "https://github.com/chouglesafdar22",
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/safdar-chougle",
    },
    {
        name: "YouTube",
        href: "https://youtube.com/@chouglesafdar",
    },
    {
        name: "Fiverr",
        href: "https://www.fiverr.com/safdarchougle/",
    },
    {
        name: "Instagram",
        href: "https://www.instagram.com/chouglesafdar22?igsh=cnY5cG0yY3gzZngz"
    },
    {
        name: "X",
        href: "https://www.x.com/ChougleSafdar22"
    }
];

export default function Footer() {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [remainingBlogs, setRemainingBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState(true);
    const [showMore, setShowMore] = useState(false);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const response = await fetch("/api/blogs");
                const data = await response.json();

                if (data.success && Array.isArray(data.blogs)) {
                    setBlogs(data.blogs.slice(0, 2));
                    setRemainingBlogs(data.blogs.slice(2, 10));
                }


            } catch (error) {
                console.error("Failed to fetch homepage blogs:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    return (
        <footer id="footer" className="bg-[#121212] text-[#F2F3FF] py-10">
            <div className="mx-auto w-full max-w-7xl px-4 lg:px-10">

                {/* Top */}
                <div className="grid gap-8 md:gap-12 xl:grid-cols-4 md:grid-cols-2">

                    {/* About */}
                    <div>
                        <h3 className="text-xl md:text-2xl xl:text-3xl merriweather-bold">
                            Safdar Chougle
                        </h3>

                        <p className="mt-2.5 text-lg md:text-xl xl:text-2xl merriweather-medium text-[#F2F3FF]/70">
                            Full-Stack Engineer
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg md:text-xl xl:text-2xl merriweather-medium">
                            Pages
                        </h4>

                        <ul className="mt-2.5 space-y-1.5">
                            <li>
                                <Link
                                    href="/"
                                    className="text-[#F2F3FF]/70 transition-all duration-300 hover:text-indigo-500 hover:translate-x-1 inline-block text-sm md:text-base merriweather-regular xl:text-lg"
                                >
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/blog"
                                    className="text-[#F2F3FF]/70 transition-all duration-300 hover:text-indigo-500 hover:translate-x-1 inline-block text-sm md:text-base merriweather-regular xl:text-lg"
                                >
                                    Blog
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {blogs.length !== 0 && (
                        <div>
                            <h4 className="text-lg md:text-xl xl:text-2xl merriweather-medium">
                                Blogs
                            </h4>

                            <ul className="mt-2.5 space-y-1.5">
                                {blogs.map((blog) => (
                                    <li key={blog._id.toString()}>
                                        <Link
                                            href={`/blog/${blog.slug}`}
                                            target="_blank"
                                            className="text-[#F2F3FF]/70 transition-all duration-300 hover:text-indigo-500 hover:translate-x-1 inline-block text-sm md:text-base merriweather-regular xl:text-lg "
                                        >
                                            {blog.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            {remainingBlogs.length > 0 && (
                                <>
                                    {showMore && (
                                        <ul className="mt-2.5 space-y-1.5">
                                            {remainingBlogs.map((blog) => (
                                                <li key={blog._id}>
                                                    <Link
                                                        href={`/blog/${blog.slug}`}
                                                        className="inline-block text-sm md:text-base xl:text-lg merriweather-regular text-[#F2F3FF]/70 transition-all duration-300 hover:translate-x-1 hover:text-indigo-500"
                                                    >
                                                        {blog.title}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    <button
                                        type="button"
                                        onClick={() => setShowMore((prev) => !prev)}
                                        className="mt-3 text-sm merriweather-medium text-indigo-400 transition hover:text-indigo-300"
                                    >
                                        {showMore ? "Show less ↑" : "More ↓"}
                                    </button>
                                </>
                            )}
                        </div>
                    )}

                    {/* Connect */}
                    <div>
                        <h4 className="text-lg md:text-xl xl:text-2xl merriweather-medium">
                            Connect
                        </h4>

                        <ul className="mt-2.5 space-y-1.5">
                            {socials.map((social) => (
                                <li key={social.name}>
                                    <Link
                                        href={social.href}
                                        target="_blank"
                                        className="text-[#F2F3FF]/70 transition-all duration-300 hover:text-indigo-500 hover:translate-x-1 inline-block text-sm md:text-base merriweather-regular xl:text-lg "
                                    >
                                        {social.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* Bottom */}
                <div className="mt-3 border-t border-[#F2F3FF]/10 pt-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <p className="text-xs md:text-sm xl:text-base text-[#F2F3FF]/50 merriweather-light">
                        © {new Date().getFullYear()} Safdar Chougle. All rights reserved.
                    </p>

                    <p className="text-xs md:text-sm xl:text-base text-[#F2F3FF]/50 merriweather-light">
                        Built with Next.js, TypeScript & Tailwind CSS.
                    </p>
                </div>

            </div>
        </footer>
    );
}