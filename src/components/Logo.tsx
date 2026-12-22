import Image from "next/image";
import { asset } from "@/config/site";
import Link from "next/link";

export function Logo({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" className={`group flex items-center gap-2.5 ${className}`}>
      <span className={`grid h-11 w-11 place-items-center rounded-xl ${dark ? "bg-white" : "bg-white/0"}`}>
        <Image src={asset("/brand/logo-mark-160.png")} alt="" width={44} height={44} priority className="h-10 w-10 object-contain transition-transform duration-500 group-hover:scale-105" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.05rem] font-bold tracking-[0.04em] ${dark ? "text-white" : "text-navy-950"}`}>
          TWO <span className={dark ? "text-cyan-400" : "text-blue-600"}>STACK</span>
        </span>{" "}
        <span className={`mt-1 text-[0.58rem] font-semibold tracking-[0.36em] ${dark ? "text-blue-100/70" : "text-slate-500"}`}>TECHNOLOGIES</span>
        <span className="sr-only"> home</span>
      </span>
    </Link>
  );
}
