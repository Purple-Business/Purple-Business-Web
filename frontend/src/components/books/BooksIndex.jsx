import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Clock3 } from "lucide-react";
import { Reveal } from "../site/shared";
import { Book3D } from "./Book3D";
import { BOOK } from "@/data/bookData";

const words = BOOK.chapters.reduce(
    (acc, c) => acc + c.blocks.reduce((a, b) => a + (b.t === "p" ? b.text.split(/\s+/).length : 0), 0),
    0
);
const minutes = Math.round(words / 200);

export default function BooksIndex() {
    return (
        <div className="min-h-screen bg-paper font-body text-ink">
            <div className="mx-auto max-w-6xl px-5 pt-6 sm:px-8">
                <div className="flex items-center justify-between">
                    <Link to="/" data-testid="books-home-link" aria-label="Purple Business — home">
                        <img src="/assets/brand/logo-dark.png" alt="Purple Business" className="h-9 w-auto rounded-lg" />
                    </Link>
                    <Link
                        to="/"
                        data-testid="books-back-home"
                        className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-bold text-neutral-600 transition-colors hover:text-ink"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" /> Back to home
                    </Link>
                </div>
            </div>

            <main className="mx-auto max-w-6xl px-5 pb-28 pt-16 sm:px-8 sm:pt-24">
                <Reveal className="text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-neutral-400">
                        The Purple Business library
                    </p>
                    <h1 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-6xl">
                        Books for small business owners.
                    </h1>
                    <p className="mx-auto mt-5 max-w-xl text-base text-neutral-500 sm:text-lg">
                        Slow stories and honest lessons about running a small business — free to read, right here.
                    </p>
                </Reveal>

                <Reveal delay={0.15} className="mt-16 sm:mt-20">
                    <Link
                        to={`/books/${BOOK.slug}`}
                        data-testid="book-card-link"
                        className="group mx-auto block w-fit"
                        aria-label={`Read ${BOOK.title} by ${BOOK.author}`}
                    >
                        <Book3D cover={BOOK.cover} title={BOOK.title} author={BOOK.author} />
                        <div className="mt-12 text-center">
                            <p className="font-hand text-4xl font-semibold text-ink sm:text-5xl">{BOOK.title}</p>
                            <p className="mt-2 text-sm font-bold text-neutral-500">
                                by {BOOK.author} · {BOOK.authorRole}
                            </p>
                            <div className="mt-4 flex items-center justify-center gap-2 text-xs font-bold text-neutral-400">
                                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5">
                                    <BookOpen className="h-3.5 w-3.5" /> {BOOK.chapters.length} chapters
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5">
                                    <Clock3 className="h-3.5 w-3.5" /> ~{Math.floor(minutes / 60)} hr {minutes % 60} min read
                                </span>
                            </div>
                            <span className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-base font-bold text-white transition-colors duration-300 group-hover:bg-neutral-700">
                                Start reading
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </span>
                        </div>
                    </Link>
                </Reveal>
            </main>
        </div>
    );
}
