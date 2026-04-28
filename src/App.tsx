/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MainLayout } from '@/components/ui/layout/MainLayout';
import HomePage from '@/pages/HomePage';
import LibraryHome from '@/pages/digital-library/LibraryHome';
import LibraryAuth from '@/pages/digital-library/LibraryAuth';
import LibraryDashboard from '@/pages/digital-library/LibraryDashboard';
import BloodDonationHome from '@/pages/blood-donation/BloodDonationHome';
import DonateBlood from '@/pages/blood-donation/DonateBlood';
import RequestBlood from '@/pages/blood-donation/RequestBlood';
import BloodDashboard from '@/pages/blood-donation/BloodDashboard';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          
          <Route path="library">
            <Route index element={<LibraryHome />} />
            <Route path="auth" element={<LibraryAuth />} />
            <Route path="dashboard" element={<LibraryDashboard />} />
          </Route>
          
          <Route path="blood-donation">
            <Route index element={<BloodDonationHome />} />
            <Route path="donate" element={<DonateBlood />} />
            <Route path="request" element={<RequestBlood />} />
            <Route path="dashboard" element={<BloodDashboard />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}
