import React, { useEffect, useState } from 'react'
import { dummyStoriesData } from '../assets/assets'
import { CirclePlus } from 'lucide-react'
import moment from 'moment'
import StoryModal from './StoryModal'
import Storyviewer from './Storyviewer'

const StoriesBar = () => {
    const [stories, setStories] = useState([])
    const [showModal,setShowModal] = useState(false)
    const [viewStory,setViewStory] = useState(null)

    const fetchStories = async () => {
        setStories(dummyStoriesData)
    }

    useEffect(() => {
        fetchStories()
    }, [])

    return (
        <div className='w-screen sm:w-[calc(100vw-240px)] lg:max-w-2xl no-scrollbar overflow-x-auto px-4'>
            <div className='flex gap-4 pb-5'>

                {/* Create Story Card */}
                <div onClick={()=>setShowModal(true)} className='rounded-lg shadow-sm min-w-30 max-w-30 aspect-[3/4] cursor-pointer hover:shadow-lg transition-all duration-200 border-2 border-dashed border-indigo-300 bg-gradient-to-b from-indigo-50 to-white'>
                    <div className='h-full flex flex-col items-center justify-center p-4 gap-2'>
                        <div className='size-10 bg-indigo-500 rounded-full flex items-center justify-center'>
                            <CirclePlus className='w-5 h-5 text-white' />
                        </div>
                        <p className='text-sm font-medium text-slate-700'>Create Story</p>
                    </div>
                </div>

                {stories.map((story, index) => (
                    <div onClick={()=> setViewStory(story)} key={index} className='relative rounded-lg overflow-hidden shadow min-w-30 max-w-30 aspect-[3/4] cursor-pointer hover:shadow-lg transition-all duration-200 bg-gradient-to-b from-indigo-500 to-purple-600 hover:from-indigo-700 hover:to-purple-800 active:scale-95'>
                        
                        <img 
                            src={story.user.profile_picture} 
                            alt="" 
                            className='absolute size-8 top-3 left-3 z-10 rounded-full ring ring-gray-100 shadow' 
                        />

                        <p className='absolute top-18 left-3 text-white/60 text-sm truncate max-w-24'>
                            {story.content}
                        </p>

                        <p className='absolute bottom-2 left-3 text-white/70 text-xs'>
                            {moment(story.createdAt).fromNow()}
                        </p>

                        {/* ✅ Fixed conditional rendering */}
                        {story.media_type !== "text" && (
                            <div className='absolute inset-0 z-0 rounded-lg overflow-hidden'>
                                {story.media_type === "image" ? (
                                    <img 
                                        src={story.media_url} 
                                        alt="" 
                                        className='w-full h-full object-cover' 
                                    />
                                ) : (
                                    <video 
                                        src={story.media_url} 
                                        className='w-full h-full object-cover opacity-70 hover:opacity-80 hover:scale-110 transition duration-500' 
                                        autoPlay 
                                        muted 
                                        loop
                                    />
                                )}
                            </div>
                        )}

                    </div>
                ))}

            </div>
            {
                
                showModal && <StoryModal  setShowModal={setShowModal} fetchStories={fetchStories}/>
            }
             
            {
                viewStory && <Storyviewer viewStory={viewStory} setViewStory = {setViewStory} />
            }
        </div>
    )
}

export default StoriesBar