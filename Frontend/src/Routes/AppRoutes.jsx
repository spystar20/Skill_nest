import MainLayout from '@/Layout/MainLayout'
import React, { Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'

import { lazy } from 'react'
const Home = lazy(() => import('@/Pages/Home/Home'))
const About = lazy(() => import('@/Pages/About'))
const Courses = lazy(() => import('@/features/courses/pages/Courses'))
const CourseDetails = lazy(() => import('@/features/courses/pages/CourseDetails'))
const CoursePlayer = lazy(() => import('@/features/courses/pages/CoursePlayer'))
const Login = lazy(() => import('@/features/auth/pages/Login'))
const SignUp = lazy(() => import('@/features/auth/pages/SignUp'))
const Otp = lazy(() => import('@/features/auth/pages/Otp'))
const VerifyEmail = lazy(() => import('@/features/auth/pages/VerifyEmail'))
const AuthLayout = lazy(() => import('@/Layout/AuthLayout'))
const PendingEmailVerification = lazy(() => import('@/features/auth/pages/PendingEmailVerification'))
const ForgotPassword = lazy(() => import('@/features/auth/pages/ForgotPassword'))
const ResetPassword = lazy(() => import('@/features/auth/pages/ResetPassword'))
const Profile = lazy(() => import('@/features/dashboard/pages/Profile'))
import DashboardLayout from '@/Layout/DashboardLayout'
const Security = lazy(() => import('@/features/dashboard/pages/Security'))
const BecomeTeacher = lazy(() => import('@/features/teacher/pages/BecomeTeacher'))
const Teach = lazy(() => import('@/features/teacher/pages/Teach'))
const MyCourse = lazy(() => import('@/features/dashboard/components/teacher/MyCourse'))
const AddCourse = lazy(() => import('@/features/dashboard/components/teacher/CourseCreation/AddCourse'))
const CourseBuilder = lazy(() => import('@/features/dashboard/components/teacher/CourseCreation/courseBuilder/page/CourseBuilder'))
const LessonEditor = lazy(() => import('@/features/dashboard/components/teacher/CourseCreation/LessonEditor'))
import Loader from '@/Components/common/Loader'
import EnrolledCourses from '@/features/dashboard/components/student/EnrolledCourses'
import Certificate from '@/Components/Courses/Certificate'
import Cart from '@/features/cart/pages/Cart'
import Wishlist from '@/features/wishlist/pages/Wishlist'
import Dashboard from '@/features/dashboard/pages/Dashboard'
import TeacherDashboard from '@/features/dashboard/components/teacher/TeacherDashboard/TeacherDashboard'
import TeacherAnalytics from '@/features/dashboard/components/teacher/Analytics/TeacherAnalytics'
import InstructorStudents from '@/features/teacher/InstructorStudents/InstructorStudents'
const NotFound = lazy(()=>import('@/Components/common/NotFound'))
const Forbidden = lazy(()=>import('@/Components/common/Forbidden'))
const AppRoutes = () => {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        {/* MAIN LAYOUT */}
        <Route element={<MainLayout />}>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/courses' element={<Courses />} />
          <Route path='/courses/:course_name/:course_id' element={<CourseDetails />} />
          <Route path='/Teach' element={<Teach />} />
          <Route path='/cart' element={<Cart/>}/>
        </Route>
        <Route element={<AuthLayout />}>

          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<SignUp />} />
          <Route path='/login/otp' element={<Otp />} />
          <Route path='/verify-email' element={<VerifyEmail />} />
          <Route path='/pending-email-verification' element={<PendingEmailVerification />} />
          <Route path='/forgot-password' element={<ForgotPassword />} />
          <Route path='/reset-password' element={<ResetPassword />} />
          <Route path='/become-teacher' element={<BecomeTeacher />} />
          <Route path='/dashboard/teacher/add-course' element={<AddCourse />} />
          <Route path='/dashboard/teacher/courses/:courseId/edit' element={<CourseBuilder />} />
          <Route path='/courseBuilder/:courseId/section/:sectionId/lesson/:lessonId' element={<LessonEditor />} />
          <Route path='/certificate' element={<Certificate/>}/>
        </Route>
        <Route element={<DashboardLayout />}>
        <Route path='/dashboard/student' element={<Dashboard/>}/>
          <Route path='/profile' element={<Profile />} />
          <Route path='/dashboard/teacher/my-courses' element={<MyCourse />} />
          <Route path='/dashboard/student/wishlist' element={<Wishlist/>}/>
          <Route path='/dashboard/student/my-courses' element={<EnrolledCourses/>}/> 
          <Route path='/security' element={<Security />} />
         <Route path='/courses/:course_name/:enrollmentId/learn' element={<CoursePlayer />} />
 <Route path='/instructor/dashboard' element={<TeacherDashboard/>}/>
<Route path='/instructor/analytics' element={<TeacherAnalytics/>}/>
<Route path='/instructor/students' element={<InstructorStudents/>}/>
        </Route>
<Route path='/403' element={<Forbidden />} />
<Route path='*' element={<NotFound />} />      </Routes>
    </Suspense>

  )
}

export default AppRoutes