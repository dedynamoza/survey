import React, { useState } from 'react';
import { AppStep, FormData } from './types';
import { VISITORS, BRANCHES } from './constants';
import VisitInfoForm from './components/VisitInfoForm';
import InternalExpForm from './components/InternalExpForm';
import SurveyForm from './components/SurveyForm';
import ReviewSubmit from './components/ReviewSubmit';
import { Wifi, CheckCircle2, Plus } from 'lucide-react';

const INITIAL_DATA: FormData = {
  date: new Date().toISOString().split('T')[0],
  visitorId: '',
  branchId: '',
  hasInternalCheck: false,
  internalStatus: null,
  internalNotes: '',
  rating: 0,
  customerFeedback: '',
  imageBase64: null,
  imageMimeType: null,
};

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.VISIT_INFO);
  const [data, setData] = useState<FormData>(INITIAL_DATA);

  const updateData = (fields: Partial<FormData>) => {
    setData(prev => ({ ...prev, ...fields }));
  };

  const handleNext = () => {
    if (step === AppStep.VISIT_INFO) {
      if (data.hasInternalCheck) {
        setStep(AppStep.INTERNAL_EXP);
      } else {
        setStep(AppStep.CUSTOMER_SURVEY);
      }
    } else if (step === AppStep.INTERNAL_EXP) {
      setStep(AppStep.CUSTOMER_SURVEY);
    } else if (step === AppStep.CUSTOMER_SURVEY) {
      setStep(AppStep.REVIEW_SUBMIT);
    }
  };

  const handleBack = () => {
    if (step === AppStep.INTERNAL_EXP) {
      setStep(AppStep.VISIT_INFO);
    } else if (step === AppStep.CUSTOMER_SURVEY) {
      if (data.hasInternalCheck) {
        setStep(AppStep.INTERNAL_EXP);
      } else {
        setStep(AppStep.VISIT_INFO);
      }
    } else if (step === AppStep.REVIEW_SUBMIT) {
      setStep(AppStep.CUSTOMER_SURVEY);
    }
  };

  const handleSuccess = () => {
    setStep(AppStep.SUCCESS);
  };

  const handleReset = () => {
    setData(INITIAL_DATA);
    setStep(AppStep.VISIT_INFO);
  };

  // Render logic
  const renderStep = () => {
    switch (step) {
      case AppStep.VISIT_INFO:
        return <VisitInfoForm data={data} updateData={updateData} onNext={handleNext} visitors={VISITORS} branches={BRANCHES} />;
      case AppStep.INTERNAL_EXP:
        return <InternalExpForm data={data} updateData={updateData} onNext={handleNext} onBack={handleBack} />;
      case AppStep.CUSTOMER_SURVEY:
        return <SurveyForm data={data} updateData={updateData} onNext={handleNext} onBack={handleBack} />;
      case AppStep.REVIEW_SUBMIT:
        return <ReviewSubmit data={data} updateData={updateData} onBack={handleBack} onSuccess={handleSuccess} visitors={VISITORS} branches={BRANCHES} />;
      case AppStep.SUCCESS:
        return (
          <div className="text-center py-12 animate-fade-in bg-white rounded-xl shadow-sm p-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6 text-green-600">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Laporan Terkirim!</h2>
            <p className="text-slate-500 mb-8">Terima kasih, data kunjungan dan survey telah berhasil disimpan ke sistem.</p>
            <button 
              onClick={handleReset}
              className="bg-brand-600 text-white px-6 py-3 rounded-full font-medium hover:bg-brand-700 transition shadow-lg flex items-center gap-2 mx-auto"
            >
              <Plus size={18} /> Buat Laporan Baru
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  // Progress Bar Calculation
  const getTotalSteps = () => data.hasInternalCheck ? 4 : 3;
  const getCurrentProgress = () => {
    let current = step as number;
    // Adjust step number logic if we skipped internal check
    if (!data.hasInternalCheck && step > AppStep.VISIT_INFO) {
      current -= 1; 
    }
    return (current / getTotalSteps()) * 100;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center pb-10">
      {/* Header */}
      <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-brand-700">
            <div className="bg-brand-600 text-white p-1.5 rounded-lg">
              <Wifi size={20} />
            </div>
            <h1 className="font-bold text-lg tracking-tight">ConnectISP <span className="font-normal text-slate-500 text-sm">| Reports</span></h1>
          </div>
          <div className="text-xs font-medium text-slate-400">
            v1.0.0
          </div>
        </div>
        
        {/* Progress Bar */}
        {step !== AppStep.SUCCESS && (
          <div className="w-full h-1 bg-slate-100">
            <div 
              className="h-full bg-brand-500 transition-all duration-500 ease-out"
              style={{ width: `${getCurrentProgress()}%` }}
            />
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-md px-4 pt-6 flex-1">
        {renderStep()}
      </main>
      
      {/* Footer */}
      <footer className="w-full max-w-md px-4 py-6 text-center text-xs text-slate-400">
        &copy; {new Date().getFullYear()} PT ConnectISP Indonesia.
      </footer>
    </div>
  );
};

export default App;
