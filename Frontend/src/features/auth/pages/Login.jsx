import React, { useState } from 'react'
import loginImg from '../../../assets/login.png'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { FaAngleRight } from 'react-icons/fa'
import { useAuth } from '@/context/AuthContext'
import { useLogin } from '@/features/auth/hooks/authHooks'
import FormField from '../components/FormField'
import AuthButton from '../components/AuthButton'
import AuthHeader from '../components/AuthHeader'
import AuthVisualPanel from '../components/AuthVisualPanel'
import SocialAuth from '../components/SocialAuth'
import Loader from '@/Components/common/Loader'
const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberme, setRememberMe] = useState(false)
  const navigate = useNavigate()
  const {setUser } = useAuth()
  const {mutate:login,isPending}=useLogin()
 const handleLogin = async (e) => {
    e.preventDefault()
    login({
       email, password, rememberme
    },{
 onSuccess: (data) => {
  if (data?.isEmailVerified !== true) {
    navigate('/pending-email-verification', {
      state: { email: data?.email }
    })
    return
  }

  setUser(data?.existingUser)
  toast.success('Login Successful')
  navigate('/')
}
    }
  )
  }

  return (
  <>
  {isPending && <Loader/>}

    <div className=' min-h-screen w-full bg-black px-4 py-6 md:py-32 md:px-12 box-border'>
      <div className='bg-white/85 grid-col-1 md:grid grid-cols-2 p-6 md:p-6 rounded-2xl'>
      <AuthVisualPanel
  image={loginImg}
  tagline="Welcome back"
  title="Continue your learning journey."
/>
        <div className='flex flex-col items-center justify-center'>
          <div className='w-full md:max-w-xl flex flex-col md:p-12 font-body'>
            {/* heading */}
          <AuthHeader
  title="Log in to"
  highlight="your account"
  description="Join thousands of learners building skills in tech, design, and business. Learn at your own pace with expert-led courses."
/>
            {/* form */}
            <div className='py-3 md:py-6  md:w-10/12 '>
              <div className=''>
                <form onSubmit={handleLogin} action="" className='font-body flex flex-col gap-5'>
<FormField
  label="Email Address"
  name="email"
  type="email"
  value={email}
  onChange={e => setEmail(e.target.value)}
  placeholder="Enter your email address"
  autoComplete="email"
/>
                 <div className="flex flex-col gap-1">
  <div className="flex items-center justify-between">
    <label htmlFor="password" className="font-medium text-gray-800">
      Password
    </label>
    <Link to="/forgot-password" className="text-sm italic text-blue-900 hover:underline">
      Forgot Password?
    </Link>
  </div>
  <FormField
    name="password"
    type="password"
    value={password}
    onChange={e => setPassword(e.target.value)}
    placeholder="Enter your password"
    autoComplete="current-password"
  />
</div>
                  <label className="flex items-center" >
  <input
    type="checkbox"
                  className="mr-2 size-3"
                  checked={rememberme}
                  onChange={(e) => setRememberMe(e.target.checked)}
  />
                  Remember Me
                </label>
            
                <div className='py-3'>
                <AuthButton disabled={isPending}> {isPending ? 'Logging in...' : 'Log In'}</AuthButton>
                </div>

              </form>
              {/* social login  */}
             <SocialAuth />
              {/* login */}
              <div className=' flex justify-center items-center mt-1 md:mt-6'>
                <h6 className='font-heading text-base text-gray-600'>Don't have an account ? <span className='underline hover:italic cursor-pointer text-blue-900'><Link to="/signup">SignUp</Link></span></h6>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
   <Link to="/"><div className='text-white flex gap-4 items-center justify-center mt-3'>Back to Home <FaAngleRight/></div></Link> 
    </div >
      </>

  )
}

export default Login