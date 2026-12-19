import user from "../../models/user.model.js"
import TeacherSchema from "../../models/Teacher/TeacherSchema.js"
import Course from "../../models/Teacher/Course.js"
import cloudinary from "../../utils/cloudinary.js"
import fs from 'fs'
import Section from "../../models/Teacher/Section.js"
import Lesson from "../../models/Teacher/Lesson.js"
import { asyncHandler } from "../../middleware/asyncHandler.middleware.js"
import Enrollment from "../../models/Teacher/Enrollment.js"
import userModel from "../../models/user.model.js"
import ReviewModel from "../../models/Ecommerce/ReviewModel.js"
import { createActivity } from "../../services/activity.service.js"
import mongoose from "mongoose"


export const CreateCoursse = asyncHandler( async (req, res) => {
   
      const { title, desc, priceType, price, category, difficulty } = req.body
      const finalPrice = priceType === 'Free'? 0 : price
            const instructor = req.user.UserID
      const existingUser = await user.findById(instructor)
      if (!existingUser) {
         return res.status(401).json({ message: "user not found" })
      }
      if (existingUser.role !== "teacher") {
         return res.status(401).json({ message: "only instructors can create course" })
      }
      if (!req.file) {
         return res.status(400).json({
            message: "Thumbnail is required"
         })
      }
      const result = await cloudinary.uploader.upload(req.file.path, {
         folder: 'skillnest-courses', width: 1200,
         height: 675,
         crop: "fill"

      })
      fs.unlinkSync(req.file.path)

      const thumbnail = result.secure_url
    
      const newCourse = await Course.create({
         title, desc, thumbnail, priceType, price:finalPrice, category, difficulty, instructor
      })
   await createActivity({
   userId: instructor,
   courseId: newCourse._id,
   type: "course-created"
})
      return res.status(200).json({ message: "course is created", newCourse })
  
})
export const updateCourse = asyncHandler(async(req,res)=>{
   console.log('Content-Type:', req.headers['content-type'])
console.log('Body:', req.body)
console.log('File:', req.file)
   const {title, desc, price, category}=req.body
   if(!title || !desc  ||price===undefined|| price===null || !category){
      return res.status(400).json({message:'All fields are required'})
   }
   const priceType= Number(price) ===0? 'Free':'Paid'
   const courseId =req.params.courseId
   const userId =  req.user.UserID

const updatedData = {
   title,desc,price,category,priceType
}
if(req.file){
const result = await cloudinary.uploader.upload(req.file.path,{
  folder: 'skillnest-courses', width: 1200,
         height: 675,
         crop: "fill"})
         fs.unlinkSync(req.file.path)
 updatedData.thumbnail = result.secure_url
}
const existingCourse = await Course.findOneAndUpdate({_id:courseId,instructor:userId},updatedData,{new:true,runValidators:true})
if(!existingCourse){
   return res.status(404).json({message:'course not found'})
}

  return res.status(201).json({message:'course updated',updatedCourse:existingCourse})
})
export const DeleteCourse =asyncHandler( async(req,res)=>{
   
const {courseId}= req.params
const course = await Course.findByIdAndDelete(courseId)
if(!course){
   return res.status(404).json({message:"course not found"})
}
const section = await Section.find({course:courseId})
const sectionId = section.map(sec=>sec._id)
const lesson = await Lesson.deleteMany({section:{
   $in:sectionId
   
}})
await Section.deleteMany({course:courseId})
await createActivity({courseId,type:"course-deleted",userId:course.instructor})
return res.status(200).json({message:'course deleted successfully'})

})
// for not enrolled students
export const getCourseCurriculum=asyncHandler(async(req,res)=>{
   const {courseId}=req.params
   const userId = req.user.UserID
   const existingUser = await userModel.findById(userId)
   const section = await Section.find({course:courseId}).sort({order:1}).lean()
   if(!section.length && existingUser.role==='student'  ){
      return res.status(404).json({message:'section not found'})
   }
const SectionWithLesson =await Promise.all(section.map(async(section)=>{
const lessons = await Lesson.find({section:section._id}).sort({order:1})
return {
   ...section,lessons
}
}))

   return res.status(200).json({SectionWithLesson})
})
// for enrolled students only
export const getEnrolledCurriculum = asyncHandler(async(req,res)=>{
   const userId = req.user.UserID
   const {enrollmentId}=req.params
const enrollment = await Enrollment.findOne({userId:userId,_id:enrollmentId})
const user = await userModel.findById(userId)
if(!enrollment && user.role !== 'teacher'){
   return res.status(403).json({message:'please enroll in the course'})
} 
const courseId = enrollment.courseId
const course = await Course.findById(courseId)
const section = await Section.find({course:courseId}).sort({order:1}).lean()
if(!section.length){
   return res.status(404).json({message:'section not found'})
}
const curriculum = await Promise.all(section.map(async (section)=>{
   const lesson = await Lesson.find({section:section._id})
   return {...section,lesson}
}))
return res.status(200).json({curriculum})
})
export const getCoursebyId =asyncHandler( async (req, res) => {
      const { courseId } = req.params
      const userId = req.user?.UserID
      const course = await Course.findById(courseId).populate('instructor', "firstName lastName avatar Bio")
      if (!course) {
         return res.status(401).json({ message: 'course not found' })
      }
      const teacher = await TeacherSchema.findOne({user:course.instructor})
      if(!teacher){
                  return res.status(401).json({ message: 'teacher not found' })
      }
      const user = await userModel.findById(userId)
      if(!user){
          return res.status(200).json({course,teacher,enrollment:null})

      }
      const enrollments = await Enrollment.find({courseId:courseId}).select('_id userId')
      const enrollment = userId? enrollments.find(enrollment=>enrollment.userId.toString()===userId.toString()):null
      const enrollmentIds = enrollments.map(enrollment=>enrollment._id)
   const reviews = await ReviewModel.find({enrollmentId:{$in:enrollmentIds}}).populate({path:"enrollmentId",populate:{path:"userId",select:"avatar firstName "}})
   const formattedReviews = reviews.map(review=>({
      id:review._id,
      rating:review.rating,
      review:review.review,
  user: {
    name: `${review.enrollmentId.userId.firstName} ${review.enrollmentId.userId.lastName || ""}`.trim(),
    avatar: review.enrollmentId.userId.avatar
  } ,
  createdAt:review.createdAt
   }))
   const reviewStat = await ReviewModel.aggregate([
      {
        $lookup:{
         from:"enrollments",
         localField:"enrollmentId",
         foreignField:"_id",
         as:"enrollment"
        } 
      },
      {
         $unwind:"$enrollment"
      },{
         $group:{
            _id:"$enrollment.courseId",
            reviewCount:{$sum:1},
            averageRating:{$avg:"$rating"}
         }
      }
   ])
      return res.status(200).json({ course,teacher,formattedReviews,enrollment ,reviewStat})
   
})
export const GetCourses = asyncHandler( async (req, res) => {
       const {search,category,difficulty,priceType,minPrice,maxPrice,sort}= req.query
       const filter = {status:'published'}
       const userId =req.user?.UserID
       const sortOptions={}
       if(search){
         filter.title = {
            $regex:search,
            $options:'i'
         }
       } 
       if(category){
         filter.category = {
            $regex:`^${category}$`,
            $options:'i'
         }
       }
       if(difficulty){
         filter.difficulty=difficulty
       }
       if(priceType){
         filter.priceType=priceType
       }
       if(minPrice && maxPrice){
         filter.price={
            $gte:Number(minPrice),
            $lte:Number(maxPrice)
         }
       }
       if(sort === 'newest'){
         sortOptions.createdAt=-1
       }
       if(sort==='oldest'){
         sortOptions.createdAt=1
       }
       if(sort==='price-low'){
         sortOptions.price = 1
       }
       if(sort==='price-high'){
         sortOptions.price=-1
       }
      const courses = await Course.find(filter).sort(sortOptions).populate("instructor", "firstName")
      const reviewStat = await ReviewModel.aggregate([
         {
            $lookup:{
               from:"enrollments",
               localField:"enrollmentId",
               foreignField:"_id",
               as:"enrollment"
            }
         },
         {
            $unwind:"$enrollment"
         },
         {
            $group:{
               _id:"$enrollment.courseId",
               reviewCount:{$sum:1},
               averageRating:{$avg:"$rating"}
            }
         }
      ])
      const PriceRange = await Course.aggregate([
        { $match:{
            status:'published'
         }},
        { $group:{
            _id:null,minPrice:{
               $min:'$price'
            },maxPrice:{
               $max:"$price"           }
         }}
      ])
      const enrollments = userId ? await Enrollment.find({userId:userId}) : []
     const courseWithStatus =  courses.map((course)=>{
      const enrollment = enrollments.find(enrollment=>enrollment.courseId.toString()===course._id.toString())
      const stats = reviewStat.find(stat=>stat._id.toString()===course._id.toString())
      return {
         ...course.toObject(),
         enrollment:enrollment?enrollment:null,
         reviewCount:stats?.reviewCount || 0,
         averageRating:stats?.averageRating || 0

      }
     })
      return res.status(200).json({ message: "courses sent", courses:courseWithStatus,PriceRange})

})
export const GetCourseCategories = asyncHandler(async(req,res)=>{
   const category = await Course.distinct('category')
   return res.status(200).json({message:'categories sent',category})
})
export const GetCoursesByTeacherId = asyncHandler(async(req,res)=>{
  
      const instructor = req.user.UserID
      const {search,sort}=req.query
      if(!instructor){
                  return res.status(404).json({message:'teacher not found'})
      }
      const filter = {
         instructor:new mongoose.Types.ObjectId(instructor)
      }
      const sortOptions={
         createdAt:-1
      }
      if(search){
         filter.title = {$regex:search,$options:"i"}
      }
      if(sort==="newest"){
sortOptions.createdAt=-1
      }
      if(sort==="oldest"){
         sortOptions.createdAt=1
      }
      if(sort==='popular'){
sortOptions.studentCount=-1

      }

    const courses = await Course.aggregate([
         {
            $match:filter
         },{
            $lookup:{
               from:"enrollments",
               localField:"_id",
               foreignField:"courseId",
               as:"enrollments"
            }
         },
         {
            $addFields:{
               studentCount:{$size:"$enrollments"
               }}
         },{
            $sort:sortOptions
         }
      ])
      if(!courses){
         return res.status(404).json({message:'courses not found'})
      }
      return res.status(200).json({courses})
       

})
 export const UpdateCourseStatus =asyncHandler( async(req,res)=>{
   
const {courseId} = req.params
const {status} = req.body
const course =await Course.findById(courseId)
course.status = status
await course.save()
await createActivity({
   userId: req.user.UserID,
   courseId: course._id,
   type: status === "published"
      ? "course-published"
      : "course-unpublished"
})
return res.status(200).json({message:'course status updated'})

 })
 export const getFeaturedCourse = asyncHandler(async(req,res)=>{
   const featuredCourses = await Course.find({featured:true}).populate('instructor','firstName').sort({createdAt:-1}).limit(4)
   if(!featuredCourses){
      return res.status(404).json({message:'featured courses not found'})
   }
   return res.status(200).json({featuredCourses})
 })
 export const getPopularCourse = asyncHandler(async(req,res)=>{
   const popularCourses = await Course.aggregate([{
      $lookup:{
         from:'enrollments',foreignField:'courseId',localField:"_id",as:'enrollments'
      }
   },
   {
      $addFields:{
         enrollmentCount:{
            $size:'$enrollments'
         }
      }
   }
   ,{
      $sort:{
         enrollmentCount:-1
      }
   },{
      $limit:8
   },{
      $project:{
         enrollments:0
      }
   }])
      return res.status(200).json({
        success: true,
        message: 'Popular courses fetched successfully',
        popularCourses
    })
 }) 