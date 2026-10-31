import { useQuery } from "@tanstack/react-query";
import { fetchRecentActivities, fetchRecommendedCourses, fetchTeacherAnalytics, fetchTeacherDashboardData, fetchTeacherStudents, getStudentDashboardData } from "../api/dashboardApi";

export const useStudentDashboard = (range)=>useQuery({
    queryKey:['studentDashboardData',range],
    queryFn:()=>getStudentDashboardData(range)
})
export const useRecommendedCourses = ()=>useQuery({
    queryKey:["recommended-course"],
    queryFn:()=>fetchRecommendedCourses()
})
export const useRecentActivity =()=>useQuery({
    queryKey:['user-activity'],
    queryFn:()=>fetchRecentActivities()
})
export const useTeacherDashboard = ()=>useQuery({
    queryKey:['teacher-dashboard'],
    queryFn:()=>fetchTeacherDashboardData()
})
export const useTeacherAnalytics = (params)=>useQuery({
    queryKey:['teacher-analytics',params],
    queryFn:()=>fetchTeacherAnalytics(params)
})
export const useTeacherStudents = (params)=>useQuery({
    queryKey:['teacher-Students',params],
    queryFn:()=>fetchTeacherStudents(params)
})