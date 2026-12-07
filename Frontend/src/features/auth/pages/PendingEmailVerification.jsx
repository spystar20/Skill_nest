
import api from '@/service/axios'
import React, { useState } from 'react'
import { toast } from 'sonner'
import { IoIosMailUnread } from "react-icons/io"
import { useSearchParams } from 'react-router-dom'
import Loader from '@/Components/common/Loader'

const PendingEmailVerification = () => {
  const [searchParams] = useSearchParams()
  const email = searchParams.get("email")
  const [loading, setLoading] = useState(false)

  const handleRes = async () => {
    if (!email) {
      return toast.error("Please provide email")
    }

    try {
      setLoading(true)

      await api.post(
        "/auth/resend-verification-email",
        { email }
      )

      toast.success("Verification email sent again")
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to resend email"
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {loading && <Loader />}

      <div className='bg-black w-full min-h-screen p-6 md:p-12 flex items-center justify-center'>
        <div className='max-w-96 border glass shadow-2xl bg-white/80 border-gray-300 rounded-2xl p-6 flex flex-col gap-6 items-center justify-self-center'>

          <span>
            <IoIosMailUnread className="w-16 h-16 bg-black rounded-full p-3 text-white animate-pulse" />
          </span>

          <div className='flex flex-col gap-2 justify-center items-center text-center w-10/12'>
            <h2 className='text-2xl font-semibold font-heading'>
              Verify Your Email
            </h2>

            <p className='font-body text-center'>
              We’ve sent a verification link to your
              <strong className='italic'> {email}</strong>.
              Please check your inbox and click the link to continue.
            </p>
          </div>

          <button
            onClick={handleRes}
            disabled={loading}
            className='w-full transition-all bg-gradient-to-tr from-[#95b1ee] to-[#728ccd] font-body cursor-pointer text-white rounded-xl py-2.5 px-5 text-lg box capitalize font-medium hover:scale-95 disabled:opacity-60 disabled:cursor-not-allowed'
          >
            {loading ? 'Sending...' : 'Resend Email'}
          </button>

        </div>
      </div>
    </>
  )
}

export default PendingEmailVerification
