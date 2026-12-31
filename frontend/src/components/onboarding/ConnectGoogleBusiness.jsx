import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  MessageSquare,
  Phone,
  Search,
  ShieldCheck,
  UserCheck,
  Video,
} from "lucide-react";

const JOURNEY_A = ["search", "manage", "account", "location", "status"];
const JOURNEY_B = ["found", "access", "request", "pending"];
const JOURNEY_C = ["create", "details", "review", "verify"];

const PREVIOUS = {
  manage: "search",
  account: "manage",
  location: "account",
  status: "location",
  found: "manage",
  access: "found",
  request: "access",
  pending: "request",
  create: "search",
  details: "create",
  review: "details",
  verify: "review",
};

const HEADINGS = {
  search: "Connect your Google Business with Purple",
  manage: "Do you manage this business",
  account: "Connect your Google Account",
  location: "Choose your business location",
  status: "Check your business status",
  found: "We found your business on Google",
  access: "Do you have access to manage this profile?",
  request: "Request ownership",
  pending: "Ownership pending",
  create: "Create profile",
  details: "Tell us about your business",
  review: "Review your business details",
  verify: "Verify your business",
};

const LISTINGS = [
  {
    id: "kairo-sushi",
    name: "Kairo Sushi",
    category: "Japanese Restaurant",
    price: "₹200–400",
    hours: "Open",
    address: "3rd Floor, Food Court, GSM Mall, KOTHAGUDA Colony, Hyderabad, 500049",
  },
  {
    id: "kairo-sushi-jubilee-hills",
    name: "Kairo Sushi – Jubilee Hills",
    category: "Sushi Restaurant",
    price: "₹200–400",
    hours: "Open",
    address: "Plot 43, Road No. 36, Jubilee Hills, Hyderabad, 500033",
  },
  {
    id: "kairo-cloud-kitchen",
    name: "Kairo Cloud Kitchen",
    category: "Delivery Restaurant",
    price: "₹200–400",
    hours: "Open",
    address: "Unit 48, Kavuri Hills, Madhapur, Hyderabad, 500081",
  },
];

const LOCATIONS = [
  {
    id: "kairo-sushi",
    name: "Kairo Sushi",
    badge: "Verified",
    tone: "green",
    address: "3rd Floor, GSM Mall, KOTHAGUDA Colony, Hyderabad 500049",
    role: "Japanese Restaurant · Owner",
  },
  {
    id: "kairo-sushi-jubilee-hills",
    name: "Kairo Sushi – Jubilee Hills",
    badge: "Pending",
    tone: "amber",
    address: "Plot 43, Road No. 36, Jubilee Hills, Hyderabad 500033",
    role: "Sushi Restaurant · Manager",
  },
  {
    id: "kairo-cloud-kitchen",
    name: "Kairo Cloud Kitchen",
    badge: "Pending",
    tone: "amber",
    address: "Unit 48, Kavuri Hills, Madhapur, Hyderabad 500081",
    role: "Delivery Restaurant · Owner",
  },
];

const STATUS_CARDS = [
  {
    name: "Kairo Sushi",
    badge: "Connected",
    tone: "green",
    verified: true,
    meta: "3rd Floor, GSM Mall, Hyderabad · Connected 8 Oct 2025",
    action: "Go to Business Dashboard",
    highlight: true,
  },
  {
    name: "Kairo Sushi – Jubilee Hills",
    badge: "Verification Required",
    tone: "amber",
    verified: false,
    meta: "Verification required. Verify your listing on Google.",
    action: "Verify on Google",
  },
  {
    name: "Kairo Cloud Kitchen",
    badge: "Verification Pending",
    tone: "purple",
    verified: false,
    meta: "Verification pending. Google is reviewing your listing.",
    action: "Refresh Status",
  },
];

