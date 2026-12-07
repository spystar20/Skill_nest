import React, { useState } from 'react'
import signupImg from '../../../assets/signup.png'
import { toast } from 'sonner'
import { Link, useNavigate } from 'react-router-dom'
import { FaAngleRight } from 'react-icons/fa'
import { useSignUp } from '@/features/auth/hooks/authHooks'
import FormField from '../components/FormField'
import AuthButton from '../components/AuthButton'
import AuthHeader from '../components/AuthHeader'
import AuthVisualPanel from '../components/AuthVisualPanel'
import SocialAuth from '../components/SocialAuth'
import Loader from '@/Components/common/Loader'
const SignUp = () => {
  const [firstName, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
const { mutate: signUp, isPending } = useSignUp() 
 const navigate = useNavigate()
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!firstName || !email || !password) {
      toast.error("all fields are required")
      return;
    }
    signUp({
      firstName, email, password
    }, {
      onSuccess: () => {
        toast.success("Verify Your Email")
        setTimeout(() => {
          navigate(`/pending-email-verification?email=${encodeURIComponent(email)}`)
        }, 2000)
      }
    })
  }
 
  return (
    <>
        {isPending && <Loader />}

    <div className='w-full min-h-screen flex flex-col justify-center items-center  bg-black px-4 py-6 md:p-12 box-border'>
      <div className=' mx-auto bg-white/85  grid grid-col-1 md:grid-cols-2 p-6 rounded-2xl'>
        <AuthVisualPanel
  image={signupImg}
  tagline="Start something amazing"
  title="Your next chapter begins with learning."
/>
        <div className='flex flex-col items-center justify-center'>
          <div className=' md:max-w-xl flex flex-col md:p-12 font-body'>
            {/* heading */}
                  <AuthHeader
  title="Start your"
  highlight="learning journey"
  description="Join thousands of learners building skills in tech, design, and business. Learn at your own pace with expert-led courses."
/>
            {/* form */}
            <div className='md:py-6 py-3  '>
              <div className=''>
                <form action="" onSubmit={handleSubmit} className='font-body flex flex-col gap-5'>
                  <FormField
                    label="Full Name"
                    name="firstName"
                    value={firstName}
                    onChange={e => setName(e.target.value)}
                    placeholder="Enter your full name"
                    autoComplete="name"
                  />

                  <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    autoComplete="email"
                  />

                  <FormField
                    label="Password"
                    name="password"
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="new-password"
                  />
                  <div className='py-3'>
                 
<AuthButton disabled={isPending}>
  {isPending ? 'Creating Account...' : 'Create Account'}
</AuthButton>
                  </div>
                </form>
                {/* social login  */}
                <div className='flex flex-col'>
   {/* social login */}
            
                  <SocialAuth/>
                </div>
                {/* login */}
                <div className=' flex justify-center items-center mt-1 md:mt-6'>
                  <h6 className='font-heading text-base text-gray-600'>Already have an account ? <span className='underline hover:italic cursor-pointer text-blue-900'><Link to="/login">Login</Link></span></h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Link to="/"><div className='text-white flex gap-4 items-center justify-center mt-3'>Back to Home <FaAngleRight /></div></Link>

    </div>
</>
  )
}

export default SignUp