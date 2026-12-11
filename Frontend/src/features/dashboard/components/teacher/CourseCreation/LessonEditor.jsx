import React, { useEffect, useState } from 'react'
import VideoTab from './VideoTab'
import ResourcesTab from './ResourceTab'
import SettingsTab from './SettingsTab'
import { Link, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuth } from '@/context/AuthContext'
import { useLessonById } from '@/features/courses/hooks/useCourse'
import { useEditLesson } from '@/features/courses/hooks/courseMutation'

const LessonEditor = () => { 
  const {user} = useAuth()
  const {courseId,sectionId,lessonId} = useParams()
  console.log(courseId)
    const [active,setActive] = useState("lesson info")
    const [description,setDescription] = useState('')
    const {isLoading,isError,data}=useLessonById(lessonId)
    const {mutate:editLesson}=useEditLesson()
 const title = data?.lesson || ''
const handleLesson =()=>{
  editLesson({title,description,sectionId,lessonId},{
    onSuccess:()=>{
      toast.success('course updated')
    }
  })
}

  return (
<div className="min-h-screen bg-neutral-100">

  {/* Top Header */}
  <div className="bg-white border-b px-8 py-4 flex items-center justify-between">

    <div>
      <button className="text-sm text-neutral-500">
        ← Back to Curriculum
      </button>

      <h1 className="text-2xl font-bold mt-2">
        Introduction to React
      </h1>
    </div>

    <Link to={`/dashboard/teacher/courses/${courseId}/edit`} ><button  className="bg-black text-white px-5 py-2 rounded-lg">
      Save Changes
    </button></Link>

  </div>

  {/* Content */}
  <div className="grid grid-cols-12 gap-6 p-8">

    {/* Sidebar */}
    <div className="col-span-3">

      <div className="bg-white rounded-xl p-4 shadow-sm">

        <button onClick={()=>setActive("lesson info")} className={`w-full text-left px-3 py-3 rounded-lg ${active==='lesson info'?'bg-neutral-100':'bg-transparent'} `}>
          Lesson Info
        </button>

        <button onClick={()=>setActive("video")} className={`w-full text-left px-3 py-3 rounded-lg ${active==='video'?'bg-neutral-100':'bg-transparent'}`}>
          Video
        </button>

        <button onClick={()=>setActive("resources")} className={`w-full text-left px-3 py-3 rounded-lg ${active==='resources'?'bg-neutral-100':'bg-transparent'}`}>
          Resources
        </button>

        <button onClick={()=>setActive("settings")} className={`w-full text-left px-3 py-3 rounded-lg ${active==='settings'?'bg-neutral-100':'bg-transparent'}`}>
          Settings
        </button>

      </div>

    </div>

    {/* Main Content */}
    <div className="col-span-9">
{ active === 'lesson info' && (
      <div className="bg-white rounded-xl p-6 shadow-sm">

        <h2 className="text-xl font-semibold mb-6">
          Lesson Information
        </h2>

        <div className="space-y-5">

          <div>
            <label className="block mb-2 font-medium">
              Lesson Title
            </label>

            <input
              className="w-full border rounded-lg px-4 py-3 text-black"
              value={title || ''} 
onChange={(e)=>setTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Description
            </label>

            <textarea
            value={description} onChange={(e)=>setDescription(e.target.value)}
              rows={8}
              className="w-full border rounded-lg px-4 py-3"
              placeholder="Write lesson description..."
            />
          </div>
       </div>
       <button onClick={handleLesson} className="bg-black text-white px-5 py-2 rounded-lg mt-4">
      Send
    </button>
  </div>
)} 
{active === 'video' &&(<VideoTab lessonId={lessonId} sectionId={sectionId}/>)}
 {active === 'resources'&&(<ResourcesTab lessonId={lessonId} sectionId={sectionId}/>
)}
{active==='settings'&& (<SettingsTab lessonId={lessonId} sectionId={sectionId}/>
)}
    </div>

  </div>

</div>  )
}

export default LessonEditor