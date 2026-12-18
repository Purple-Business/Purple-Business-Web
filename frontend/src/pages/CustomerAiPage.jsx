import { useState } from "react";
import { toast } from "sonner";
import { CUSTOMER_AI_TEST_IDS } from "@/components/customer-ai/customerAiData";
import {
  getCustomerAiAvatar,
  useCustomerAiState,
} from "@/components/customer-ai/shared/customerAiHelpers";
import CustomerAiHeader from "@/components/customer-ai/shared/CustomerAiHeader";
import CustomerAiMetricsStrip from "@/components/customer-ai/shared/CustomerAiMetricsStrip";
import CustomerAiPersonaCard from "@/components/customer-ai/shared/CustomerAiPersonaCard";
import CustomerAiTabToggle from "@/components/customer-ai/shared/CustomerAiTabToggle";
import CustomerAiCreateModal from "@/components/customer-ai/modules/CustomerAiCreateModal";
import CustomerAiExperienceTab from "@/components/customer-ai/modules/CustomerAiExperienceTab";
import CustomerAiAboutTab from "@/components/customer-ai/modules/CustomerAiAboutTab";
import CustomerAiChatModal from "@/components/customer-ai/modules/CustomerAiChatModal";
import CustomerAiActionModal from "@/components/customer-ai/modules/CustomerAiActionModal";

export default function CustomerAiPage() {
  const {
    profile,
    stages,
    messages,
    createCustomerAiProfile,
    updateCustomerAiProfile,
    updateCustomerAiStepNote,
    appendCustomerAiMessage,
  } = useCustomerAiState();

  const [activeTab, setActiveTab] = useState("experience");
  const [createOpen, setCreateOpen] = useState(!profile.isCreated);
  const [chatOpen, setChatOpen] = useState(false);
  const [actionContext, setActionContext] = useState(null);

  const activeAvatar = getCustomerAiAvatar(profile.avatarId);

  const handleCreateSubmit = ({ name, avatarId }) => {
    createCustomerAiProfile({ name, avatarId });
    setCreateOpen(false);
    toast.success(`${name} is ready!`);
  };

  const openEditTargetModal = () => {
    setActionContext({
      kind: "target",
      title: "Edit target customers",
      description: "Update the customer segment your Customer AI represents.",
      label: "Target customer summary",
      placeholder: "E.g. 16–30 year old foodies in Hyderabad",
      initialValue: profile.targetSummary,
    });
  };

  const openStepActionModal = (stage, step) => {
    const isImprove = step.actionType === "improve";
    setActionContext({
      kind: "step",
      stageId: stage.id,
      stepId: step.id,
      title: isImprove ? `Improve: ${step.title}` : `Modify: ${step.title}`,
      description: `${stage.stageLabel} · ${stage.title}`,
      label: isImprove ? "Improvement plan" : "Experience note",
      placeholder: isImprove
        ? "Describe what to improve for this touchpoint..."
        : "Describe how you want to modify this step...",
      initialValue: step.note || "",
    });
  };

  const handleActionSave = (text) => {
    if (!actionContext) return;
    if (actionContext.kind === "target") {
      updateCustomerAiProfile({ targetSummary: text });
      toast.success("Target customers updated");
    } else if (actionContext.kind === "step") {
      updateCustomerAiStepNote(actionContext.stageId, actionContext.stepId, text);
      toast.success("Step note saved");
    }
    setActionContext(null);
  };

  return (
    <div
      data-testid={CUSTOMER_AI_TEST_IDS.page}
      className="mx-auto w-full max-w-[560px] px-4 pb-10 sm:px-6"
    >
      <CustomerAiHeader />

      <div className="space-y-5">
        <CustomerAiMetricsStrip />

        <CustomerAiPersonaCard
          profile={profile}
          avatar={activeAvatar}
          onEditTarget={openEditTargetModal}
          onOpenChat={() => setChatOpen(true)}
        />

        <CustomerAiTabToggle
          activeTab={activeTab}
          onChangeTab={setActiveTab}
        />

        {activeTab === "experience" ? (
          <CustomerAiExperienceTab
            stages={stages}
            onStepAction={openStepActionModal}
          />
        ) : (
          <CustomerAiAboutTab
            profile={profile}
            onEditProfile={openEditTargetModal}
          />
        )}
      </div>

      <CustomerAiCreateModal
        open={createOpen}
        onOpenChange={setCreateOpen}
        initialName={profile.isCreated ? profile.name : ""}
        initialAvatarId={profile.avatarId}
        onSubmit={handleCreateSubmit}
      />

      <CustomerAiChatModal
        open={chatOpen}
        onOpenChange={setChatOpen}
        profile={profile}
        avatar={activeAvatar}
        messages={messages}
        onAppendMessage={appendCustomerAiMessage}
      />

      <CustomerAiActionModal
        open={Boolean(actionContext)}
        onOpenChange={(isOpen) => {
          if (!isOpen) setActionContext(null);
        }}
        title={actionContext?.title || ""}
        description={actionContext?.description || ""}
        label={actionContext?.label || ""}
        placeholder={actionContext?.placeholder || ""}
        initialValue={actionContext?.initialValue || ""}
        onSave={handleActionSave}
      />
    </div>
  );
}
