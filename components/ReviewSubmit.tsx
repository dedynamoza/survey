import React, { useState, useEffect } from 'react';
import { FormData, Visitor, Branch } from '../types';
import { RATING_LABELS } from '../constants';
import { submitToGoogleSheet } from '../services/sheetService';
import { generateReportSummary } from '../services/geminiService';
import { CheckCircle, Loader2, Send, Sparkles, AlertCircle } from 'lucide-react';

interface Props {
  data: FormData;
  updateData: (fields: Partial<FormData>) => void;
  onBack: () => void;
  onSuccess: () => void;
  visitors: Visitor[];
  branches: Branch[];
}

const ReviewSubmit: React.FC<Props> = ({ data, updateData, onBack, onSuccess, visitors, branches }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);

  const visitorName = visitors.find(v => v.id === data.visitorId)?.name;
  const branchName = branches.find(b => b.id === data.branchId)?.name;

  // Auto-analyze on mount if not already done
  useEffect(() => {
    if (!data.aiSummary && !isAnalyzing && !hasAnalyzed) {
      handleAIAnalysis();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAIAnalysis = async () => {
    setIsAnalyzing(true);
    const result = await generateReportSummary(data);
    updateData({ aiSummary: result.summary, sentiment: result.sentiment });
    setIsAnalyzing(false);
    setHasAnalyzed(true);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await submitToGoogleSheet(data);
      onSuccess();
    } catch (error) {
      console.error(error);
      alert("Failed to submit");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 space-y-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <span className="bg-emerald-100 text-emerald-600 p-2 rounded-lg">
            <CheckCircle size={20} />
          </span>
          Review Laporan
        </h2>

        {/* Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm border-b border-slate-100 pb-6">
          <div>
            <p className="text-slate-500">Visitor</p>
            <p className="font-medium text-slate-800">{visitorName}</p>
          </div>
          <div>
            <p className="text-slate-500">Tanggal</p>
            <p className="font-medium text-slate-800">{data.date}</p>
          </div>
          <div>
            <p className="text-slate-500">Cabang</p>
            <p className="font-medium text-slate-800">{branchName}</p>
          </div>
          <div>
            <p className="text-slate-500">Rating</p>
            <div className="flex items-center gap-1">
              <span className="font-bold text-amber-500">{data.rating}/5</span>
              <span className="text-slate-400">({RATING_LABELS[data.rating]})</span>
            </div>
          </div>
        </div>

        {/* AI Insight Section */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-100">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-indigo-800 font-bold flex items-center gap-2">
              <Sparkles size={16} /> AI Analysis
            </h3>
            {isAnalyzing && <Loader2 size={16} className="animate-spin text-indigo-600" />}
          </div>
          
          {isAnalyzing ? (
             <p className="text-indigo-400 text-sm italic">Generating summary from report details...</p>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold text-indigo-900 uppercase tracking-wide">Sentiment:</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  data.sentiment?.toLowerCase().includes('positive') ? 'bg-emerald-100 text-emerald-700' :
                  data.sentiment?.toLowerCase().includes('negative') ? 'bg-red-100 text-red-700' :
                  'bg-slate-200 text-slate-700'
                }`}>
                  {data.sentiment || 'Neutral'}
                </span>
              </div>
              <p className="text-indigo-800 text-sm leading-relaxed">
                {data.aiSummary}
              </p>
            </>
          )}
        </div>

        {/* Image Preview */}
        {data.imageBase64 && (
          <div>
            <p className="text-slate-500 text-sm mb-2">Lampiran Foto</p>
            <img src={data.imageBase64} alt="Bukti" className="w-full h-32 object-cover rounded-lg border border-slate-200" />
          </div>
        )}

        {/* Disclaimer */}
        <div className="flex gap-2 items-start bg-slate-50 p-3 rounded-lg">
          <AlertCircle size={16} className="text-slate-400 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-500">
            Pastikan data sudah benar. Data akan dikirim ke sistem pusat dan disimpan di Google Spreadsheet perusahaan.
          </p>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          disabled={isSubmitting}
          className="flex-1 py-3 px-4 rounded-xl font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 transition-all disabled:opacity-50"
        >
          Ubah
        </button>
        <button
          onClick={handleSubmit}
          disabled={isSubmitting || isAnalyzing}
          className="flex-[2] py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-semibold text-white bg-brand-600 hover:bg-brand-700 shadow-lg shadow-brand-200 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <><Loader2 size={18} className="animate-spin" /> Mengirim...</>
          ) : (
            <><Send size={18} /> Kirim Laporan</>
          )}
        </button>
      </div>
    </div>
  );
};

export default ReviewSubmit;
