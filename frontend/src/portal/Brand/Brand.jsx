import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  Maximize2,
  Pencil,
  RotateCcw,
} from 'lucide-react';
import { getPageData } from './data';
import BrandModal from './components/BrandModal';
import BrandToast from './components/BrandToast';
import styles from './Brand.module.css';

const LINKS = {
  back: -1,
  home: '/business',
};

export default function Brand() {
  const navigate = useNavigate();
  const [brandData, setBrandData] = useState(() => getPageData());
  const [isSheetMinimized, setIsSheetMinimized] = useState(false);
  const [selectedColorId, setSelectedColorId] = useState(null);
  const [toast, setToast] = useState(null);

  // Active modal state: null | 'name' | 'logo' | 'fonts' | 'platform'
  const [activeModal, setActiveModal] = useState(null);

  // Controlled form state for editing Business Name
  const [nameInput, setNameInput] = useState('');
  const [nameError, setNameError] = useState('');

  // Logo preview backdrop mode ('light' | 'dark')
  const [logoPreviewMode, setLogoPreviewMode] = useState('light');

  // Typography live preview text
  const [fontSampleInput, setFontSampleInput] = useState('');

  // Selected platform channel + controlled URL editor
  const [activePlatform, setActivePlatform] = useState(null);
  const [platformUrlInput, setPlatformUrlInput] = useState('');
  const [platformUrlError, setPlatformUrlError] = useState('');

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, variant = 'info') => {
    setToast({ message, variant, id: Date.now() });
  };

  const handleCloseSheet = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(LINKS.back);
    } else {
      navigate(LINKS.home);
    }
  };

  const handleReopenSheet = () => {
    setIsSheetMinimized(false);
  };

  const handleComingSoon = (label) => {
    showToast(`${label} — Coming soon`, 'info');
  };

  const openNameModal = () => {
    setNameInput(brandData.businessName);
    setNameError('');
    setActiveModal('name');
  };

  const handleSaveName = (event) => {
    event.preventDefault();
    const trimmed = nameInput.trim();
    if (trimmed.length < 2) {
      setNameError('Business name must be at least 2 characters.');
      return;
    }
    setBrandData((prev) => ({ ...prev, businessName: trimmed }));
    setActiveModal(null);
    showToast(`Updated business name to "${trimmed}"`, 'success');
  };

  const handleCopyColor = async (color) => {
    setSelectedColorId(color.id);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(color.hex);
      }
    } catch {
      // Clipboard API may be unavailable in restricted contexts; toast still confirms HEX.
    }
    showToast(`Copied ${color.hex} (${color.name})`, 'success');
  };

  const handleDownloadLogo = () => {
    const link = document.createElement('a');
    link.href = brandData.logo.src;
    link.download = brandData.logo.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Downloading brand logo asset...', 'success');
  };

  const openFontsModal = () => {
    setFontSampleInput(brandData.fonts.pairings[0].sampleText);
    setActiveModal('fonts');
  };

  const openPlatformModal = (platform) => {
    setActivePlatform(platform);
    setPlatformUrlInput(platform.url);
    setPlatformUrlError('');
    setActiveModal('platform');
  };

  const handleTogglePlatformStatus = () => {
    if (!activePlatform) return;
    const nextConnected = !activePlatform.connected;
    setBrandData((prev) => ({
      ...prev,
      platforms: prev.platforms.map((item) =>
        item.id === activePlatform.id ? { ...item, connected: nextConnected } : item
      ),
    }));
    setActivePlatform((prev) => (prev ? { ...prev, connected: nextConnected } : prev));
    showToast(
      `${activePlatform.name} marked as ${nextConnected ? 'Connected' : 'Disconnected'}`,
      'success'
    );
  };

  const handleSavePlatformUrl = (event) => {
    event.preventDefault();
    if (!activePlatform) return;
    const trimmed = platformUrlInput.trim();
    if (!trimmed) {
      setPlatformUrlError('Please enter a valid link or location.');
      return;
    }
    if (activePlatform.id !== 'store' && !/^https?:\/\/.+/i.test(trimmed)) {
      setPlatformUrlError('URL must start with http:// or https://');
      return;
    }
    setBrandData((prev) => ({
      ...prev,
      platforms: prev.platforms.map((item) =>
        item.id === activePlatform.id ? { ...item, url: trimmed } : item
      ),
    }));
    setActivePlatform((prev) => (prev ? { ...prev, url: trimmed } : prev));
    setActiveModal(null);
    showToast(`Saved ${activePlatform.name} link`, 'success');
  };

  const { backdrop } = brandData;
  const connectedCount = brandData.platforms.filter((item) => item.connected).length;

  return (
    <main className={styles.pageRoot}>
      {/* Desktop / Tablet Top Navigation Bar (hidden on mobile <= 767px) */}
      <header className={styles.desktopNavbar}>
        <div className={styles.desktopNavbarInner}>
          <div className={styles.desktopNavLeft}>
            <button
              type="button"
              className={styles.backdropBrandBtn}
              onClick={() => handleComingSoon('Purple Business Portal')}
              aria-label="Purple Business Home"
            >
              <span className={styles.purpleSquare}>
                <img
                  src={backdrop.purpleMarkInner}
                  alt=""
                  className={styles.purpleMarkInner}
                  width={18}
                  height={13}
                />
                <img
                  src={backdrop.purpleMarkOuter}
                  alt=""
                  className={styles.purpleMarkOuter}
                  width={20}
                  height={16}
                />
              </span>
              <span className={styles.purpleWordmark}>
                <span>{backdrop.brandLine1}</span>
                <span>{backdrop.brandLine2}</span>
              </span>
            </button>

            <img
              src={backdrop.headerDivider}
              alt=""
              className={styles.headerDivider}
              width={1}
              height={37}
            />

            <button
              type="button"
              className={styles.backdropPartnerBtn}
              onClick={() => handleComingSoon('Merchant Switcher')}
              aria-label={brandData.businessName}
            >
              <span className={styles.headerLogoCrop}>
                <img src={brandData.logo.src} alt="" className={styles.headerLogoImg} />
              </span>
            </button>
          </div>

          <div className={styles.desktopNavRight}>
            <span className={styles.liveStatusPill}>
              <span className={styles.liveDot} aria-hidden="true" />
              <span>Official Brand Identity</span>
            </span>

            <button
              type="button"
              className={styles.desktopBackBtn}
              onClick={handleCloseSheet}
            >
              <ArrowLeft size={16} />
              <span>Back to Dashboard</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Backdrop Layer matching Figma underlying Brand header & 3D booth preview */}
      <div className={styles.backdropStage} aria-hidden={isSheetMinimized ? undefined : true}>
        <div className={styles.backdropHeader}>
          <button
            type="button"
            className={styles.backdropBrandBtn}
            onClick={() => handleComingSoon('Purple Business Portal')}
            tabIndex={isSheetMinimized ? 0 : -1}
            aria-label="Purple Business Home"
          >
            <span className={styles.purpleSquare}>
              <img
                src={backdrop.purpleMarkInner}
                alt=""
                className={styles.purpleMarkInner}
                width={18}
                height={13}
              />
              <img
                src={backdrop.purpleMarkOuter}
                alt=""
                className={styles.purpleMarkOuter}
                width={20}
                height={16}
              />
            </span>
            <span className={styles.purpleWordmark}>
              <span>{backdrop.brandLine1}</span>
              <span>{backdrop.brandLine2}</span>
            </span>
          </button>

          <img
            src={backdrop.headerDivider}
            alt=""
            className={styles.headerDivider}
            width={1}
            height={37}
          />

          <button
            type="button"
            className={styles.backdropPartnerBtn}
            onClick={() => handleComingSoon('Merchant Switcher')}
            tabIndex={isSheetMinimized ? 0 : -1}
            aria-label={brandData.businessName}
          >
            <span className={styles.headerLogoCrop}>
              <img src={brandData.logo.src} alt="" className={styles.headerLogoImg} />
            </span>
          </button>
        </div>

        <div className={styles.boothPreviewWrap}>
          <img
            src={backdrop.heroBoothImg}
            alt="Kairo Sushi kiosk 3D display"
            className={styles.boothPreviewImg}
          />
        </div>

        {!isSheetMinimized && <div className={styles.dimOverlay} onClick={handleCloseSheet} />}

        {isSheetMinimized && (
          <div className={styles.reopenContainer}>
            <button type="button" className={styles.reopenBtn} onClick={handleReopenSheet}>
              <RotateCcw size={16} />
              <span>Reopen Brand details</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Content Container (Bottom sheet on Mobile, Website Layout on Tablet & Desktop) */}
      {!isSheetMinimized && (
        <section className={styles.sheetContainer} aria-label="Brand details">
          {/* Mobile floating X button */}
          <button
            type="button"
            className={styles.floatingCloseBtn}
            onClick={handleCloseSheet}
            aria-label="Close Brand details"
          >
            <img
              src={backdrop.closeCircleImg}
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
            {/* Page Header */}
            <div className={styles.pageHeaderRow}>
              <div>
                <h1 className={styles.pageTitle}>{brandData.pageTitle}</h1>
                <p className={styles.desktopSubtitle}>{brandData.pageSubtitle}</p>
              </div>
              <div className={styles.desktopHeaderActions}>
                <button type="button" className={styles.secondaryBtn} onClick={openNameModal}>
                  <Pencil size={15} />
                  <span>Edit Name</span>
                </button>
                <button type="button" className={styles.primaryBtn} onClick={handleDownloadLogo}>
                  <Download size={15} />
                  <span>Download Logo</span>
                </button>
              </div>
            </div>

            <div className={styles.websiteColumns}>
              {/* Left Column on Desktop: Identity, Logo, Brand Colors */}
              <div className={styles.leftColumn}>
                <div className={styles.desktopSectionCard}>
                  <div className={styles.fieldGroup}>
                    <span className={styles.fieldLabel}>Business Name</span>
                    <button
                      type="button"
                      className={styles.valueActionBtn}
                      onClick={openNameModal}
                      aria-label={`Edit business name: ${brandData.businessName}`}
                    >
                      <span className={styles.fieldValue}>{brandData.businessName}</span>
                      <Pencil size={15} className={styles.subtleHintIcon} aria-hidden="true" />
                    </button>
                  </div>

                  <div className={`${styles.fieldGroup} ${styles.logoGroup}`}>
                    <div className={styles.labelWithMeta}>
                      <span className={styles.fieldLabel}>Logo</span>
                      <span className={styles.desktopMetaTag}>{brandData.logo.dimensions}</span>
                    </div>
                    <button
                      type="button"
                      className={styles.logoCard}
                      onClick={() => setActiveModal('logo')}
                      aria-label="Preview or download Kairo Sushi logo"
                    >
                      <span className={styles.cardLogoCrop}>
                        <img
                          src={brandData.logo.src}
                          alt={brandData.logo.alt}
                          className={styles.cardLogoImg}
                        />
                      </span>
                    </button>
                  </div>
                </div>

                {/* Brand Colors */}
                <div className={styles.desktopSectionCard}>
                  <div className={`${styles.fieldGroup} ${styles.colorsGroup}`}>
                    <div className={styles.labelWithMeta}>
                      <span className={styles.fieldLabel}>Brand Colors</span>
                      <span className={styles.desktopMetaTag}>Click any swatch to copy HEX</span>
                    </div>
                    <div className={styles.swatchesRow} role="group" aria-label="Brand color palette">
                      {brandData.colors.map((color) => {
                        const isSelected = selectedColorId === color.id;
                        return (
                          <button
                            key={color.id}
                            type="button"
                            className={`${styles.swatchBtn} ${
                              isSelected ? styles.swatchSelected : ''
                            }`}
                            onClick={() => handleCopyColor(color)}
                            aria-label={`Copy ${color.name} (${color.hex})`}
                            title={`${color.name} (${color.hex}) — Click to copy`}
                          >
                            <img
                              src={color.swatchImg}
                              alt={color.name}
                              width={color.isLight ? 49 : 47}
                              height={color.isLight ? 49 : 47}
                              className={styles.swatchImg}
                            />
                            <span className={styles.desktopSwatchInfo}>
                              <strong className={styles.desktopSwatchName}>{color.name}</strong>
                              <span className={styles.desktopSwatchHex}>{color.hex}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column on Desktop: Brand Fonts, Channels & Storefront Preview */}
              <div className={styles.rightColumn}>
                <div className={styles.desktopSectionCard}>
                  <div className={`${styles.fieldGroup} ${styles.fontsGroup}`}>
                    <div className={styles.labelWithMeta}>
                      <span className={styles.fieldLabel}>Brand Fonts</span>
                      <span className={styles.desktopMetaTag}>Click to test live text</span>
                    </div>
                    <button
                      type="button"
                      className={styles.valueActionBtn}
                      onClick={openFontsModal}
                      aria-label={`Preview brand fonts: ${brandData.fonts.displayLabel}`}
                    >
                      <span className={styles.fieldValue}>{brandData.fonts.displayLabel}</span>
                      <Maximize2 size={15} className={styles.subtleHintIcon} aria-hidden="true" />
                    </button>

                    {/* Desktop-only live font specimen cards */}
                    <div className={styles.desktopFontSpecimens}>
                      {brandData.fonts.pairings.map((font) => (
                        <div key={font.name} className={styles.desktopFontCard}>
                          <div className={styles.desktopFontHeader}>
                            <span className={styles.desktopFontName}>{font.name}</span>
                            <span className={styles.desktopFontRole}>{font.role}</span>
                          </div>
                          <p
                            className={styles.desktopFontSample}
                            style={{ fontFamily: `'${font.name}', sans-serif` }}
                          >
                            {font.sampleText}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Where can you find Kairo Sushi? */}
                <div className={styles.desktopSectionCard}>
                  <div className={`${styles.fieldGroup} ${styles.platformsGroup}`}>
                    <div className={styles.labelWithMeta}>
                      <span className={styles.fieldLabel}>
                        {brandData.platformsHeadingPrefix} {brandData.businessName}?
                      </span>
                      <span className={styles.desktopMetaTag}>
                        {connectedCount} of {brandData.platforms.length} active
                      </span>
                    </div>
                    <div className={styles.platformsRow} role="group" aria-label="Business channels">
                      {brandData.platforms.map((platform) => (
                        <button
                          key={platform.id}
                          type="button"
                          className={styles.platformTile}
                          onClick={() => openPlatformModal(platform)}
                          aria-label={`${platform.name} (${
                            platform.connected ? 'Connected' : 'Not connected'
                          })`}
                          title={platform.name}
                        >
                          <span className={styles.platformIconBox}>
                            <img
                              src={platform.icon}
                              alt={platform.name}
                              width={platform.width}
                              height={platform.height}
                              className={styles.platformIcon}
                            />
                          </span>
                          <span className={styles.desktopPlatformText}>
                            <span className={styles.desktopPlatformName}>{platform.name}</span>
                            <span
                              className={`${styles.desktopPlatformStatus} ${
                                platform.connected
                                  ? styles.desktopStatusOn
                                  : styles.desktopStatusOff
                              }`}
                            >
                              {platform.connected ? 'Connected' : 'Setup'}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Desktop-only Kiosk Brand Application Card */}
                <div className={styles.desktopKioskCard}>
                  <div className={styles.labelWithMeta}>
                    <span className={styles.fieldLabel}>Storefront Identity Application</span>
                    <span className={styles.desktopMetaTag}>GSM Mall Kiosk</span>
                  </div>
                  <div className={styles.desktopKioskFrame}>
                    <img
                      src={backdrop.heroBoothImg}
                      alt={`${brandData.businessName} 3D storefront kiosk`}
                      className={styles.desktopKioskImg}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Modal 1: Edit Business Name */}
      <BrandModal
        isOpen={activeModal === 'name'}
        title="Edit Business Name"
        onClose={() => setActiveModal(null)}
      >
        <form onSubmit={handleSaveName} className={styles.modalForm} noValidate>
          <label htmlFor="brand-business-name" className={styles.inputLabel}>
            Display Name
          </label>
          <input
            id="brand-business-name"
            type="text"
            className={`${styles.textInput} ${nameError ? styles.inputError : ''}`}
            value={nameInput}
            onChange={(event) => {
              setNameInput(event.target.value);
              if (nameError) setNameError('');
            }}
            placeholder="Enter business name"
            autoFocus
          />
          {nameError && <p className={styles.errorMsg}>{nameError}</p>}
          <div className={styles.modalActions}>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => setActiveModal(null)}
            >
              Cancel
            </button>
            <button type="submit" className={styles.primaryBtn}>
              Save Name
            </button>
          </div>
        </form>
      </BrandModal>

      {/* Modal 2: Logo Preview & Download */}
      <BrandModal
        isOpen={activeModal === 'logo'}
        title="Brand Logo Asset"
        onClose={() => setActiveModal(null)}
      >
        <div className={styles.logoModalContent}>
          <div
            className={`${styles.logoStage} ${
              logoPreviewMode === 'dark' ? styles.logoStageDark : styles.logoStageLight
            }`}
          >
            <span className={styles.modalLogoCrop}>
              <img
                src={brandData.logo.src}
                alt={brandData.logo.alt}
                className={styles.modalLogoImg}
              />
            </span>
          </div>

          <div className={styles.logoMetaRow}>
            <span className={styles.metaText}>{brandData.logo.dimensions}</span>
            <div className={styles.surfaceToggle} role="group" aria-label="Preview background">
              <button
                type="button"
                className={`${styles.toggleChip} ${
                  logoPreviewMode === 'light' ? styles.toggleChipActive : ''
                }`}
                onClick={() => setLogoPreviewMode('light')}
              >
                Light
              </button>
              <button
                type="button"
                className={`${styles.toggleChip} ${
                  logoPreviewMode === 'dark' ? styles.toggleChipActive : ''
                }`}
                onClick={() => setLogoPreviewMode('dark')}
              >
                Dark
              </button>
            </div>
          </div>

          <div className={styles.modalActions}>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => handleComingSoon('Upload New Logo')}
            >
              Replace Logo
            </button>
            <button type="button" className={styles.primaryBtn} onClick={handleDownloadLogo}>
              <Download size={16} />
              <span>Download PNG</span>
            </button>
          </div>
        </div>
      </BrandModal>

      {/* Modal 3: Typography Preview */}
      <BrandModal
        isOpen={activeModal === 'fonts'}
        title="Brand Typography"
        onClose={() => setActiveModal(null)}
      >
        <div className={styles.fontsModalContent}>
          <label htmlFor="font-preview-input" className={styles.inputLabel}>
            Test Live Sample Text
          </label>
          <input
            id="font-preview-input"
            type="text"
            className={styles.textInput}
            value={fontSampleInput}
            onChange={(event) => setFontSampleInput(event.target.value)}
            placeholder="Type text to preview fonts..."
          />

          <div className={styles.fontCardsList}>
            {brandData.fonts.pairings.map((font) => (
              <div key={font.name} className={styles.fontDetailCard}>
                <div className={styles.fontCardHeader}>
                  <strong className={styles.fontCardTitle}>{font.name}</strong>
                  <span className={styles.fontRoleBadge}>{font.role}</span>
                </div>
                <p
                  className={styles.fontLiveSample}
                  style={{ fontFamily: `'${font.name}', sans-serif` }}
                >
                  {fontSampleInput || font.sampleText}
                </p>
                <span className={styles.fontWeightsText}>{font.weights}</span>
              </div>
            ))}
          </div>
        </div>
      </BrandModal>

      {/* Modal 4: Platform / Channel Presence Manager */}
      <BrandModal
        isOpen={activeModal === 'platform' && Boolean(activePlatform)}
        title={activePlatform ? activePlatform.name : ''}
        onClose={() => setActiveModal(null)}
      >
        {activePlatform && (
          <form onSubmit={handleSavePlatformUrl} className={styles.modalForm} noValidate>
            <div className={styles.platformHeaderCard}>
              <div className={styles.platformPreviewBox}>
                <img
                  src={activePlatform.icon}
                  alt={activePlatform.name}
                  width={activePlatform.width}
                  height={activePlatform.height}
                />
              </div>
              <div className={styles.platformMeta}>
                <p className={styles.platformCategory}>{activePlatform.category}</p>
                <button
                  type="button"
                  className={`${styles.statusPill} ${
                    activePlatform.connected ? styles.statusConnected : styles.statusDisconnected
                  }`}
                  onClick={handleTogglePlatformStatus}
                >
                  {activePlatform.connected ? (
                    <>
                      <Check size={13} />
                      <span>Connected</span>
                    </>
                  ) : (
                    <span>Not Connected • Click to Link</span>
                  )}
                </button>
              </div>
            </div>

            <label htmlFor="platform-url-input" className={styles.inputLabel}>
              {activePlatform.id === 'store' ? 'Store Address' : 'Listing URL'}
            </label>
            <div className={styles.inputWithCopy}>
              <input
                id="platform-url-input"
                type="text"
                className={`${styles.textInput} ${platformUrlError ? styles.inputError : ''}`}
                value={platformUrlInput}
                onChange={(event) => {
                  setPlatformUrlInput(event.target.value);
                  if (platformUrlError) setPlatformUrlError('');
                }}
              />
              <button
                type="button"
                className={styles.iconActionBtn}
                onClick={async () => {
                  try {
                    await navigator.clipboard?.writeText(platformUrlInput);
                  } catch {
                    // Ignore clipboard block in restricted origins
                  }
                  showToast('Copied channel address', 'success');
                }}
                aria-label="Copy link"
              >
                <Copy size={16} />
              </button>
            </div>
            {platformUrlError && <p className={styles.errorMsg}>{platformUrlError}</p>}

            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => handleComingSoon(`Open ${activePlatform.name} Listing`)}
              >
                <ExternalLink size={15} />
                <span>Preview Listing</span>
              </button>
              <button type="submit" className={styles.primaryBtn}>
                Save Link
              </button>
            </div>
          </form>
        )}
      </BrandModal>

      <BrandToast toast={toast} onDismiss={() => setToast(null)} />
    </main>
  );
}
