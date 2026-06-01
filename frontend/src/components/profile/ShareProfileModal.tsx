import { useState } from 'react';

interface ShareProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  username: string;
}

export const ShareProfileModal = ({ isOpen, onClose, username }: ShareProfileModalProps) => {
  const [copied, setCopied] = useState(false);
  const [recruiterAccess, setRecruiterAccess] = useState(true);
  
  const publicLink = `careercode.academy/${username}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(publicLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-dark-bg/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      {/* SHARE PROFILE MODAL */}
      <div className="glass-card w-full max-w-[480px] rounded-xl overflow-hidden animate-in fade-in zoom-in duration-300 z-50 flex flex-col shadow-[0_0_15px_rgba(0,240,255,0.2)] bg-white/5 border border-neon-cyan/20">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-white/5">
          <h2 className="font-headline-md text-2xl font-bold text-neon-cyan tracking-tight">Share Profile</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-neon-cyan transition-colors p-1 rounded-full hover:bg-white/10 flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 flex flex-col gap-6">
          
          {/* Profile Link Section */}
          <div className="flex flex-col gap-2">
            <label className="font-label-md text-xs font-bold text-gray-500 uppercase tracking-widest">Public Link</label>
            <div className="flex gap-2 group">
              <div className="relative flex-grow">
                <input 
                  className="w-full bg-dark-bg border-none border-b-2 border-gray-700 focus:border-neon-cyan font-code-md text-sm text-gray-400 py-3 px-4 rounded-lg outline-none transition-all focus:ring-0" 
                  readOnly 
                  type="text" 
                  value={publicLink}
                />
                <div className="absolute inset-0 bg-neon-cyan/5 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity rounded-lg"></div>
              </div>
              <button 
                onClick={handleCopy}
                className={`${copied ? 'bg-green-500 text-white' : 'bg-neon-cyan/20 text-neon-cyan hover:brightness-110'} font-bold text-xs py-3 px-6 rounded-lg flex items-center gap-2 active:scale-95 transition-all shadow-[0_0_15px_rgba(0,240,255,0.2)]`}
              >
                <span className="material-symbols-outlined text-[18px]">
                  {copied ? 'check' : 'content_copy'}
                </span>
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>
            </div>
          </div>

          {/* Recruiter Access Toggle */}
          <div className={`bg-gray-900/50 p-4 rounded-xl border ${recruiterAccess ? 'border-neon-cyan/40' : 'border-gray-800'} flex items-center justify-between group transition-colors hover:border-neon-cyan/20`}>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-neon-cyan text-[20px]">verified</span>
                <span className="font-body-md text-base font-bold text-white">Recruiter Access</span>
              </div>
              <p className="font-body-sm text-sm text-gray-500 max-w-[280px]">Profile will be visible to verified hiring partners and headhunters.</p>
            </div>
            <div className="relative inline-block w-12 h-6 align-middle select-none transition duration-200 ease-in">
              <input 
                checked={recruiterAccess}
                onChange={(e) => setRecruiterAccess(e.target.checked)}
                className="toggle-checkbox absolute block w-0 h-0 opacity-0" 
                id="recruiter-toggle" 
                type="checkbox"
              />
              <label 
                className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer transition-colors ${recruiterAccess ? 'bg-neon-cyan' : 'bg-gray-700'}`}
                htmlFor="recruiter-toggle"
              >
                <span className={`toggle-dot absolute block w-4 h-4 mt-1 bg-white rounded-full transition-transform duration-200 shadow-sm ${recruiterAccess ? 'translate-x-7 ml-0' : 'ml-1'}`}></span>
              </label>
            </div>
          </div>

          {/* Social Sharing */}
          <div className="flex flex-col gap-2">
            <label className="font-label-md text-xs font-bold text-gray-500 uppercase tracking-widest">Share to Network</label>
            <div className="flex justify-between gap-2">
              <button className="flex-1 flex flex-col items-center justify-center py-4 rounded-lg bg-dark-bg border border-gray-800 hover:border-neon-cyan hover:bg-neon-cyan/10 hover:text-neon-cyan transition-all text-gray-400 group">
                <span className="material-symbols-outlined text-[24px] mb-1 group-hover:-translate-y-1 transition-transform">link</span>
                <span className="font-bold text-xs">LinkedIn</span>
              </button>
              <button className="flex-1 flex flex-col items-center justify-center py-4 rounded-lg bg-dark-bg border border-gray-800 hover:border-neon-cyan hover:bg-neon-cyan/10 hover:text-neon-cyan transition-all text-gray-400 group">
                <span className="material-symbols-outlined text-[24px] mb-1 group-hover:-translate-y-1 transition-transform">quick_reference_all</span>
                <span className="font-bold text-xs">Twitter</span>
              </button>
              <button className="flex-1 flex flex-col items-center justify-center py-4 rounded-lg bg-dark-bg border border-gray-800 hover:border-neon-cyan hover:bg-neon-cyan/10 hover:text-neon-cyan transition-all text-gray-400 group">
                <span className="material-symbols-outlined text-[24px] mb-1 group-hover:-translate-y-1 transition-transform">terminal</span>
                <span className="font-bold text-xs">GitHub</span>
              </button>
              <button className="flex-1 flex flex-col items-center justify-center py-4 rounded-lg bg-dark-bg border border-gray-800 hover:border-neon-cyan hover:bg-neon-cyan/10 hover:text-neon-cyan transition-all text-gray-400 group">
                <span className="material-symbols-outlined text-[24px] mb-1 group-hover:-translate-y-1 transition-transform">mail</span>
                <span className="font-bold text-xs">Email</span>
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-col gap-4">
            <button className="w-full flex items-center justify-center gap-2 font-bold text-xs text-neon-cyan border border-neon-cyan/40 py-4 rounded-lg hover:bg-neon-cyan/10 active:scale-[0.98] transition-all">
              <span className="material-symbols-outlined text-[20px]">download</span>
              <span>Download Resume</span>
            </button>
            <p className="text-center text-sm text-gray-500">
              Your profile is currently public. You can change this in <span className="text-neon-cyan hover:underline cursor-pointer">settings</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
