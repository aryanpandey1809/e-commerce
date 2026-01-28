import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { User, MapPin, Edit3, Plus, Trash2, Check, X } from 'lucide-react';
import { userAPI } from '../api/api';
import { useAuthStore } from '../store/authStore';

const Profile = () => {
  const { user } = useAuthStore();
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });
  const [addingAddress, setAddingAddress] = useState(false);
  const [addressForm, setAddressForm] = useState({
    type: 'home',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });

  // Fetch user addresses
  const { data: addressesData, refetch: refetchAddresses } = useQuery({
    queryKey: ['user-addresses'],
    queryFn: () => userAPI.getAddresses()
  });

  const addresses = addressesData?.data?.data?.addresses || [];

  const handleSaveProfile = async () => {
    // Implementation for saving profile
    setEditing(false);
  };

  const handleAddAddress = async () => {
    try {
      await userAPI.addAddress(addressForm);
      refetchAddresses();
      setAddingAddress(false);
      setAddressForm({
        type: 'home',
        address: '',
        city: '',
        state: '',
        pincode: ''
      });
    } catch (error) {
      console.error('Error adding address:', error);
    }
  };

  const handleDeleteAddress = async (addressId) => {
    try {
      await userAPI.deleteAddress(addressId);
      refetchAddresses();
    } catch (error) {
      console.error('Error deleting address:', error);
    }
  };

  const handleSetDefault = async (addressId) => {
    try {
      await userAPI.setDefaultAddress(addressId);
      refetchAddresses();
    } catch (error) {
      console.error('Error setting default address:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="text-center">
                <div className="mx-auto h-20 w-20 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                  <User className="h-10 w-10 text-primary-600" />
                </div>
                {editing ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-center"
                    />
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-center"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={handleSaveProfile}
                        className="flex-1 flex items-center justify-center py-2 bg-primary-600 text-white rounded-lg"
                      >
                        <Check className="h-4 w-4 mr-1" />
                        Save
                      </button>
                      <button
                        onClick={() => setEditing(false)}
                        className="flex-1 flex items-center justify-center py-2 bg-gray-200 text-gray-700 rounded-lg"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="text-xl font-semibold text-gray-900">{user?.name}</h2>
                    <p className="text-gray-600 mb-4">{user?.phone}</p>
                    {user?.email && <p className="text-gray-600 text-sm">{user.email}</p>}
                    <button
                      onClick={() => setEditing(true)}
                      className="mt-4 flex items-center mx-auto text-primary-600 hover:text-primary-700"
                    >
                      <Edit3 className="h-4 w-4 mr-1" />
                      Edit Profile
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Addresses */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Saved Addresses</h2>
                <button
                  onClick={() => setAddingAddress(true)}
                  className="flex items-center text-primary-600 hover:text-primary-700"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Address
                </button>
              </div>

              {addingAddress && (
                <div className="mb-6 p-4 border border-gray-200 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-4">Add New Address</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select
                      value={addressForm.type}
                      onChange={(e) => setAddressForm({...addressForm, type: e.target.value})}
                      className="input-field"
                    >
                      <option value="home">Home</option>
                      <option value="work">Work</option>
                      <option value="other">Other</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Pincode"
                      value={addressForm.pincode}
                      onChange={(e) => setAddressForm({...addressForm, pincode: e.target.value})}
                      className="input-field"
                    />
                    <input
                      type="text"
                      placeholder="City"
                      value={addressForm.city}
                      onChange={(e) => setAddressForm({...addressForm, city: e.target.value})}
                      className="input-field"
                    />
                    <input
                      type="text"
                      placeholder="State"
                      value={addressForm.state}
                      onChange={(e) => setAddressForm({...addressForm, state: e.target.value})}
                      className="input-field"
                    />
                    <div className="md:col-span-2">
                      <textarea
                        placeholder="Full Address"
                        value={addressForm.address}
                        onChange={(e) => setAddressForm({...addressForm, address: e.target.value})}
                        rows={3}
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={handleAddAddress}
                      className="px-4 py-2 bg-primary-600 text-white rounded-lg"
                    >
                      Save Address
                    </button>
                    <button
                      onClick={() => setAddingAddress(false)}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {addresses.length === 0 ? (
                <div className="text-center py-12">
                  <MapPin className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">No saved addresses yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {addresses.map((address) => (
                    <div key={address._id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center mb-2">
                            <span className="font-medium text-gray-900 capitalize">{address.type}</span>
                            {address.isDefault && (
                              <span className="ml-2 bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="text-gray-600">{address.address}</p>
                          <p className="text-gray-600">{address.city}, {address.state} - {address.pincode}</p>
                        </div>
                        <div className="flex gap-2">
                          {!address.isDefault && (
                            <button
                              onClick={() => handleSetDefault(address._id)}
                              className="p-2 text-sm text-primary-600 hover:text-primary-700"
                            >
                              Set as Default
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteAddress(address._id)}
                            className="p-2 text-sm text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;