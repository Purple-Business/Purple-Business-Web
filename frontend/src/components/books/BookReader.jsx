import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal, scrollToId } from "../site/shared";
import { BOOK } from "@/data/bookData";

const jumpToChapter = (id) => {
    scrollToId(id);
    // Fonts/images settling can shift the target after the first tween; re-aim until stable.
    [700, 1600, 3000].forEach((ms) =>
        setTimeout(() => {
            const el = document.querySelector(id);
            if (el && Math.abs(el.getBoundingClientRect().top - 72) > 40) scrollToId(id);
        }, ms)
    );
};

const words = BOOK.chapters.reduce(
    (acc, c) => acc + c.blocks.reduce((a, b) => a + (b.t === "p" ? b.text.split(/\s+/).length : 0), 0),
    0
);
const minutes = Math.round(words / 200);

const ChapterBody = ({ chapter }) => {
    let firstPara = true;
    return (
        <div>
            {chapter.blocks.map((b, i) => {
                if (b.t === "img") {
                    return (
                        <Reveal key={i} className="my-12">
                            <img
                                src={b.src}
                                alt={`Illustration from chapter ${chapter.num}: ${chapter.title}`}
                                width={b.w}
                                height={b.h}
                                loading="lazy"
                                className="w-full rounded-3xl shadow-sm"
                            />
                        </Reveal>
                    );
                }
                const drop = firstPara;
                firstPara = false;
                return (
                    <p key={i} className={`reader-p ${drop ? "reader-drop" : ""}`}>
                        {b.text}
                    </p>
                );
            })}
        </div>
    );
};

