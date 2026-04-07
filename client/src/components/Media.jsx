import React from "react";
import { dummyPostsData, dummyUserData } from "../assets/assets";

const Media = () => {
  const user = dummyUserData;

  // Get all posts of this user
  const userPosts = dummyPostsData.filter(
    (post) => post.user_id === user._id
  );

  return (
    <div className="mt-6 bg-white rounded-xl shadow-md p-6">

      {userPosts.length === 0 ? (
        <p className="text-center text-gray-500">
          No posts yet
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          
          {userPosts.map((post) => (
            <div
              key={post._id}
              className="border-b pb-4 last:border-none"
            >
              
              {/* TEXT */}
              {post.caption && (
                <p className="text-gray-800">{post.caption}</p>
              )}

              {/* IMAGE */}
              {post.image && (
                <img
                  src={post.image}
                  alt=""
                  className="mt-3 rounded-lg w-full max-h-[400px] object-cover"
                />
              )}

              {/* VIDEO */}
              {post.video && (
                <video
                  src={post.video}
                  controls
                  className="mt-3 rounded-lg w-full max-h-[400px]"
                />
              )}

            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default Media;