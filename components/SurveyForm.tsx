import React, { useRef } from 'react';
import { FormData } from '../types';
import { RATING_LABELS } from '../constants';
import { Star, Smile, Camera, Upload, X, ArrowRight, ArrowLeft } from 'lucide-react';

interface Props {
  data: FormData;
  updateData: (fields: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const SurveyForm: React.FC<Props> = ({ data, updateData, onNext, onBack }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        updateData({
          imageBase64: reader.result as string,
          imageMimeType: file.type
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    updateData({ imageBase64: null, imageMimeType: null });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const isValid = data.rating > 0 && data.customerFeedback.trim().length > 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="bg-purple-100 text-purple-600 p-2 rounded-lg">
            <Smile size={20} />
          </span>
          Kepuasan Pelanggan
        </h2>

        {/* Star Rating */}
        <div className="mb-8 text-center">
          <label className="block text-sm font-medium text-slate-700 mb-3">Seberapa puas pelanggan dengan layanan kami?</label>
          <div className="flex justify-center gap-2 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => updateData({ rating: star })}
                className="transition-transform active:scale-90 focus:outline-none"
              >
                <Star
                  size={42}
                  className={`${
                    star <= data.rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'
                  } transition-colors`}
                />
              </button>
            ))}
          </div>
          <p className="text-brand-600 font-semibold h-6">
            {data.rating > 0 ? RATING_LABELS[data.rating] : ''}
          </p>
        </div>

        {/* Feedback Text */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-1">Feedback / Komentar Pelanggan</label>
          <textarea
            value={data.customerFeedback}
            onChange={(e) => updateData({ customerFeedback: e.target.value })}
            placeholder="Tuliskan testimoni atau keluhan pelanggan..."
            className="w-full p-3 h-24 border border-slate-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none resize-none"
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Foto Bukti Kunjungan / Instalasi</label>
          
          {!data.imageBase64 ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center text-slate-500 hover:bg-slate-50 hover:border-brand-400 cursor-pointer transition-colors"
            >
              <div className="bg-slate-100 p-3 rounded-full mb-3">
                <Camera size={24} className="text-slate-600" />
              </div>
              <p className="font-medium text-sm">Tap to Upload or Take Photo</p>
              <p className="text-xs text-slate-400 mt-1">JPG, PNG supported</p>
            </div>
          ) : (
            <div className="relative rounded-xl overflow-hidden border border-slate-200">
              <img src={data.imageBase64} alt="Preview" className="w-full h-48 object-cover" />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <button 
                  onClick={clearImage}
                  className="bg-white text-red-500 px-4 py-2 rounded-full font-medium shadow-lg flex items-center gap-2"
                >
                  <X size={16} /> Hapus
                </button>
              </div>
              <button 
                onClick={clearImage}
                className="absolute top-2 right-2 bg-white/90 p-1.5 rounded-full text-slate-700 shadow-sm md:hidden"
              >
                <X size={16} />
              </button>
            </div>
          )}
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
            capture="environment" // Hints mobile browsers to use rear camera
          />
        </div>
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
          Review <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default SurveyForm;