export default function BookReader() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

    useEffect(() => {
        document.title = `${BOOK.title} — a book for small business owners by ${BOOK.author} | Purple Business`;
        let meta = document.querySelector('meta[name="description"]');
        const prev = meta?.getAttribute("content");
        if (meta) meta.setAttribute("content", `${BOOK.tagline} Read ${BOOK.title} by ${BOOK.author} free online — ${BOOK.chapters.length} chapters on getting through slow days and quiet weeks in a small business.`);
        return () => {
            document.title = "Purple Business";
            if (meta && prev) meta.setAttribute("content", prev);
        };
    }, []);

    useEffect(() => {
        if (slug !== BOOK.slug) navigate("/books", { replace: true });
    }, [slug, navigate]);

    return (
        <div className="min-h-screen bg-paper font-body text-ink">
            <div className="fixed inset-x-0 top-0 z-50 border-b border-neutral-200/70 bg-white/85 backdrop-blur-xl">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
                    <Link
                        to="/books"
                        data-testid="reader-back-link"
                        className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-bold text-neutral-600 transition-colors hover:text-ink"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" /> All books
                    </Link>
                    <p className="hidden truncate text-xs font-bold text-neutral-400 sm:block">
                        {BOOK.title} · by {BOOK.author}
                    </p>
                    <span className="rounded-full bg-ink px-3.5 py-1.5 text-[11px] font-bold text-white">
                        Free to read
                    </span>
                </div>
                <motion.div
                    data-testid="reader-progress-bar"
                    className="h-[3px] origin-left bg-[#7A60E2]"
                    style={{ scaleX: progress }}
                />
            </div>

            <article className="mx-auto max-w-[720px] px-5 pb-28 pt-32 sm:px-6 sm:pt-40">
                <Reveal className="text-center">
                    <img
                        src={BOOK.cover}
                        alt={`${BOOK.title} — book cover`}
                        className="mx-auto w-40 rounded-xl shadow-xl sm:w-48"
                    />
                    <h1 className="mt-10 font-hand text-6xl font-semibold leading-tight text-ink sm:text-7xl">
                        {BOOK.title}
                    </h1>
                    <p className="mt-4 text-sm font-bold text-neutral-500">
                        by {BOOK.author} · {BOOK.authorRole}
                    </p>
                    <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">
                        {BOOK.chapters.length} chapters · ~{Math.floor(minutes / 60)} hr {minutes % 60} min read
                    </p>
                </Reveal>

                <Reveal className="mt-20 text-center">
                    <h2 className="font-display text-3xl font-bold leading-[1.15] tracking-[-0.02em] sm:text-4xl">
                        {BOOK.tagline}
                    </h2>
                    <div className="mt-7 flex flex-wrap justify-center gap-2">
                        {BOOK.ownerTypes.map((t) => (
                            <span
                                key={t}
                                className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-bold text-neutral-600"
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                </Reveal>

                <Reveal className="mt-24">
                    <div
                        data-testid="reader-letter"
                        className="rounded-[2rem] bg-[#F7EFDF] px-7 py-10 shadow-sm sm:px-12 sm:py-14"
                    >
                        <p className="font-hand text-4xl font-semibold text-[#3a2c22] underline decoration-[#3a2c22]/30 underline-offset-8">
                            Letter to the business owner
                        </p>
                        {BOOK.letter.map((p, i) => (
                            <p key={i} className="mt-6 font-hand text-2xl leading-relaxed text-[#3a2c22]">
                                {p}
                            </p>
                        ))}
                        <p className="mt-8 font-hand text-2xl text-[#3a2c22]">With care,</p>
                        <p className="font-hand text-5xl font-semibold text-[#3a2c22]">{BOOK.author}</p>
                        <p className="mt-1 font-hand text-xl text-[#3a2c22]/70">{BOOK.authorRole}</p>
                    </div>
                </Reveal>

                <Reveal className="mt-24">
                    <h2 className="text-center font-display text-3xl font-bold tracking-[-0.02em]">Contents</h2>
                    <ol className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
                        {BOOK.chapters.map((c) => (
                            <li key={c.num}>
                                <button
                                    data-testid={`contents-chapter-${c.num}`}
                                    onClick={() => jumpToChapter(`#chapter-${c.num}`)}
                                    className="group flex w-full items-baseline gap-4 py-4 text-left"
                                >
                                    <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                                        Chapter {c.num}
                                    </span>
                                    <span className="font-display text-lg font-bold text-ink transition-colors group-hover:text-[#7A60E2]">
                                        {c.title}
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ol>
                </Reveal>

                {BOOK.chapters.map((c) => (
                    <section key={c.num} id={`chapter-${c.num}`} data-testid={`chapter-${c.num}`} className="mt-28">
                        <Reveal className="text-center">
                            <p className="text-xs font-bold uppercase tracking-[0.3em] text-neutral-400">
                                Chapter {c.num}
                            </p>
                            <h2 className="mx-auto mt-4 max-w-xl font-display text-3xl font-bold leading-[1.15] tracking-[-0.02em] sm:text-4xl">
                                {c.title}
                            </h2>
                            <div className="mx-auto mt-6 h-1 w-10 rounded-full bg-[#7A60E2]" />
                        </Reveal>
                        <div className="mt-10">
                            <ChapterBody chapter={c} />
                        </div>
                    </section>
                ))}

                <Reveal className="mt-32 text-center">
                    <p className="font-hand text-6xl font-semibold text-ink">{BOOK.title}</p>
                    <p className="mt-6 text-sm font-bold text-neutral-500">With care, {BOOK.author}</p>
                    <div className="mx-auto mt-16 max-w-lg rounded-[2rem] bg-ink px-8 py-12 text-white">
                        <p className="font-display text-2xl font-bold leading-snug sm:text-3xl">
                            Slow days don’t have to stay slow.
                        </p>
                        <p className="mt-3 text-sm text-white/60">
                            Purple Business helps small businesses get found, get chosen, and get busy again — with AI.
                        </p>
                        <button
                            data-testid="reader-cta-become"
                            onClick={() => navigate("/", { state: { scrollTo: "#become" } })}
                            className="group mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-bold text-ink transition-colors hover:bg-neutral-200"
                        >
                            Become a Purple Business
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </button>
                    </div>
                </Reveal>
            </article>
        </div>
    );
}
