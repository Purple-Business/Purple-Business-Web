import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FilePlus2,
  ImageOff,
  Info,
  MoreVertical,
  Pencil,
  RefreshCw,
  RotateCcw,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  deletePhoto,
  getEmptyPageData,
  getPageData,
  isBackendMode,
  renamePhoto,
  reorderPhotos,
  setCoverPhoto,
  uploadPhoto,
  validateUploadFile,
} from './data';
import styles from './Photos.module.css';

function PhotosToast({ toast, onDismiss }) {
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

function PhotosModal({ isOpen, title, onClose, children }) {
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
      aria-labelledby="photos-modal-title"
    >
      <div className={styles.modalDialog}>
        <div className={styles.modalHeader}>
          <h2 id="photos-modal-title" className={styles.modalTitle}>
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

function SafePhotoImage({ src, alt, className, lazy = true }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div className={styles.brokenPlaceholder} role="img" aria-label={alt || 'Photo unavailable'}>
        <ImageOff size={24} aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || 'Store media photo'}
      loading={lazy ? 'lazy' : undefined}
      className={className}
      onError={() => setHasError(true)}
    />
  );
}

function PhotoGridCard({
  photo,
  index,
  totalCount,
  isSelected,
  isMenuOpen,
  isCoverPending,
  isReordering,
  onOpenLightbox,
  onToggleMenu,
  onSetCover,
  onOpenRename,
  onToggleSelect,
  onMove,
  onRequestDelete,
}) {
  return (
    <article className={`${styles.photoCard} ${isSelected ? styles.photoCardSelected : ''}`}>
      <div className={styles.photoThumbBox}>
        <button
          type="button"
          className={styles.photoThumbTrigger}
          onClick={() => onOpenLightbox(photo.id)}
          aria-label={`Open ${photo.caption || 'photo'} in viewer`}
        >
          <SafePhotoImage
            src={photo.thumbnailUrl || photo.url}
            alt={photo.caption || photo.category || 'Store photo'}
            className={styles.photoImg}
          />
        </button>

        {photo.category && <span className={styles.categoryPill}>{photo.category}</span>}
        {photo.isCover && <span className={styles.coverPill}>Cover</span>}

        <button
          type="button"
          className={styles.cardMenuBtn}
          onClick={() => onToggleMenu(photo.id)}
          aria-label={`Options for ${photo.caption || 'photo'}`}
          aria-expanded={isMenuOpen}
        >
          <span className={styles.cardMenuCircle}>
            <MoreVertical size={15} />
          </span>
        </button>

        {isMenuOpen && (
          <div className={styles.dropdownMenu} role="menu">
            <button
              type="button"
              className={styles.dropdownItem}
              onClick={() => onOpenLightbox(photo.id)}
              role="menuitem"
            >
              <Camera size={14} />
              <span>View Photo</span>
            </button>
            <button
              type="button"
              className={styles.dropdownItem}
              disabled={photo.isCover || isCoverPending}
              onClick={() => onSetCover(photo)}
              role="menuitem"
            >
              <Star size={14} />
              <span>{photo.isCover ? 'Current Cover' : 'Set as Cover'}</span>
            </button>
            <button
              type="button"
              className={styles.dropdownItem}
              onClick={() => onOpenRename(photo)}
              role="menuitem"
            >
              <Pencil size={14} />
              <span>Rename Caption</span>
            </button>
            {index > 0 && (
              <button
                type="button"
                className={styles.dropdownItem}
                disabled={isReordering}
                onClick={() => onMove(photo.id, -1)}
                role="menuitem"
              >
                <ArrowLeft size={14} />
                <span>Move Earlier</span>
              </button>
            )}
            {index < totalCount - 1 && (
              <button
                type="button"
                className={styles.dropdownItem}
                disabled={isReordering}
                onClick={() => onMove(photo.id, 1)}
                role="menuitem"
              >
                <ArrowRight size={14} />
                <span>Move Later</span>
              </button>
            )}
            <button
              type="button"
              className={styles.dropdownItem}
              onClick={() => onToggleSelect(photo.id)}
              role="menuitem"
            >
              <CheckCircle2 size={14} />
              <span>{isSelected ? 'Deselect' : 'Select'}</span>
            </button>
            <button
              type="button"
              className={`${styles.dropdownItem} ${styles.dropdownDanger}`}
              onClick={() => onRequestDelete(photo)}
              role="menuitem"
            >
              <Trash2 size={14} />
              <span>Delete</span>
            </button>
          </div>
        )}
      </div>

      <div className={styles.photoMeta}>
        <h3 className={styles.photoCaption}>{photo.caption}</h3>
        <div className={styles.photoStatsRow}>
          <span className={styles.viewsText}>{photo.viewsLabel}</span>
          {photo.isVerified && (
            <BadgeCheck size={15} className={styles.verifiedIcon} aria-label="Verified" />
          )}
        </div>
      </div>
    </article>
  );
}

