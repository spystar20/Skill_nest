import api from "@/service/axios"

export const updateCourse = async(courseId,params)=>{
    const res = await api.put(`/course/update/${courseId}`,params)
    return res.data
}