import { v2 as cloudinary } from "cloudinary"
import fs from "fs"
import { asyncHandler } from "../../middleware/asyncHandler.middleware.js"
import Course from "../../models/Teacher/Course.js"
import Enrollment from "../../models/Teacher/Enrollment.js"
import Lesson from "../../models/Teacher/Lesson.js"
import Section from "../../models/Teacher/Section.js"
import userModel from "../../models/user.model.js"
import { createActivity } from "../../services/activity.service.js"

export const createLesson =asyncHandler( async (req, res) => {
   
      const { lesson } = req.body
      const { sectionId } = req.params
      const existingSection = await Section.findById(sectionId)
      const course = await Course.findByIdAndUpdate(existingSection.course,{ $set:{
         updatedAt:Date.now()
      },$inc:{
         lessonCount:1
      }})
      if (!existingSection) {
         return res.status(404).json({ message: "section not found" })
      }
      const lessons = await Lesson.countDocuments({ section: sectionId })
      const newLesson = await Lesson.create({
         lesson, section:existingSection, order: lessons + 1
      })
   await createActivity({
   userId: req.user.UserID,
   courseId: existingSection.course,
   type: "lesson-created",
   metadata: {
      lessonId: newLesson._id,
      sectionId: existingSection._id
   }
})
   return res.status(200).json({message:"lesson created ",newLesson})

})
export const deleteLesson = asyncHandler(async(req,res)=>{
  
      const {sectionId} = req.params
const lesson = await Lesson.findOneAndDelete({section:sectionId})  
const section =await Section.findById(sectionId)
const course = await Course.findByIdAndUpdate(section.course,{
   $inc:{
      lessonCount:-1
   }
})
if(!lesson){
   return res.status(404).json({message:'lesson not found'})
} 
await createActivity({
   userId: req.user.UserID,
   courseId: section.course,
   type: "lesson-deleted",
   metadata: {
      lessonId: lesson._id,
      sectionId: section._id
   }
})
return res.status(200).json({message:'lesson deleted successfully'})

})
export const getLesson =asyncHandler( async(req,res)=>{
   
      const {sectionId} = req.params
const lessons = await Lesson.find({section:sectionId}).select('_id lesson order duration isPreview').sort({order:1})
return res.status(200).json({lessons})

})

export const getLessonById = asyncHandler( async(req,res)=>{
   const user = req.user.UserID
   const existingUser = await userModel.findById(user)
const {lessonId} = req.params
const lesson = await Lesson.findById(lessonId)
    if (!lesson) {
        return res.status(404).json({
            message: 'lesson not found'
        })
    }

  const section = await Section.findById(lesson.section)
      if (!section) {
        return res.status(404).json({
            message: 'section not found'
        })
    }
  const course = await Course.findById(section.course)
      if (!course) {
        return res.status(404).json({
            message: 'course not found'
        })
    }

    if(existingUser.role === "teacher" && user.toString() === course.instructor.toString()){
   return res.status(200).json({lesson})

  }
     if (lesson.isPreview === true) {
        const previewLesson = {
            ...lesson.toObject(),
            resources: []
        }

        return res.status(200).json({
            lesson: previewLesson
        })
    }
  const enrollment = await Enrollment.findOne({userId:user,courseId:course._id})
  if(!enrollment){
   return res.status(403).json({message:'please enroll in this course'})
  }
return res.status(200).json({lesson})
 
})
export const updateLesson =asyncHandler( async(req,res)=>{
   
const {lessonId} = req.params
const {description,title} = req.body
const lesson = await Lesson.findById(lessonId)

if(!lesson){
   return res.status(404).json({message:'lesson not found'})
}
    if(title !== lesson.title && title !==undefined){
      lesson.title = title
    }
if(description !== undefined){
lesson.description=description


}
if(req.file){
const result = await cloudinary.uploader.upload(req.file.path,{
   resource_type:'video',folder:'skillnest-courses/video'
})
const video =  result.secure_url
lesson.videoUrl=video
 lesson.duration = Math.round(result.duration);


 fs.unlinkSync(req.file.path)

}   

await lesson.save()
const allLesson = await Lesson.find({section:lesson.section})
const totalDuration = Math.floor(allLesson.reduce((acc,curr)=>acc+(curr.duration || 0),0))
const section = await Section.findByIdAndUpdate(lesson.section,{duration:totalDuration})
const allSection = await Section.find({course:section.course})
const totalsectionDuration =Math.floor( allSection.reduce((acc,curr)=>acc+(curr.duration || 0),0))
 
const course = await Course.findByIdAndUpdate(section.course,{duration:totalsectionDuration})
await createActivity({
   userId: req.user.UserID,
   courseId: section.course,
   type: "lesson-updated",
   metadata: {
      lessonId: lesson._id,
      sectionId: section._id
   }
})
return res.status(200).json({message:'lesson updated'})
 
})

export const ResourceUpload =asyncHandler( async(req,res)=>{
const {lessonId}= req.params
const lesson = await Lesson.findById(lessonId)
if(!lesson){
   return res.status(404).json({message:'lesson not found'})
}
const titles = Array.isArray(req.body.title) ? req.body.title: [req.body.title]
const resources = []
if(req.body.type === 'pdf' || req.body.type === 'doc'){
for (let i = 0; i < req.files.length; i++) {
   const result = await cloudinary.uploader.upload(req.files[i].path,{
   resource_type:'raw',folder:'skillnest-courses/pdf'
}) 
resources.push({
   title:titles[i],url:result.secure_url,type:req.body.type
})}
   }
   if(req.body.type !== 'pdf' && req.body.type !== 'doc'){
    
   resources.push({
            title:req.body.title,url:req.body.url,type:req.body.type
        
   })

   }
   lesson.resources.push(...resources)

await lesson.save()
const section = await Section.findById(lesson.section)
await createActivity({
   userId: req.user.UserID,
   courseId: section.course,
   type: "resource-added",
   metadata: {
      lessonId: lesson._id
   }
})
return res.status(200).json({message:"pdf uploaded",})
 
})
export const DeleteResource = asyncHandler(async(req,res)=>{
   
const {lessonId,resourceId} = req.params

const lesson = await Lesson.findById(lessonId)
if(!lesson){
return res.status(404).json({message:"lesson not found"})
}
lesson.resources = lesson.resources.filter((i)=> i._id.toString() !== resourceId)

await lesson.save()
const section = await Section.findById(lesson.section)

await createActivity({
   userId: req.user.UserID,
   courseId: section.course,
   type: "resource-deleted",
   metadata: {
      lessonId: lesson._id,
      resourceId
   }
})
return res.status(200).json({message:'pdf deleted'})

})
export const LessonSetting =asyncHandler( async(req,res)=>{
      const {lessonId}= req.params
      const lesson = await Lesson.findById(lessonId)
      if(!lesson){
         return res.status(404).json({message:'lesson not found'})
      }
    
      lesson.isPreview = req.body.isPreview
      await lesson.save()
      return res.status(200).json({message:'settings updated',lesson})
  
})
