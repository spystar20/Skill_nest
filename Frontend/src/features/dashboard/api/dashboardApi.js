import api from "@/service/axios"

export const getStudentDashboardData = async(range)=>{
    const res = await api.get('/student/enrolled/dashboard',{params:{range}})
    return res.data
}
export const fetchRecommendedCourses = async()=>{
    const res = await api.get('/student/recommended-courses')
    return res.data
}
export const fetchRecentActivities = async()=>{
    const res = await api.get('/student/recent-activities')
    return res.data
}
export const fetchTeacherDashboardData = async()=>{
    const res = await api.get('/teacher/dashboard/data')
    return res.data
}
export const fetchTeacherAnalytics = async(params)=>{
    const res = await api.get('/teacher/analytics',{params})
    return res.data
}
export const fetchTeacherStudents = async(params)=>{
    const res = await api.get('/teacher/students',{params})
    return res.data
}