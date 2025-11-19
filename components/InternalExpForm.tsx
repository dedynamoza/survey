import React from 'react';
import { FormData } from '../types';
import { Briefcase, ThumbsUp, AlertTriangle, ArrowRight, ArrowLeft } from 'lucide-react';

interface Props {
  data: FormData;
  updateData: (fields: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const InternalExpForm: React.FC<Props> = ({ data, updateData, onNext, onBack }) => {
  const isValid = data.internalStatus !== null && (data.internalStatus === 'NO_NEED_IMPROVEMENT' || data.internalNotes.length > 5);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="bg-amber-100 text-amber-600 p-2 rounded-lg">
            <Briefcase size={20} />
          </span>
          Internal Experience
        </h2>

        <p className="text-slate-600 text-sm mb-6">
          Evaluasi kondisi internal cabang/lokasi (Infrastruktur, Kebersihan, Kesiapan Staff).
        </p>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            onClick={() => updateData({ internalStatus: 'NO_NEED_IMPROVEMENT' })}
            className={`p-4 rounded-xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
              data.internalStatus === 'NO_NEED_IMPROVEMENT'
                ? 'border-brand-500 bg-brand-50 text-brand-700'
                : 'border-slate-100 bg-slate-50 text-slate-500 hover:bg-slate-100'
            }`}
          >
            <ThumbsUp size={24} />
            <span className="text-xs font-bold text-center">No Need Improvement</span>
          </button>

          <button
            onClick={() => updateData({ internalStatus: 'NEED_IMPROVEMENT' })}
            className={`p-4 rounded-xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
              data.internalStatus === 'NEED_IMPROVEMENT'
                ? 'border-amber-500 bg-amber-50 text-amber-700'
                : 'border-slate-100 bg-slate-50 text-slate-500 hover:bg-slate-100'
            }`}
          >
            <AlertTriangle size={24} />
            <span className="text-xs font-bold text-center">Need Improvement</span>
          </button>
        </div>

        {data.internalStatus === 'NEED_IMPROVEMENT' && (
          <div className="animate-fade-in-up">
            <label className="block text-sm font-medium text-slate-700 mb-1">Detail Temuan / Masalah</label>
            <textarea
              value={data.internalNotes}
              onChange={(e) => updateData({ internalNotes: e.target.value })}
              placeholder="Jelaskan area yang perlu perbaikan..."
              className="w-full p-3 h-32 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none resize-none"
            />
          </div>
        )}
         {data.internalStatus === 'NO_NEED_IMPROVEMENT' && (
          <div className="animate-fade-in-up">
            <label className="block text-sm font-medium text-slate-700 mb-1">Catatan Tambahan (Opsional)</label>
            <textarea
              value={data.internalNotes}
              onChange={(e) => updateData({ internalNotes: e.target.value })}
              placeholder="Ada hal positif yang ingin dilaporkan?"
              className="w-full p-3 h-24 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none resize-none"
            />
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 transition-all"
        >
          <ArrowLeft size={18} /> Kembali
        </button>
        <button
          onClick={onNext}
          disabled={!isValid}
          className={`flex-[2] py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-semibold text-white transition-all shadow-lg ${
            isValid ? 'bg-brand-600 hover:bg-brand-700 shadow-brand-200' : 'bg-slate-300 cursor-not-allowed'
          }`}
        >
          Lanjut <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default InternalExpForm;
