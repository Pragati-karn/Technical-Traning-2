import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import { Package, Clock, Eye, FileText, ChevronRight } from 'lucide-react';
import InvoiceModal from '../components/InvoiceModal';

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState(null);

  useEffect(() => {
    fetchMyOrders();
  }, []);

  const fetchMyOrders = async () => {
    try {
      const { data } = await API.get('/orders/myorders');
      setOrders(data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch orders:', err);
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Out for Delivery':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Processing':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 flex justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-600"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-brand-50 text-brand-600 rounded-xl">
          <Package className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-slate-900">Your Order History</h1>
          <p className="text-xs text-gray-500">Track current & past grocery deliveries</p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 max-w-md mx-auto my-8 shadow-sm">
          <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-gray-800 mb-1">No Orders Found</h3>
          <p className="text-xs text-gray-500 mb-4">You haven't placed any grocery orders yet.</p>
          <Link
            to="/"
            className="inline-block bg-brand-600 text-white text-xs font-bold px-5 py-2.5 rounded-full hover:bg-brand-700 transition"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const formattedDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <div
                key={order._id}
                className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition space-y-4"
              >
                <div className="flex flex-wrap justify-between items-start gap-2 pb-3 border-b border-gray-100">
                  <div>
                    <span className="text-xs font-extrabold text-brand-700 block">
                      Order #{order._id.substring(order._id.length - 8).toUpperCase()}
                    </span>
                    <span className="text-[11px] text-gray-400 font-medium flex items-center mt-0.5">
                      <Clock className="w-3 h-3 mr-1" />
                      {formattedDate}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span
                      className={`text-[11px] font-extrabold px-3 py-1 rounded-full border uppercase tracking-wider ${getStatusBadge(
                        order.orderStatus
                      )}`}
                    >
                      {order.orderStatus}
                    </span>

                    <button
                      onClick={() => setSelectedInvoiceOrder(order)}
                      className="bg-gray-100 hover:bg-brand-50 text-gray-700 hover:text-brand-700 text-xs font-bold px-3 py-1 rounded-full flex items-center space-x-1 border border-gray-200 transition"
                      title="Download/Print GST Invoice"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">GST Invoice</span>
                    </button>
                  </div>
                </div>

                {/* Items Summary */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-1">
                    {order.orderItems?.slice(0, 4).map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-2 bg-gray-50 p-1.5 rounded-xl border border-gray-100 shrink-0">
                        {item.image && (
                          <img src={item.image} alt={item.name} className="w-8 h-8 object-contain rounded" />
                        )}
                        <span className="text-xs font-semibold text-gray-700">
                          {item.name} <strong className="text-gray-400">x{item.qty}</strong>
                        </span>
                      </div>
                    ))}
                    {order.orderItems?.length > 4 && (
                      <span className="text-xs text-gray-400 font-bold bg-gray-100 px-2 py-1 rounded-lg">
                        +{order.orderItems.length - 4} more
                      </span>
                    )}
                  </div>

                  <div className="text-right pl-4 border-l border-gray-100">
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">Total</span>
                    <span className="text-base font-extrabold text-slate-900">
                      ₹{order.totalPrice?.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* View Details Link */}
                <div className="pt-2 border-t border-gray-50 flex justify-end">
                  <Link
                    to={`/orders/${order._id}`}
                    className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center space-x-1"
                  >
                    <span>View Delivery Details</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Invoice Modal */}
      {selectedInvoiceOrder && (
        <InvoiceModal
          order={selectedInvoiceOrder}
          onClose={() => setSelectedInvoiceOrder(null)}
        />
      )}
    </div>
  );
};

export default OrderHistoryPage;
