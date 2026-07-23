import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';
import { MapPin, CreditCard, CheckCircle, ShieldCheck, Truck } from 'lucide-react';
import AuthModal from '../components/AuthModal';

const INDIAN_STATES_AND_UTS = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
  'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
];

const CheckoutPage = () => {
  const { cartItems, cartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const [fullName, setFullName] = useState(user?.address?.fullName || user?.name || '');
  const [mobile, setMobile] = useState(user?.address?.mobile || user?.phone || '');
  const [houseNo, setHouseNo] = useState(user?.address?.houseNo || '');
  const [street, setStreet] = useState(user?.address?.street || '');
  const [landmark, setLandmark] = useState(user?.address?.landmark || '');
  const [city, setCity] = useState(user?.address?.city || '');
  const [district, setDistrict] = useState(user?.address?.district || '');
  const [state, setState] = useState(user?.address?.state || 'Maharashtra');
  const [pinCode, setPinCode] = useState(user?.address?.pinCode || '');
  const country = 'India';

  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.address) {
      if (user.address.fullName) setFullName(user.address.fullName);
      if (user.address.mobile) setMobile(user.address.mobile);
      if (user.address.houseNo) setHouseNo(user.address.houseNo);
      if (user.address.street) setStreet(user.address.street);
      if (user.address.landmark) setLandmark(user.address.landmark);
      if (user.address.city) setCity(user.address.city);
      if (user.address.district) setDistrict(user.address.district);
      if (user.address.state) setState(user.address.state);
      if (user.address.pinCode) setPinCode(user.address.pinCode);
    }
  }, [user]);

  const tax = cartTotal * 0.05; // 5% GST
  const deliveryFee = cartTotal > 500 || cartTotal === 0 ? 0 : 49;
  const grandTotal = cartTotal + tax + deliveryFee;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');

    if (!user) {
      setIsAuthOpen(true);
      return;
    }

    // Validation
    if (!fullName.trim()) {
      setError('Please enter your Full Name');
      return;
    }

    // Mobile Validation: Exactly 10 digits starting with 6,7,8,9
    const mobileRegex = /^[6-9]\d{9}$/;
    const cleanMobile = mobile.replace(/[^0-9]/g, '');
    if (!mobileRegex.test(cleanMobile)) {
      setError('Mobile Number must be exactly 10 digits and start with 6, 7, 8, or 9 (+91)');
      return;
    }

    if (!houseNo.trim()) {
      setError('Please enter House No. / Flat No.');
      return;
    }

    if (!street.trim()) {
      setError('Please enter Street / Area / Locality');
      return;
    }

    if (!city.trim()) {
      setError('Please enter City');
      return;
    }

    if (!district.trim()) {
      setError('Please enter District');
      return;
    }

    if (!state.trim()) {
      setError('Please select a State / Union Territory');
      return;
    }

    // PIN Code Validation: Exactly 6 digits
    const pinRegex = /^\d{6}$/;
    if (!pinRegex.test(pinCode.trim())) {
      setError('PIN Code must be exactly 6 digits');
      return;
    }

    setLoading(true);

    try {
      const orderItems = cartItems.map((item) => ({
        product: item.productId,
        name: item.product?.name || 'Grocery Item',
        qty: item.quantity,
        price: item.price || item.product?.discountPrice || item.product?.price || 0,
        image: item.product?.image || '',
        unit: item.product?.unit || '1 unit',
      }));

      const shippingAddress = {
        fullName: fullName.trim(),
        mobile: cleanMobile,
        houseNo: houseNo.trim(),
        street: street.trim(),
        landmark: landmark.trim(),
        city: city.trim(),
        district: district.trim(),
        state: state.trim(),
        pinCode: pinCode.trim(),
        country: 'India',
      };

      const orderData = {
        orderItems,
        shippingAddress,
        paymentMethod,
        itemsPrice: cartTotal,
        taxPrice: tax,
        shippingPrice: deliveryFee,
        totalPrice: grandTotal,
      };

      const { data } = await API.post('/orders', orderData);
      await clearCart();
      setLoading(false);
      navigate(`/orders/${data._id}?success=true`);
    } catch (err) {
      console.error('Failed to place order:', err);
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-2xl font-black text-slate-900 mb-6">Delivery & Order Checkout</h1>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl text-xs font-semibold mb-6">
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Shipping Address & Payment */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Address Section */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
            <h2 className="font-extrabold text-base text-slate-900 flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-brand-600" />
              <span>1. Indian Delivery Address</span>
            </h2>

            <div className="space-y-3">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rajesh Kumar"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
                />
              </div>

              {/* Mobile Number (+91) */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Mobile Number (+91) * <span className="text-gray-400 font-normal">(10 digits, starts with 6-9)</span>
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3.5 rounded-l-xl border border-r-0 border-gray-200 bg-gray-100 text-gray-600 font-bold text-sm">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="9876543210"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full bg-gray-50 border border-gray-200 text-sm rounded-r-xl px-3.5 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* House No / Flat No */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">House No. / Flat No. *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Flat 402, Block B, Sunshine Apartments"
                  value={houseNo}
                  onChange={(e) => setHouseNo(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
                />
              </div>

              {/* Street / Area / Locality */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Street / Area / Locality *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. MG Road, Indiranagar Sector 2"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
                />
              </div>

              {/* Landmark (Optional) */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Landmark <span className="text-gray-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Near Metro Station / Behind City Mall"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
                />
              </div>

              {/* City & District */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">City *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bengaluru"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">District *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bengaluru Urban"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* State & PIN Code */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">State / Union Territory *</label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none font-medium text-slate-800"
                  >
                    {INDIAN_STATES_AND_UTS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">PIN Code * (6 digits)</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="560038"
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Country (Read only) */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Country</label>
                <input
                  type="text"
                  readOnly
                  value={country}
                  className="w-full bg-gray-100 border border-gray-200 text-sm rounded-xl px-3.5 py-2.5 text-gray-500 font-semibold cursor-not-allowed"
                />
              </div>

            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
            <h2 className="font-extrabold text-base text-slate-900 flex items-center space-x-2">
              <CreditCard className="w-5 h-5 text-brand-600" />
              <span>2. Indian Payment Option</span>
            </h2>

            <div className="space-y-3">
              <label
                onClick={() => setPaymentMethod('Cash on Delivery')}
                className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition ${
                  paymentMethod === 'Cash on Delivery'
                    ? 'border-brand-600 bg-brand-50/50 shadow-sm'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 rounded-full border-2 border-brand-600 flex items-center justify-center">
                    {paymentMethod === 'Cash on Delivery' && (
                      <div className="w-2 h-2 rounded-full bg-brand-600"></div>
                    )}
                  </div>
                  <div>
                    <span className="font-bold text-sm text-slate-900 block">Cash on Delivery (COD)</span>
                    <span className="text-xs text-gray-500">Pay cash upon doorstep delivery</span>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-brand-700 bg-brand-100 px-2.5 py-1 rounded-full">
                  Recommended
                </span>
              </label>

              <label
                onClick={() => setPaymentMethod('UPI / Net Banking')}
                className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition ${
                  paymentMethod === 'UPI / Net Banking'
                    ? 'border-brand-600 bg-brand-50/50 shadow-sm'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 rounded-full border-2 border-gray-400 flex items-center justify-center">
                    {paymentMethod === 'UPI / Net Banking' && (
                      <div className="w-2 h-2 rounded-full bg-brand-600"></div>
                    )}
                  </div>
                  <div>
                    <span className="font-bold text-sm text-slate-900 block">UPI / GPay / PhonePe / Paytm</span>
                    <span className="text-xs text-gray-500">Instant digital Indian UPI checkout</span>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-brand-700 bg-emerald-100 px-2 py-0.5 rounded">
                  Fastest
                </span>
              </label>
            </div>
          </div>

        </div>

        {/* Right Summary */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl space-y-6 sticky top-24">
            <h3 className="font-black text-slate-900 text-lg pb-3 border-b border-gray-100">
              Review Final Order
            </h3>

            {/* Items Preview */}
            <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar pr-1">
              {cartItems.map((item) => (
                <div key={item.productId} className="flex justify-between items-center text-xs">
                  <span className="font-medium text-gray-700 truncate max-w-[200px]">
                    {item.quantity}x {item.product?.name || 'Grocery Item'}
                  </span>
                  <span className="font-bold text-slate-900">
                    ₹{((item.price || item.product?.price || 0) * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-3 space-y-2 text-xs">
              <div className="flex justify-between text-gray-600 font-semibold">
                <span>Items Subtotal</span>
                <span>₹{cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 font-semibold">
                <span>GST (5%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 font-semibold">
                <span>Delivery Charge</span>
                <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between items-center text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
                <span>Total Amount Due</span>
                <span className="text-brand-700 text-xl">₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all text-sm flex items-center justify-center space-x-2"
            >
              <CheckCircle className="w-5 h-5" />
              <span>{loading ? 'Processing Order...' : 'Place Grocery Order'}</span>
            </button>

            <div className="text-center text-[11px] text-gray-400 font-semibold">
              🔒 256-Bit Encrypted Secure Indian Checkout
            </div>
          </div>
        </div>

      </form>

      {/* Auth Modal if user is guest */}
      {isAuthOpen && (
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          initialMode="login"
        />
      )}
    </div>
  );
};

export default CheckoutPage;
