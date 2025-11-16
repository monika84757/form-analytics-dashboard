/**
 * Utility functions for analytics calculations and data processing
 */

/**
 * Calculate completion rate percentage
 * @param {number} views - Total views
 * @param {number} submissions - Total submissions
 * @returns {number} Completion rate percentage
 */
export const calculateCompletionRate = (views, submissions) => {
  if (views === 0) return 0;
  return Math.round((submissions / views) * 100 * 10) / 10;
};

/**
 * Format date string to a more readable format
 * @param {string} dateString - Date string in YYYY-MM-DD format
 * @returns {string} Formatted date string
 */
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

/**
 * Get the last N days of data
 * @param {Array} dataArray - Array of date-based data
 * @param {number} days - Number of days to return
 * @returns {Array} Last N days of data
 */
export const getLastNDays = (dataArray, days = 7) => {
  return dataArray.slice(-days);
};

/**
 * Calculate total from array of objects with count property
 * @param {Array} dataArray - Array of objects with count property
 * @returns {number} Total count
 */
export const calculateTotal = (dataArray) => {
  return dataArray.reduce((sum, item) => sum + (item.count || 0), 0);
};

/**
 * Filter forms by status
 * @param {Array} forms - Array of form objects
 * @param {string} status - Status to filter by ('active' or 'inactive')
 * @returns {Array} Filtered forms
 */
export const filterFormsByStatus = (forms, status) => {
  if (!status || status === 'all') return forms;
  return forms.filter(form => form.status === status);
};

/**
 * Search forms by name or description
 * @param {Array} forms - Array of form objects
 * @param {string} searchQuery - Search query string
 * @returns {Array} Filtered forms
 */
export const searchForms = (forms, searchQuery) => {
  if (!searchQuery) return forms;
  const query = searchQuery.toLowerCase();
  return forms.filter(form => 
    form.name.toLowerCase().includes(query) ||
    form.description.toLowerCase().includes(query)
  );
};

/**
 * Sort forms by various criteria
 * @param {Array} forms - Array of form objects
 * @param {string} sortBy - Sort criteria ('name', 'views', 'submissions', 'completionRate', 'createdAt')
 * @param {string} order - Sort order ('asc' or 'desc')
 * @returns {Array} Sorted forms
 */
export const sortForms = (forms, sortBy = 'name', order = 'asc') => {
  const sorted = [...forms].sort((a, b) => {
    let aValue, bValue;
    
    switch (sortBy) {
      case 'name':
        aValue = a.name.toLowerCase();
        bValue = b.name.toLowerCase();
        break;
      case 'views':
        aValue = a.analytics.totalViews;
        bValue = b.analytics.totalViews;
        break;
      case 'submissions':
        aValue = a.analytics.totalSubmissions;
        bValue = b.analytics.totalSubmissions;
        break;
      case 'completionRate':
        aValue = a.analytics.completionRate;
        bValue = b.analytics.completionRate;
        break;
      case 'createdAt':
        aValue = new Date(a.createdAt);
        bValue = new Date(b.createdAt);
        break;
      default:
        return 0;
    }
    
    if (aValue < bValue) return order === 'asc' ? -1 : 1;
    if (aValue > bValue) return order === 'asc' ? 1 : -1;
    return 0;
  });
  
  return sorted;
};

/**
 * Aggregate analytics data from multiple forms
 * @param {Array} forms - Array of form objects
 * @returns {Object} Aggregated statistics
 */
export const aggregateAnalytics = (forms) => {
  const totals = forms.reduce((acc, form) => {
    acc.totalViews += form.analytics.totalViews;
    acc.totalSubmissions += form.analytics.totalSubmissions;
    return acc;
  }, { totalViews: 0, totalSubmissions: 0 });
  
  const avgCompletionRate = forms.length > 0
    ? forms.reduce((sum, form) => sum + form.analytics.completionRate, 0) / forms.length
    : 0;
  
  return {
    totalForms: forms.length,
    totalViews: totals.totalViews,
    totalSubmissions: totals.totalSubmissions,
    avgCompletionRate: Math.round(avgCompletionRate * 10) / 10
  };
};

/**
 * Get top performing forms
 * @param {Array} forms - Array of form objects
 * @param {number} count - Number of top forms to return
 * @param {string} metric - Metric to sort by ('views', 'submissions', 'completionRate')
 * @returns {Array} Top performing forms
 */
export const getTopForms = (forms, count = 5, metric = 'submissions') => {
  return sortForms(forms, metric, 'desc').slice(0, count);
};

/**
 * Combine date-based data for overall trend
 * @param {Array} forms - Array of form objects
 * @returns {Array} Combined date-based data
 */
export const combineDateData = (forms) => {
  const dateMap = new Map();
  
  forms.forEach(form => {
    form.analytics.viewsByDate.forEach(item => {
      const existing = dateMap.get(item.date) || { date: item.date, views: 0, submissions: 0 };
      existing.views += item.views;
      dateMap.set(item.date, existing);
    });
    
    form.analytics.submissionsByDate.forEach(item => {
      const existing = dateMap.get(item.date) || { date: item.date, views: 0, submissions: 0 };
      existing.submissions += item.submissions;
      dateMap.set(item.date, existing);
    });
  });
  
  return Array.from(dateMap.values()).sort((a, b) => 
    new Date(a.date) - new Date(b.date)
  );
};

