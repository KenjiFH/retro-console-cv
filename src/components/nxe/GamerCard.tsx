import avatarAsset from "@/assets/avatar.jpg.asset.json";

const gamerpic = avatarAsset.url;

export function GamerCard({ onClick }: { onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open gamer profile"
      className="flex items-center gap-4 rounded-[8px] p-1 outline-none transition-transform duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-white/70"
    >
      <div className="text-right">
        <p className="text-shadow-nxe text-[1.6rem] font-light leading-tight text-white">KenjiF3</p>
        <p className="text-shadow-nxe text-lg font-light text-white/80">
          2027 <span className="ml-1 rounded-full bg-white/20 px-2 text-sm">G</span>
        </p>
      </div>
      <img
        src={gamerpic}
        alt="Gamerpic"
        loading="lazy"
        width={512}
        height={512}
        className="size-14 rounded-[6px] border border-white/40 object-cover shadow-[0_6px_18px_oklch(0.2_0_0/0.5)]"
      />
    </button>
  );
}
