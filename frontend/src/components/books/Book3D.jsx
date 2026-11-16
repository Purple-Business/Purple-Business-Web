export const Book3D = ({ cover, title, author, testId = "book-3d" }) => (
    <div className="book-scene" data-testid={testId}>
        <div className="book3d mx-auto">
            <div className="book3d-face book3d-back" aria-hidden="true" />
            <div className="book3d-spine" aria-hidden="true">
                <span>
                    {title} · {author}
                </span>
            </div>
            <div className="book3d-pages" aria-hidden="true" />
            <div className="book3d-face book3d-front">
                <img src={cover} alt={`${title} — a book by ${author}`} />
            </div>
        </div>
        <div className="mx-auto mt-10 h-5 w-3/5 rounded-[100%] bg-ink/25 blur-xl" aria-hidden="true" />
    </div>
);
