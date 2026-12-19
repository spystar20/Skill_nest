import { asyncHandler } from "../../middleware/asyncHandler.middleware.js"
import Course from "../../models/Teacher/Course.js"
import Lesson from "../../models/Teacher/Lesson.js"
import Section from "../../models/Teacher/Section.js"
import { createActivity } from "../../services/activity.service.js"

export const CreateSection =asyncHandler( async (req, res) => {
   
      const { courseId } = req.params
      const { title } = req.body
      const course = await Course.findByIdAndUpdate(courseId,{ $set:{
         updatedAt:Date.now()
      },$inc:{
         sectionCount:1
      }})
      if (!course) {
         return res.status(404).json({ message: "course not found" })
      }
      const sectionCount = await Section.countDocuments({ course: courseId })
      const sec = await Section.create({
         title, course: courseId, order: sectionCount + 1
      })
     
      await course.save()
      await createActivity({userId:req.user.UserID,courseId,type:"section-created",metadeta:{
         sectionId:sec._id
      }})
      return res.status(200).json({ message: 'section ceated', sec })


})
export const UpdateSection = asyncHandler(async(req,res)=>{
  
     const {sectionId} = req.params
     const {title} = req.body
     const section = await Section.findById(sectionId)
     section.title= title
     await section.save()
     await createActivity({
   userId: req.user.UserID,
   courseId: section.course,
   type: "section-updated",
   metadata: {
      sectionId: section._id
   }
})
     return res.status(200).json({message:'section updated'})
  
})
export const DeleteSection = asyncHandler(async(req,res)=>{
  
   const {sectionId} = req.params

   const section = await Section.findByIdAndDelete(sectionId)
  const lessonCount = await Lesson.countDocuments({section:sectionId})
   const lesson = await Lesson.deleteMany({section:sectionId})
   const course = await Course.findByIdAndUpdate(section.course,{
   $inc:{
      lessonCount:-lessonCount,sectionCount:-1
   }
   })
   await createActivity({
   userId: req.user.UserID,
   courseId: section.course,
   type: "section-deleted",
   metadata: {
      sectionId: section._id
   }
})
   return res.status(200).json({message:'section deleted'})

})
export const getSection =asyncHandler( async (req, res) => {
   
      const { courseId } = req.params
      const section = await Section.find({ course: courseId })
      return res.status(200).json({ message: 'section sent', section })
       
})