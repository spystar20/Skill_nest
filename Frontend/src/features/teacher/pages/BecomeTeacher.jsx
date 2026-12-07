import React, { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { usecreateTeacherProfile } from '@/features/auth/hooks/authHooks'
import Loader from '@/Components/common/Loader'
import StepProgress from '@/features/teacher/components/becomeTeacher/StepProgress'
import BackgroundStep from '@/features/teacher/components/becomeTeacher/BackgroundStep'
import ExpertiseStep from '@/features/teacher/components/becomeTeacher/ExpertiseStep'
import SocialLinksStep from '@/features/teacher/components/becomeTeacher/SocialLinksStep'

const BecomeTeacher = () => {
  const { setUser } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)

  const { mutate: createProfile,isPending } = usecreateTeacherProfile()

  const [formData, setFormData] = useState({
    title: '',
    experience: '',
    specialization: '',
    organization: '',
    website: '',
    linkdin: '',
    bio: ''
  })

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    createProfile(formData, {
      onSuccess: (data) => {
        setUser({ ...data?.existingUser, ...data?.newTeacher })
        toast.success('Role updated')
        setTimeout(() => navigate('/profile'), 1000)
      }
    })
  }

  return (
    <>
        {isPending && <Loader />}

    <div className="min-h-screen w-full bg-page px-4 py-10 pt-28 md:py-32 md:px-8 flex items-center justify-center">
      <div className="w-full max-w-2xl overflow-visible rounded-2xl border border-border bg-card shadow-sm">

        <StepProgress step={step} />

        <div className="flex flex-col gap-8 p-5 sm:p-8">
          {step === 1 && (
            <BackgroundStep
              formData={formData}
              updateField={updateField}
              onNext={() => setStep(2)}
            />
          )}

          {step === 2 && (
            <ExpertiseStep
              formData={formData}
              updateField={updateField}
              onBack={() => setStep(1)}
              onNext={() => setStep(3)}
            />
          )}

          {step === 3 && (
            <SocialLinksStep
              formData={formData}
              updateField={updateField}
              onBack={() => setStep(2)}
              onSubmit={handleSubmit}
            />
          )}
        </div>
      </div>
    </div>
    </>
  )
}

export default BecomeTeacher