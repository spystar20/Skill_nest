import { useMutation } from "@tanstack/react-query"
import { updateCourse } from "../api/api"


export const useCourseUpdate = ()=>{
    // const queryClient = 
    return useMutation ({
        mutationFn:(courseId,params)=>updateCourse,
        onSuccess:()=>{

        }
    })
}