export default function Photos() {
  const [data, setData] = useState(() =>
    isBackendMode() ? getEmptyPageData() : getPageData()
  );
  const [isSheetMinimized, setIsSheetMinimized] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('default');
  const [selectedIds, setSelectedIds] = useState([]);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [toast, setToast] = useState(null);

  // Async loading flags
  const [isUploading, setIsUploading] = useState(false);
  const [isRenaming, setIsRenaming] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isReordering, setIsReordering] = useState(false);
  const [pendingCoverIds, setPendingCoverIds] = useState({});

  // Upload preview modal state
  const [uploadDraft, setUploadDraft] = useState(null);
  const [uploadError, setUploadError] = useState('');

  // Rename modal state
  const [renameTarget, setRenameTarget] = useState(null);
  const [renameInput, setRenameInput] = useState('');
  const [renameError, setRenameError] = useState('');

  // Delete confirmation modal state
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Lightbox viewer state
  const [lightboxId, setLightboxId] = useState(null);

  // Live camera capture modal state
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [cameraFacingMode, setCameraFacingMode] = useState('environment');
  const [cameraError, setCameraError] = useState('');
  const [isCameraReady, setIsCameraReady] = useState(false);

  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    if (!isBackendMode()) return undefined;
    let isCancelled = false;

    Promise.resolve(getPageData())
      .then((nextData) => {
        if (!isCancelled) setData(nextData);
      })
      .catch((error) => {
        if (!isCancelled) {
          setData(getEmptyPageData());
          setToast({
            message: error?.message || 'Failed to load photos',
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

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraReady(false);
  };

  useEffect(() => {
    if (!isCameraOpen) {
      stopCameraStream();
      return undefined;
    }

    let isCancelled = false;
    setCameraError('');
    setIsCameraReady(false);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError('Camera access is not available in this browser or context.');
      return undefined;
    }

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: { ideal: cameraFacingMode } }, audio: false })
      .then((stream) => {
        if (isCancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play?.().catch(() => {});
        }
        setIsCameraReady(true);
      })
      .catch((err) => {
        if (!isCancelled) {
          setCameraError(
            err?.name === 'NotAllowedError'
              ? 'Camera permission was denied. Please allow camera access and retry.'
              : 'Could not start device camera.'
          );
        }
      });

    return () => {
      isCancelled = true;
      stopCameraStream();
    };
  }, [isCameraOpen, cameraFacingMode]);

  const handleCapturePhoto = () => {
    const video = videoRef.current;
    if (!video || !isCameraReady || !video.videoWidth || !video.videoHeight) {
      showToast('Camera is still initializing', 'info');
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      showToast('Could not capture photo', 'info');
      return;
    }

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          showToast('Could not capture photo', 'info');
          return;
        }
        const fileName = `camera-photo-${Date.now()}.jpg`;
        const file = new File([blob], fileName, { type: 'image/jpeg' });
        const validationError = validateUploadFile(file);
        if (validationError) {
          showToast(validationError, 'info');
          return;
        }

        const defaultCategory = data?.categories?.[0] || 'Storefront';
        setIsCameraOpen(false);
        setUploadDraft({
          file,
          previewUrl: URL.createObjectURL(file),
          caption: 'Store Camera Photo',
          category: defaultCategory,
        });
        setUploadError('');
      },
      'image/jpeg',
      0.92
    );
  };

  const showToast = (message, variant = 'info') => {
    setToast({ message, variant, id: Date.now() });
  };

  const handleComingSoon = (label) => {
    showToast(`${label} — Coming soon`, 'info');
  };

  const handleFilePicked = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const validationError = validateUploadFile(file);
    if (validationError) {
      showToast(validationError, 'info');
      return;
    }

    const baseName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
    const defaultCategory = data?.categories?.[0] || 'Storefront';
    setUploadDraft({
      file,
      previewUrl: URL.createObjectURL(file),
      caption: baseName,
      category: defaultCategory,
    });
    setUploadError('');
  };

  const closeUploadModal = () => {
    if (isUploading) return;
    if (uploadDraft?.previewUrl) {
      URL.revokeObjectURL(uploadDraft.previewUrl);
    }
    setUploadDraft(null);
    setUploadError('');
  };

  const handleSubmitUpload = async (event) => {
    event.preventDefault();
    if (!uploadDraft || isUploading) return;
    const trimmedCaption = uploadDraft.caption.trim();
    if (trimmedCaption.length < 2) {
      setUploadError('Please enter a caption (at least 2 characters).');
      return;
    }

    setIsUploading(true);
    try {
      const updated = await uploadPhoto(
        {
          file: uploadDraft.file,
          caption: trimmedCaption,
          category: uploadDraft.category,
        },
        data
      );
      setData(updated);
      showToast(`Uploaded "${trimmedCaption}"`, 'success');
      if (uploadDraft.previewUrl && isBackendMode()) {
        URL.revokeObjectURL(uploadDraft.previewUrl);
      }
      setUploadDraft(null);
    } catch (error) {
      showToast(error?.message || 'Upload failed', 'info');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSetCover = async (photo) => {
    if (!photo || pendingCoverIds[photo.id]) return;
    setOpenMenuId(null);
    setPendingCoverIds((prev) => ({ ...prev, [photo.id]: true }));
    try {
      const updated = await setCoverPhoto(photo.id, data);
      setData(updated);
      showToast(`Set "${photo.caption || 'photo'}" as cover`, 'success');
    } catch (error) {
      showToast(error?.message || 'Failed to set cover photo', 'info');
    } finally {
      setPendingCoverIds((prev) => {
        const next = { ...prev };
        delete next[photo.id];
        return next;
      });
    }
  };

  const handleOpenRename = (photo) => {
    setOpenMenuId(null);
    setRenameTarget(photo);
    setRenameInput(photo.caption || '');
    setRenameError('');
  };

  const handleSubmitRename = async (event) => {
    event.preventDefault();
    if (!renameTarget || isRenaming) return;
    const trimmed = renameInput.trim();
    if (trimmed.length < 2) {
      setRenameError('Caption must be at least 2 characters.');
      return;
    }

    setIsRenaming(true);
    try {
      const updated = await renamePhoto(renameTarget.id, trimmed, data);
      setData(updated);
      showToast(`Renamed to "${trimmed}"`, 'success');
      setRenameTarget(null);
    } catch (error) {
      showToast(error?.message || 'Failed to rename photo', 'info');
    } finally {
      setIsRenaming(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget || isDeleting) return;
    const idsToRemove = Array.isArray(deleteTarget)
      ? deleteTarget.map((p) => p.id)
      : [deleteTarget.id];

    setIsDeleting(true);
    try {
      let nextData = data;
      for (const id of idsToRemove) {
        nextData = await deletePhoto(id, nextData);
      }
      setData(nextData);
      setSelectedIds((prev) => prev.filter((id) => !idsToRemove.includes(id)));
      if (lightboxId && idsToRemove.includes(lightboxId)) {
        setLightboxId(null);
      }
      showToast(
        idsToRemove.length > 1
          ? `Deleted ${idsToRemove.length} photos`
          : 'Photo deleted',
        'success'
      );
      setDeleteTarget(null);
    } catch (error) {
      showToast(error?.message || 'Failed to delete photo', 'info');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleMovePhoto = async (photoId, direction) => {
    if (isReordering) return;
    setOpenMenuId(null);
    const list = data?.photos ?? [];
    const currentIndex = list.findIndex((p) => p.id === photoId);
    const targetIndex = currentIndex + direction;
    if (currentIndex < 0 || targetIndex < 0 || targetIndex >= list.length) return;

    const reordered = [...list];
    const [moved] = reordered.splice(currentIndex, 1);
    reordered.splice(targetIndex, 0, moved);
    const orderedIds = reordered.map((p) => p.id);

    setIsReordering(true);
    try {
      const updated = await reorderPhotos(orderedIds, data);
      setData(updated);
      showToast('Updated photo order', 'success');
    } catch (error) {
      showToast(error?.message || 'Failed to reorder photos', 'info');
    } finally {
      setIsReordering(false);
    }
  };

  const handleToggleSelect = (photoId) => {
    setOpenMenuId(null);
    setSelectedIds((prev) =>
      prev.includes(photoId) ? prev.filter((id) => id !== photoId) : [...prev, photoId]
    );
  };

  const photosList = data?.photos ?? [];
  const categories = data?.categories ?? [];
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPhotos = photosList
    .filter((photo) => {
      if (activeCategory !== 'All' && photo.category !== activeCategory) return false;
      if (!normalizedQuery) return true;
      return (
        photo.caption.toLowerCase().includes(normalizedQuery) ||
        photo.category.toLowerCase().includes(normalizedQuery)
      );
    })
    .sort((a, b) => {
      if (sortOrder === 'views') return (b.viewsCount ?? 0) - (a.viewsCount ?? 0);
      if (sortOrder === 'newest') return String(b.createdAt).localeCompare(String(a.createdAt));
      return 0;
    });

  const lightboxIndex = lightboxId
    ? filteredPhotos.findIndex((p) => p.id === lightboxId)
    : -1;
  const lightboxPhoto = lightboxIndex >= 0 ? filteredPhotos[lightboxIndex] : null;
  const header = data?.header ?? {};

  return (
    <main className={styles.pageRoot}>
      {/* Hidden native file input for Browse Files */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className={styles.hiddenInput}
        onChange={handleFilePicked}
      />

      {/* Desktop / Tablet Top Website Navbar */}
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
              <span>{photosList.length} Store Media Assets</span>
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

      {/* Mobile Backdrop Layer */}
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

        {!isSheetMinimized && (
          <div className={styles.dimOverlay} onClick={() => setIsSheetMinimized(true)} />
        )}

        {isSheetMinimized && (
          <div className={styles.reopenContainer}>
            <button
              type="button"
              className={styles.reopenBtn}
              onClick={() => setIsSheetMinimized(false)}
            >
              <RotateCcw size={16} />
              <span>Reopen Photos</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Content Container */}
      {!isSheetMinimized && (
        <section className={styles.sheetContainer} aria-label="Store Media Assets">
          <button
            type="button"
            className={styles.floatingCloseBtn}
            onClick={() => {
              setIsSheetMinimized(true);
              setOpenMenuId(null);
              showToast('Photos minimized');
            }}
            aria-label="Close photos"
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
            {/* Upload Card */}
            <div className={styles.uploadCard}>
              <div className={styles.uploadLead}>
                <div className={styles.uploadIconBadge} aria-hidden="true">
                  <Camera size={22} />
                </div>
                <div>
                  <h1 className={styles.uploadTitle}>{data?.uploadTitle}</h1>
                  <p className={styles.uploadSubtitle}>{data?.uploadSubtitle}</p>
                </div>
              </div>

              <div className={styles.uploadActions}>
                <button
                  type="button"
                  className={styles.takePhotoBtn}
                  disabled={isUploading}
                  onClick={() => setIsCameraOpen(true)}
                >
                  <Camera size={16} />
                  <span>{data?.takePhotoLabel}</span>
                </button>
                <button
                  type="button"
                  className={styles.browseFilesBtn}
                  disabled={isUploading}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <FilePlus2 size={16} />
                  <span>{data?.browseFilesLabel}</span>
                </button>
              </div>
            </div>

            {/* Desktop/Tablet Filter, Search & Bulk Toolbar */}
            <div className={styles.desktopToolbar}>
              <div className={styles.filterPills} role="group" aria-label="Photo categories">
                {['All', ...categories].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`${styles.filterPill} ${
                      activeCategory === cat ? styles.filterPillActive : ''
                    }`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className={styles.toolbarRight}>
                {selectedIds.length > 0 && (
                  <button
                    type="button"
                    className={styles.dangerBtn}
                    disabled={isDeleting}
                    onClick={() =>
                      setDeleteTarget(photosList.filter((p) => selectedIds.includes(p.id)))
                    }
                  >
                    <Trash2 size={14} />
                    <span>Delete ({selectedIds.length})</span>
                  </button>
                )}

                <label className={styles.searchWrap}>
                  <Search size={15} aria-hidden="true" />
                  <input
                    type="search"
                    className={styles.searchInput}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search photos..."
                    aria-label="Search photos"
                  />
                </label>

                <select
                  className={styles.textInput}
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  aria-label="Sort photos"
                  style={{ width: 'auto', minHeight: '38px' }}
                >
                  <option value="default">Sort: Custom Order</option>
                  <option value="views">Sort: Most Viewed</option>
                  <option value="newest">Sort: Newest</option>
                </select>
              </div>
            </div>

            <div className={styles.sectionHeadingRow}>
              <h2 className={styles.sectionTitle}>{data?.sectionTitle}</h2>
            </div>

            {/* Responsive Photo Grid (2 cols mobile, 3 tablet, 4 desktop) */}
            <div className={styles.photosGrid}>
              {filteredPhotos.map((photo, index) => (
                <PhotoGridCard
                  key={photo.id}
                  photo={photo}
                  index={index}
                  totalCount={filteredPhotos.length}
                  isSelected={selectedIds.includes(photo.id)}
                  isMenuOpen={openMenuId === photo.id}
                  isCoverPending={Boolean(pendingCoverIds[photo.id])}
                  isReordering={isReordering}
                  onOpenLightbox={(id) => {
                    setOpenMenuId(null);
                    setLightboxId(id);
                  }}
                  onToggleMenu={(id) =>
                    setOpenMenuId((prev) => (prev === id ? null : id))
                  }
                  onSetCover={handleSetCover}
                  onOpenRename={handleOpenRename}
                  onToggleSelect={handleToggleSelect}
                  onMove={handleMovePhoto}
                  onRequestDelete={(item) => {
                    setOpenMenuId(null);
                    setDeleteTarget(item);
                  }}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Modal 0: Live Camera Capture */}
      <PhotosModal
        isOpen={isCameraOpen}
        title="Take Photo"
        onClose={() => setIsCameraOpen(false)}
      >
        <div className={styles.modalForm}>
          <div className={styles.cameraStage}>
            {cameraError ? (
              <div className={styles.cameraFallback}>
                <Camera size={28} aria-hidden="true" />
                <span>{cameraError}</span>
                <button
                  type="button"
                  className={styles.secondaryBtn}
                  onClick={() => {
                    setIsCameraOpen(false);
                    fileInputRef.current?.click();
                  }}
                >
                  Browse Files Instead
                </button>
              </div>
            ) : (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={styles.cameraVideo}
              />
            )}
          </div>

          <div className={styles.modalActions}>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() =>
                setCameraFacingMode((prev) =>
                  prev === 'environment' ? 'user' : 'environment'
                )
              }
              disabled={Boolean(cameraError)}
            >
              <RefreshCw size={15} />
              <span>Switch Camera</span>
            </button>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => setIsCameraOpen(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className={styles.primaryBtn}
              disabled={!isCameraReady || Boolean(cameraError)}
              onClick={handleCapturePhoto}
            >
              <Camera size={15} />
              <span>Capture Photo</span>
            </button>
          </div>
        </div>
      </PhotosModal>

      {/* Modal 1: Upload Preview & Metadata */}
      <PhotosModal
        isOpen={Boolean(uploadDraft)}
        title="Upload Photo"
        onClose={closeUploadModal}
      >
        {uploadDraft && (
          <form onSubmit={handleSubmitUpload} className={styles.modalForm} noValidate>
            <div className={styles.previewFrame}>
              <SafePhotoImage
                src={uploadDraft.previewUrl}
                alt="Upload preview"
                className={styles.previewImg}
                lazy={false}
              />
            </div>

            <div className={styles.fieldCol}>
              <label htmlFor="upload-caption" className={styles.inputLabel}>
                Caption
              </label>
              <input
                id="upload-caption"
                type="text"
                className={styles.textInput}
                value={uploadDraft.caption}
                disabled={isUploading}
                onChange={(e) => {
                  setUploadDraft((prev) => ({ ...prev, caption: e.target.value }));
                  if (uploadError) setUploadError('');
                }}
                placeholder="e.g. Kairo Sushi Bento Counter"
              />
            </div>

            <div className={styles.fieldCol}>
              <label htmlFor="upload-category" className={styles.inputLabel}>
                Category
              </label>
              <select
                id="upload-category"
                className={styles.textInput}
                value={uploadDraft.category}
                disabled={isUploading}
                onChange={(e) =>
                  setUploadDraft((prev) => ({ ...prev, category: e.target.value }))
                }
              >
                {(categories.length > 0
                  ? categories
                  : ['Storefront', 'Counter', 'Hygiene', 'Packaging']
                ).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {uploadError && <p className={styles.errorMsg}>{uploadError}</p>}

            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.secondaryBtn}
                disabled={isUploading}
                onClick={closeUploadModal}
              >
                Cancel
              </button>
              <button type="submit" className={styles.primaryBtn} disabled={isUploading}>
                Upload Photo
              </button>
            </div>
          </form>
        )}
      </PhotosModal>

      {/* Modal 2: Lightbox Viewer */}
      <PhotosModal
        isOpen={Boolean(lightboxPhoto)}
        title={lightboxPhoto ? lightboxPhoto.caption || 'Store Photo' : ''}
        onClose={() => setLightboxId(null)}
      >
        {lightboxPhoto && (
          <div className={styles.modalForm}>
            <div className={styles.previewFrame}>
              <SafePhotoImage
                src={lightboxPhoto.url || lightboxPhoto.thumbnailUrl}
                alt={lightboxPhoto.caption}
                className={styles.previewImg}
                lazy={false}
              />
            </div>

            <div className={styles.lightboxMetaRow}>
              <span className={styles.viewsText}>
                {lightboxPhoto.category ? `${lightboxPhoto.category} • ` : ''}
                {lightboxPhoto.viewsLabel}
              </span>

              {filteredPhotos.length > 1 && (
                <div className={styles.lightboxNavRow}>
                  <button
                    type="button"
                    className={styles.secondaryBtn}
                    onClick={() => {
                      const prevIdx =
                        (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
                      setLightboxId(filteredPhotos[prevIdx].id);
                    }}
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className={styles.secondaryBtn}
                    onClick={() => {
                      const nextIdx = (lightboxIndex + 1) % filteredPhotos.length;
                      setLightboxId(filteredPhotos[nextIdx].id);
                    }}
                    aria-label="Next photo"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>

            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.secondaryBtn}
                disabled={lightboxPhoto.isCover || Boolean(pendingCoverIds[lightboxPhoto.id])}
                onClick={() => handleSetCover(lightboxPhoto)}
              >
                <Star size={14} />
                <span>{lightboxPhoto.isCover ? 'Cover Photo' : 'Set as Cover'}</span>
              </button>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => {
                  setLightboxId(null);
                  handleOpenRename(lightboxPhoto);
                }}
              >
                <Pencil size={14} />
                <span>Rename</span>
              </button>
              <button
                type="button"
                className={styles.dangerBtn}
                onClick={() => setDeleteTarget(lightboxPhoto)}
              >
                <Trash2 size={14} />
                <span>Delete</span>
              </button>
            </div>
          </div>
        )}
      </PhotosModal>

      {/* Modal 3: Rename Caption */}
      <PhotosModal
        isOpen={Boolean(renameTarget)}
        title="Rename Photo Caption"
        onClose={() => !isRenaming && setRenameTarget(null)}
      >
        <form onSubmit={handleSubmitRename} className={styles.modalForm} noValidate>
          <div className={styles.fieldCol}>
            <label htmlFor="rename-caption-input" className={styles.inputLabel}>
              Caption
            </label>
            <input
              id="rename-caption-input"
              type="text"
              className={styles.textInput}
              value={renameInput}
              disabled={isRenaming}
              onChange={(e) => {
                setRenameInput(e.target.value);
                if (renameError) setRenameError('');
              }}
              autoFocus
            />
          </div>
          {renameError && <p className={styles.errorMsg}>{renameError}</p>}
          <div className={styles.modalActions}>
            <button
              type="button"
              className={styles.secondaryBtn}
              disabled={isRenaming}
              onClick={() => setRenameTarget(null)}
            >
              Cancel
            </button>
            <button type="submit" className={styles.primaryBtn} disabled={isRenaming}>
              Save Caption
            </button>
          </div>
        </form>
      </PhotosModal>

      {/* Modal 4: Delete Confirmation */}
      <PhotosModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Photo"
        onClose={() => !isDeleting && setDeleteTarget(null)}
      >
        <div className={styles.modalForm}>
          <p className={styles.viewsText} style={{ margin: 0 }}>
            {Array.isArray(deleteTarget)
              ? `Delete ${deleteTarget.length} selected photos? This cannot be undone.`
              : `Delete "${deleteTarget?.caption || 'this photo'}"? This cannot be undone.`}
          </p>
          <div className={styles.modalActions}>
            <button
              type="button"
              className={styles.secondaryBtn}
              disabled={isDeleting}
              onClick={() => setDeleteTarget(null)}
            >
              Cancel
            </button>
            <button
              type="button"
              className={styles.dangerBtn}
              disabled={isDeleting}
              onClick={handleConfirmDelete}
            >
              Delete
            </button>
          </div>
        </div>
      </PhotosModal>

      <PhotosToast toast={toast} onDismiss={() => setToast(null)} />
    </main>
  );
}
