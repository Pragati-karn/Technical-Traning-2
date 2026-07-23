import React from 'react';
import { X, Printer, Download, ShoppingBag } from 'lucide-react';

const InvoiceModal = ({ order, onClose }) => {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  const invoiceNumber = `GST-INV-${order._id.substring(order._id.length - 8).toUpperCase()}`;
  const orderDate = new Date(order.createdAt || Date.now()).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const addr = order.shippingAddress || {};
  const cgst = (order.taxPrice || 0) / 2;
  const sgst = (order.taxPrice || 0) / 2;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden border border-gray-100 my-8">
        
        {/* Modal Action Header (Hidden on Print) */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between no-print">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-brand-400" />
            <span className="font-extrabold text-sm">Tax Invoice #{invoiceNumber}</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center space-x-1 transition"
            >
              <Printer className="w-4 h-4" />
              <span>Print GST Invoice</span>
            </button>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Area */}
        <div id="printable-invoice" className="p-8 space-y-6 text-slate-800 bg-white">
          
          {/* Invoice Brand & GST Header */}
          <div className="flex justify-between items-start border-b border-gray-200 pb-6">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <div className="bg-brand-600 text-white p-1.5 rounded-lg">
                  <ShoppingBag className="w-6 h-6 stroke-[2.5]" />
                </div>
                <span className="text-2xl font-black text-brand-700 tracking-tight">FreshCart India</span>
              </div>
              <p className="text-xs text-slate-500 font-medium">10-Minute Superfast Indian Grocery Delivery</p>
              <p className="text-xs text-slate-700 font-bold mt-1">GSTIN: 27AAACF9988A1Z5</p>
              <p className="text-xs text-slate-500">FSSAI Lic. No: 10021022000123</p>
            </div>
            <div className="text-right">
              <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                ORIGINAL TAX INVOICE
              </span>
              <p className="text-sm font-extrabold text-slate-900">{invoiceNumber}</p>
              <p className="text-xs text-slate-500">Date: {orderDate}</p>
              <p className="text-xs text-slate-500">Place of Supply: {addr.state || 'Maharashtra'}</p>
            </div>
          </div>

          {/* Customer & Shipping Information */}
          <div className="grid grid-cols-2 gap-6 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs">
            <div>
              <h4 className="font-extrabold text-slate-900 uppercase text-[10px] tracking-wider mb-1 text-brand-700">
                Customer Details
              </h4>
              <p className="font-bold">{addr.fullName || order.user?.name || 'Customer'}</p>
              <p className="text-slate-600">{order.user?.email || 'N/A'}</p>
              <p className="text-slate-600">Mobile: +91 {addr.mobile || order.user?.phone || 'N/A'}</p>
            </div>
            <div>
              <h4 className="font-extrabold text-slate-900 uppercase text-[10px] tracking-wider mb-1 text-brand-700">
                Indian Delivery Address
              </h4>
              <p className="text-slate-700 font-semibold">{addr.houseNo ? `${addr.houseNo}, ` : ''}{addr.street}</p>
              {addr.landmark && <p className="text-slate-500 text-[11px]">Landmark: {addr.landmark}</p>}
              <p className="text-slate-700">
                {addr.city}, {addr.district ? `${addr.district}, ` : ''}{addr.state} - <span className="font-bold text-slate-900">PIN: {addr.pinCode}</span>
              </p>
              <p className="text-slate-700 font-medium">Country: {addr.country || 'India'}</p>
              <p className="font-semibold text-brand-800 mt-1">Payment Method: {order.paymentMethod}</p>
            </div>
          </div>

          {/* Order Item Table */}
          <div>
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase text-[10px] tracking-wider bg-slate-100/70">
                  <th className="py-2.5 px-3 rounded-l-lg">Item Description</th>
                  <th className="py-2.5 px-2 text-center">HSN Code</th>
                  <th className="py-2.5 px-2 text-center">Unit</th>
                  <th className="py-2.5 px-2 text-center">Qty</th>
                  <th className="py-2.5 px-2 text-right">Price (₹)</th>
                  <th className="py-2.5 px-3 text-right rounded-r-lg">Total (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {order.orderItems?.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="py-3 px-3 font-semibold text-slate-800 flex items-center space-x-2">
                      {item.image && (
                        <img src={item.image} alt={item.name} className="w-7 h-7 rounded object-cover border" />
                      )}
                      <span>{item.name}</span>
                    </td>
                    <td className="py-3 px-2 text-center text-slate-400 text-[11px]">040299</td>
                    <td className="py-3 px-2 text-center text-slate-500">{item.unit || '1 unit'}</td>
                    <td className="py-3 px-2 text-center font-bold text-slate-700">{item.qty}</td>
                    <td className="py-3 px-2 text-right text-slate-600">₹{item.price?.toFixed(2)}</td>
                    <td className="py-3 px-3 text-right font-extrabold text-slate-900">
                      ₹{(item.price * item.qty).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pricing Summary */}
          <div className="flex justify-end pt-4 border-t border-slate-200">
            <div className="w-72 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Items Subtotal:</span>
                <span>₹{order.itemsPrice?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>CGST (2.5%):</span>
                <span>₹{cgst.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>SGST (2.5%):</span>
                <span>₹{sgst.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery Charge:</span>
                <span>{order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice?.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-300">
                <span>Grand Total (INR):</span>
                <span className="text-brand-700">₹{order.totalPrice?.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="pt-6 border-t border-slate-100 text-center text-[11px] text-slate-400 space-y-1">
            <p className="font-semibold text-slate-600">Thank you for ordering with FreshCart India!</p>
            <p>This is a computer-generated tax invoice valid under Indian Goods and Services Tax Rules.</p>
            <p>For support, email support@freshcart.in or call +91 (800) 555-FRESH</p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default InvoiceModal;
