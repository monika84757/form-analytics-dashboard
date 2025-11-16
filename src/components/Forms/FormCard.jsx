import { Link } from 'react-router-dom';

const FormCard = ({ form }) => {
  const { id, name, description, status, analytics, createdAt } = form;

  return (
    <Link to={`/forms/${id}`} className="block">
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300 h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{name}</h3>
            <p className="text-sm text-gray-600 line-clamp-2 mb-3">{description}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            status === 'active' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-gray-100 text-gray-800'
          }`}>
            {status}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Views</p>
            <p className="text-lg font-semibold text-gray-900">{analytics.totalViews.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Submissions</p>
            <p className="text-lg font-semibold text-gray-900">{analytics.totalSubmissions.toLocaleString()}</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div>
            <p className="text-xs text-gray-500 mb-1">Completion Rate</p>
            <p className="text-sm font-semibold text-indigo-600">{analytics.completionRate}%</p>
          </div>
          <div className="text-xs text-gray-500">
            Created: {new Date(createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default FormCard;

