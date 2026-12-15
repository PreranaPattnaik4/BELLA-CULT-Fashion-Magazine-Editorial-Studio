import React from 'react';

export const VirtualMuseBadge: React.FC<{ position?: 'top' | 'bottom' }> = ({ position = 'top' }) => {
  return (
    <div className={`bg-[#1A1A1A] backdrop-blur-sm border border-[#333] py-1.5 px-3 text-center text-[11px] font-serif text-[#C8C5BE] shadow-md ${position === 'top' ? 'mb-2' : 'mt-2'}`}>
      <span className="font-semibold text-[#C5A880]">VIRTUAL MUSE: ERICA ROSE</span> 
      <span className="mx-1.5 text-[#888]">·</span>
      <span className="italic text-[#EFECE6]">"One Model. One Identity. Endless Editorials. ❤️"</span> 
      <span className="mx-1.5 text-[#888]">·</span>
      <span className="text-[#A09D96]">Creator: Prerana Kailash Pattnaik</span> 
      <span className="mx-1.5 text-[#888]">·</span>
      <span className="font-semibold text-white">BELLA CULT</span>
    </div>
  );
};
