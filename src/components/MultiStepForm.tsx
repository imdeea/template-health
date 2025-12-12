import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

export interface FormData {
  zipCode: string;
  income: string;
  preexistingConditions: string;
  coverage: string;
  gender: string;
  name: string;
  dateOfBirth: string;
  email: string;
  phone: string;
}

const INCOME_BRACKETS = [
  'Under $25,000',
  '$25,000 - $49,999',
  '$50,000 - $74,999',
  '$75,000 - $99,999',
  '$100,000 - $149,999',
  'Over $150,000'
];

interface MultiStepFormProps {
  onSubmit?: (data: FormData) => void;
}

export function MultiStepForm({ onSubmit }: MultiStepFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    zipCode: '',
    income: '',
    preexistingConditions: '',
    coverage: '',
    gender: '',
    name: '',
    dateOfBirth: '',
    email: '',
    phone: ''
  });

  const totalSteps = 9;

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    if (onSubmit) {
      onSubmit(formData);
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return formData.zipCode.length === 5 && /^\d+$/.test(formData.zipCode);
      case 1:
        return formData.income !== '';
      case 2:
        return formData.preexistingConditions !== '';
      case 3:
        return formData.coverage !== '';
      case 4:
        return formData.gender !== '';
      case 5:
        return formData.name.trim().length > 0;
      case 6:
        return formData.dateOfBirth !== '';
      case 7:
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
      case 8:
        return formData.phone.length >= 10;
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <h3 className="text-[#00373e] text-center">What's your zip code?</h3>
            <p className="text-[#00373e]/70 text-center">We'll use this to find plans available in your area.</p>
            <input
              type="text"
              value={formData.zipCode}
              onChange={(e) => updateFormData('zipCode', e.target.value.slice(0, 5))}
              placeholder="Enter 5-digit zip code"
              className="w-full px-6 py-4 bg-white border-2 border-[#00373e]/20 rounded-[30px] text-center outline-none focus:border-[#00373e] transition-colors"
              maxLength={5}
            />
          </div>
        );

      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-[#00373e] text-center">What's your household income?</h3>
            <p className="text-[#00373e]/70 text-center">This helps us find plans you may qualify for.</p>
            <div className="grid gap-3">
              {INCOME_BRACKETS.map((bracket) => (
                <button
                  key={bracket}
                  onClick={() => updateFormData('income', bracket)}
                  className={`px-6 py-4 rounded-[30px] border-2 transition-all ${
                    formData.income === bracket
                      ? 'bg-[#00373e] text-white border-[#00373e]'
                      : 'bg-white text-[#00373e] border-[#00373e]/20 hover:border-[#00373e]/40'
                  }`}
                >
                  {bracket}
                </button>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-[#00373e] text-center">Do you have any pre-existing conditions?</h3>
            <p className="text-[#00373e]/70 text-center">Don't worry - you're protected under the ACA.</p>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => updateFormData('preexistingConditions', 'YES')}
                className={`px-6 py-6 rounded-[30px] border-2 transition-all ${
                  formData.preexistingConditions === 'YES'
                    ? 'bg-[#00373e] text-white border-[#00373e]'
                    : 'bg-white text-[#00373e] border-[#00373e]/20 hover:border-[#00373e]/40'
                }`}
              >
                Yes
              </button>
              <button
                onClick={() => updateFormData('preexistingConditions', 'NO')}
                className={`px-6 py-6 rounded-[30px] border-2 transition-all ${
                  formData.preexistingConditions === 'NO'
                    ? 'bg-[#00373e] text-white border-[#00373e]'
                    : 'bg-white text-[#00373e] border-[#00373e]/20 hover:border-[#00373e]/40'
                }`}
              >
                No
              </button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-[#00373e] text-center">Who needs coverage?</h3>
            <p className="text-[#00373e]/70 text-center">Select the option that best fits your situation.</p>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => updateFormData('coverage', 'INDIVIDUAL')}
                className={`px-6 py-6 rounded-[30px] border-2 transition-all ${
                  formData.coverage === 'INDIVIDUAL'
                    ? 'bg-[#00373e] text-white border-[#00373e]'
                    : 'bg-white text-[#00373e] border-[#00373e]/20 hover:border-[#00373e]/40'
                }`}
              >
                Individual
              </button>
              <button
                onClick={() => updateFormData('coverage', 'FAMILY')}
                className={`px-6 py-6 rounded-[30px] border-2 transition-all ${
                  formData.coverage === 'FAMILY'
                    ? 'bg-[#00373e] text-white border-[#00373e]'
                    : 'bg-white text-[#00373e] border-[#00373e]/20 hover:border-[#00373e]/40'
                }`}
              >
                Family
              </button>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-[#00373e] text-center">What is your gender?</h3>
            <p className="text-[#00373e]/70 text-center">This helps us personalize your plan options.</p>
            <div className="grid gap-3">
              {['MALE', 'FEMALE', 'NON-BINARY'].map((gender) => (
                <button
                  key={gender}
                  onClick={() => updateFormData('gender', gender)}
                  className={`px-6 py-4 rounded-[30px] border-2 transition-all ${
                    formData.gender === gender
                      ? 'bg-[#00373e] text-white border-[#00373e]'
                      : 'bg-white text-[#00373e] border-[#00373e]/20 hover:border-[#00373e]/40'
                  }`}
                >
                  {gender.charAt(0) + gender.slice(1).toLowerCase().replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <h3 className="text-[#00373e] text-center">What's your full name?</h3>
            <p className="text-[#00373e]/70 text-center">We need this for your personalized quote.</p>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => updateFormData('name', e.target.value)}
              placeholder="Enter your full name"
              className="w-full px-6 py-4 bg-white border-2 border-[#00373e]/20 rounded-[30px] outline-none focus:border-[#00373e] transition-colors"
            />
          </div>
        );

      case 6:
        return (
          <div className="space-y-4">
            <h3 className="text-[#00373e] text-center">What's your date of birth?</h3>
            <p className="text-[#00373e]/70 text-center">This helps us calculate accurate premium rates.</p>
            <input
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => updateFormData('dateOfBirth', e.target.value)}
              className="w-full px-6 py-4 bg-white border-2 border-[#00373e]/20 rounded-[30px] outline-none focus:border-[#00373e] transition-colors"
            />
          </div>
        );

      case 7:
        return (
          <div className="space-y-4">
            <h3 className="text-[#00373e] text-center">What's your email address?</h3>
            <p className="text-[#00373e]/70 text-center">We'll send your quote and plan details here.</p>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => updateFormData('email', e.target.value)}
              placeholder="your.email@example.com"
              className="w-full px-6 py-4 bg-white border-2 border-[#00373e]/20 rounded-[30px] outline-none focus:border-[#00373e] transition-colors"
            />
          </div>
        );

      case 8:
        return (
          <div className="space-y-4">
            <h3 className="text-[#00373e] text-center">What's your phone number?</h3>
            <p className="text-[#00373e]/70 text-center">We'll use this to answer any questions you have.</p>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => updateFormData('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="(555) 123-4567"
              className="w-full px-6 py-4 bg-white border-2 border-[#00373e]/20 rounded-[30px] outline-none focus:border-[#00373e] transition-colors"
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="tracking-[0.5px]" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
            Step {currentStep + 1} of {totalSteps}
          </span>
          <span className="tracking-[0.5px]" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
            {Math.round(((currentStep + 1) / totalSteps) * 100)}%
          </span>
        </div>
        <div className="w-full h-2 bg-[#00373e]/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#00373e]"
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-[#fdf7f1] rounded-[50px] p-8 md:p-12 min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-8">
        <button
          onClick={handleBack}
          disabled={currentStep === 0}
          className="flex items-center gap-2 px-6 py-3 bg-white text-[#00373e] border-2 border-[#00373e] rounded-[100px] transition-all hover:bg-[#00373e] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#00373e]"
          style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontVariationSettings: "'opsz' 14, 'wdth' 100" }}
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <button
          onClick={handleNext}
          disabled={!isStepValid()}
          className="flex items-center gap-2 px-8 py-3 bg-[#00373e] text-white rounded-[100px] transition-all hover:bg-[#00373e]/90 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#00373e]"
          style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontVariationSettings: "'opsz' 14, 'wdth' 100" }}
        >
          <span>{currentStep === totalSteps - 1 ? 'Get My Quote' : 'Continue'}</span>
          {currentStep === totalSteps - 1 ? (
            <CheckCircle2 className="w-5 h-5" />
          ) : (
            <ChevronRight className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
}
