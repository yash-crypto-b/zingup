import React, { useState } from "react";

const Edit = ({ user, setUser, setShowEdit }) => {
  const [formData, setFormData] = useState({
    full_name: user.full_name || "",
    username: user.username || "",
    bio: user.bio || "",
    location: user.location || "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    setUser({ ...user, ...formData });
    setShowEdit(false);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg">
        
        <h2 className="text-xl font-bold mb-4">Edit Profile</h2>

        {/* Name */}
        <input
          type="text"
          name="full_name"
          value={formData.full_name}
          onChange={handleChange}
          placeholder="Full Name"
          className="w-full mb-3 p-2 border rounded-md"
        />

        {/* Username */}
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Username"
          className="w-full mb-3 p-2 border rounded-md"
        />

        {/* Bio */}
        <textarea
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          placeholder="Bio"
          className="w-full mb-3 p-2 border rounded-md"
        />

        {/* Location */}
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Location"
          className="w-full mb-4 p-2 border rounded-md"
        />

        {/* Buttons */}
        <div className="flex justify-end gap-2">
          <button
            onClick={() => setShowEdit(false)}
            className="px-4 py-2 border rounded-md"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md"
          >
            Save
          </button>
        </div>

      </div>
    </div>
  );
};

export default Edit;