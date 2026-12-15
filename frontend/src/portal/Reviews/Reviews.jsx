import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  Info,
  MessageSquare,
  MoreVertical,
  RotateCcw,
  Search,
  ThumbsUp,
  X,
} from 'lucide-react';
import {
  getEmptyPageData,
  getPageData,
  isBackendMode,
  replyToReview,
  toggleAiAutoReply,
  toggleHelpful,
} from './data';
import styles from './Reviews.module.css';

function ReviewToast({ toast, onDismiss }) {
  if (!toast) return null;
  const isSuccess = toast.variant === 'success';

  return (
    <div className={styles.toastWrapper} role="status" aria-live="polite">
      <div className={styles.toastCard}>
        {isSuccess ? (
          <CheckCircle2 size={18} className={styles.toastSuccessIcon} aria-hidden="true" />
        ) : (
          <Info size={18} className={styles.toastInfoIcon} aria-hidden="true" />
        )}
        <span className={styles.toastMsg}>{toast.message}</span>
        <button
          type="button"
          className={styles.toastCloseBtn}
          onClick={onDismiss}
          aria-label="Dismiss notification"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}

function ReviewModal({ isOpen, title, onClose, children }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.modalBackdrop}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-modal-title"
    >
      <div className={styles.modalDialog}>
        <div className={styles.modalHeader}>
          <h2 id="review-modal-title" className={styles.modalTitle}>
            {title}
          </h2>
          <button
            type="button"
            className={styles.modalCloseBtn}
            onClick={onClose}
            aria-label={`Close ${title}`}
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function ReviewCard({
  review,
  icons,
  isMenuOpen,
  isHelpfulPending,
  onToggleMenu,
  onOpenReply,
  onToggleHelpful,
  onFlagReview,
  onOpenPhoto,
}) {
  const avatarClass =
    review?.avatarVariant === 'amber' ? styles.avatarAmber : styles.avatarPurple;
  const photos = review?.photos ?? [];

  return (
    <article className={styles.reviewCard}>
      <div className={styles.reviewCardHeader}>
        <div className={styles.authorRow}>
          <div className={`${styles.avatar} ${avatarClass}`} aria-hidden="true">
            {review?.initials ?? ''}
          </div>
          <div className={styles.authorMeta}>
            <h3 className={styles.authorName}>{review?.author ?? ''}</h3>
            <div className={styles.ratingTimeRow}>
              <span
                className={styles.starsRow}
                aria-label={`${review?.rating ?? 0} out of 5 stars`}
              >
                {[1, 2, 3, 4, 5].map((starIndex) => (
                  <img
                    key={starIndex}
                    src={icons?.starIcon}
                    alt=""
                    width={11.67}
                    height={11.08}
                    className={
                      starIndex > (review?.rating ?? 0) ? styles.starDimmed : undefined
                    }
                  />
                ))}
              </span>
              <span className={styles.timeText}>{review?.timeAgo ?? ''}</span>
            </div>
          </div>
        </div>

        <div className={styles.cardMenuWrap}>
          <button
            type="button"
            className={styles.cardMenuBtn}
            onClick={() => onToggleMenu(review.id)}
            aria-label={`Review actions for ${review?.author ?? 'reviewer'}`}
            aria-expanded={isMenuOpen}
          >
            <MoreVertical size={16} />
          </button>

          {isMenuOpen && (
            <div className={styles.dropdownMenu} role="menu">
              <button
                type="button"
                className={styles.dropdownItem}
                onClick={() => onOpenReply(review)}
                role="menuitem"
              >
                <MessageSquare size={14} />
                <span>{review?.reply ? 'Edit Reply' : 'Write Reply'}</span>
              </button>
              <button
                type="button"
                className={styles.dropdownItem}
                onClick={() => onToggleHelpful(review.id)}
                disabled={isHelpfulPending}
                role="menuitem"
              >
                <ThumbsUp size={14} />
                <span>{review?.isHelpful ? 'Remove Helpful' : 'Mark Helpful'}</span>
              </button>
              <button
                type="button"
                className={styles.dropdownItem}
                onClick={() => onFlagReview(review)}
                role="menuitem"
              >
                <Flag size={14} />
                <span>Report Review</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <p className={styles.reviewBody}>{review?.body ?? ''}</p>

      {photos.length > 0 && (
        <div className={styles.photosGrid}>
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              className={styles.photoThumbBtn}
              onClick={() => onOpenPhoto(photos, index)}
              aria-label={`View ${photo.label || `Photo ${index + 1}`} from ${
                review?.author ?? 'reviewer'
              }`}
            >
              <img src={photo.src} alt={photo.alt} className={styles.photoThumbImg} />
              <span className={styles.photoLabelPill}>{photo.label}</span>
            </button>
          ))}
        </div>
      )}

      {review?.reply ? (
        <div className={styles.replyBox}>
          <div className={styles.replyHeader}>
            <span className={styles.replyAuthorTag}>
              <img src={icons?.aiBotIcon} alt="" width={13.75} height={11.88} />
              <span>{review.reply.isAi ? 'AI Auto-replied' : 'Owner Replied'}</span>
            </span>
            <span className={styles.replyTime}>{review.reply.timeAgo}</span>
          </div>
          <p className={styles.replyText}>{`"${review.reply.text}"`}</p>
        </div>
      ) : (
        <button
          type="button"
          className={styles.replyPromptBtn}
          onClick={() => onOpenReply(review)}
        >
          <MessageSquare size={14} />
          <span>Write Reply</span>
        </button>
      )}

      <div className={styles.desktopCardFooter}>
        <button
          type="button"
          className={`${styles.helpfulBtn} ${
            review?.isHelpful ? styles.helpfulBtnActive : ''
          }`}
          onClick={() => onToggleHelpful(review.id)}
          disabled={isHelpfulPending}
        >
          <ThumbsUp size={13} />
          <span>Helpful ({review?.helpfulCount ?? 0})</span>
        </button>

        <button
          type="button"
          className={styles.helpfulBtn}
          onClick={() => onOpenReply(review)}
        >
          <MessageSquare size={13} />
          <span>{review?.reply ? 'Edit Reply' : 'Reply'}</span>
        </button>
      </div>
    </article>
  );
}

