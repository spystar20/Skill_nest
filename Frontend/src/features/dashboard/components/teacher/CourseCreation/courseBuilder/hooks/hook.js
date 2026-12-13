import { QueryClient, useMutation, useQueryClient } from "@tanstack/react-query"
import { updateCourse } from "../api/api"


export const useCourseUpdate = ()=>{
    const queryClient = useQueryClient()
    return useMutation ({
        mutationFn:({courseId,params})=>updateCourse(courseId,params),
        onSuccess:async(_,variables)=>{
await queryClient.invalidateQueries(['course',variables.courseId])
        }
    })
}