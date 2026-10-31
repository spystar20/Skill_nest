import api from "@/service/axios"

export const fetchEnrolledCourses = async()=>{
    const res = await api.get(`/course/enrolled`)
    return res.data
}

export const fetchEnrolledCourseById= async(enrollmentId)=>{
  
    const res = await api.get(`/student/enrolledCourse/${enrollmentId}/learn`)
    return res.data

 }
 export const fetchFilteredEnrolledCourses = async(params)=>{
   console.log(params,"par")
   const res = await api.get('/student/filtered/enrollmentCourses',{params})
   return res.data
 }
 export const fetchEnrolledCurriculum =async(enrollmentId)=>{
    const res = await api.get(`/course/curriculum/enrolled/${enrollmentId}`)
return res.data
 }
 export const fetchCertificates = async()=>{
    const res = await api.get('/course/enroll/certifcates')
    return res.data
 }
 export const getDownloadedCertificate = async(certificateId)=>{
    const res = await api.get(`/student/certificate/${certificateId}/download`,{responseType:'blob'})
    return res.data
 }
 export const fetchCertificateById =async(enrollmentId)=>{
   const res = await api.get(`/student/enrollment/${enrollmentId}/certificate`)
   return res.data
 }