import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ToastProvider } from './Welcome/components/common/Toast';
import { BusinessProvider } from './Welcome/context';
import MainLayout from './Welcome/components/layout/MainLayout';
import Welcome from './Welcome';
import ComingSoon from './Welcome/ComingSoon';
import Brand from './Brand';
import Timings from './Timings';
import Statistics from './Statistics';
import Reviews from './Reviews';
import Photos from './Photos';
import './Welcome/styles/global.css';

export default function PortalApp() {
  return (
    <div className="purple-business-portal">
      <ToastProvider>
        <BusinessProvider>
          <Routes>
            <Route element={<MainLayout />}>
              <Route index element={<Welcome />} />
              <Route path="customer" element={<ComingSoon title="Customers & Reviews" />} />
              <Route path="plan" element={<ComingSoon title="Growth & Planning" />} />
              <Route path="ads" element={<ComingSoon title="Campaigns & Advertising" />} />
              <Route path="tools" element={<ComingSoon title="Integrations & Tools" />} />
              <Route path="settings" element={<ComingSoon title="Business Settings" />} />
              <Route path="*" element={<ComingSoon title="Page Under Construction" />} />
            </Route>
            <Route path="brand" element={<Brand />} />
            <Route path="timings" element={<Timings />} />
            <Route path="statistics" element={<Statistics />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="photos" element={<Photos />} />
          </Routes>
        </BusinessProvider>
      </ToastProvider>
    </div>
  );
}
