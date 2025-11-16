import React, { useState, useEffect } from 'react';
import formsData from '../data/formsData.json';
import StatCard from '../components/Charts/StatCard';
import LineChart from '../components/Charts/LineChart';
import BarChart from '../components/Charts/BarChart';
import PieChart from '../components/Charts/PieChart';
import { aggregateAnalytics, combineDateData, getTopForms } from '../utils/analytics';

const Dashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(formsData);
  }, []);

  if (!data) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  const stats = aggregateAnalytics(data.forms);
  const combinedDateData = combineDateData(data.forms);
  const topForms = getTopForms(data.forms, 5, 'submissions');

  // Prepare device distribution data
  const deviceDistribution = data.forms.reduce((acc, form) => {
    form.analytics.submissionsByDevice.forEach(device => {
      const existing = acc.find(d => d.device === device.device);
      if (existing) {
        existing.count += device.count;
      } else {
        acc.push({ ...device });
      }
    });
    return acc;
  }, []);

  // Prepare top forms data for bar chart
  const topFormsChartData = topForms.map(form => ({
    name: form.name.length > 15 ? form.name.substring(0, 15) + '...' : form.name,
    value: form.analytics.totalSubmissions
  }));

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2 text-sm md:text-base">Overview of your forms analytics</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Forms"
          value={stats.totalForms}
          subtitle="Active forms"
          color="indigo"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          }
        />
        <StatCard
          title="Total Views"
          value={stats.totalViews.toLocaleString()}
          subtitle="All time views"
          color="blue"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          }
        />
        <StatCard
          title="Total Submissions"
          value={stats.totalSubmissions.toLocaleString()}
          subtitle="All time submissions"
          color="green"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatCard
          title="Avg Completion Rate"
          value={`${stats.avgCompletionRate}%`}
          subtitle="Average across all forms"
          color="purple"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          }
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChart
          data={combinedDateData}
          dataKey="views"
          secondDataKey="submissions"
          title="Views & Submissions Trend"
          color="#3B82F6"
          secondColor="#10B981"
        />
        <PieChart
          data={deviceDistribution}
          dataKey="count"
          nameKey="device"
          title="Submissions by Device"
        />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 gap-6">
        <BarChart
          data={topFormsChartData}
          dataKey="value"
          nameKey="name"
          title="Top 5 Forms by Submissions"
          color="#8B5CF6"
        />
      </div>
    </div>
  );
};

export default Dashboard;

