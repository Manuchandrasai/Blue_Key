import React from 'react';
import { Clock, CheckCircle, Phone, Mail, MapPin } from 'lucide-react';
import { useChatContext } from '../context/ChatContext';

const SupportTickets: React.FC = () => {
  const { supportRequests, markAsRead } = useChatContext();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Support Tickets</h2>
        <div className="text-sm text-gray-500">
          {supportRequests.length} total tickets
        </div>
      </div>

      <div className="space-y-4">
        {supportRequests.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No support tickets</h3>
            <p className="text-gray-500">All caught up! No pending support requests.</p>
          </div>
        ) : (
          supportRequests.map((ticket) => (
            <div
              key={ticket.id}
              className={`bg-white rounded-lg shadow border-l-4 ${
                ticket.isRead ? 'border-gray-300' : 'border-blue-500'
              } p-6`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{ticket.name}</h3>
                  <p className="text-sm text-gray-500">Category: {ticket.category}</p>
                  <p className="text-xs text-gray-400">{formatDate(ticket.timestamp)}</p>
                </div>
                <div className="flex items-center space-x-2">
                  {!ticket.isRead && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                      New
                    </span>
                  )}
                  <button
                    onClick={() => markAsRead(ticket.id)}
                    className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                      ticket.isRead
                        ? 'bg-gray-100 text-gray-600'
                        : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                    }`}
                  >
                    {ticket.isRead ? 'Read' : 'Mark as Read'}
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">{ticket.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">{ticket.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600 md:col-span-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{ticket.address}</span>
                </div>
              </div>
              
              {ticket.message && (
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-sm text-gray-700">{ticket.message}</p>
                </div>
              )}
              
              <div className="flex justify-end space-x-2 mt-4">
                <button className="px-4 py-2 bg-blue-900 text-white text-sm rounded-lg hover:bg-blue-800 transition-colors">
                  <a href={`tel:${ticket.phone}`}>Call Customer</a>
                </button>
                <button 
                  onClick={() => markAsRead(ticket.id)}
                  className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                >
                  {ticket.isRead ? 'Resolved' : 'Mark Resolved'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SupportTickets;