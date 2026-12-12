import api from "@/service/axios"

export const updateCourse = async(courseId,formData)=>{
    const res = await api.put(`/course/update/${courseId}`,{params:formData})
    return res.data
}