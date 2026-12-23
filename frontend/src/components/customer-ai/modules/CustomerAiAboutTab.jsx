import { MapPin, Pencil, Sparkles, User, Users } from "lucide-react";
import { CUSTOMER_AI_TEST_IDS } from "../customerAiData";

function AboutField({ icon: Icon, label, value, testId }) {
  return (
    <div className="flex items-start gap-3 rounded-[14px] border border-[#EFEFF3] bg-[#FAFAFC] p-3.5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#ECE8FF] text-[#5D38FF]">
        <Icon className="h-4 w-4 stroke-[2]" />
      </span>
      <div className="min-w-0">
        <p className="text-[12px] font-medium text-[#7B7F8C]">{label}</p>
        <p
          data-testid={testId}
          className="mt-0.5 text-[14px] font-semibold leading-snug text-[#0B0812]"
        >
          {value}
        </p>
      </div>
    </div>
  );
}

export default function CustomerAiAboutTab({ profile, onEditProfile }) {
  return (
    <section
      role="tabpanel"
      aria-label="About Customer"
      data-testid={CUSTOMER_AI_TEST_IDS.aboutTab}
      className="rounded-[24px] border border-[#ECECF2] bg-white p-5 shadow-[0_6px_24px_rgba(37,35,49,0.05)] sm:p-6"
    >
      <div className="flex items-center justify-between gap-3 pb-4">
        <div>
          <h2 className="font-display text-[20px] font-bold tracking-[-0.015em] text-[#0B0812]">
            About {profile.name}
          </h2>
          <p className="mt-0.5 text-[13px] text-[#6B7080]">
            Snapshot of your ideal customer persona
          </p>
        </div>

        <button
          type="button"
          onClick={onEditProfile}
          data-testid={CUSTOMER_AI_TEST_IDS.aboutEditBtn}
          className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#E2E4EB] bg-white px-3.5 text-[12.5px] font-semibold text-[#11131A] transition-colors hover:bg-[#F5F5F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5D38FF]"
        >
          <Pencil className="h-3.5 w-3.5" />
          <span>Edit</span>
        </button>
      </div>

      <div className="space-y-3">
        <AboutField
          icon={User}
          label="Persona name"
          value={profile.name}
          testId="customer-ai-about-name"
        />
        <AboutField
          icon={Users}
          label="Target customer description"
          value={profile.targetSummary}
          testId="customer-ai-about-target"
        />
        <AboutField
          icon={Sparkles}
          label="Age range"
          value={profile.ageRange}
          testId="customer-ai-about-age-range"
        />
        <AboutField
          icon={MapPin}
          label="Location"
          value={profile.location}
          testId="customer-ai-about-location"
        />

        <div className="rounded-[14px] border border-[#EFEFF3] bg-[#FAFAFC] p-3.5">
          <p className="text-[12px] font-medium text-[#7B7F8C]">Interests</p>
          <div
            data-testid="customer-ai-about-interests"
            className="mt-2 flex flex-wrap gap-2"
          >
            {(profile.interests || []).map((interest) => (
              <span
                key={interest}
                className="rounded-full bg-[#ECE8FF] px-3 py-1 text-[12px] font-semibold text-[#4626C9]"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {profile.behaviorNote && (
          <div className="rounded-[14px] border border-[#ECE8FF] bg-[#F7F5FF] p-3.5">
            <p className="text-[12px] font-semibold text-[#5D38FF]">
              Buying behavior
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-[#3F3A52]">
              {profile.behaviorNote}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
