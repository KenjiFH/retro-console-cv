export function GamerCard() {
  return (
    <div className="flex items-center gap-4">
      <div className="text-right">
        <p className="text-shadow-nxe text-[1.6rem] font-light leading-tight text-white">
          KenjiF3
        </p>
        <p className="text-shadow-nxe text-lg font-light text-white/80">
          2027 <span className="ml-1 rounded-full bg-white/20 px-2 text-sm">G</span>
        </p>
      </div>
      <div
        className="grid size-14 place-items-center rounded-[6px] border border-white/40 text-2xl font-bold text-white shadow-[0_6px_18px_oklch(0.2_0_0/0.5)]"
        style={{
          background: "linear-gradient(160deg, oklch(0.75 0.19 55), oklch(0.5 0.16 45))",
        }}
      >
        KF
      </div>
    </div>
  );
}
