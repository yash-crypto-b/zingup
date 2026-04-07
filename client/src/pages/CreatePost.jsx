import React, { useState } from "react";
import { dummyUserData } from "../assets/assets";
import { Image } from "lucide-react";

const CreatePost = () => {
  const user = dummyUserData;

  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  // Handle image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  // Handle publish
  const handlePost = () => {
    if (!text && !image) return;

    const newPost = {
      _id: Date.now(),
      user_id: user._id,
      caption: text,
      image: preview,
      createdAt: new Date(),
    };

    console.log("New Post:", newPost);

    // Reset
    setText("");
    setImage(null);
    setPreview(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-2xl mx-auto">

        {/* Title */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Create Post</h1>
          <p className="text-gray-500">
            Share your thoughts with the world
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-xl shadow-md p-6">

          {/* User Info */}
          <div className="flex items-center gap-3 mb-4">
            <img
              src={user.profile_picture}
              alt=""
              className="w-10 h-10 rounded-full"
            />
            <div>
              <p className="font-semibold">{user.full_name}</p>
              <p className="text-sm text-gray-500">
                @{user.username}
              </p>
            </div>
          </div>

          {/* Text Input */}
          <textarea
            placeholder="What's happening?"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full border-none outline-none resize-none text-gray-700 text-lg placeholder-gray-400"
            rows={3}
          />

          {/* Image Preview */}
          {preview && (
            <img
              src={preview}
              alt=""
              className="mt-4 rounded-lg max-h-[300px] object-cover"
            />
          )}

          {/* Actions */}
          <div className="flex items-center justify-between mt-4 border-t pt-4">

            {/* Upload */}
            <label className="cursor-pointer flex items-center gap-2 text-gray-500 hover:text-indigo-600">
              <Image className="w-5 h-5" />
              <span>Add Image</span>
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleImageChange}
              />
            </label>

            {/* Publish */}
            <button
              onClick={handlePost}
              className="px-6 py-2 rounded-md bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 transition"
            >
              Publish Post
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};

export default CreatePost;