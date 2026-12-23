import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { businessApi } from '../services/api';
import { useToast } from '../components/common/Toast';

const BusinessContext = createContext(null);

export function BusinessProvider({ children }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pendingActions, setPendingActions] = useState({});
  const { showToast } = useToast();

  // Global modal state
  const [activeModal, setActiveModal] = useState(null);
  const [modalData, setModalData] = useState(null);

  // Fetch data on initial mount
  const refreshData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const profile = await businessApi.getMerchantProfile();
      setData(profile);
    } catch (err) {
      const message = err.message || 'Error communicating with backend';
      setError(message);
      showToast(message, 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  // Actions
  const runUpdate = async (key, operation, replaceData = true) => {
    setPendingActions((current) => ({ ...current, [key]: true }));
    try {
      const updated = await operation();
      if (replaceData) setData(updated);
      setError(null);
      return updated;
    } catch (err) {
      const message = err.message || 'Error communicating with backend';
      setError(message);
      showToast(message, 'error');
      return null;
    } finally {
      setPendingActions((current) => ({ ...current, [key]: false }));
    }
  };

  const updateProfile = (updates) =>
    runUpdate('updateProfile', () => businessApi.updateProfileDetails(updates));

  const updateOptimizationScore = (score) =>
    runUpdate('updateOptimizationScore', () => businessApi.updateOptimizationScore(score));

  const toggleAiFeature = (featureKey, enabled) =>
    runUpdate(`toggleAiFeature:${featureKey}`, () => businessApi.toggleAiFeature(featureKey, enabled));

  const toggleProductStatus = (productId) =>
    runUpdate(`toggleProductStatus:${productId}`, () => businessApi.toggleProductAvailability(productId));

  const replyToReview = (reviewId, replyText) =>
    runUpdate(`replyToReview:${reviewId}`, () => businessApi.replyToReview(reviewId, replyText));

  const updateLegal = (legalUpdates) =>
    runUpdate('updateLegal', () => businessApi.updateLegalCredentials(legalUpdates));

  const syncPos = () =>
    runUpdate('syncPos', () => businessApi.syncPosTelemetry(), false);

  const value = {
    data,
    loading,
    error,
    pendingActions,
    refreshData,
    updateProfile,
    updateOptimizationScore,
    toggleAiFeature,
    toggleProductStatus,
    replyToReview,
    updateLegal,
    syncPos,
    activeModal,
    setActiveModal,
    modalData,
    setModalData,
  };

  return (
    <BusinessContext.Provider value={value}>
      {children}
    </BusinessContext.Provider>
  );
}

export function useBusiness() {
  const ctx = useContext(BusinessContext);
  if (!ctx) {
    throw new Error('useBusiness must be used within a BusinessProvider');
  }
  return ctx;
}
