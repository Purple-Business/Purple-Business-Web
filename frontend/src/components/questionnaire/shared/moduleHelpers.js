import { useState } from "react";

export function useStepNavigation(totalSteps, onBack, onComplete) {
  const [step, setStep] = useState(1);

  const handlePrev = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    } else {
      onBack();
    }
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return { step, handlePrev, handleNext };
}

export function toggleSelection(setData, field, id) {
  setData((prev) => {
    const current = prev[field] || [];
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    return { ...prev, [field]: next };
  });
}
