import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Phone, MapPin, CheckCircle } from 'lucide-react';

const INDIAN_STATES_AND_UTS = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
  'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
];

const ProfilePage = () => {
  const { user, updateProfile } = useContext(AuthContext);

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [mobile, setMobile] = useState(user?.address?.mobile || user?.phone || '');
  const [houseNo, setHouseNo] = useState(user?.address?.houseNo || '');
  const [street, setStreet] = useState(user?.address?.street || '');
  const [landmark, setLandmark] = useState(user?.address?.landmark || '');
  const [city, setCity] = useState(user?.address?.city || '');
  const [district, setDistrict] = useState(user?.address?.district || '');
  const [state, setState] = useState(user?.address?.state || 'Maharashtra');
  const [pinCode, setPinCode] = useState(user?.address?.pinCode || user?.address?.zipCode || '');
  const [password, setPassword] = useState('');

  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      if (user.name) setName(user.name);
      if (user.email) setEmail(user.email);
      if (user.phone) setMobile(user.phone);
      if (user.address) {
        if (user.address.mobile) setMobile(user.address.mobile);
        if (user.address.houseNo) setHouseNo(user.address.houseNo);
        if (user.address.street) setStreet(user.address.street);
        if (user.address.landmark) setLandmark(user.address.landmark);
        if (user.address.city) setCity(user.address.city);
        if (user.address.district) setDistrict(user.address.district);
        if (user.address.state) setState(user.address.state);
        if (user.address.pinCode) setPinCode(user.address.pinCode);
      }
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setError('');

    // Mobile Validation
    const cleanMobile = mobile.replace(/[^0-9]/g, '');
    const mobileRegex = /^[6-9]\d{9}$/;
    if (cleanMobile && !mobileRegex.test(cleanMobile)) {
      setError('Mobile number must be exactly 10 digits and start with 6, 7, 8, or 9');
      return;
    }

    // PIN code validation
    if (pinCode && !/^\d{6}$/.test(pinCode.trim())) {
      setError('PIN code must be exactly 6 digits');
      return;
    }

    setLoading(true);

    try {
      await updateProfile({
        name,
        email,
        phone: cleanMobile,
        address: {
          fullName: name,
          mobile: cleanMobile,
          houseNo,
          street,
          landmark,
          city,
          district,
          state,
          pinCode: pinCode.trim(),
          country: 'India',
        },
        password: password || undefined,
      });
      setMsg('Profile and Indian address updated successfully!');
      setPassword('');
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-brand-600 text-white font-black text-xl flex items-center justify-center shadow-md">
          {user?.name?.charAt(0).toUpperCase() || 'U'}
        </div>
        <div>
          <h1 className="text-2xl font-black text-slate-900">{user?.name}</h1>
          <p className="text-xs text-gray-500 flex items-center space-x-1">
            <span>{user?.email}</span>
            <span className="bg-brand-100 text-brand-800 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ml-2">
              {user?.role}
            </span>
          </p>
        </div>
      </div>

      {msg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-4 rounded-2xl text-xs font-semibold mb-6 flex items-center space-x-2">
          <CheckCircle className="w-4 h-4" />
          <span>{msg}</span>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl text-xs font-semibold mb-6">
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl space-y-6">
        <h3 className="font-black text-slate-900 text-base pb-3 border-b border-gray-100">
          Personal Information
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Full Name</label>
            <div className="relative">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl pl-9 pr-4 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
              />
              <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl pl-9 pr-4 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
                />
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Mobile Number (+91)</label>
              <div className="relative">
                <input
                  type="tel"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/[^0-9]/g, ''))}
                  placeholder="9876543210"
                  className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl pl-9 pr-4 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
                />
                <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">New Password (leave blank to keep current)</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-4 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
            />
          </div>
        </div>

        <h3 className="font-black text-slate-900 text-base pt-4 pb-3 border-b border-gray-100 flex items-center space-x-2">
          <MapPin className="w-4 h-4 text-brand-600" />
          <span>Default Indian Shipping Address</span>
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">House No. / Flat No.</label>
            <input
              type="text"
              value={houseNo}
              onChange={(e) => setHouseNo(e.target.value)}
              placeholder="Flat 101, Block A"
              className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-4 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Street / Area / Locality</label>
            <input
              type="text"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              placeholder="MG Road, Indiranagar"
              className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-4 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Landmark (Optional)</label>
            <input
              type="text"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              placeholder="Near Metro Station"
              className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-4 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Bengaluru"
                className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">District</label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="Bengaluru Urban"
                className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">State / Union Territory</label>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none font-medium"
              >
                {INDIAN_STATES_AND_UTS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">PIN Code (6 digits)</label>
              <input
                type="text"
                maxLength={6}
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="560038"
                className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Country</label>
            <input
              type="text"
              readOnly
              value="India"
              className="w-full bg-gray-100 border border-gray-200 text-sm rounded-xl px-4 py-2.5 text-gray-500 font-semibold cursor-not-allowed"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold py-3.5 rounded-2xl shadow-lg transition"
        >
          {loading ? 'Saving Changes...' : 'Save Profile Changes'}
        </button>

      </form>
    </div>
  );
};

export default ProfilePage;
