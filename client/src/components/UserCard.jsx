import React from 'react'
import { MapPin, MessageCircle, UserPlus, Plus } from 'lucide-react'

const UserCard = ({ user, following, setFollowing }) => {

    // 🔥 Check if already following
    const isFollowing = following?.includes(user?._id)

    // 🔥 Follow / Unfollow logic
    const handleFollow = () => {
        if (isFollowing) {
            // Unfollow
            setFollowing((prev) =>
                prev.filter((id) => id !== user._id)
            )
        } else {
            // Follow
            setFollowing((prev) => [...prev, user._id])
        }
    }

    const handleConnectionRequest = () => {
        // You can implement later
    }

    return (
        <div className='p-4 pt-6 flex flex-col justify-between w-72 shadow border border-gray-200 rounded-md'>
            
            {/* Profile Info */}
            <div className='text-center'>
                <img 
                    src={user?.profile_picture} 
                    alt='' 
                    className='rounded-full w-16 shadow-md mx-auto'
                />

                <p className='mt-4 font-semibold'>
                    {user?.full_name}
                </p>

                {user?.username && (
                    <p className='text-gray-500 font-light'>
                        @{user.username}
                    </p>
                )}

                {user?.bio && (
                    <p className='text-gray-600 mt-2 text-sm px-4'>
                        {user.bio}
                    </p>
                )}
            </div>

            {/* Info Row */}
            <div className='flex items-center justify-center gap-2 mt-4 text-xs text-gray-600'>
                
                {user?.location && (
                    <div className='flex items-center gap-1 border border-gray-300 rounded-full px-3 py-1'>
                        <MapPin className='w-4 h-4' />
                        {user.location}
                    </div>
                )}

                <div className='flex items-center gap-1 border border-gray-300 rounded-full px-3 py-1'>
                    <span>{user?.followers?.length || 0}</span>
                    Followers
                </div>

            </div>

            {/* Buttons */}
            <div className='flex mt-4 gap-2'>
                
                {/* ✅ Follow Button */}
                <button
                    onClick={handleFollow}
                    className={`w-full py-2 rounded-md flex justify-center items-center gap-2 text-white transition ${
                        isFollowing
                            ? "bg-gray-400"
                            : "bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
                    }`}
                >
                    <UserPlus className='w-4 h-4' />
                    {isFollowing ? 'Following' : 'Follow'}
                </button>

                {/* Connection Button */}
                <button
                    onClick={handleConnectionRequest}
                    className='p-2 border rounded-md hover:bg-gray-100 transition'
                >
                    <Plus className='w-5 h-5' />
                </button>

            </div>

        </div>
    )
}

export default UserCard