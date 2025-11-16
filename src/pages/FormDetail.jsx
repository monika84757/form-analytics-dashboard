import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import formsData from '../data/formsData.json';
import StatCard from '../components/Charts/StatCard';
import LineChart from '../components/Charts/LineChart';
import BarChart from '../components/Charts/BarChart';
import PieChart from '../components/Charts/PieChart';

const FormDetail = () => {
  const { id } = useParams();
  const [form, setForm] = useState(null);

  useEffect(() => {
    const foundForm = formsData.forms.find(f => f.id === id);
    setForm(foundForm);
  }, [id]);

  if (!form) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <div className="text-gray-500 mb-4">Form not found</div>
        <Link to="/forms" className="text-indigo-600 hover:text-indigo-800">
          ← Back to Forms List
        </Link>
      </div>
    );
  }

  const { name, description, status, createdAt, analytics } = form;

  // Prepare combined date data for line chart
  const combinedDateData = analytics.viewsByDate.map(viewItem => {
    const submissionItem = analytics.submissionsByDate.find(
      s => s.date === viewItem.date
    );
    return {
      date: viewItem.date,
      views: viewItem.views,
      submissions: submissionItem ? submissionItem.submissions : 0
    };
  });

  // Prepare device data for pie chart
  const deviceData = analytics.submissionsByDevice.map(item => ({
    device: item.device,
    count: item.count
  }));

  // Prepare status data for pie chart
  const statusData = analytics.submissionsByStatus.map(item => ({
    status: item.status,
    count: item.count
  }));

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 space-y-4 md:space-y-0">
        <div className="flex-1">
          <Link to="/forms" className="text-indigo-600 hover:text-indigo-800 text-sm mb-2 inline-block">
            ← Back to Forms List
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{name}</h1>
          <p className="text-gray-600 mt-2 text-sm md:text-base">{description}</p>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <span className={`px-4 py-2 rounded-full text-sm font-medium ${
            status === 'active' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-gray-100 text-gray-800'
          }`}>
            {status}
          </span>
          <div className="text-sm text-gray-500">
            Created: {new Date(createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Views"
          value={analytics.totalViews.toLocaleString()}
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
          value={analytics.totalSubmissions.toLocaleString()}
          color="green"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatCard
          title="Completion Rate"
          value={`${analytics.completionRate}%`}
          color="purple"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          }
        />
        <StatCard
          title="Avg Time"
          value={`${analytics.avgTimeToComplete} min`}
          subtitle="Average time to complete"
          color="orange"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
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
          title="Views & Submissions Over Time"
          color="#3B82F6"
          secondColor="#10B981"
        />
        <PieChart
          data={deviceData}
          dataKey="count"
          nameKey="device"
          title="Submissions by Device"
        />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PieChart
          data={statusData}
          dataKey="count"
          nameKey="status"
          title="Submission Status Distribution"
          colors={['#10B981', '#F59E0B']}
        />
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Form Information</h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">Form ID</p>
              <p className="text-sm font-medium text-gray-900">{id}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Status</p>
              <p className="text-sm font-medium text-gray-900 capitalize">{status}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Created Date</p>
              <p className="text-sm font-medium text-gray-900">{new Date(createdAt).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Description</p>
              <p className="text-sm text-gray-900">{description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormDetail;