const VERIFICATION_METHODS = [
  {
    id: "sms",
    title: "Text message (SMS)",
    badge: "Instant",
    Icon: MessageSquare,
    description: "Get a 6-digit code via SMS on +91 98490 54310.",
  },
  {
    id: "call",
    title: "Automated phone call",
    Icon: Phone,
    description: "Receive a 4-digit code on your business phone.",
  },
  {
    id: "video",
    title: "Mobile video recording",
    Icon: Video,
    description: "Record a quick video of your business to verify it.",
  },
];

function getProgress(screen) {
  for (const order of [JOURNEY_A, JOURNEY_B, JOURNEY_C]) {
    const index = order.indexOf(screen);
    if (index >= 0) return { step: index + 1, total: order.length };
  }
  return { step: 1, total: 1 };
}

function Badge({ children, tone = "neutral" }) {
  const tones = {
    green: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    purple: "bg-[#F1ECFF] text-[#6846E8]",
    neutral: "bg-neutral-100 text-neutral-600",
    dark: "bg-[#171717] text-white",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${tones[tone]}`}>
      {children}
    </span>
  );
}

function Radio({ selected }) {
  return (
    <span
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
        selected ? "border-[#171717]" : "border-neutral-300"
      }`}
    >
      {selected && <span className="h-2.5 w-2.5 rounded-full bg-[#171717]" />}
    </span>
  );
}

