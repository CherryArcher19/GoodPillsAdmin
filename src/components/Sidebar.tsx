interface SidebarProps {
  currentPortal: 'patient' | 'pharmacy';
}

export function Sidebar({ currentPortal }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 h-full flex flex-col bg-[#ecf5fe] dark:bg-slate-900 w-64 rounded-r-xl shadow-2xl shadow-blue-900/10 z-40">
      <div className="px-6 py-8">
        <h1 className="font-headline text-2xl text-[#00478d] dark:text-blue-200 font-bold">FarmaGuard</h1>
      </div>
      <nav className="flex-1 flex flex-col gap-1">
        {/* Inactive Tab */}
        <a
          className={`flex items-center gap-3 px-4 py-3 mx-2 my-1 rounded-lg transition-all ${
            currentPortal === 'patient'
              ? 'bg-[#005EB8] text-white'
              : 'text-[#424752] dark:text-slate-300 hover:bg-[#e6eff8] dark:hover:bg-slate-800'
          }`}
          href="#"
        >
          <span className="material-symbols-outlined">person</span>
          <span className="font-headline text-sm tracking-wide uppercase">Portal del Paciente</span>
        </a>
        {/* Active Tab */}
        <a
          className={`flex items-center gap-3 px-4 py-3 mx-2 my-1 rounded-lg transition-all ${
            currentPortal === 'pharmacy'
              ? 'bg-[#005EB8] text-white'
              : 'text-[#424752] dark:text-slate-300 hover:bg-[#e6eff8] dark:hover:bg-slate-800'
          }`}
          href="#"
        >
          <span className="material-symbols-outlined">local_pharmacy</span>
          <span className="font-headline text-sm tracking-wide uppercase font-bold">Portal de Farmacia</span>
        </a>
      </nav>
      <div className="p-6 mt-auto">
        <div className="bg-surface-container-lowest dark:bg-slate-800 p-4 rounded-xl shadow-sm">
          <p className="text-[10px] font-label text-outline uppercase tracking-widest mb-2">Usuario Actual</p>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-sm">medical_services</span>
            </div>
            <div>
              <p className="text-xs font-bold text-on-surface dark:text-white">Dr. Ricardo Sosa</p>
              <p className="text-[10px] text-on-surface-variant dark:text-slate-400">Farmacéutico Reg. 4452</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
