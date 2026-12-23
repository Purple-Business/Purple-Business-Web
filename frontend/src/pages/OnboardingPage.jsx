import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  LocateFixed,
  MapPin,
  Search,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { readStorageJson, writeStorageJson } from "@/lib/storage";

const STORAGE_KEY = "purple_business_signup";
const DEMO_OTP = "1234";
const STEPS = ["Mobile OTP", "Business details", "Google Business", "Location"];
const GOOGLE_BUSINESSES = [
  { name: "Kairo Sushi", address: "GSM Mall, Hyderabad", category: "Japanese restaurant" },
  { name: "Kairo Sushi Jubilee", address: "Jubilee Hills, Hyderabad", category: "Sushi restaurant" },
  { name: "Kairo Sushi Kitchen", address: "Madhapur, Hyderabad", category: "Restaurant" },
];

function BrandMark({ large = false }) {
  return (
    <div
      aria-label="Purple Business"
      className={`flex items-center gap-2.5 ${large ? "text-lg" : "text-sm"}`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#171717]">
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M5 10 16 4l11 6v12l-11 6L5 22V10Z" stroke="white" strokeWidth="2" />
          <path d="m8 11 8 11 8-11H8Z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="8" cy="11" r="1.5" fill="white" />
          <circle cx="24" cy="11" r="1.5" fill="white" />
          <circle cx="16" cy="22" r="1.5" fill="white" />
        </svg>
      </span>
      <span className="font-bold leading-[1.05] tracking-[-0.06em]">
        purple
        <br />
        business.
      </span>
    </div>
  );
}

function PhoneArtwork() {
  return (
    <div className="relative overflow-hidden rounded-[24px] bg-[#111116] px-5 pb-6 pt-5 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: "radial-gradient(circle at 20% 20%, #8b5cf6 0 1px, transparent 1.5px), radial-gradient(circle at 80% 34%, #fff 0 1px, transparent 1.5px), radial-gradient(circle at 46% 65%, #a78bfa 0 1px, transparent 1.5px)",
          backgroundSize: "42px 38px, 51px 48px, 63px 51px",
        }}
      />
      <div className="relative mx-auto flex h-24 max-w-[190px] items-center justify-center">
        <svg viewBox="0 0 170 82" className="h-full w-full" aria-hidden="true">
          <path d="m27 25 29 33 29-33 29 33 29-33M27 25h58l29 33h29" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
          {[27, 56, 85, 114, 143].map((x, i) => (
            <circle key={x} cx={x} cy={i % 2 === 0 ? 25 : 58} r="5" fill="#fff" />
          ))}
        </svg>
      </div>
      <p className="relative mt-2 text-center font-display text-[19px] font-bold leading-tight">
        Grow your business
        <br />
        with Purple.
      </p>
      <p className="relative mt-1 text-center text-xs font-medium text-white/60">
        A brighter way to build what&apos;s next
      </p>
    </div>
  );
}

function StepFrame({ step, onBack, children }) {
  return (
    <div className="flex h-full min-h-0 max-h-[760px] w-full max-w-[440px] flex-col rounded-[28px] bg-white px-6 pb-6 pt-5 shadow-[0_24px_80px_rgba(27,20,45,0.12)] sm:px-8 sm:pb-8">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <BrandMark />
        <span className="w-9" aria-hidden="true" />
      </div>
      <div className="mt-6 flex items-center gap-1.5" aria-label={`Step ${step} of 4`}>
        {STEPS.map((label, index) => (
          <div
            key={label}
            className={`h-1 flex-1 rounded-full ${index < step ? "bg-[#6846E8]" : "bg-[#ECEAF0]"}`}
          />
        ))}
      </div>
      <p className="mt-2 text-right text-[11px] font-semibold text-neutral-400">
        Step {step} of 4
      </p>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto pt-5">{children}</div>
    </div>
  );
}

function PrimaryButton({ children, disabled = false, ...props }) {
  return (
    <button
      type="button"
      disabled={disabled}
      {...props}
      className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#171717] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#333] disabled:cursor-not-allowed disabled:bg-[#DDE1DC] disabled:text-[#777D75]"
    >
      {children}
    </button>
  );
}

