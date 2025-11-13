"use client";
import React from 'react';
import MainLayout from '../layout/main-layout';
import Sidebar from '../layout/sidebar';
import Navbar from '../layout/navbar';
import Card from '../global/card';
import Footer from '../layout/footer';

const DashboardPage = () => (
  <MainLayout
    sidebar={<Sidebar role="admin" />}
    navbar={<Navbar />}
    footer={<Footer />}
  >
    <h1 className="text-3xl font-bold mb-6 text-black">Admin Dashboard</h1>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Card 1 */}
      <Card>
        <h2 className="text-xl font-semibold text-black mb-2">Total Courses</h2>
        <p className="text-gray-700 text-sm">Manage and edit all your published courses.</p>
        <p className="text-3xl font-bold mt-4 text-blue-600">24</p>
      </Card>

      {/* Card 2 */}
      <Card>
        <h2 className="text-xl font-semibold text-black mb-2">Total Students</h2>
        <p className="text-gray-700 text-sm">Track active learners enrolled in your courses.</p>
        <p className="text-3xl font-bold mt-4 text-green-600">128</p>
      </Card>

      {/* Card 3 */}
      <Card>
        <h2 className="text-xl font-semibold text-black mb-2">Revenue</h2>
        <p className="text-gray-700 text-sm">Monthly earnings from premium courses.</p>
        <p className="text-3xl font-bold mt-4 text-purple-600">₹45,000</p>
      </Card>
    </div>

    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Recent Activity */}
      <Card>
        <h2 className="text-xl font-semibold text-black mb-3">Recent Activity</h2>
        <ul className="text-sm text-gray-700 list-disc list-inside">
          <li>New course "AI Essentials" published</li>
          <li>5 students enrolled in "Web Development 101"</li>
          <li>Admin updated lesson content in "UI Design"</li>
        </ul>
      </Card>

      {/* System Notifications */}
      <Card>
        <h2 className="text-xl font-semibold text-black mb-3">System Notifications</h2>
        <ul className="text-sm text-gray-700 list-disc list-inside">
          <li>New LMS update available</li>
          <li>Maintenance scheduled on Sunday</li>
          <li>Backup completed successfully</li>
        </ul>
      </Card>
    </div>
  </MainLayout>
);

export default DashboardPage;