function FlowShell({ screen, heading, onBack, error, children, footer }) {
  const { step, total } = getProgress(screen);
  return (
    <main className="flex h-[100dvh] items-center justify-center overflow-hidden bg-[#F7F6FA] px-4 py-3">
      <section
        data-testid="google-connect-flow"
        data-screen={screen}
        className="flex h-full min-h-0 max-h-[760px] w-full max-w-[440px] flex-col rounded-[28px] bg-white px-6 pb-6 pt-5 shadow-[0_24px_80px_rgba(27,20,45,0.12)] sm:px-7"
      >
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="flex flex-col items-center">
            <p className="text-[11px] font-semibold text-neutral-500">
              Step {step} of {total}
            </p>
            <div className="mt-1.5 flex w-44 items-center gap-1.5" aria-hidden="true">
              {Array.from({ length: total }).map((_, index) => (
                <span
                  key={index}
                  className={`h-1 flex-1 rounded-full ${index < step ? "bg-[#171717]" : "bg-[#E7E3FA]"}`}
                />
              ))}
            </div>
          </div>
          <span className="w-9" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-center font-display text-[22px] font-bold leading-tight tracking-[-0.03em] text-[#171717]">
          {heading}
        </h1>
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto pt-4">{children}</div>
        {error && (
          <p role="alert" className="mt-2 text-xs font-semibold text-red-600">
            {error}
          </p>
        )}
        {footer && <div className="mt-4">{footer}</div>}
      </section>
    </main>
  );
}

function NavButtons({ onBack, onNext, nextLabel = "Next", nextDisabled = false, nextTestId }) {
  return (
    <div className="flex gap-3">
      <button
        type="button"
        onClick={onBack}
        className="h-12 flex-1 rounded-xl bg-[#F1F1F3] text-sm font-bold text-neutral-700 transition hover:bg-neutral-200"
      >
        Back
      </button>
      <button
        type="button"
        data-testid={nextTestId}
        onClick={onNext}
        disabled={nextDisabled}
        className="flex h-12 flex-[1.4] items-center justify-center gap-1.5 rounded-xl bg-[#171717] text-sm font-bold text-white transition hover:bg-[#333] disabled:cursor-not-allowed disabled:bg-[#DDE1DC] disabled:text-[#777D75]"
      >
        {nextLabel} <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function StackButtons({ primary, secondary }) {
  return (
    <div className="space-y-2.5">
      <button
        type="button"
        onClick={primary.onClick}
        data-testid={primary.testId}
        className="flex h-12 w-full items-center justify-center gap-1.5 rounded-xl bg-[#171717] text-sm font-bold text-white transition hover:bg-[#333]"
      >
        {primary.label}
      </button>
      <button
        type="button"
        onClick={secondary.onClick}
        data-testid={secondary.testId}
        className="flex h-12 w-full items-center justify-center gap-1.5 rounded-xl bg-[#F1F1F3] text-sm font-bold text-neutral-700 transition hover:bg-neutral-200"
      >
        {secondary.label}
      </button>
    </div>
  );
}

function OptionCard({ selected, onClick, title, badge, description, testId }) {
  return (
    <button
      type="button"
      data-testid={testId}
      onClick={onClick}
      aria-pressed={selected}
      className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3.5 text-left transition ${
        selected ? "border-[#171717] bg-[#FAFAFC]" : "border-neutral-200 bg-white hover:border-neutral-300"
      }`}
    >
      <Radio selected={selected} />
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#171717]">
          {title}
          {badge}
        </span>
        {description && (
          <span className="mt-1 block text-xs leading-relaxed text-neutral-500">{description}</span>
        )}
      </span>
    </button>
  );
}

function BusinessRow({ business }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-neutral-200 px-3.5 py-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1ECFF] text-xs font-bold text-[#6846E8]">
        {business.name.slice(0, 2).toUpperCase()}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <p className="text-sm font-bold text-[#171717]">{business.name}</p>
          <Badge tone="amber">Setup</Badge>
        </div>
        <p className="mt-0.5 text-[11px] leading-relaxed text-neutral-500">
          {business.category} · {business.address}
        </p>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, testId, optional = false, multiline = false }) {
  const shared =
    "w-full rounded-xl border border-neutral-200 px-3 text-sm outline-none focus:border-[#6846E8]";
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-bold text-neutral-700">
        {label} {optional && <span className="font-medium text-neutral-400">(optional)</span>}
      </span>
      {multiline ? (
        <textarea
          data-testid={testId}
          rows={2}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={`${shared} py-2.5`}
        />
      ) : (
        <input
          data-testid={testId}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={`${shared} h-11`}
        />
      )}
    </label>
  );
}

function ReviewRow({ label, value }) {
  return (
    <div>
      <p className="text-[10px] font-medium uppercase tracking-wide text-neutral-400">{label}</p>
      <p className="mt-0.5 text-xs font-semibold text-neutral-800">{value}</p>
    </div>
  );
}

export default function ConnectGoogleBusiness({
  businessName = "",
  initialScreen = "search",
  onBack = () => {},
  onContinue = () => {},
}) {
  const [screen, setScreen] = useState(initialScreen);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [notListed, setNotListed] = useState(false);
  const [manages, setManages] = useState("");
  const [hasAccess, setHasAccess] = useState("no");
  const [locationId, setLocationId] = useState("kairo-sushi");
  const [verification, setVerification] = useState("sms");
  const [details, setDetails] = useState({
    name: businessName || "Kairo Sushi",
    category: "Japanese Restaurant",
    type: "Storefront & Delivery (pickup)",
    address: "3rd Floor, GSM Mall, KOTHAGUDA Colony, Hyderabad, 500049",
    area: "Kondapur, Hitec City, Madhapur",
    phone: "+91 98490 54310",
    website: "https://kairo-sushi.purple.site",
  });
  const [error, setError] = useState("");

  const listing = LISTINGS.find((item) => item.id === selectedId) || LISTINGS[0];
  const filtered = LISTINGS.filter((item) =>
    `${item.name} ${item.category} ${item.address}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  const goBack = () => {
    setError("");
    const previous = PREVIOUS[screen];
    if (previous) setScreen(previous);
    else onBack();
  };

  const finish = (status, name = listing.name, address = listing.address) => {
    onContinue({ businessName: name, address, status });
  };

  const footerByScreen = {
    search: (
      <NavButtons
        onBack={goBack}
        nextTestId="google-continue"
        onNext={() => {
          if (!selectedId && !notListed) {
            setError("Choose a listing, or choose “My business isn’t listed above”.");
            return;
          }
          setError("");
          setScreen(notListed ? "create" : "manage");
        }}
      />
    ),
    manage: (
      <NavButtons
        onBack={goBack}
        nextTestId="google-manage-continue"
        onNext={() => {
          if (!manages) {
            setError("Choose whether you manage this business.");
            return;
          }
          setError("");
          setScreen(manages === "yes" ? "account" : "found");
        }}
      />
    ),
    account: <NavButtons onBack={goBack} nextTestId="connect-google" onNext={() => { setError(""); setScreen("location"); }} />,
    location: <NavButtons onBack={goBack} nextTestId="google-location-continue" onNext={() => { setError(""); setScreen("status"); }} />,
    status: (
      <NavButtons
        onBack={goBack}
        nextTestId="google-status-continue"
        onNext={() => finish("connected")}
      />
    ),
    found: (
      <StackButtons
        primary={{
          label: "This is my business",
          testId: "google-this-is-my-business",
          onClick: () => { setError(""); setScreen("access"); },
        }}
        secondary={{ label: "Not my business", testId: "google-not-my-business", onClick: () => setScreen("search") }}
      />
    ),
    access: (
      <NavButtons
        onBack={goBack}
        nextTestId="google-access-continue"
        onNext={() => { setError(""); setScreen(hasAccess === "yes" ? "account" : "request"); }}
      />
    ),
    request: (
      <StackButtons
        primary={{
          label: "Request Access",
          testId: "google-request-access",
          onClick: () => { setError(""); setScreen("pending"); },
        }}
        secondary={{ label: "Use Another Google Account", testId: "google-use-another-account", onClick: () => setScreen("account") }}
      />
    ),
    pending: (
      <NavButtons
        onBack={goBack}
        nextTestId="google-pending-continue"
        onNext={() => finish("pending")}
      />
    ),
    create: (
      <StackButtons
        primary={{
          label: "Create Business Profile",
          testId: "google-create-profile",
          onClick: () => { setError(""); setScreen("details"); },
        }}
        secondary={{ label: "Search Again", testId: "google-search-again", onClick: () => setScreen("search") }}
      />
    ),
    details: (
      <NavButtons
        onBack={goBack}
        nextTestId="google-details-continue"
        onNext={() => {
          if (!details.name.trim() || !details.category.trim() || !details.address.trim()) {
            setError("Add your business name, category and address to continue.");
            return;
          }
          setError("");
          setScreen("review");
        }}
      />
    ),
    review: (
      <StackButtons
        primary={{
          label: "Submit to Google",
          testId: "google-submit",
          onClick: () => { setError(""); setScreen("verify"); },
        }}
        secondary={{ label: "Back", testId: "google-review-back", onClick: () => setScreen("details") }}
      />
    ),
    verify: (
      <StackButtons
        primary={{
          label: "Send Verification Code",
          testId: "google-send-verification",
          onClick: () => finish("verification", details.name, details.address),
        }}
        secondary={{ label: "Back", testId: "google-verify-back", onClick: () => setScreen("review") }}
      />
    ),
  };

  const updateDetail = (key) => (value) => setDetails((current) => ({ ...current, [key]: value }));

  return (
    <FlowShell screen={screen} heading={HEADINGS[screen]} onBack={goBack} error={error} footer={footerByScreen[screen]}>
      {screen === "search" && (
        <>
          <div className="flex h-11 items-center gap-2 rounded-xl border border-neutral-200 px-3 focus-within:border-[#6846E8]">
            <Search className="h-4 w-4 shrink-0 text-neutral-400" />
            <input
              data-testid="google-business-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search your business on Google"
              aria-label="Search businesses"
              className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none"
            />
          </div>
          <div className="mt-3 flex-1 space-y-2.5 overflow-y-auto">
            {filtered.map((item) => {
              const active = selectedId === item.id && !notListed;
              return (
                <button
                  type="button"
                  key={item.id}
                  data-testid={`google-business-${item.id}`}
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedId(item.id);
                    setNotListed(false);
                    setError("");
                  }}
                  className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                    active ? "border-[#171717] bg-[#FAFAFC]" : "border-neutral-200 hover:border-neutral-300"
                  }`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-[#171717]">{item.name}</span>
                    <span className="mt-0.5 block text-[11px] font-medium text-neutral-500">
                      {item.category} · {item.price} · {item.hours}
                    </span>
                    <span className="mt-1 block text-[11px] leading-relaxed text-neutral-500">{item.address}</span>
                  </span>
                  <Radio selected={active} />
                </button>
              );
            })}
            {filtered.length === 0 && (
              <p className="py-4 text-center text-xs leading-relaxed text-neutral-500">
                No listings match. Try another search or choose “My business isn’t listed above”.
              </p>
            )}
          </div>
          <button
            type="button"
            data-testid="business-not-listed"
            aria-pressed={notListed}
            onClick={() => {
              setNotListed(true);
              setSelectedId("");
              setError("");
            }}
            className={`mt-3 flex w-full items-center gap-3 rounded-2xl border px-3.5 py-3.5 text-left transition ${
              notListed ? "border-[#171717] bg-[#FAFAFC]" : "border-neutral-200 hover:border-neutral-300"
            }`}
          >
            <span className="flex-1 text-xs font-bold text-neutral-700">My business isn&apos;t listed above</span>
            <Radio selected={notListed} />
          </button>
        </>
      )}

      {screen === "manage" && (
        <>
          <BusinessRow business={listing} />
          <div className="mt-4 space-y-2.5">
            <OptionCard
              selected={manages === "yes"}
              onClick={() => { setManages("yes"); setError(""); }}
              testId="google-manage-yes"
              title="Yes, I manage this business."
              badge={manages === "yes" ? <Badge tone="dark">Selected</Badge> : null}
              description="I am an authorized person to manage this profile on Google Business."
            />
            <OptionCard
              selected={manages === "no"}
              onClick={() => { setManages("no"); setError(""); }}
              testId="google-manage-no"
              title="No, someone else manages it."
              badge={manages === "no" ? <Badge tone="dark">Selected</Badge> : null}
              description="Another person or agency manages this profile. I can request access instead."
            />
          </div>
          <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#F7F5FF] px-3 py-3 text-[11px] leading-relaxed text-[#5D4A91]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
            Only choose the option that is true. Google checks the profile owner before access is granted.
          </div>
        </>
      )}

      {screen === "account" && (
        <>
          <div className="flex items-center justify-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#171717] text-xs font-bold text-white">
              PB
            </span>
            <span className="h-px w-8 bg-neutral-300" aria-hidden="true" />
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 text-lg font-bold text-[#4285F4]">
              G
            </span>
          </div>
          <p className="mt-4 text-center text-xs leading-relaxed text-neutral-500">
            Sign in with the Google account that manages{" "}
            <span className="font-bold text-neutral-800">{listing.name}</span> to verify access and sync your
            profile.
          </p>
          <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#F1ECFF] px-3.5 py-3 text-[11px] leading-relaxed text-[#4C3A9E]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
            Encrypted OAuth 2.0. Purple never sees your password. You can remove access at any time.
          </div>
          <div className="mt-4 rounded-2xl border border-neutral-200 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-[#171717]">Permissions requested</p>
              <Badge tone="neutral">Google</Badge>
            </div>
            <ul className="mt-3 space-y-2.5 text-[11px] leading-relaxed text-neutral-600">
              {[
                "View & manage business profile and locations",
                "Read & reply to Google customer reviews",
                "Access Search & Maps performance insights",
              ].map((permission) => (
                <li key={permission} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  {permission}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-3 text-center text-[10px] leading-relaxed text-neutral-400">
            Demo preview. Google sign-in and profile access are not connected.
          </p>
        </>
      )}

      {screen === "location" && (
        <>
          <div className="space-y-2.5">
            {LOCATIONS.map((item) => {
              const active = locationId === item.id;
              return (
                <button
                  type="button"
                  key={item.id}
                  data-testid={`google-location-${item.id}`}
                  aria-pressed={active}
                  onClick={() => { setLocationId(item.id); setError(""); }}
                  className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                    active ? "border-[#171717] bg-[#FAFAFC]" : "border-neutral-200 hover:border-neutral-300"
                  }`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#171717]">
                      {item.name}
                      <Badge tone={item.tone}>{item.badge}</Badge>
                    </span>
                    <span className="mt-1 block text-[11px] leading-relaxed text-neutral-500">{item.address}</span>
                    <span className="mt-1 block text-[11px] text-neutral-400">{item.role}</span>
                  </span>
                  <Radio selected={active} />
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/60 px-3.5 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[11px] font-bold text-white">
              G
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-neutral-800">you@gmail.com</p>
              <p className="text-[10px] text-neutral-500">Google Account</p>
            </div>
            <button
              type="button"
              onClick={() => setScreen("account")}
              className="text-xs font-bold text-[#6846E8] hover:text-[#4F31C5]"
            >
              Change
            </button>
          </div>
        </>
      )}

      {screen === "status" && (
        <div className="space-y-3">
          {STATUS_CARDS.map((card) => (
            <div
              key={card.name}
              className={`rounded-2xl border p-4 ${card.highlight ? "border-[#171717]" : "border-neutral-200"}`}
            >
              <div className="flex items-center justify-between">
                <Badge tone={card.tone}>{card.badge}</Badge>
                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-bold ${
                    card.verified ? "text-emerald-600" : "text-neutral-400"
                  }`}
                >
                  {card.verified && <CheckCircle2 className="h-3 w-3" />}
                  {card.verified ? "Verified" : "Pending"}
                </span>
              </div>
              <p className="mt-3 text-sm font-bold text-[#171717]">{card.name}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-neutral-500">{card.meta}</p>
              <button
                type="button"
                onClick={() => finish("connected")}
                className="mt-3 h-10 w-full rounded-xl bg-[#171717] text-xs font-bold text-white transition hover:bg-[#333]"
              >
                {card.action}
              </button>
            </div>
          ))}
        </div>
      )}

      {screen === "found" && (
        <>
          <div className="flex justify-center">
            <Badge tone="green">● Match Found on Google</Badge>
          </div>
          <div className="mt-3 overflow-hidden rounded-2xl border border-neutral-200">
            <div className="flex items-center gap-3 bg-[#F6F4FF] px-4 py-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6846E8] text-[11px] font-bold text-white">
                G
              </span>
              <div>
                <p className="text-sm font-bold text-[#171717]">{listing.name}</p>
                <p className="text-[10px] text-neutral-500">G · {listing.category}</p>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-base font-bold text-[#171717]">{listing.name}</p>
                <span className="shrink-0 text-xs font-bold text-amber-600">
                  ★ 4.6 <span className="font-medium text-neutral-400">(128)</span>
                </span>
              </div>
              <div className="mt-2">
                <Badge tone="neutral">{listing.category}</Badge>
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-neutral-500">{listing.address}</p>
              <p className="mt-1 text-[11px] text-neutral-500">+91 40 1234 5678 · Open 11:00 AM – 11:00 PM</p>
            </div>
          </div>
        </>
      )}

      {screen === "access" && (
        <>
          <BusinessRow business={listing} />
          <div className="mt-4 space-y-2.5">
            <OptionCard
              selected={hasAccess === "yes"}
              onClick={() => { setHasAccess("yes"); setError(""); }}
              testId="google-access-yes"
              title="Yes, I have access."
              description="I have Owner or Manager permissions on Google."
            />
            <OptionCard
              selected={hasAccess === "no"}
              onClick={() => { setHasAccess("no"); setError(""); }}
              testId="google-access-no"
              title="No, I need access."
              badge={hasAccess === "no" ? <Badge tone="dark">Selected</Badge> : null}
              description="Someone else manages this profile. I need to request ownership."
            />
          </div>
        </>
      )}

      {screen === "request" && (
        <>
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#171717] text-white">
            <UserCheck className="h-5 w-5" />
          </span>
          <h2 className="mt-4 text-center font-display text-lg font-bold leading-tight text-[#171717]">
            Request access to your business
          </h2>
          <p className="mt-2 text-center text-xs leading-relaxed text-neutral-500">
            The current profile owner or Google will need to grant you management access to{" "}
            <span className="font-bold text-neutral-700">{listing.name}</span>.
          </p>
          <div className="mt-4 rounded-2xl border border-neutral-200 p-4">
            <p className="text-xs font-bold text-[#171717]">How ownership requests work</p>
            <ol className="mt-3 space-y-3 text-[11px] leading-relaxed text-neutral-600">
              {[
                "Google sends the current owner a request for your access.",
                "They have 3 days to approve or deny access.",
                "If they don't reply, Google lets you claim the profile directly.",
              ].map((text, index) => (
                <li key={text} className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#171717] text-[10px] font-bold text-white">
                    {index + 1}
                  </span>
                  {text}
                </li>
              ))}
            </ol>
          </div>
        </>
      )}

      {screen === "pending" && (
        <>
          <div className="rounded-2xl border border-neutral-200 p-4">
            <div className="flex items-center justify-between">
              <Badge tone="amber">● Pending Approval</Badge>
              <span className="text-[10px] font-medium text-neutral-400">Today</span>
            </div>
            <p className="mt-3 font-display text-lg font-bold leading-tight text-[#171717]">
              Your access request is pending
            </p>
            <p className="mt-2 text-xs leading-relaxed text-neutral-500">
              The current owner or Google needs to respond before management access is granted for{" "}
              <span className="font-bold text-neutral-700">{listing.name}</span>.
            </p>
          </div>
          <div className="mt-4 rounded-2xl border border-neutral-100 bg-[#FCFBFE] p-4">
            <p className="text-xs font-bold text-[#171717]">Next steps</p>
            <ol className="mt-3 space-y-3 text-[11px] leading-relaxed text-neutral-600">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <span className="font-bold text-neutral-800">Request sent</span>
                  <span className="block text-neutral-400">Request sent to the current owner for approval.</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F1ECFF] text-[9px] font-bold text-[#6846E8]">
                  2
                </span>
                <span>
                  <span className="font-bold text-neutral-800">Wait up to 3 days (72 hours)</span>
                  <span className="block text-neutral-400">
                    We will notify you when they approve or deny your request.
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F1ECFF] text-[9px] font-bold text-[#6846E8]">
                  3
                </span>
                <span>
                  <span className="font-bold text-neutral-800">Keep building</span>
                  <span className="block text-neutral-400">
                    Set up your Purple Business page while you wait for access.
                  </span>
                </span>
              </li>
            </ol>
          </div>
        </>
      )}

      {screen === "create" && (
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1ECFF] text-[#6846E8]">
            <Search className="h-5 w-5" />
          </span>
          <p className="mt-4 max-w-[260px] truncate rounded-full bg-neutral-100 px-3 py-1 text-[10px] font-semibold text-neutral-500">
            {query.trim() || businessName || details.name} · Near you
          </p>
          <h2 className="mt-3 font-display text-lg font-bold leading-tight text-[#171717]">
            We couldn&apos;t find your business
          </h2>
          <p className="mt-2 max-w-[270px] text-xs leading-relaxed text-neutral-500">
            You can create a new Google Business Profile for your business.
          </p>
          <div className="mt-5 w-full space-y-2">
            {["Google Maps visibility", "AI review management"].map((feature) => (
              <div
                key={feature}
                className="flex items-center justify-between rounded-xl border border-neutral-200 px-3.5 py-3 text-xs font-semibold text-neutral-700"
              >
                <span>{feature}</span>
                <span className="font-bold text-[#6846E8]">Included</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {screen === "details" && (
        <div className="space-y-4">
          <Field
            label="Business name *"
            testId="google-details-name"
            value={details.name}
            onChange={updateDetail("name")}
            placeholder="e.g. Kairo Sushi"
          />
          <Field
            label="Business category *"
            testId="google-details-category"
            value={details.category}
            onChange={updateDetail("category")}
            placeholder="e.g. Japanese Restaurant"
          />
          <Field
            label="Business type *"
            testId="google-details-type"
            value={details.type}
            onChange={updateDetail("type")}
            placeholder="e.g. Storefront & Delivery"
          />
          <Field
            label="Business address *"
            testId="google-details-address"
            value={details.address}
            onChange={updateDetail("address")}
            placeholder="Street, area and PIN code"
            multiline
          />
          <Field
            label="Service area"
            testId="google-details-area"
            value={details.area}
            onChange={updateDetail("area")}
            placeholder="Areas you serve"
          />
          <Field
            label="Phone number *"
            testId="google-details-phone"
            value={details.phone}
            onChange={updateDetail("phone")}
            placeholder="+91 98490 54310"
          />
          <Field
            label="Website"
            testId="google-details-website"
            value={details.website}
            onChange={updateDetail("website")}
            placeholder="https://"
            optional
          />
        </div>
      )}

      {screen === "review" && (
        <div className="space-y-3">
          {[
            {
              title: "Business identity",
              Icon: Building2,
              rows: [
                ["Name", details.name],
                ["Category", details.category],
                ["Type", details.type],
              ],
            },
            {
              title: "Location & Service Area",
              Icon: MapPin,
              rows: [
                ["Address", details.address],
                ["Service area", details.area],
              ],
            },
            {
              title: "Contact & Website",
              Icon: Phone,
              rows: [
                ["Phone", details.phone],
                ["Website", details.website || "Not added"],
              ],
            },
          ].map((section) => (
            <div key={section.title} className="rounded-2xl border border-neutral-200 p-4">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-2 text-xs font-bold text-[#171717]">
                  <section.Icon className="h-3.5 w-3.5 text-neutral-400" />
                  {section.title}
                </p>
                <button
                  type="button"
                  onClick={() => setScreen("details")}
                  className="rounded-lg bg-[#171717] px-2.5 py-1 text-[10px] font-bold text-white"
                >
                  Edit
                </button>
              </div>
              <div className="mt-3 space-y-2.5">
                {section.rows.map(([label, value]) => (
                  <ReviewRow key={label} label={label} value={value} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {screen === "verify" && (
        <div className="space-y-2.5">
          {VERIFICATION_METHODS.map((method) => {
            const active = verification === method.id;
            return (
              <button
                type="button"
                key={method.id}
                data-testid={`google-verify-${method.id}`}
                aria-pressed={active}
                onClick={() => { setVerification(method.id); setError(""); }}
                className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                  active ? "border-[#171717] bg-[#FAFAFC]" : "border-neutral-200 hover:border-neutral-300"
                }`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#171717] text-white">
                  <method.Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#171717]">
                    {method.title}
                    {method.badge && <Badge tone="green">{method.badge}</Badge>}
                  </span>
                  <span className="mt-1 block text-[11px] leading-relaxed text-neutral-500">
                    {method.id === "sms" ? `Get a 6-digit code via SMS on ${details.phone || "your phone"}.` : method.description}
                  </span>
                </span>
                <Radio selected={active} />
              </button>
            );
          })}
        </div>
      )}
    </FlowShell>
  );
}