export default function Reviews() {
  const [data, setData] = useState(() =>
    isBackendMode() ? getEmptyPageData() : getPageData()
  );
  const [isSheetMinimized, setIsSheetMinimized] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState('all');
  const [sortOrder, setSortOrder] = useState('newest');
  const [openMenuId, setOpenMenuId] = useState(null);
  const [toast, setToast] = useState(null);

  // Async action states
  const [isTogglingAi, setIsTogglingAi] = useState(false);
  const [isSavingReply, setIsSavingReply] = useState(false);
  const [pendingHelpfulIds, setPendingHelpfulIds] = useState({});

  // Reply modal state
  const [replyTarget, setReplyTarget] = useState(null);
  const [replyDraft, setReplyDraft] = useState('');
  const [replyError, setReplyError] = useState('');

  // Photo lightbox state
  const [lightboxState, setLightboxState] = useState(null);

  useEffect(() => {
    if (!isBackendMode()) return undefined;
    let isCancelled = false;

    Promise.resolve(getPageData())
      .then((nextData) => {
        if (!isCancelled) {
          setData(nextData);
        }
      })
      .catch((error) => {
        if (!isCancelled) {
          setData(getEmptyPageData());
          setToast({
            message: error?.message || 'Failed to load reviews',
            variant: 'info',
            id: Date.now(),
          });
        }
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, variant = 'info') => {
    setToast({ message, variant, id: Date.now() });
  };

  const handleComingSoon = (label) => {
    showToast(`${label} — Coming soon`, 'info');
  };

  const handleCloseSheet = () => {
    setIsSheetMinimized(true);
    setOpenMenuId(null);
    showToast('Reviews minimized');
  };

  const handleToggleAiAutoReply = async () => {
    if (isTogglingAi) return;
    const nextValue = !data?.summary?.aiAutoReplyEnabled;
    setIsTogglingAi(true);
    try {
      const updated = await toggleAiAutoReply(nextValue, data);
      setData(updated);
      showToast(
        `AI Auto-reply ${updated?.summary?.aiAutoReplyEnabled ? 'enabled' : 'paused'}`,
        updated?.summary?.aiAutoReplyEnabled ? 'success' : 'info'
      );
    } catch (error) {
      showToast(error?.message || 'Failed to update AI Auto-reply', 'info');
    } finally {
      setIsTogglingAi(false);
    }
  };

  const handleOpenReply = (review) => {
    setOpenMenuId(null);
    setReplyTarget(review);
    setReplyDraft(review?.reply?.text ?? '');
    setReplyError('');
  };

  const handleSaveReply = async (event) => {
    event.preventDefault();
    if (!replyTarget || isSavingReply) return;
    const trimmed = replyDraft.trim();
    if (trimmed.length < 5) {
      setReplyError('Reply must be at least 5 characters.');
      return;
    }

    setIsSavingReply(true);
    try {
      const updated = await replyToReview(replyTarget.id, trimmed, data);
      setData(updated);
      showToast(`Reply saved for ${replyTarget.author || 'review'}`, 'success');
      setReplyTarget(null);
    } catch (error) {
      showToast(error?.message || 'Failed to save reply', 'info');
    } finally {
      setIsSavingReply(false);
    }
  };

  const handleToggleHelpful = async (reviewId) => {
    if (pendingHelpfulIds[reviewId]) return;
    setOpenMenuId(null);
    setPendingHelpfulIds((prev) => ({ ...prev, [reviewId]: true }));
    try {
      const updated = await toggleHelpful(reviewId, data);
      setData(updated);
      if (isBackendMode()) {
        showToast('Updated helpful vote', 'success');
      }
    } catch (error) {
      showToast(error?.message || 'Failed to update helpful vote', 'info');
    } finally {
      setPendingHelpfulIds((prev) => {
        const next = { ...prev };
        delete next[reviewId];
        return next;
      });
    }
  };

  const handleFlagReview = (review) => {
    setOpenMenuId(null);
    showToast(`Flagged review by ${review?.author || 'reviewer'} — Moderation Coming soon`, 'info');
  };

  const reviewsList = data?.reviews ?? [];
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const hasActiveFilter = normalizedQuery !== '' || filterMode !== 'all';

  const filteredReviews = reviewsList
    .filter((item) => {
      const photos = item?.photos ?? [];
      if (filterMode === 'photos' && photos.length === 0) return false;
      if (filterMode === 'replied' && !item?.reply) return false;
      if (filterMode === 'unanswered' && item?.reply) return false;
      if (!normalizedQuery) return true;
      return (
        (item?.author ?? '').toLowerCase().includes(normalizedQuery) ||
        (item?.body ?? '').toLowerCase().includes(normalizedQuery) ||
        (item?.reply?.text ?? '').toLowerCase().includes(normalizedQuery)
      );
    })
    .sort((a, b) => {
      if (sortOrder === 'highest') return (b?.rating ?? 0) - (a?.rating ?? 0);
      if (sortOrder === 'lowest') return (a?.rating ?? 0) - (b?.rating ?? 0);
      return (a?.timestampOrder ?? 0) - (b?.timestampOrder ?? 0);
    });

  const header = data?.header ?? {};
  const icons = data?.icons ?? {};
  const summary = data?.summary ?? {};
  const activePhoto =
    lightboxState && lightboxState.photos?.[lightboxState.index]
      ? lightboxState.photos[lightboxState.index]
      : null;

  return (
    <main className={styles.pageRoot}>
      {/* Desktop / Tablet Website Navigation Bar (hidden on mobile <= 767px) */}
      <header className={styles.desktopNavbar}>
        <div className={styles.desktopNavbarInner}>
          <div className={styles.desktopNavLeft}>
            <button
              type="button"
              className={styles.brandBtn}
              onClick={() => handleComingSoon('Purple Business Portal')}
              aria-label="Purple Business Home"
            >
              <span className={styles.purpleSquare}>
                <img
                  src={header.purpleMarkInner}
                  alt=""
                  className={styles.purpleMarkInner}
                  width={18}
                  height={13}
                />
                <img
                  src={header.purpleMarkOuter}
                  alt=""
                  className={styles.purpleMarkOuter}
                  width={20}
                  height={16}
                />
              </span>
              <span className={styles.purpleWordmark}>
                <span>{header.brandLine1}</span>
                <span>{header.brandLine2}</span>
              </span>
            </button>

            <img
              src={header.headerDivider}
              alt=""
              className={styles.headerDivider}
              width={1}
              height={37}
            />

            <button
              type="button"
              className={styles.partnerBtn}
              onClick={() => handleComingSoon('Merchant Switcher')}
              aria-label={data?.businessName || 'Merchant'}
            >
              <span className={styles.headerLogoCrop}>
                <img src={header.kairoLogo} alt="" className={styles.headerLogoImg} />
              </span>
            </button>
          </div>

          <div className={styles.desktopNavRight}>
            <span className={styles.liveStatusPill}>
              <span className={styles.liveDot} aria-hidden="true" />
              <span>
                {summary.rating ?? 0} ★ • {summary.totalReviews ?? 0} Google Reviews
              </span>
            </span>

            <button
              type="button"
              className={styles.desktopBackBtn}
              onClick={() => handleComingSoon('Business Dashboard')}
            >
              <ArrowLeft size={16} />
              <span>Back to Dashboard</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Backdrop Layer (matches Figma Reviews 9:2 top dimmed header) */}
      <div className={styles.backdropStage} aria-hidden={isSheetMinimized ? undefined : true}>
        <div className={styles.backdropHeader}>
          <button
            type="button"
            className={styles.brandBtn}
            onClick={() => handleComingSoon('Purple Business Portal')}
            tabIndex={isSheetMinimized ? 0 : -1}
            aria-label="Purple Business Home"
          >
            <span className={styles.purpleSquare}>
              <img
                src={header.purpleMarkInner}
                alt=""
                className={styles.purpleMarkInner}
                width={18}
                height={13}
              />
              <img
                src={header.purpleMarkOuter}
                alt=""
                className={styles.purpleMarkOuter}
                width={20}
                height={16}
              />
            </span>
            <span className={styles.purpleWordmark}>
              <span>{header.brandLine1}</span>
              <span>{header.brandLine2}</span>
            </span>
          </button>

          <img
            src={header.headerDivider}
            alt=""
            className={styles.headerDivider}
            width={1}
            height={37}
          />

          <button
            type="button"
            className={styles.partnerBtn}
            onClick={() => handleComingSoon('Merchant Switcher')}
            tabIndex={isSheetMinimized ? 0 : -1}
            aria-label={data?.businessName || 'Merchant'}
          >
            <span className={styles.headerLogoCrop}>
              <img src={header.kairoLogo} alt="" className={styles.headerLogoImg} />
            </span>
          </button>
        </div>

        {!isSheetMinimized && <div className={styles.dimOverlay} onClick={handleCloseSheet} />}

        {isSheetMinimized && (
          <div className={styles.reopenContainer}>
            <button
              type="button"
              className={styles.reopenBtn}
              onClick={() => setIsSheetMinimized(false)}
            >
              <RotateCcw size={16} />
              <span>Reopen Reviews</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Content Container */}
      {!isSheetMinimized && (
        <section className={styles.sheetContainer} aria-label="Customer reviews">
          <button
            type="button"
            className={styles.floatingCloseBtn}
            onClick={handleCloseSheet}
            aria-label="Close reviews"
          >
            <img
              src={header.closeCircle}
              alt=""
              className={styles.closeCircleBg}
              width={49}
              height={49}
            />
            <span className={styles.closeXText} aria-hidden="true">
              X
            </span>
          </button>

          <div className={styles.sheetCard}>
            {/* Desktop/Tablet Page Title */}
            <div className={styles.desktopHeaderBlock}>
              <div>
                <h1 className={styles.desktopPageTitle}>{data?.pageTitle}</h1>
                <p className={styles.desktopPageSubtitle}>{data?.pageSubtitle}</p>
              </div>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={() => handleComingSoon('Request New Google Reviews')}
              >
                <span>Request Reviews</span>
              </button>
            </div>

            <div className={styles.layoutGrid}>
              {/* Desktop Left Summary Column */}
              <aside className={styles.desktopSidebar}>
                <div className={styles.summaryCard}>
                  <span className={styles.summaryEyebrow}>Rating</span>
                  <div className={styles.summaryScoreRow}>
                    <div className={styles.summaryScoreLeft}>
                      <span className={styles.summaryScoreVal}>{summary.rating ?? 0}</span>
                      <span
                        className={styles.starsRow}
                        aria-label={`${summary.rating ?? 0} stars`}
                      >
                        {[1, 2, 3, 4, 5].map((starIndex) => (
                          <img
                            key={starIndex}
                            src={icons.starIcon}
                            alt=""
                            width={11.67}
                            height={11.08}
                          />
                        ))}
                      </span>
                    </div>
                    <span className={styles.summaryDelta}>{summary.ratingDelta ?? ''}</span>
                  </div>
                  <p className={styles.summaryFootnote}>
                    Based on {summary.totalReviews ?? 0} verified Google reviews
                  </p>
                </div>

                <div className={styles.summaryCard}>
                  <span className={styles.summaryEyebrow}>Review Response Rate</span>
                  <span className={styles.summaryScoreVal}>{summary.responseRate ?? 0}%</span>
                  <div className={styles.progressTrack}>
                    <div
                      className={styles.progressFill}
                      style={{ width: `${summary.responseRate ?? 0}%` }}
                    />
                  </div>
                  <p className={styles.summaryFootnote}>
                    Avg reply time: {summary.avgReplyTime ?? ''}
                  </p>
                </div>

                <div className={styles.aiCard}>
                  <div className={styles.aiCardHeader}>
                    <div className={styles.aiSparkleBox} aria-hidden="true">
                      ✦
                    </div>
                    <div>
                      <h2 className={styles.aiTitle}>Auto-reply to Reviews</h2>
                      <p className={styles.aiDesc}>
                        AI replies to new reviews in your brand voice.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={styles.aiToggleBtn}
                    onClick={handleToggleAiAutoReply}
                    disabled={isTogglingAi}
                    aria-pressed={Boolean(summary.aiAutoReplyEnabled)}
                  >
                    <span>{summary.aiAutoReplyEnabled ? 'Enabled' : 'Paused'}</span>
                    <span
                      className={
                        summary.aiAutoReplyEnabled ? styles.aiDotOn : styles.aiDotOff
                      }
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </aside>

              {/* Right / Mobile Main Column */}
              <div className={styles.feedColumn}>
                <div className={styles.searchRow}>
                  <label className={styles.searchWrap}>
                    <Search size={18} className={styles.searchIcon} aria-hidden="true" />
                    <input
                      type="search"
                      className={styles.searchInput}
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                      placeholder={data?.searchPlaceholder}
                      aria-label={data?.searchPlaceholder}
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        className={styles.clearSearchBtn}
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </label>

                  {/* Desktop/Tablet Filter Pills & Sort */}
                  <div className={styles.desktopToolbarExtras}>
                    <div className={styles.filterPills} role="group" aria-label="Filter reviews">
                      {[
                        { id: 'all', label: `All (${reviewsList.length})` },
                        { id: 'photos', label: 'With Photos' },
                        { id: 'replied', label: 'Replied' },
                        { id: 'unanswered', label: 'Needs Reply' },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          className={`${styles.filterPill} ${
                            filterMode === tab.id ? styles.filterPillActive : ''
                          }`}
                          onClick={() => setFilterMode(tab.id)}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    <select
                      className={styles.sortSelect}
                      value={sortOrder}
                      onChange={(event) => setSortOrder(event.target.value)}
                      aria-label="Sort reviews"
                    >
                      <option value="newest">Sort: Newest</option>
                      <option value="highest">Sort: Highest Rating</option>
                      <option value="lowest">Sort: Lowest Rating</option>
                    </select>
                  </div>
                </div>

                <div className={styles.reviewsList}>
                  {filteredReviews.map((review) => (
                    <ReviewCard
                      key={review.id}
                      review={review}
                      icons={icons}
                      isMenuOpen={openMenuId === review.id}
                      isHelpfulPending={Boolean(pendingHelpfulIds[review.id])}
                      onToggleMenu={(id) =>
                        setOpenMenuId((prev) => (prev === id ? null : id))
                      }
                      onOpenReply={handleOpenReply}
                      onToggleHelpful={handleToggleHelpful}
                      onFlagReview={handleFlagReview}
                      onOpenPhoto={(photos, index) => setLightboxState({ photos, index })}
                    />
                  ))}

                  {filteredReviews.length === 0 && hasActiveFilter && (
                    <div className={styles.emptyCard}>
                      <p className={styles.emptyText}>
                        No reviews matched "{searchQuery}".
                      </p>
                      <button
                        type="button"
                        className={styles.secondaryBtn}
                        onClick={() => {
                          setSearchQuery('');
                          setFilterMode('all');
                        }}
                      >
                        Reset Filters
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Modal 1: Reply / Edit Reply */}
      <ReviewModal
        isOpen={Boolean(replyTarget)}
        title={replyTarget ? `Reply to ${replyTarget.author || 'Reviewer'}` : ''}
        onClose={() => !isSavingReply && setReplyTarget(null)}
      >
        <form onSubmit={handleSaveReply} className={styles.replyForm} noValidate>
          <label htmlFor="review-reply-textarea" className={styles.inputLabel}>
            Response Message
          </label>
          <textarea
            id="review-reply-textarea"
            className={`${styles.replyTextarea} ${replyError ? styles.inputError : ''}`}
            value={replyDraft}
            disabled={isSavingReply}
            onChange={(event) => {
              setReplyDraft(event.target.value);
              if (replyError) setReplyError('');
            }}
            placeholder="Write a warm, helpful response..."
            autoFocus
          />
          {replyError && <p className={styles.errorMsg}>{replyError}</p>}
          <div className={styles.modalActions}>
            <button
              type="button"
              className={styles.secondaryBtn}
              disabled={isSavingReply}
              onClick={() => setReplyTarget(null)}
            >
              Cancel
            </button>
            <button type="submit" className={styles.primaryBtn} disabled={isSavingReply}>
              Post Reply
            </button>
          </div>
        </form>
      </ReviewModal>

      {/* Modal 2: Customer Photo Lightbox */}
      <ReviewModal
        isOpen={Boolean(activePhoto)}
        title={activePhoto ? activePhoto.label : ''}
        onClose={() => setLightboxState(null)}
      >
        {activePhoto && (
          <div className={styles.lightboxContent}>
            <div className={styles.lightboxImageWrap}>
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className={styles.lightboxImage}
              />
            </div>
            <div className={styles.lightboxFooter}>
              <span className={styles.timeText}>{activePhoto.alt}</span>
              {lightboxState.photos.length > 1 && (
                <div className={styles.lightboxNav}>
                  <button
                    type="button"
                    className={styles.secondaryBtn}
                    onClick={() =>
                      setLightboxState((prev) => ({
                        ...prev,
                        index: (prev.index - 1 + prev.photos.length) % prev.photos.length,
                      }))
                    }
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className={styles.secondaryBtn}
                    onClick={() =>
                      setLightboxState((prev) => ({
                        ...prev,
                        index: (prev.index + 1) % prev.photos.length,
                      }))
                    }
                    aria-label="Next photo"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </ReviewModal>

      <ReviewToast toast={toast} onDismiss={() => setToast(null)} />
    </main>
  );
}
