import React from 'react';
import { FormData, Visitor, Branch } from '../types';
import { Calendar, User, MapPin, ArrowRight } from 'lucide-react';

interface Props {
  data: FormData;
  updateData: (fields: Partial<FormData>) => void;
  onNext: () => void;
  visitors: Visitor[];
  branches: Branch[];
}

const VisitInfoForm: React.FC<Props> = ({ data, updateData, onNext, visitors, branches }) => {
  
  const isValid = data.date && data.visitorId && data.branchId;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="bg-brand-100 text-brand-600 p-2 rounded-lg">
            <Calendar size={20} />
          </span>
          Informasi Kunjungan
        </h2>

        {/* Date Selector */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Kunjungan</label>
          <input
            type="date"
            value={data.date}
            onChange={(e) => updateData({ date: e.target.value })}
            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
          />
        </div>

        {/* Visitor Dropdown */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
            <User size={16} /> Nama Visitor
          </label>
          <div className="relative">
            <select
              value={data.visitorId}
              onChange={(e) => updateData({ visitorId: e.target.value })}
              className="w-full p-3 bg-white border border-slate-200 rounded-lg appearance-none focus:ring-2 focus:ring-brand-500 outline-none"
            >
              <option value="">Pilih Visitor...</option>
              {visitors.map((v) => (
                <option key={v.id} value={v.id}>{v.name} - {v.role}</option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
              <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>

        {/* Branch Dropdown */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
            <MapPin size={16} /> Cabang / Lokasi
          </label>
          <div className="relative">
            <select
              value={data.branchId}
              onChange={(e) => updateData({ branchId: e.target.value })}
              className="w-full p-3 bg-white border border-slate-200 rounded-lg appearance-none focus:ring-2 focus:ring-brand-500 outline-none"
            >
              <option value="">Pilih Cabang...</option>
              {branches.map((b) => (
                <option key={b.id} value={b.id}>{b.name} ({b.region})</option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
              <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>

        {/* Internal Experience Toggle */}
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200">
          <div>
            <span className="block text-sm font-medium text-slate-900">Laporan Internal</span>
            <span className="block text-xs text-slate-500">Tambahkan catatan internal?</span>
          </div>
          <button
            type="button"
            onClick={() => updateData({ hasInternalCheck: !data.hasInternalCheck })}
            className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              data.hasInternalCheck ? 'bg-brand-600' : 'bg-slate-200'
            }`}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                data.hasInternalCheck ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      <button
        onClick={onNext}
        disabled={!isValid}
        className={`w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-semibold text-white transition-all shadow-lg ${
          isValid ? 'bg-brand-600 hover:bg-brand-700 shadow-brand-200' : 'bg-slate-300 cursor-not-allowed'
        }`}
      >
        Lanjut <ArrowRight size={18} />
      </button>
    </div>
  );
};

export default VisitInfoForm;
