import api from "@/service/axios";
import {  createContext, useContext, useEffect, useState } from "react";


const AuthContext = createContext()
export const AuthProvider = ({children})=>{
    
    const [user,setUser] = useState(null);
 const [authLoading,setAuthLoading]=useState(true)
    const checkauth = async()=>{
        try{
       const res =  await api.get('/auth/me',{withCredentials:true})
       if(!res.data.isAuthenticated){
        setUser(null)
        return
       }
       setUser({
        ...res.data.existingUser,...res.data.Teacher
       })
        }catch(err){
setUser(null)        }finally{
    setAuthLoading(false)
}
}
useEffect(()=>{
    checkauth()
},[])
    return(
<AuthContext.Provider value={{user,setUser,authLoading,setAuthLoading}}>
    {children}
</AuthContext.Provider>
    )

}
export const useAuth = ()=>{
  return  useContext(AuthContext)
}