export default function OnboardingPage() {
  const navigate = useNavigate();
  const stored = readStorageJson(STORAGE_KEY, {});
  const [screen, setScreen] = useState(stored.completed ? "complete" : "splash");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [businessName, setBusinessName] = useState(stored.businessName || "");
  const [logo, setLogo] = useState(stored.logo || "");
  const [googleConnected, setGoogleConnected] = useState(Boolean(stored.googleConnected));
  const [googleSearch, setGoogleSearch] = useState("");
  const [selectedBusiness, setSelectedBusiness] = useState(stored.selectedBusiness || "");
  const [businessNotListed, setBusinessNotListed] = useState(false);
  const [location, setLocation] = useState(stored.location || "");
  const [showMap, setShowMap] = useState(false);
  const [mapPin, setMapPin] = useState("");
  const [locationError, setLocationError] = useState("");
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState("");
  const fileInput = useRef(null);

  useEffect(() => {
    writeStorageJson(STORAGE_KEY, {
      businessName,
      logo,
      googleConnected,
      selectedBusiness,
      location,
      completed: screen === "complete",
    });
  }, [businessName, logo, googleConnected, selectedBusiness, location, screen]);

  const filteredBusinesses = GOOGLE_BUSINESSES.filter((business) =>
    `${business.name} ${business.address}`.toLowerCase().includes(googleSearch.toLowerCase())
  );

  const back = () => {
    setError("");
    setLocationError("");
    if (screen === "phone") setScreen("splash");
    else if (screen === "otp") setScreen("phone");
    else if (screen === "business") setScreen("otp");
    else if (screen === "google") setScreen("business");
    else if (screen === "location") setScreen("google");
    else if (screen === "complete") setScreen("location");
  };

  const sendCode = (event) => {
    event.preventDefault();
    const digits = mobile.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      setError("Enter a valid mobile number with at least 10 digits.");
      return;
    }
    setMobile(mobile.trim());
    setError("");
    setScreen("otp");
  };

  const verifyCode = (event) => {
    event.preventDefault();
    if (otp !== DEMO_OTP) {
      setError("That demo code doesn’t match. Enter 1234 to continue.");
      return;
    }
    setError("");
    setScreen("business");
  };

  const handleLogoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose an image file for your business logo.");
      event.target.value = "";
      return;
    }
    if (file.size > 500 * 1024) {
      setError("Choose a logo smaller than 500 KB for this preview.");
      event.target.value = "";
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = () => setLogo(reader.result);
    reader.onerror = () => setError("We couldn’t read that image. Try another file.");
    reader.readAsDataURL(file);
  };

  const continueToGoogle = () => {
    if (!businessName.trim()) {
      setError("Enter your business name to continue.");
      return;
    }
    setError("");
    setScreen("google");
  };

  const continueToLocation = () => {
    if (!googleConnected) {
      setError("Connect a Google account or choose that your business isn’t listed.");
      return;
    }
    if (!businessNotListed && !selectedBusiness) {
      setError("Choose a business listing, or select “My business isn’t listed”.");
      return;
    }
    setError("");
    setScreen("location");
  };

  const useCurrentLocation = () => {
    setLocationError("");
    if (!navigator.geolocation) {
      setLocationError("Location access isn’t available in this browser. Enter the address instead.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocation(`${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}`);
        setLocationError("");
        setLocating(false);
      },
      () => {
        setLocationError("We couldn’t access your location. Check browser permissions or enter the address instead.");
        setLocating(false);
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  };

  const finish = (event) => {
    event.preventDefault();
    if (!location.trim()) {
      setLocationError("Enter your business address to continue.");
      return;
    }
    setLocationError("");
    setScreen("complete");
  };

  const restart = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem("purple_business_city_claim");
    window.localStorage.removeItem("purple_business_city_building");
    setMobile("");
    setOtp("");
    setBusinessName("");
    setLogo("");
    setGoogleConnected(false);
    setGoogleSearch("");
    setSelectedBusiness("");
    setBusinessNotListed(false);
    setLocation("");
    setShowMap(false);
    setMapPin("");
    setError("");
    setLocationError("");
    setScreen("splash");
  };

  if (screen === "splash") {
    return (
      <main className="flex h-[100dvh] items-center justify-center overflow-hidden bg-[#F7F6FA] px-4 py-3">
        <section className="relative flex h-full min-h-0 max-h-[760px] w-full max-w-[440px] flex-col items-center justify-center overflow-hidden rounded-[28px] bg-white px-7 text-center shadow-[0_24px_80px_rgba(27,20,45,0.12)]">
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-48 overflow-hidden opacity-70">
            <svg viewBox="0 0 440 180" className="h-full w-full" preserveAspectRatio="none">
              <path d="M-20 142 30 142 56 111 82 142 108 111 134 142 160 111 186 142 212 111 238 142 264 111 290 142 316 111 342 142 368 111 394 142 460 62" fill="none" stroke="#171717" strokeWidth="5" />
              <path d="M318 142 344 111 370 142 396 111 422 142 460 95" fill="none" stroke="#6846E8" strokeWidth="5" />
              {[30, 56, 82, 108, 134, 160, 186, 212, 238, 264, 290, 316, 342, 368, 394].map((x, i) => (
                <circle key={x} cx={x} cy={i % 2 === 0 ? 142 : 111} r="4" fill="#171717" />
              ))}
            </svg>
          </div>
          <div className="relative z-10 -mt-24 flex flex-col items-center">
            <div className="mb-6 animate-[pulse_2s_ease-in-out_infinite]">
              <BrandMark large />
            </div>
            <p className="max-w-[270px] text-sm leading-relaxed text-neutral-500">
              A little more focus. A lot more room to grow.
            </p>
          </div>
          <div className="absolute bottom-8 left-7 right-7">
            <PrimaryButton data-testid="onboarding-start" onClick={() => setScreen("phone")}>
              Get started <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
            <p className="mt-3 text-center text-xs text-neutral-400">
              Already on the waitlist? Your details stay separate.
            </p>
          </div>
        </section>
      </main>
    );
  }

  if (screen === "complete") {
    return (
      <main className="flex h-[100dvh] items-center justify-center overflow-hidden bg-[#F7F6FA] px-4 py-3">
        <section className="flex h-full min-h-0 max-h-[760px] w-full max-w-[440px] flex-col items-center justify-center rounded-[28px] bg-white px-7 text-center shadow-[0_24px_80px_rgba(27,20,45,0.12)]">
          <BrandMark />
          <span className="mt-16 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </span>
          <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-[#171717]">
            You&apos;re all set.
          </h1>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-500">
            We saved the setup for <span className="font-bold text-neutral-800">{businessName}</span>. Your onboarding details are ready in this browser.
          </p>
          <div className="mt-8 w-full space-y-3">
            <PrimaryButton data-testid="onboarding-continue" onClick={() => navigate("/onboarding/pricing")}>
              Continue <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
            <button type="button" onClick={() => navigate("/business")} className="w-full py-3 text-sm font-semibold text-neutral-600 hover:text-neutral-900">
              Open your dashboard
            </button>
            <button type="button" onClick={() => navigate("/")} className="w-full py-1 text-sm font-semibold text-neutral-500 hover:text-neutral-900">
              Back to Purple Business
            </button>
            <button
              type="button"
              data-testid="onboarding-restart"
              onClick={restart}
              className="w-full py-2 text-sm font-semibold text-[#6846E8] hover:text-[#4F31C5]"
            >
              Set up again
            </button>
            <p className="text-[10px] leading-relaxed text-neutral-400">
              This starts a fresh setup and replaces the saved preview on this device.
            </p>
          </div>
          <p className="mt-8 text-[11px] leading-relaxed text-neutral-400">
            This preview does not send SMS, connect Google, or create a live business profile.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="flex h-[100dvh] items-center justify-center overflow-hidden bg-[#F7F6FA] px-4 py-3">
      <StepFrame step={screen === "phone" || screen === "otp" ? 1 : screen === "business" ? 2 : screen === "google" ? 3 : 4} onBack={back}>
        {screen === "phone" && (
          <form onSubmit={sendCode} className="flex min-h-0 flex-1 flex-col">
            <PhoneArtwork />
            <h1 className="mt-6 font-display text-[25px] font-bold leading-tight tracking-[-0.04em] text-[#171717]">
              Grow your business with Purple.
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              Enter your mobile number to create your business account.
            </p>
            <label htmlFor="signup-mobile" className="mb-2 mt-6 text-xs font-bold text-neutral-700">
              Mobile number
            </label>
            <div className="flex h-12 items-center rounded-xl border border-neutral-200 focus-within:border-[#6846E8]">
              <span className="flex h-full items-center gap-1 border-r border-neutral-200 px-3 text-sm font-semibold text-neutral-700">
                +91 <ChevronDown className="h-3.5 w-3.5" />
              </span>
              <input
                id="signup-mobile"
                data-testid="signup-mobile"
                type="tel"
                autoComplete="tel"
                value={mobile}
                onChange={(event) => setMobile(event.target.value)}
                placeholder="98765 43210"
                className="h-full min-w-0 flex-1 rounded-r-xl bg-transparent px-3 text-sm outline-none"
              />
            </div>
            {error && <p role="alert" className="mt-2 text-xs font-semibold text-red-600">{error}</p>}
            <div className="mt-auto pt-6">
              <PrimaryButton type="submit" data-testid="send-otp">
                Send OTP <ArrowRight className="h-4 w-4" />
              </PrimaryButton>
              <p className="mt-3 text-center text-[11px] leading-relaxed text-neutral-400">
                Demo preview only. No SMS will be sent.
              </p>
            </div>
          </form>
        )}

        {screen === "otp" && (
          <form onSubmit={verifyCode} className="flex min-h-0 flex-1 flex-col">
            <h1 className="font-display text-[25px] font-bold tracking-[-0.04em] text-[#171717]">Verify your phone</h1>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              Enter the 4-digit code for <span className="font-bold text-neutral-700">{mobile}</span>.
            </p>
            <label htmlFor="signup-otp" className="mb-2 mt-8 text-xs font-bold text-neutral-700">
              Enter OTP
            </label>
            <input
              id="signup-otp"
              data-testid="signup-otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={4}
              value={otp}
              onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 4))}
              placeholder="••••"
              className="h-14 w-full rounded-xl border border-neutral-200 text-center text-2xl font-bold tracking-[0.7em] outline-none focus:border-[#6846E8]"
            />
            {error && <p role="alert" className="mt-2 text-xs font-semibold text-red-600">{error}</p>}
            <p className="mt-4 rounded-lg bg-[#F7F5FF] px-3 py-2 text-xs leading-relaxed text-[#5D4A91]">
              Demo verification code: <strong>1234</strong>
            </p>
            <div className="mt-auto pt-6">
              <PrimaryButton type="submit" data-testid="verify-otp" disabled={otp.length !== 4}>
                Verify &amp; continue <ArrowRight className="h-4 w-4" />
              </PrimaryButton>
              <button type="button" onClick={() => { setOtp(""); setScreen("phone"); }} className="mt-3 w-full py-2 text-xs font-semibold text-[#6846E8]">
                Change phone number
              </button>
            </div>
          </form>
        )}

        {screen === "business" && (
          <div className="flex min-h-0 flex-1 flex-col">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#6846E8]">Your business</p>
            <h1 className="mt-2 font-display text-[25px] font-bold leading-tight tracking-[-0.04em] text-[#171717]">
              Tell us about your business
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              Add your name and, if you have one, a logo.
            </p>
            <label htmlFor="signup-business-name" className="mb-2 mt-7 text-xs font-bold text-neutral-700">
              Business name
            </label>
            <input
              id="signup-business-name"
              data-testid="signup-business-name"
              value={businessName}
              onChange={(event) => setBusinessName(event.target.value)}
              maxLength={80}
              placeholder="e.g. Kairo Sushi"
              className="h-12 rounded-xl border border-neutral-200 px-3 text-sm outline-none focus:border-[#6846E8]"
            />
            <span className="mb-2 mt-6 text-xs font-bold text-neutral-700">Business logo <span className="font-medium text-neutral-400">(optional)</span></span>
            <input
              ref={fileInput}
              type="file"
              accept="image/*"
              aria-label="Upload business logo"
              className="hidden"
              onChange={handleLogoChange}
            />
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className="flex min-h-[128px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-neutral-300 bg-[#FCFBFE] px-4 text-center transition hover:border-[#6846E8] hover:bg-[#F9F7FF]"
            >
              {logo ? (
                <img src={logo} alt="Business logo preview" className="h-16 max-w-40 object-contain" />
              ) : (
                <>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F0EDFF] text-[#6846E8]"><Upload className="h-4 w-4" /></span>
                  <span className="text-xs font-bold text-neutral-700">Tap to upload your logo</span>
                  <span className="text-[10px] text-neutral-400">PNG, JPG or SVG</span>
                </>
              )}
            </button>
            {error && <p role="alert" className="mt-2 text-xs font-semibold text-red-600">{error}</p>}
            <div className="mt-auto pt-6">
              <PrimaryButton data-testid="business-continue" onClick={continueToGoogle}>
                Continue <ArrowRight className="h-4 w-4" />
              </PrimaryButton>
            </div>
          </div>
        )}

        {screen === "google" && (
          <div className="flex min-h-0 flex-1 flex-col">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#6846E8]">Google Business</p>
            <h1 className="mt-2 font-display text-[25px] font-bold leading-tight tracking-[-0.04em] text-[#171717]">
              Connect your Google business
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              Choose a business profile to help set up your Purple page.
            </p>
            {!googleConnected ? (
              <div className="mt-7 rounded-2xl border border-neutral-200 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-100 bg-white text-lg font-bold">
                    <span className="bg-gradient-to-r from-blue-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">G</span>
                  </span>
                  <div>
                    <p className="text-sm font-bold text-neutral-800">Google Business Profile</p>
                    <p className="mt-0.5 text-xs text-neutral-500">Find your existing business listing</p>
                  </div>
                </div>
                <button
                  type="button"
                  data-testid="connect-google"
                  onClick={() => { setGoogleConnected(true); setError(""); }}
                  className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-neutral-200 text-sm font-bold text-neutral-700 transition hover:bg-neutral-50"
                >
                  <span className="font-bold text-[#4285F4]">G</span> Continue with Google
                </button>
                <p className="mt-3 text-center text-[10px] leading-relaxed text-neutral-400">
                  Demo preview. Google sign-in and profile access are not connected.
                </p>
              </div>
            ) : (
              <>
                <label htmlFor="google-search" className="mb-2 mt-6 text-xs font-bold text-neutral-700">Search businesses</label>
                <div className="flex h-11 items-center gap-2 rounded-xl border border-neutral-200 px-3 focus-within:border-[#6846E8]">
                  <Search className="h-4 w-4 shrink-0 text-neutral-400" />
                  <input
                    id="google-search"
                    data-testid="google-business-search"
                    value={googleSearch}
                    onChange={(event) => setGoogleSearch(event.target.value)}
                    placeholder="Search business name"
                    className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none"
                  />
                </div>
                <div className="mt-3 flex-1 space-y-2 overflow-y-auto">
                  {filteredBusinesses.map((business) => (
                    <button
                      type="button"
                      key={business.name}
                      data-testid={`google-business-${business.name.toLowerCase().replace(/\s+/g, "-")}`}
                      onClick={() => { setSelectedBusiness(business.name); setBusinessNotListed(false); setError(""); }}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${selectedBusiness === business.name && !businessNotListed ? "border-[#6846E8] bg-[#F8F6FF]" : "border-neutral-200 hover:border-neutral-300"}`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2F1F4] text-xs font-bold text-neutral-600">
                        {business.name.slice(0, 1)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-bold text-neutral-800">{business.name}</span>
                        <span className="mt-0.5 block truncate text-[10px] text-neutral-500">{business.category} · {business.address}</span>
                      </span>
                      <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${selectedBusiness === business.name && !businessNotListed ? "border-[#6846E8] bg-[#6846E8] text-white" : "border-neutral-300"}`}>
                        {selectedBusiness === business.name && !businessNotListed && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  ))}
                  {filteredBusinesses.length === 0 && <p className="py-5 text-center text-xs text-neutral-500">No demo listings match. Try another search or choose “My business isn’t listed”.</p>}
                </div>
                <button
                  type="button"
                  data-testid="business-not-listed"
                  onClick={() => { setBusinessNotListed(true); setSelectedBusiness(""); setError(""); }}
                  className={`mt-3 flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left text-xs font-semibold ${businessNotListed ? "border-[#6846E8] bg-[#F8F6FF] text-neutral-800" : "border-neutral-200 text-neutral-600"}`}
                >
                  <span className={`h-4 w-4 rounded-full border ${businessNotListed ? "border-[#6846E8] bg-[#6846E8] ring-2 ring-white ring-inset" : "border-neutral-300"}`} />
                  My business isn&apos;t listed above
                </button>
              </>
            )}
            {error && <p role="alert" className="mt-2 text-xs font-semibold text-red-600">{error}</p>}
            <div className="mt-auto pt-5">
              <PrimaryButton data-testid="google-continue" onClick={continueToLocation}>
                Continue <ArrowRight className="h-4 w-4" />
              </PrimaryButton>
            </div>
          </div>
        )}

        {screen === "location" && (
          <form onSubmit={finish} className="flex min-h-0 flex-1 flex-col">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#6846E8]">Business location</p>
            <h1 className="mt-2 font-display text-[25px] font-bold leading-tight tracking-[-0.04em] text-[#171717]">
              Where can customers find you?
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              Add your business address. You can update it later.
            </p>
            <label htmlFor="signup-location" className="mb-2 mt-7 text-xs font-bold text-neutral-700">Business address</label>
            <div className="flex h-12 items-center gap-2 rounded-xl border border-neutral-200 px-3 focus-within:border-[#6846E8]">
              <Search className="h-4 w-4 shrink-0 text-neutral-400" />
              <input
                id="signup-location"
                data-testid="signup-location"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Search or type your address"
                className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none"
              />
            </div>
            <button
              type="button"
              data-testid="use-current-location"
              onClick={useCurrentLocation}
              disabled={locating}
              className="mt-2 flex min-h-11 items-center gap-2 rounded-xl border border-neutral-200 px-3 text-left text-xs font-semibold text-neutral-700 transition hover:bg-neutral-50 disabled:opacity-60"
            >
              <LocateFixed className="h-4 w-4 text-[#6846E8]" />
              {locating ? "Finding your location…" : "Use current location"}
            </button>
            <button
              type="button"
              data-testid="select-on-map"
              onClick={() => setShowMap((open) => !open)}
              className="mt-2 flex min-h-11 items-center gap-2 rounded-xl border border-neutral-200 px-3 text-left text-xs font-semibold text-neutral-700 transition hover:bg-neutral-50"
            >
              <MapPin className="h-4 w-4 text-[#6846E8]" />
              {showMap ? "Close map preview" : "Select on map"}
            </button>
            {showMap && (
              <div className="relative mt-3 h-40 overflow-hidden rounded-xl border border-neutral-200 bg-[#E9EFE7]" aria-label="Demo map preview">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-80"
                  style={{
                    backgroundImage: "linear-gradient(28deg, transparent 46%, #fff 47% 52%, transparent 53%), linear-gradient(115deg, transparent 38%, #fff 39% 44%, transparent 45%), linear-gradient(0deg, transparent 73%, #D4DFC9 74% 77%, transparent 78%)",
                  }}
                />
                <span aria-hidden="true" className="absolute left-[12%] top-[20%] text-[9px] font-semibold text-neutral-500">
                  HYDERABAD
                </span>
                {GOOGLE_BUSINESSES.map((business, index) => (
                  <button
                    type="button"
                    key={business.name}
                    aria-label={`Choose ${business.address}`}
                    data-testid={`map-pin-${index + 1}`}
                    onClick={() => {
                      setLocation(business.address);
                      setMapPin(business.address);
                      setShowMap(false);
                      setLocationError("");
                    }}
                    className={`absolute flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#6846E8] text-white shadow-md transition hover:scale-110 ${mapPin === business.address ? "bg-[#171717]" : ""}`}
                    style={{ left: `${24 + index * 25}%`, top: `${38 + (index % 2) * 22}%` }}
                  >
                    <MapPin className="h-4 w-4 fill-current" />
                  </button>
                ))}
                <p className="absolute bottom-2 left-2 rounded-md bg-white/90 px-2 py-1 text-[9px] font-medium text-neutral-600">
                  Demo map · choose a sample pin
                </p>
              </div>
            )}
            {location && (
              <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#F7F5FF] px-3 py-3 text-xs leading-relaxed text-[#5D4A91]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span><strong>Selected location</strong><br />{location}</span>
              </div>
            )}
            <div className="mt-5 flex items-start gap-2 rounded-xl border border-neutral-100 bg-[#FCFBFE] px-3 py-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#6846E8]" />
              <p className="text-[11px] leading-relaxed text-neutral-500">
                Your location is only saved with this onboarding preview. No map service is connected.
              </p>
            </div>
            {locationError && <p role="alert" className="mt-2 text-xs font-semibold text-red-600">{locationError}</p>}
            <div className="mt-auto pt-6">
              <PrimaryButton type="submit" data-testid="location-continue">
                Finish setup <CheckCircle2 className="h-4 w-4" />
              </PrimaryButton>
            </div>
          </form>
        )}
      </StepFrame>
    </main>
  );
}
