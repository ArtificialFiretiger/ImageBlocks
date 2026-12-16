
import React, { useState } from 'react';
import { X, Copy, Check, Music, Clock, Film, Save, Loader2, ArrowRight } from 'lucide-react';
import { MusicVideoPlan, MusicShot } from '../types';
import { saveMusicPlan } from '../services/storage';
import { safeCopyToClipboard } from '../services/textUtils';

interface MusicPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: MusicVideoPlan | null;
  onSaveSuccess?: () => void;
}

export const MusicPlanModal: React.FC<MusicPlanModalProps> = ({ isOpen, onClose, plan, onSaveSuccess }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [hasSaved, setHasSaved] = useState(false);

  if (!isOpen || !plan) return null;

  const handleCopy = async (text: string, id: string) => {
    const ok = await safeCopyToClipboard(text);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleSaveToVault = async () => {
    if (hasSaved || isSaving) return;
    setIsSaving(true);
    try {
      await saveMusicPlan(plan);
      setHasSaved(true);
      if (onSaveSuccess) onSaveSuccess();
    } catch (e) {
      alert("Failed to save plan to vault.");
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-8">
      <div className="bg-slate-900 border border-emerald-500/30 w-full max-w-6xl h-full max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 bg-slate-900 flex justify-between items-center shrink-0">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <div className="p-2 bg-emerald-600 rounded-lg shadow-lg shadow-emerald-600/20">
                <Music size={20} className="text-white" />
              </div>
              {plan.title || "Music Video Shot List"}
            </h2>
            <p className="text-emerald-400/60 text-xs font-bold uppercase tracking-widest mt-1">3 Minute Continuous Plan • {plan.shots.length} shots • 5-10s Per Shot</p>
          </div>
          <div className="flex items-center gap-2">
            <button 
                onClick={handleSaveToVault}
                disabled={hasSaved || isSaving}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all border ${hasSaved ? 'bg-emerald-900/20 border-emerald-500/30 text-emerald-400' : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-750'}`}
            >
                {isSaving ? <Loader2 size={14} className="animate-spin" /> : hasSaved ? <Check size={14} /> : <Save size={14} />}
                {hasSaved ? 'Saved to Vault' : 'Save to Vault'}
            </button>
            <button 
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-full transition-colors"
            >
                <X size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar bg-slate-950/50">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plan.shots.map((shot, idx) => {
              const shotId = `shot-${idx}`;
              const isCopied = copiedId === shotId;
              
              return (
                <div key={shotId} className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col gap-4 hover:border-emerald-500/30 transition-all group relative">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center text-xs font-black text-emerald-400 border border-emerald-500/20">
                         {idx + 1}
                       </div>
                       <div className="flex flex-col">
                         <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                           <Clock size={10} /> {shot.timing}
                         </div>
                         <div className="text-[10px] text-emerald-500/60 font-black uppercase">{shot.duration} shot</div>
                       </div>
                    </div>
                    <button 
                      onClick={() => handleCopy(shot.aiPrompt, shotId)}
                      className={`p-2 rounded-lg transition-all ${isCopied ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' : 'bg-slate-800 text-slate-400 hover:text-emerald-400'}`}
                      title="Copy Full Self-Contained AI Prompt"
                    >
                      {isCopied ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-slate-600 tracking-widest">Visual Goal</label>
                    <p className="text-sm text-slate-300 leading-relaxed italic">
                      "{shot.visualDescription}"
                    </p>
                  </div>

                  <div className="mt-auto pt-4 border-t border-slate-800/50">
                    <div className="flex justify-between items-center mb-2">
                       <label className="text-[10px] uppercase font-bold text-emerald-500/60 tracking-widest block">AI Video Prompt</label>
                       <span className="text-[8px] bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded font-bold uppercase">Self-Contained</span>
                    </div>
                    <div className="bg-slate-950 rounded-lg p-3 text-[11px] font-mono text-slate-400 leading-tight border border-slate-800 group-hover:border-emerald-500/10 transition-colors break-words">
                      {shot.aiPrompt}
                    </div>
                  </div>

                  {/* Floating Copy Feedback */}
                  {isCopied && (
                    <div className="absolute inset-0 bg-emerald-600/10 backdrop-blur-[1px] flex items-center justify-center rounded-xl animate-in fade-in duration-200 pointer-events-none z-10">
                       <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg border border-emerald-400/50">Prompt Copied!</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900 flex flex-col md:flex-row justify-center items-center gap-4 shrink-0">
           <button 
            onClick={() => handleCopy(plan.shots.map((s, i) => `SHOT ${i + 1} [${s.timing} | ${s.duration}]: ${s.visualDescription}\nPROMPT: ${s.aiPrompt}`).join('\n\n'), 'full-plan')}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-sm shadow-xl transition-all active:scale-95"
           >
             <Film size={18} />
             Copy All {plan.shots.length} Prompts
           </button>
           <button 
            onClick={onClose}
            className="w-full md:w-auto px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold text-sm transition-all"
           >
             Close Timeline
           </button>
        </div>
      </div>
    </div>
  );
};
