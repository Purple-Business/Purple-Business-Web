import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarPlus,
  CheckCircle2,
  ChevronRight,
  Copy,
  Info,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import {
  addHoliday,
  copyDayToAllDays,
  deleteHoliday,
  formatSlotRange,
  getEmptyPageData,
  getPageData,
  isBackendMode,
  isValidTime24,
  toggleDayStatus,
  updateDaySchedule,
} from './data';
import styles from './Timings.module.css';

function TimingsToast({ toast, onDismiss }) {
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

function TimingsModal({ isOpen, title, onClose, children }) {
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
      aria-labelledby="timings-modal-title"
    >
      <div className={styles.modalDialog}>
        <div className={styles.modalHeader}>
          <h2 id="timings-modal-title" className={styles.modalTitle}>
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

function TogglePill({ checked, disabled, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={Boolean(checked)}
      aria-label={label}
      disabled={disabled}
      className={styles.toggleBtn}
      onClick={onChange}
    >
      <span className={`${styles.toggleTrack} ${checked ? styles.toggleTrackOn : ''}`}>
        <span className={styles.toggleThumb} />
      </span>
    </button>
  );
}

function renderTag(tag, variant) {
  if (!tag) return null;
  if (variant === 'green') return <span className={styles.tagGreen}>{tag}</span>;
  if (variant === 'purple') return <span className={styles.tagPurple}>{tag}</span>;
  if (variant === 'amber') return <span className={styles.tagAmber}>{tag}</span>;
  return <span className={styles.dayNoteText}>{tag}</span>;
}

function DayScheduleCard({ day, isPending, onToggleDay, onEditDay }) {
  const slots = day?.slots ?? [];
  const firstSlot = slots[0];
  const isSplitExpanded = Boolean(day?.isOpen && slots.length > 1);
  const rangeText = firstSlot ? formatSlotRange(firstSlot.start, firstSlot.end, ' – ') : '';

  return (
    <div className={styles.dayCard}>
      <div className={styles.dayRowMain}>
        <button
          type="button"
          className={styles.dayLabelBtn}
          onClick={() => onEditDay(day)}
          aria-label={`Edit ${day?.fullName || day?.shortLabel || 'day'} timings`}
        >
          <span className={styles.dayShortName}>{day?.shortLabel ?? ''}</span>
          <div className={styles.dayHoursGroup}>
            {!day?.isOpen ? (
              <span className={styles.dayClosedText}>Closed</span>
            ) : isSplitExpanded ? (
              renderTag(day?.tag || 'Split Shift', day?.tagVariant || 'green')
            ) : (
              <>
                <span className={styles.dayTimeText}>{rangeText}</span>
                {day?.note && <span className={styles.dayNoteText}>{day.note}</span>}
                {renderTag(day?.tag, day?.tagVariant)}
              </>
            )}
          </div>
        </button>

        <TogglePill
          checked={Boolean(day?.isOpen)}
          disabled={isPending}
          onChange={() => onToggleDay(day)}
          label={`Toggle ${day?.fullName || day?.shortLabel || 'day'} open status`}
        />
      </div>

      {isSplitExpanded && (
        <div className={styles.splitSlotsGrid}>
          {slots.map((slot, index) => (
            <button
              key={slot.id || index}
              type="button"
              className={styles.slotCardBtn}
              onClick={() => onEditDay(day)}
            >
              <span className={styles.slotLabel}>{slot.label || `Shift ${index + 1}`}</span>
              <span className={styles.slotTime}>
                {formatSlotRange(slot.start, slot.end, ' - ')}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const LINKS = {
  back: -1,
  home: '/business',
};

export default function Timings() {
  const navigate = useNavigate();
  const [data, setData] = useState(() =>
    isBackendMode() ? getEmptyPageData() : getPageData()
  );
  const [isSheetMinimized, setIsSheetMinimized] = useState(false);
  const [isWeekendExpanded, setIsWeekendExpanded] = useState(false);
  const [toast, setToast] = useState(null);

  // Async action flags
  const [pendingDayIds, setPendingDayIds] = useState({});
  const [isSavingDay, setIsSavingDay] = useState(false);
  const [isCopyingAll, setIsCopyingAll] = useState(false);
  const [isSavingHoliday, setIsSavingHoliday] = useState(false);
  const [deletingHolidayIds, setDeletingHolidayIds] = useState({});

  // Modal state: null | 'editDay' | 'settings' | 'addHoliday'
  const [activeModal, setActiveModal] = useState(null);

  // Edit day modal draft state
  const [editingDay, setEditingDay] = useState(null);
  const [draftIsOpen, setDraftIsOpen] = useState(true);
  const [draftSlots, setDraftSlots] = useState([]);
  const [dayFormError, setDayFormError] = useState('');

  // Add holiday form draft state
  const [holidayDate, setHolidayDate] = useState('');
  const [holidayTitle, setHolidayTitle] = useState('');
  const [holidayClosed, setHolidayClosed] = useState(false);
  const [holidayStart, setHolidayStart] = useState('11:00');
  const [holidayEnd, setHolidayEnd] = useState('22:00');
  const [holidayError, setHolidayError] = useState('');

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
            message: error?.message || 'Failed to load timings',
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
    if (window.history.state && window.history.state.idx > 0) {
      navigate(LINKS.back);
    } else {
      navigate(LINKS.home);
    }
  };

  const handleToggleDay = async (day) => {
    if (!day || pendingDayIds[day.id]) return;
    const nextOpen = !day.isOpen;
    setPendingDayIds((prev) => ({ ...prev, [day.id]: true }));
    try {
      const updated = await toggleDayStatus(day.id, nextOpen, data);
      setData(updated);
      showToast(
        `${day.fullName || day.shortLabel || 'Day'} marked ${nextOpen ? 'Open' : 'Closed'}`,
        'success'
      );
    } catch (error) {
      showToast(error?.message || 'Failed to update day status', 'info');
    } finally {
      setPendingDayIds((prev) => {
        const next = { ...prev };
        delete next[day.id];
        return next;
      });
    }
  };

  const openEditDayModal = (day) => {
    if (!day) return;
    setEditingDay(day);
    setDraftIsOpen(Boolean(day.isOpen));
    setDraftSlots(
      day.slots?.length > 0
        ? day.slots.map((s) => ({ ...s }))
        : [{ id: `slot-${Date.now()}`, label: 'Standard Service', start: '11:00', end: '23:00' }]
    );
    setDayFormError('');
    setActiveModal('editDay');
  };

  const handleAddDraftSlot = () => {
    if (draftSlots.length >= 3) return;
    setDraftSlots((prev) => [
      ...prev,
      {
        id: `slot-${Date.now()}`,
        label: prev.length === 1 ? 'Dinner Service' : `Shift ${prev.length + 1}`,
        start: '18:30',
        end: '23:00',
      },
    ]);
    setDayFormError('');
  };

  const handleRemoveDraftSlot = (slotIndex) => {
    if (draftSlots.length <= 1) return;
    setDraftSlots((prev) => prev.filter((_, idx) => idx !== slotIndex));
    setDayFormError('');
  };

  const handleDraftSlotChange = (slotIndex, field, value) => {
    setDraftSlots((prev) =>
      prev.map((slot, idx) => (idx === slotIndex ? { ...slot, [field]: value } : slot))
    );
    if (dayFormError) setDayFormError('');
  };

  const handleSaveDay = async (event) => {
    event.preventDefault();
    if (!editingDay || isSavingDay) return;

    if (draftIsOpen) {
      if (draftSlots.length === 0) {
        setDayFormError('Add at least one service shift when open.');
        return;
      }
      for (const slot of draftSlots) {
        if (!isValidTime24(slot.start) || !isValidTime24(slot.end)) {
          setDayFormError('Please enter valid start and end times for every shift.');
          return;
        }
        if (slot.start >= slot.end) {
          setDayFormError('End time must be later than start time.');
          return;
        }
      }
    }

    setIsSavingDay(true);
    try {
      const updated = await updateDaySchedule(editingDay.id, draftIsOpen, draftSlots, data);
      setData(updated);
      showToast(`Saved ${editingDay.fullName || editingDay.shortLabel || 'day'} schedule`, 'success');
      setActiveModal(null);
    } catch (error) {
      showToast(error?.message || 'Failed to save day schedule', 'info');
    } finally {
      setIsSavingDay(false);
    }
  };

  const handleCopyDayToAll = async (sourceDayId) => {
    if (isCopyingAll) return;
    setIsCopyingAll(true);
    try {
      const updated = await copyDayToAllDays(sourceDayId, data);
      setData(updated);
      showToast('Copied schedule to all 7 days', 'success');
      setActiveModal(null);
    } catch (error) {
      showToast(error?.message || 'Failed to copy schedule', 'info');
    } finally {
      setIsCopyingAll(false);
    }
  };

  const openHolidayModal = () => {
    setHolidayDate('');
    setHolidayTitle('');
    setHolidayClosed(false);
    setHolidayStart('11:00');
    setHolidayEnd('22:00');
    setHolidayError('');
    setActiveModal('addHoliday');
  };

  const handleSaveHoliday = async (event) => {
    event.preventDefault();
    if (isSavingHoliday) return;
    if (!holidayDate.trim()) {
      setHolidayError('Please select a date.');
      return;
    }
    if (holidayTitle.trim().length < 2) {
      setHolidayError('Please enter a holiday or event name.');
      return;
    }
    if (!holidayClosed) {
      if (!isValidTime24(holidayStart) || !isValidTime24(holidayEnd) || holidayStart >= holidayEnd) {
        setHolidayError('Please enter a valid start and end time.');
        return;
      }
    }

    setIsSavingHoliday(true);
    try {
      const updated = await addHoliday(
        {
          date: holidayDate.trim(),
          title: holidayTitle.trim(),
          isClosed: holidayClosed,
          start: holidayStart,
          end: holidayEnd,
        },
        data
      );
      setData(updated);
      showToast(`Added "${holidayTitle.trim()}"`, 'success');
      setActiveModal(null);
    } catch (error) {
      showToast(error?.message || 'Failed to add holiday', 'info');
    } finally {
      setIsSavingHoliday(false);
    }
  };

  const handleDeleteHoliday = async (holidayId) => {
    if (deletingHolidayIds[holidayId]) return;
    setDeletingHolidayIds((prev) => ({ ...prev, [holidayId]: true }));
    try {
      const updated = await deleteHoliday(holidayId, data);
      setData(updated);
      showToast('Removed special hours entry', 'success');
    } catch (error) {
      showToast(error?.message || 'Failed to remove holiday', 'info');
    } finally {
      setDeletingHolidayIds((prev) => {
        const next = { ...prev };
        delete next[holidayId];
        return next;
      });
    }
  };

  const header = data?.header ?? {};
  const days = data?.days ?? [];
  const holidays = data?.holidays ?? [];
  const weekdayDays = days.filter((d) => !d?.isWeekend);
  const weekendDays = days.filter((d) => d?.isWeekend);
  const primaryWeekend = weekendDays[0];
  const weekendRange = primaryWeekend?.slots?.[0]
    ? formatSlotRange(primaryWeekend.slots[0].start, primaryWeekend.slots[0].end, ' – ')
    : '';
  const openDaysCount = days.filter((d) => d?.isOpen).length;

  return (
    <main className={styles.pageRoot}>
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
              <span>
                {data?.isOpenNow ? 'Open Now' : 'Closed'}
                {data?.currentHoursSummary ? ` • ${data.currentHoursSummary}` : ''}
              </span>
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

      {/* Mobile Backdrop Layer (matches Figma 16:2 top: 0..270px with logo + 3D booth) */}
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

        <div className={styles.boothPreviewWrap}>
          <img
            src={header.heroBooth}
            alt="Kairo Sushi kiosk 3D display"
            className={styles.boothPreviewImg}
          />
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
              <span>Reopen Schedule</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Content Container */}
      {!isSheetMinimized && (
        <section className={styles.sheetContainer} aria-label="Standard Schedule">
          <button
            type="button"
            className={styles.floatingCloseBtn}
            onClick={handleCloseSheet}
            aria-label="Close schedule"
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
            {/* Desktop/Tablet Title & Quick Actions */}
            <div className={styles.desktopHeaderBlock}>
              <div>
                <h1 className={styles.desktopPageTitle}>{data?.pageTitle}</h1>
                <p className={styles.desktopPageSubtitle}>{data?.pageSubtitle}</p>
              </div>
              <div className={styles.desktopHeaderActions}>
                <button
                  type="button"
                  className={styles.secondaryBtn}
                  disabled={isCopyingAll || days.length === 0}
                  onClick={() => days[0] && handleCopyDayToAll(days[0].id)}
                >
                  <Copy size={15} />
                  <span>Copy Mon to All Days</span>
                </button>
                <button type="button" className={styles.primaryBtn} onClick={openHolidayModal}>
                  <CalendarPlus size={15} />
                  <span>Add Holiday Hours</span>
                </button>
              </div>
            </div>

            <div className={styles.layoutGrid}>
              {/* Desktop Left Sidebar */}
              <aside className={styles.desktopSidebar}>
                <div className={styles.sideCard}>
                  <h2 className={styles.sideCardTitle}>Weekly Coverage</h2>
                  <span className={styles.sideStatVal}>{openDaysCount} / {days.length} Days Open</span>
                  <p className={styles.scheduleSubtitle}>
                    {data?.currentHoursSummary
                      ? `Current active window: ${data.currentHoursSummary}`
                      : ''}
                  </p>
                </div>

                <div className={styles.sideCard}>
                  <div className={styles.scheduleHeader}>
                    <h2 className={styles.sideCardTitle}>Holidays &amp; Special Hours</h2>
                    <button
                      type="button"
                      className={styles.secondaryBtn}
                      onClick={openHolidayModal}
                    >
                      <Plus size={14} />
                      <span>Add</span>
                    </button>
                  </div>

                  <div className={styles.holidaysModalList}>
                    {holidays.map((hol) => (
                      <div key={hol.id} className={styles.holidayItemRow}>
                        <div className={styles.holidayMeta}>
                          <span className={styles.holidayTitle}>{hol.title}</span>
                          <span className={styles.holidaySub}>
                            {hol.date} •{' '}
                            {hol.isClosed
                              ? 'Closed'
                              : formatSlotRange(hol.start, hol.end, ' – ')}
                          </span>
                        </div>
                        <button
                          type="button"
                          className={styles.removeSlotBtn}
                          disabled={Boolean(deletingHolidayIds[hol.id])}
                          onClick={() => handleDeleteHoliday(hol.id)}
                          aria-label={`Delete ${hol.title}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Main Standard Schedule Card */}
              <div className={styles.scheduleSection}>
                <div className={styles.scheduleHeader}>
                  <div>
                    <h2 className={styles.scheduleTitle}>{data?.pageTitle}</h2>
                    <p className={styles.scheduleSubtitle}>{data?.pageSubtitle}</p>
                  </div>
                  <button
                    type="button"
                    className={styles.settingsCircleBtn}
                    onClick={() => setActiveModal('settings')}
                    aria-label="Schedule settings and holidays"
                  >
                    <span className={styles.settingsCircleInner}>
                      <SlidersHorizontal size={15} />
                    </span>
                  </button>
                </div>

                <div className={styles.daysList}>
                  {weekdayDays.map((day) => (
                    <DayScheduleCard
                      key={day.id}
                      day={day}
                      isPending={Boolean(pendingDayIds[day.id])}
                      onToggleDay={handleToggleDay}
                      onEditDay={openEditDayModal}
                    />
                  ))}

                  {weekendDays.length > 0 && (
                    <div className={styles.dayCard}>
                      <button
                        type="button"
                        className={styles.accordionBtn}
                        onClick={() => setIsWeekendExpanded((prev) => !prev)}
                        aria-expanded={isWeekendExpanded}
                      >
                        <div className={styles.dayRowLeft}>
                          <span className={styles.dayShortName}>
                            Sat-
                            <br />
                            Sun
                          </span>
                          <div className={styles.dayHoursGroup}>
                            <span className={styles.dayTimeText}>
                              {primaryWeekend?.isOpen ? weekendRange : 'Closed'}
                            </span>
                            <span className={styles.tagAmber}>Weekend</span>
                          </div>
                        </div>
                        <ChevronRight
                          size={16}
                          className={`${styles.accordionChevron} ${
                            isWeekendExpanded ? styles.accordionChevronOpen : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isWeekendExpanded && (
                        <div className={styles.weekendExpandedList}>
                          {weekendDays.map((wDay) => {
                            const wSlot = wDay.slots?.[0];
                            const wRange = wSlot
                              ? formatSlotRange(wSlot.start, wSlot.end, ' – ')
                              : '';
                            return (
                              <div key={wDay.id} className={styles.weekendSubRow}>
                                <button
                                  type="button"
                                  className={styles.dayLabelBtn}
                                  onClick={() => openEditDayModal(wDay)}
                                >
                                  <span className={styles.dayShortName}>{wDay.shortLabel}</span>
                                  <span className={styles.dayTimeText}>
                                    {wDay.isOpen ? wRange : 'Closed'}
                                  </span>
                                </button>
                                <TogglePill
                                  checked={Boolean(wDay.isOpen)}
                                  disabled={Boolean(pendingDayIds[wDay.id])}
                                  onChange={() => handleToggleDay(wDay)}
                                  label={`Toggle ${wDay.fullName || wDay.shortLabel} open status`}
                                />
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Modal 1: Edit Day Schedule & Split Shifts */}
      <TimingsModal
        isOpen={activeModal === 'editDay' && Boolean(editingDay)}
        title={editingDay ? `${editingDay.fullName || editingDay.shortLabel} Hours` : ''}
        onClose={() => !isSavingDay && setActiveModal(null)}
      >
        {editingDay && (
          <form onSubmit={handleSaveDay} className={styles.modalForm} noValidate>
            <div className={styles.switchRow}>
              <span className={styles.switchRowLabel}>
                Open on {editingDay.fullName || editingDay.shortLabel}
              </span>
              <TogglePill
                checked={draftIsOpen}
                disabled={isSavingDay}
                onChange={() => setDraftIsOpen((prev) => !prev)}
                label={`Open on ${editingDay.fullName || editingDay.shortLabel}`}
              />
            </div>

            {draftIsOpen && (
              <div className={styles.slotsEditorList}>
                {draftSlots.map((slot, index) => (
                  <div key={slot.id || index} className={styles.slotEditorBox}>
                    <div className={styles.slotEditorHeader}>
                      <input
                        type="text"
                        className={styles.textInput}
                        value={slot.label}
                        disabled={isSavingDay}
                        onChange={(e) => handleDraftSlotChange(index, 'label', e.target.value)}
                        placeholder="Shift name"
                        aria-label={`Shift ${index + 1} label`}
                      />
                      {draftSlots.length > 1 && (
                        <button
                          type="button"
                          className={styles.removeSlotBtn}
                          disabled={isSavingDay}
                          onClick={() => handleRemoveDraftSlot(index)}
                          aria-label={`Remove shift ${index + 1}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>

                    <div className={styles.timeInputsGrid}>
                      <div className={styles.fieldCol}>
                        <label
                          htmlFor={`slot-start-${index}`}
                          className={styles.inputLabel}
                        >
                          Opens
                        </label>
                        <input
                          id={`slot-start-${index}`}
                          type="time"
                          className={styles.textInput}
                          value={slot.start}
                          disabled={isSavingDay}
                          onChange={(e) => handleDraftSlotChange(index, 'start', e.target.value)}
                        />
                      </div>
                      <div className={styles.fieldCol}>
                        <label htmlFor={`slot-end-${index}`} className={styles.inputLabel}>
                          Closes
                        </label>
                        <input
                          id={`slot-end-${index}`}
                          type="time"
                          className={styles.textInput}
                          value={slot.end}
                          disabled={isSavingDay}
                          onChange={(e) => handleDraftSlotChange(index, 'end', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}

                {draftSlots.length < 3 && (
                  <button
                    type="button"
                    className={styles.addSlotBtn}
                    disabled={isSavingDay}
                    onClick={handleAddDraftSlot}
                  >
                    <Plus size={15} />
                    <span>Add Split Shift</span>
                  </button>
                )}
              </div>
            )}

            {dayFormError && <p className={styles.errorMsg}>{dayFormError}</p>}

            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.secondaryBtn}
                disabled={isSavingDay || isCopyingAll}
                onClick={() => handleCopyDayToAll(editingDay.id)}
              >
                <Copy size={14} />
                <span>Copy to All</span>
              </button>
              <button
                type="button"
                className={styles.secondaryBtn}
                disabled={isSavingDay}
                onClick={() => setActiveModal(null)}
              >
                Cancel
              </button>
              <button type="submit" className={styles.primaryBtn} disabled={isSavingDay}>
                Save Hours
              </button>
            </div>
          </form>
        )}
      </TimingsModal>

      {/* Modal 2: Schedule Settings & Holidays Manager (for Mobile & Quick Controls) */}
      <TimingsModal
        isOpen={activeModal === 'settings'}
        title="Schedule Controls & Holidays"
        onClose={() => setActiveModal(null)}
      >
        <div className={styles.modalForm}>
          <button
            type="button"
            className={styles.secondaryBtn}
            disabled={isCopyingAll || days.length === 0}
            onClick={() => days[0] && handleCopyDayToAll(days[0].id)}
          >
            <Copy size={15} />
            <span>Copy Monday Hours to All Days</span>
          </button>

          <button type="button" className={styles.primaryBtn} onClick={openHolidayModal}>
            <CalendarPlus size={15} />
            <span>Add Holiday / Special Hours</span>
          </button>

          {holidays.length > 0 && (
            <div className={styles.holidaysModalList}>
              {holidays.map((hol) => (
                <div key={hol.id} className={styles.holidayItemRow}>
                  <div className={styles.holidayMeta}>
                    <span className={styles.holidayTitle}>{hol.title}</span>
                    <span className={styles.holidaySub}>
                      {hol.date} •{' '}
                      {hol.isClosed ? 'Closed' : formatSlotRange(hol.start, hol.end, ' – ')}
                    </span>
                  </div>
                  <button
                    type="button"
                    className={styles.removeSlotBtn}
                    disabled={Boolean(deletingHolidayIds[hol.id])}
                    onClick={() => handleDeleteHoliday(hol.id)}
                    aria-label={`Delete ${hol.title}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </TimingsModal>

      {/* Modal 3: Add Holiday / Special Hours */}
      <TimingsModal
        isOpen={activeModal === 'addHoliday'}
        title="Add Holiday / Special Hours"
        onClose={() => !isSavingHoliday && setActiveModal(null)}
      >
        <form onSubmit={handleSaveHoliday} className={styles.modalForm} noValidate>
          <div className={styles.fieldCol}>
            <label htmlFor="holiday-date" className={styles.inputLabel}>
              Date
            </label>
            <input
              id="holiday-date"
              type="date"
              className={styles.textInput}
              value={holidayDate}
              disabled={isSavingHoliday}
              onChange={(e) => {
                setHolidayDate(e.target.value);
                if (holidayError) setHolidayError('');
              }}
            />
          </div>

          <div className={styles.fieldCol}>
            <label htmlFor="holiday-title" className={styles.inputLabel}>
              Holiday or Event Name
            </label>
            <input
              id="holiday-title"
              type="text"
              className={styles.textInput}
              value={holidayTitle}
              disabled={isSavingHoliday}
              onChange={(e) => {
                setHolidayTitle(e.target.value);
                if (holidayError) setHolidayError('');
              }}
              placeholder="e.g. New Year's Eve"
            />
          </div>

          <div className={styles.switchRow}>
            <span className={styles.switchRowLabel}>Closed All Day</span>
            <TogglePill
              checked={holidayClosed}
              disabled={isSavingHoliday}
              onChange={() => setHolidayClosed((prev) => !prev)}
              label="Closed all day"
            />
          </div>

          {!holidayClosed && (
            <div className={styles.timeInputsGrid}>
              <div className={styles.fieldCol}>
                <label htmlFor="holiday-start" className={styles.inputLabel}>
                  Opens
                </label>
                <input
                  id="holiday-start"
                  type="time"
                  className={styles.textInput}
                  value={holidayStart}
                  disabled={isSavingHoliday}
                  onChange={(e) => setHolidayStart(e.target.value)}
                />
              </div>
              <div className={styles.fieldCol}>
                <label htmlFor="holiday-end" className={styles.inputLabel}>
                  Closes
                </label>
                <input
                  id="holiday-end"
                  type="time"
                  className={styles.textInput}
                  value={holidayEnd}
                  disabled={isSavingHoliday}
                  onChange={(e) => setHolidayEnd(e.target.value)}
                />
              </div>
            </div>
          )}

          {holidayError && <p className={styles.errorMsg}>{holidayError}</p>}

          <div className={styles.modalActions}>
            <button
              type="button"
              className={styles.secondaryBtn}
              disabled={isSavingHoliday}
              onClick={() => setActiveModal(null)}
            >
              Cancel
            </button>
            <button type="submit" className={styles.primaryBtn} disabled={isSavingHoliday}>
              Save Holiday
            </button>
          </div>
        </form>
      </TimingsModal>

      <TimingsToast toast={toast} onDismiss={() => setToast(null)} />
    </main>
  );
}
