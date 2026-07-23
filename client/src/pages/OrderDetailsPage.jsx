import React, { useState, useEffect } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import API from '../services/api';
import { Package, MapPin, Clock, FileText, CheckCircle, ArrowLeft, Truck, Zap } from 'lucide-react';
import InvoiceModal from '../components/InvoiceModal';

const OrderDetailsPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const isNewOrder = searchParams.get('success') === 'true';

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showInvoice, setShowInvoice] = useState(false);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const { data } = await API.get(`/orders/${id}`);
      setOrder(data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch order:', err);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 flex justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-600"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-xl font-bold text-gray-800">Order Not Found</h2>
        <Link to="/orders" className="text-brand-600 font-bold hover:underline mt-4 inline-block">
          Return to Orders
        </Link>
      </div>
    );
  }

  const addr = order.shippingAddress || {};

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link
        to="/orders"
        className="inline-flex items-center space-x-2 text-xs font-bold text-gray-600 hover:text-brand-600 mb-6 bg-white px-3 py-1.5 rounded-full border border-gray-200 shadow-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Order History</span>
      </Link>

      {/* New Order Success Alert */}
      {isNewOrder && (
        <div className="bg-emerald-600 text-white p-6 rounded-3xl shadow-xl mb-6 flex items-center space-x-4">
          <CheckCircle className="w-10 h-10 text-emerald-200 shrink-0" />
          <div>
            <h2 className="text-lg font-black">Order Placed Successfully!</h2>
            <p className="text-xs text-emerald-100 mt-0.5">
              Your grocery items are being packed now. Estimated delivery in <strong className="text-amber-300">10-15 minutes</strong>.
            </p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden p-6 md:p-8 space-y-6">
        
        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-4 pb-6 border-b border-gray-100">
          <div>
            <span className="text-xs text-gray-400 font-bold uppercase tracking-wider block">
              Order Reference
            </span>
            <h1 className="text-xl font-black text-slate-900">
              #{order._id.substring(order._id.length - 8).toUpperCase()}
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <span className="bg-brand-100 text-brand-800 text-xs font-extrabold px-3 py-1 rounded-full uppercase border border-brand-200">
              {order.orderStatus}
            </span>
            <button
              onClick={() => setShowInvoice(true)}
              className="bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold px-4 py-2 rounded-full flex items-center space-x-1.5 shadow-sm transition"
            >
              <FileText className="w-4 h-4" />
              <span>Print / Download GST Invoice</span>
            </button>
          </div>
        </div>

        {/* Live Delivery Status Tracker */}
        <div className="bg-gradient-to-r from-brand-50 to-emerald-50 p-4 rounded-2xl border border-brand-100">
          <div className="flex items-center space-x-3 mb-2">
            <Zap className="w-5 h-5 text-amber-500 fill-amber-500" />
            <h4 className="font-extrabold text-sm text-slate-900">Estimated Delivery: 10 - 15 Mins</h4>
          </div>
          <p className="text-xs text-slate-600">
            Payment Mode: <strong className="text-brand-800">{order.paymentMethod}</strong> (Status: {order.isPaid ? 'Paid' : 'Pending'})
          </p>
        </div>

        {/* Shipping Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 p-4 rounded-2xl border border-gray-100 text-xs">
          <div>
            <h4 className="font-extrabold text-gray-800 uppercase tracking-wider mb-2 flex items-center space-x-1">
              <MapPin className="w-4 h-4 text-brand-600" />
              <span>Indian Delivery Address</span>
            </h4>
            <p className="font-bold text-slate-900">{addr.fullName || order.user?.name}</p>
            <p className="font-semibold text-gray-700">{addr.houseNo ? `${addr.houseNo}, ` : ''}{addr.street}</p>
            {addr.landmark && <p className="text-gray-500">Landmark: {addr.landmark}</p>}
            <p className="text-gray-600">
              {addr.city}, {addr.district ? `${addr.district}, ` : ''}{addr.state} - <strong className="text-slate-900">PIN Code: {addr.pinCode}</strong>
            </p>
            <p className="text-gray-600 font-medium">Country: {addr.country || 'India'}</p>
            <p className="text-gray-600 mt-1">Mobile: +91 {addr.mobile || order.user?.phone}</p>
          </div>

          <div>
            <h4 className="font-extrabold text-gray-800 uppercase tracking-wider mb-2 flex items-center space-x-1">
              <Clock className="w-4 h-4 text-brand-600" />
              <span>Order Summary</span>
            </h4>
            <p className="text-gray-600">Placed on: {new Date(order.createdAt).toLocaleString('en-IN')}</p>
            <p className="text-gray-600">Payment Method: {order.paymentMethod}</p>
            <p className="text-gray-600">Delivery Status: <span className="font-bold text-brand-700">{order.orderStatus}</span></p>
          </div>
        </div>

        {/* Items Table */}
        <div>
          <h3 className="font-extrabold text-sm text-gray-800 mb-3">Order Items</h3>
          <div className="space-y-3">
            {order.orderItems?.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-100 text-xs"
              >
                <div className="flex items-center space-x-3">
                  {item.image && (
                    <img src={item.image} alt={item.name} className="w-12 h-12 object-contain bg-white p-1 rounded-xl border" />
                  )}
                  <div>
                    <h5 className="font-bold text-gray-800">{item.name}</h5>
                    <p className="text-gray-400">{item.unit || '1 unit'}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-bold text-gray-700 block">
                    {item.qty} x ₹{item.price?.toFixed(2)}
                  </span>
                  <span className="font-extrabold text-slate-900 text-sm">
                    ₹{(item.qty * item.price).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Total Cost */}
        <div className="pt-4 border-t border-gray-100 flex justify-end">
          <div className="w-64 space-y-2 text-xs">
            <div className="flex justify-between text-gray-600">
              <span>Items Total:</span>
              <span>₹{order.itemsPrice?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>GST (5%):</span>
              <span>₹{order.taxPrice?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery Fee:</span>
              <span>{order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice?.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-gray-200">
              <span>Grand Total:</span>
              <span className="text-brand-700">₹{order.totalPrice?.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Printable Invoice Modal */}
      {showInvoice && (
        <InvoiceModal order={order} onClose={() => setShowInvoice(false)} />
      )}
    </div>
  );
};

export default OrderDetailsPage;
