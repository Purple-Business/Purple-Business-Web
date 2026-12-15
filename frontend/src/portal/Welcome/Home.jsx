import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ExternalLink,
  CheckCircle,
  Sparkles,
  Star,
  Download
} from 'lucide-react';
import { useBusiness } from './context';
import { useToast } from './components/common/Toast';
import Modal from './components/common/Modal';
import Button from './components/common/Button';
import Badge from './components/common/Badge';

import WelcomeBanner from './sections/WelcomeBanner';
import HeroBanner from './sections/HeroBanner';
import SetupJourney from './sections/SetupJourney';
import GoogleProfileCard from './sections/GoogleProfileCard';
import UrlHubCard from './sections/UrlHubCard';
import ProductsCatalog from './sections/ProductsCatalog';
import MetaSuiteCard from './sections/MetaSuiteCard';
import IntegrationsHub from './sections/IntegrationsHub';
import SearchConsoleCard from './sections/SearchConsoleCard';
import LegalSection from './sections/LegalSection';

import googleIcon from './assets/images/google-icon.png';
import storefrontBanner from './assets/images/storefront-banner.png';
import qrCodeImg from './assets/images/qr-code.png';

import styles from './Home.module.css';

const LINKS = {
  brand: '/business/brand',
};

export default function Home() {
  const navigate = useNavigate();
  const {
    data,
    loading,
    pendingActions,
    activeModal,
    setActiveModal,
    modalData,
    updateProfile,
    updateOptimizationScore,
    toggleProductStatus,
    replyToReview,
    updateLegal,
    syncPos
  } = useBusiness();
  const { showToast } = useToast();

  const [reviewFilter, setReviewFilter] = useState('all');
  const [replyInputText, setReplyInputText] = useState('');
  const profile = data ?? {};
  const reviews = profile.reviews ?? {};
  const legal = profile.legal ?? {};
  const products = profile.products ?? [];
  const businessName = profile.businessName ?? '';
  const brandId = profile.brandId ?? '';
  const fullUrl = profile.fullUrl ?? '';
  const tagline = profile.tagline ?? '';
  const address = profile.address ?? '';
  const optimizationScore = profile.profileOptimizationScore ?? 0;
  const reviewRating = reviews.rating ?? 0;
  const totalReviews = reviews.totalReviews ?? 0;

  if (loading && !data) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner} />
        <p>Connecting to Purple Business Cloud...</p>
      </div>
    );
  }

  return (
    <div className={styles.pageContainer}>
      {/* 1. Official Enterprise Welcome Banner for Desktop Web Application */}
      <WelcomeBanner />

      {/* 2. Responsive Main Operational Grid */}
      <div className={styles.mainGrid}>
        {/* ===================== LEFT / PRIMARY COLUMN ===================== */}
        <div className={styles.primaryColumn}>
          <HeroBanner onClick={() => navigate(LINKS.brand)} />
          <SetupJourney />
          <GoogleProfileCard />
          <ProductsCatalog />
        </div>

        {/* ===================== RIGHT / SECONDARY COLUMN ===================== */}
        <div className={styles.secondaryColumn}>
          <UrlHubCard />
          <MetaSuiteCard />
          <IntegrationsHub />
          <SearchConsoleCard />
          <LegalSection />
        </div>
      </div>

      {/* ===================== MODALS FOR INTERACTION ===================== */}

      {/* 1. Setup Wizard Modal */}
      <Modal
        isOpen={activeModal === 'setup'}
        onClose={() => setActiveModal(null)}
        title="Business Setup Journey (Step 3 of 5)"
      >
        <div className={styles.modalContent}>
          <p className={styles.modalSubtitle}>
            Complete your setup to unlock AI-assisted review generation and omnichannel marketing.
          </p>
          <div className={styles.setupStepsList}>
            <div className={styles.setupStepItem}>
              <CheckCircle size={18} color="#10b981" />
              <div>
                <strong>Step 1: Basic Business Profile</strong>
                <p>Location, category, and operating hours linked.</p>
              </div>
            </div>
            <div className={styles.setupStepItem}>
              <CheckCircle size={18} color="#10b981" />
              <div>
                <strong>Step 2: Google &amp; Meta Workspace Sync</strong>
                <p>Active accounts synchronized with verified credentials.</p>
              </div>
            </div>
            <div className={styles.setupStepActive}>
              <Sparkles size={18} color="#5d38ff" />
              <div>
                <strong>Step 3: Online Menu &amp; Catalog Showcase</strong>
                <p>Verify menu items, prices, and allergen details.</p>
              </div>
            </div>
          </div>
          <div className={styles.modalFooterActions}>
            <Button
              variant="primary"
              fullWidth
              onClick={async () => {
                const updated = await updateOptimizationScore(Math.min(100, optimizationScore + 15));
                if (updated) {
                  showToast('Setup Step 3 completed! Optimization score increased by 15%.', 'success');
                  setActiveModal(null);
                }
              }}
              disabled={pendingActions.updateOptimizationScore}
            >
              Mark Step 3 Complete &amp; Continue
            </Button>
          </div>
        </div>
      </Modal>

      {/* 2. Hours and Schedule Modal */}
      <Modal
        isOpen={activeModal === 'hours'}
        onClose={() => setActiveModal(null)}
        title="Operating Hours & Schedule"
      >
        <div className={styles.modalContent}>
          <p className={styles.modalSubtitle}>Kairo Sushi · Food Court, GSM Mall, Hyderabad</p>
          <div className={styles.hoursTable}>
            {[
              { day: 'Monday', time: '11:00 AM – 10:30 PM', status: 'Open' },
              { day: 'Tuesday', time: '11:00 AM – 10:30 PM', status: 'Open' },
              { day: 'Wednesday', time: '11:00 AM – 10:30 PM', status: 'Open' },
              { day: 'Thursday', time: '11:00 AM – 10:30 PM', status: 'Open' },
              { day: 'Friday', time: '11:00 AM – 11:00 PM', status: 'Open' },
              { day: 'Saturday', time: '11:00 AM – 11:00 PM', status: 'Open' },
              { day: 'Sunday', time: '11:00 AM – 11:00 PM', status: 'Open' }
            ].map((schedule) => (
              <div key={schedule.day} className={styles.hoursRow}>
                <span className={styles.dayCol}>{schedule.day}</span>
                <span className={styles.timeCol}>{schedule.time}</span>
                <span className={styles.statusCol}>{schedule.status}</span>
              </div>
            ))}
          </div>
          <Button
            variant="primary"
            fullWidth
            onClick={() => {
              showToast('Operating schedule synchronized with Google Business Profile', 'success');
              setActiveModal(null);
            }}
          >
            Update Google Schedule
          </Button>
        </div>
      </Modal>

      {/* 3. Optimize Google Profile Modal */}
      <Modal
        isOpen={activeModal === 'optimize'}
        onClose={() => setActiveModal(null)}
        title="Google Profile Optimization Checklist"
      >
        <div className={styles.modalContent}>
          <div className={styles.optModalScoreHeader}>
            <div className={styles.optBigScore}>{optimizationScore}%</div>
            <div>
              <p className={styles.optScoreText}>Current Profile Strength: Needs Attention</p>
              <p className={styles.optScoreHelp}>Complete these high-impact tasks to reach 100%.</p>
            </div>
          </div>

          <div className={styles.checklist}>
            {[
              { id: 'photos', label: 'Add 5+ high-res food & kitchen photos', impact: '+25%' },
              { id: 'description', label: 'Write 250-word rich description with Kondapur keywords', impact: '+20%' },
              { id: 'phone', label: 'Verify WhatsApp hotline for customer inquiries', impact: '+15%' },
              { id: 'attributes', label: 'Enable attributes: Dine-in, Takeaway, Wheelchair accessible', impact: '+19%' }
            ].map((task) => (
              <div key={task.id} className={styles.checkItem}>
                <input
                  type="checkbox"
                  id={task.id}
                  className={styles.taskCheckbox}
                  onChange={async (e) => {
                    const delta = e.target.checked ? 19 : -19;
                    const nextScore = Math.max(21, Math.min(100, optimizationScore + delta));
                    const updated = await updateOptimizationScore(nextScore);
                    if (updated) showToast(`Optimization score updated: ${nextScore}%`, 'success');
                  }}
                  disabled={pendingActions.updateOptimizationScore}
                />
                <label htmlFor={task.id} className={styles.checkLabel}>
                  <span>{task.label}</span>
                  <span className={styles.impactBadge}>{task.impact}</span>
                </label>
              </div>
            ))}
          </div>

          <Button
            variant="primary"
            fullWidth
            onClick={() => {
              showToast('Google profile optimization saved!', 'success');
              setActiveModal(null);
            }}
          >
            Save Optimization Updates
          </Button>
        </div>
      </Modal>

      {/* 4. Reviews Modal */}
      <Modal
        isOpen={activeModal === 'reviews'}
        onClose={() => setActiveModal(null)}
        title="Customer Reviews (47)"
        maxWidth="600px"
      >
        <div className={styles.modalContent}>
          <div className={styles.reviewsModalFilterRow}>
            <div className={styles.filterBtns}>
              {['all', '5star', 'unanswered'].map((f) => (
                <button
                  key={f}
                  className={`${styles.filterBtn} ${reviewFilter === f ? styles.activeFilter : ''}`}
                  onClick={() => setReviewFilter(f)}
                >
                  {f === 'all' ? 'All (47)' : f === '5star' ? '5 Stars (42)' : 'Unanswered (4)'}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.reviewsModalList}>
            {[
              {
                id: 1,
                author: 'Ananya Sharma',
                stars: 5,
                date: 'Yesterday',
                text: 'Best sushi experience in Kondapur! Crunchy Tempura Maki was crispy and so fresh. Staff was very polite.',
                reply: 'Thank you Ananya! Delighted to know you loved our Crunchy Tempura Maki!'
              },
              {
                id: 2,
                author: 'Vikram Reddy',
                stars: 5,
                date: '3 days ago',
                text: 'Top notch packaging and generous portions. The Spicy Salmon Roll has the perfect kick.',
                reply: null
              },
              {
                id: 3,
                author: 'Pooja K.',
                stars: 4,
                date: '1 week ago',
                text: 'Great food, but seating in the food court gets crowded on weekends. Loved the Salmon Bento box.',
                reply: null
              }
            ].map((rev) => (
              <div key={rev.id} className={styles.modalReviewCard}>
                <div className={styles.modalReviewHeader}>
                  <strong>{rev.author}</strong>
                  <div className={styles.starsWrapper}>
                    {Array.from({ length: rev.stars }).map((_, i) => (
                      <Star key={i} size={11} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                  <span className={styles.modalReviewDate}>{rev.date}</span>
                </div>
                <p className={styles.modalReviewText}>{rev.text}</p>
                {rev.reply ? (
                  <div className={styles.merchantReplyBox}>
                    <p className={styles.replyAuthor}>Kairo Sushi (Owner response):</p>
                    <p className={styles.replyText}>{rev.reply}</p>
                  </div>
                ) : (
                  <div className={styles.replyComposer}>
                    <input
                      type="text"
                      placeholder="Write AI-assisted reply..."
                      className={styles.replyInput}
                      value={replyInputText}
                      onChange={(e) => setReplyInputText(e.target.value)}
                    />
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={async () => {
                        if (!replyInputText.trim()) return;
                        const updated = await replyToReview(rev.id, replyInputText);
                        if (updated) {
                          showToast('Response sent to Google Reviews!', 'success');
                          setReplyInputText('');
                        }
                      }}
                      disabled={pendingActions[`replyToReview:${rev.id}`]}
                    >
                      Reply
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* 5. Preview Page Modal */}
      <Modal
        isOpen={activeModal === 'preview'}
        onClose={() => setActiveModal(null)}
        title="Live Mobile Page Preview"
      >
        <div className={styles.modalContent}>
          <div className={styles.mobileFrameMockup}>
            <div className={styles.mobileInnerHeader}>
              <span className={styles.mobileHeaderUrl}>purplebusiness.in/{brandId}</span>
              <Badge variant="live" size="sm">LIVE</Badge>
            </div>
            <div className={styles.mobilePageContent}>
              <div className={styles.previewHeroHeader}>
                <div className={styles.previewKairoLogo}>KS</div>
                <h4>{businessName}</h4>
                <p>Authentic Japanese Sushi &amp; Bento Boxes</p>
              </div>
              <div className={styles.previewQuickLinks}>
                <button className={styles.previewLinkBtn}>📍 Directions &amp; Mall Location</button>
                <button className={styles.previewLinkBtn}>🍱 Digital Menu &amp; Daily Specials</button>
                <button className={styles.previewLinkBtn}>⭐ Leave a 5-Star Review on Google</button>
                <button className={styles.previewLinkBtn}>💬 Chat on WhatsApp</button>
              </div>
            </div>
          </div>
          <Button
            variant="secondary"
            fullWidth
            onClick={() => {
              window.open(fullUrl, '_blank');
              setActiveModal(null);
            }}
          >
            Open in New Browser Tab <ExternalLink size={14} />
          </Button>
        </div>
      </Modal>

      {/* 6. Edit Page Modal */}
      <Modal
        isOpen={activeModal === 'editPage'}
        onClose={() => setActiveModal(null)}
        title="Customize Purple Business Page"
      >
        <form
          className={styles.modalForm}
          onSubmit={async (e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const updated = await updateProfile({
              businessName: formData.get('businessName'),
              brandId: formData.get('brandId'),
              tagline: formData.get('tagline')
            });
            if (updated) {
              showToast('Page settings updated and synced with backend!', 'success');
              setActiveModal(null);
            }
          }}
        >
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Business Display Name</label>
            <input
              type="text"
              name="businessName"
              defaultValue={businessName}
              className={styles.formInput}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Page Slug (URL)</label>
            <div className={styles.slugInputWrapper}>
              <span className={styles.slugPrefix}>purplebusiness.in/</span>
              <input
                type="text"
                name="brandId"
                defaultValue={brandId}
                className={styles.slugInput}
                required
              />
            </div>
          </div>
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Highlight Tagline</label>
            <input
              type="text"
              name="tagline"
              defaultValue={tagline}
              className={styles.formInput}
              required
            />
          </div>
          <Button type="submit" variant="primary" fullWidth disabled={pendingActions.updateProfile}>
            Save Changes to Backend
          </Button>
        </form>
      </Modal>

      {/* 7. Download Standee Modal */}
      <Modal
        isOpen={activeModal === 'standee'}
        onClose={() => setActiveModal(null)}
        title="Download QR Standee"
      >
        <div className={styles.modalContent}>
          <div className={styles.standeePreviewCard}>
            <div className={styles.standeeHeader}>
              <p className={styles.standeeKairoTitle}>{businessName.toUpperCase()}</p>
              <p className={styles.standeeSub}>Scan with any camera app</p>
            </div>
            <img src={qrCodeImg} alt="QR Code" className={styles.standeeQrImg} />
            <p className={styles.standeeCallout}>
              ★★★★★<br />
              <strong>Leave us a 5-Star Review</strong>
            </p>
          </div>
          <div className={styles.modalFooterActions}>
            <Button
              variant="primary"
              fullWidth
              icon={<Download size={16} />}
              onClick={() => {
                showToast('Standee print PDF downloaded successfully!', 'success');
                setActiveModal(null);
              }}
            >
              Download Printable PDF (A5 / Table Tent)
            </Button>
          </div>
        </div>
      </Modal>

      {/* 8. Menu Catalog Modal */}
      <Modal
        isOpen={activeModal === 'menu'}
        onClose={() => setActiveModal(null)}
        title="Menu Catalog Management"
        maxWidth="650px"
      >
        <div className={styles.modalContent}>
          <p className={styles.modalSubtitle}>
            Manage availability and pricing across Google, WhatsApp, and your Purple Page.
          </p>
          <div className={styles.menuItemsList}>
            {products.map((item) => (
              <div key={item.id} className={styles.menuManageRow}>
                <img src={item.image} alt={item.name} className={styles.menuThumb} />
                <div className={styles.menuManageInfo}>
                  <strong>{item.name}</strong>
                  <span className={styles.menuCat}>{item.category}</span>
                </div>
                <span className={styles.menuManagePrice}>{item.formattedPrice}</span>
                <Button
                  variant={item.status === 'paused' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={async () => {
                    const updated = await toggleProductStatus(item.id);
                    if (updated) {
                      showToast(
                        `${item.name} is now ${item.status === 'paused' ? 'Available' : 'Paused / 86-ed'}`,
                        'success'
                      );
                    }
                  }}
                  disabled={pendingActions[`toggleProductStatus:${item.id}`]}
                >
                  {item.status === 'paused' ? 'Resume Item' : 'Pause / 86'}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* 9. Meta Switch Modal */}
      <Modal
        isOpen={activeModal === 'metaSwitch'}
        onClose={() => setActiveModal(null)}
        title="Switch Meta Workspace"
      >
        <div className={styles.modalContent}>
          <div className={styles.accountChoiceList}>
            <div className={`${styles.accountChoiceItem} ${styles.selectedAccount}`}>
              <div>
                <strong>Kairo Sushi Hospitality (Primary)</strong>
                <p>@kairosushihyd + Kairo Sushi GSM Mall</p>
              </div>
              <CheckCircle size={18} color="#10b981" />
            </div>
            <div className={styles.accountChoiceItem}>
              <div>
                <strong>Kairo Express Cloud Kitchen</strong>
                <p>@kairoexpress (Delivery Only)</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  showToast('Switched to Kairo Express workspace', 'success');
                  setActiveModal(null);
                }}
              >
                Select
              </Button>
            </div>
          </div>
        </div>
      </Modal>

      {/* 10. POS Stats Modal */}
      <Modal
        isOpen={activeModal === 'posStats'}
        onClose={() => setActiveModal(null)}
        title="POS & Billing Live Telemetry"
      >
        <div className={styles.modalContent}>
          <div className={styles.posMetricsGrid}>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Today's Orders</span>
              <strong className={styles.metricVal}>68</strong>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Gross Sales</span>
              <strong className={styles.metricVal}>₹27,840</strong>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Average Ticket</span>
              <strong className={styles.metricVal}>₹409</strong>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Sync Status</span>
              <strong className={styles.metricValGreen}>Real-time (Petpooja)</strong>
            </div>
          </div>
          <Button
            variant="secondary"
            fullWidth
            onClick={async () => {
              const updated = await syncPos();
              if (updated) {
                showToast('POS data refreshed with latest counter register', 'success');
                setActiveModal(null);
              }
            }}
            disabled={pendingActions.syncPos}
          >
            Force Sync POS Records
          </Button>
        </div>
      </Modal>

      {/* 11. Generic Integration Modal */}
      <Modal
        isOpen={activeModal === 'integration'}
        onClose={() => setActiveModal(null)}
        title={modalData?.title || 'Connect Integration'}
      >
        <div className={styles.modalContent}>
          <p className={styles.modalSubtitle}>{modalData?.desc}</p>
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>API Key or Secret Token</label>
            <input
              type="text"
              placeholder="e.g. sk_live_kairo_..."
              className={styles.formInput}
            />
          </div>
          <Button
            variant="primary"
            fullWidth
            onClick={() => {
              showToast(`${modalData?.title} connected successfully!`, 'success');
              setActiveModal(null);
            }}
          >
            Authorize &amp; Link
          </Button>
        </div>
      </Modal>

      {/* 12. Legal Edit Modal */}
      <Modal
        isOpen={activeModal === 'legal'}
        onClose={() => setActiveModal(null)}
        title="Edit Legal & Registration Details"
      >
        <form
          className={styles.modalForm}
          onSubmit={async (e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const updated = await updateLegal({
              entity: formData.get('entity'),
              fssaiLicense: formData.get('fssaiLicense'),
              gstin: formData.get('gstin')
            });
            if (updated) {
              showToast('Legal records updated successfully!', 'success');
              setActiveModal(null);
            }
          }}
        >
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Legal Entity Name</label>
            <input
              type="text"
              name="entity"
              defaultValue={legal.entity ?? ''}
              className={styles.formInput}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>FSSAI License Number</label>
            <input
              type="text"
              name="fssaiLicense"
              defaultValue={legal.fssaiLicense ?? ''}
              className={styles.formInput}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>GSTIN Registration</label>
            <input
              type="text"
              name="gstin"
              defaultValue={legal.gstin ?? ''}
              className={styles.formInput}
              required
            />
          </div>
          <Button type="submit" variant="primary" fullWidth disabled={pendingActions.updateLegal}>
            Save Legal Credentials
          </Button>
        </form>
      </Modal>

      {/* 13. Lightbox Modal */}
      <Modal
        isOpen={activeModal === 'storefrontLightbox'}
        onClose={() => setActiveModal(null)}
        title="Storefront & Counter View"
        maxWidth="700px"
      >
        <div className={styles.lightboxContainer}>
          <img
            src={storefrontBanner}
            alt="Full storefront view"
            className={styles.fullStorefrontImg}
          />
        </div>
      </Modal>

      {/* 14. Google Preview Modal */}
      <Modal
        isOpen={activeModal === 'googlePreview'}
        onClose={() => setActiveModal(null)}
        title="Google Business Profile View"
      >
        <div className={styles.modalContent}>
          <div className={styles.googleSearchMockup}>
            <div className={styles.googleGRow}>
              <img src={googleIcon} alt="Google" width="24" height="24" />
              <strong>{businessName} - Japanese Restaurant</strong>
            </div>
            <p className={styles.mockAddress}>{address}</p>
            <div className={styles.mockBadgesRow}>
              <span className={styles.mockStars}>{reviewRating} ★★★★★ ({totalReviews})</span>
              <span>· ₹200–400</span>
              <span className={styles.mockOpen}>Open now</span>
            </div>
            <p className={styles.mockHours}>Closes 10:30 PM · Phone: +91 98490 12345</p>
          </div>
          <Button
            variant="secondary"
            fullWidth
            onClick={() => {
              showToast('Redirecting to Google Maps Knowledge Panel...', 'info');
              setActiveModal(null);
            }}
          >
            Open on Google Maps <ExternalLink size={14} />
          </Button>
        </div>
      </Modal>
    </div>
  );
}
