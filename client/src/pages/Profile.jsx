import React, { useState } from "react";
import { dummyUserData } from "../assets/assets";
import { MapPin, Calendar, Pencil } from "lucide-react";
import Media from "../components/Media";
import Edit from "../components/Edit";

const Profile = () => {
  // 🔥 make user editable
  const [user, setUser] = useState(dummyUserData);

  // 🔥 tab + edit state
  const [activeTab, setActiveTab] = useState("posts");
  const [showEdit, setShowEdit] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto">

        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">

          {/* Cover */}
          <div className="h-40 bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300" />

          {/* Content */}
          <div className="p-6 relative">

            {/* Profile Image */}
            <img
              src={user.profile_picture}
              alt=""
              className="w-24 h-24 rounded-full border-4 border-white absolute -top-12 left-6 shadow-md"
            />

            {/* ✅ Edit Button WORKING */}
            <button
              onClick={() => setShowEdit(true)}
              className="ml-auto flex items-center gap-2 border px-4 py-1 rounded-md text-sm hover:bg-gray-100"
            >
              <Pencil className="w-4 h-4" />
              Edit
            </button>

            {/* User Info */}
            <div className="mt-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                {user.full_name}
                <span className="text-blue-500">✔</span>
              </h2>

              <p className="text-gray-500">@{user.username}</p>

              {user.bio && (
                <p className="mt-3 text-gray-700 text-sm">
                  {user.bio}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4 mt-3 text-gray-500 text-sm">
                
                {user.location && (
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {user.location}
                  </div>
                )}

                {user.createdAt && (
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Joined {user.createdAt}
                  </div>
                )}
              </div>

              <div className="flex gap-6 mt-4 text-sm">
                <p>
                  <span className="font-bold">{user.posts?.length || 0}</span> Posts
                </p>
                <p>
                  <span className="font-bold">{user.followers?.length || 0}</span> Followers
                </p>
                <p>
                  <span className="font-bold">{user.following?.length || 0}</span> Following
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-6 bg-white rounded-xl shadow-md p-2 flex justify-around">
          
          <button
            onClick={() => setActiveTab("posts")}
            className={`px-6 py-2 rounded-md ${
              activeTab === "posts"
                ? "bg-indigo-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Posts
          </button>

          <button
            onClick={() => setActiveTab("media")}
            className={`px-6 py-2 rounded-md ${
              activeTab === "media"
                ? "bg-indigo-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Media
          </button>

          <button
            onClick={() => setActiveTab("likes")}
            className={`px-6 py-2 rounded-md ${
              activeTab === "likes"
                ? "bg-indigo-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Likes
          </button>

        </div>

        {/* Content */}
        <div className="mt-6">
          
          {activeTab === "posts" && <Media />}

          {activeTab === "media" && <Media />}

          {activeTab === "likes" && (
            <div className="bg-white rounded-xl shadow-md p-6 text-center text-gray-500">
              Liked posts will appear here
            </div>
          )}

        </div>

        {/* ✅ EDIT MODAL CONNECTED */}
        {showEdit && (
          <Edit user={user} setUser={setUser} setShowEdit={setShowEdit} />
        )}

      </div>
    </div>
  );
};

export default Profile;