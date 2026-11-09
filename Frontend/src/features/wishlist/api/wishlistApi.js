import api from "@/service/axios"

export const fetchWishlistCourses = async()=>{
const res = await api.get('/course/wishlist/get-courses')
return res.data

}
