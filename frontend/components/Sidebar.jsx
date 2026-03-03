"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import userTest from "../data/userTest.json";
import { MessageCircle, Plus } from "lucide-react";

export default function Sidebar() {
  const params = useParams();

  return (
    <div className="h-screen flex flex-col text-white">
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold tracking-wide">
            <MessageCircle size={18} className="text-white/80" />
            <span>Online Chat</span>
          </div>

          <div className="w-8 h-8 rounded-full bg-[#1F2937] flex items-center justify-center text-sm">
            N
          </div>
        </div>

        <button className="mt-3 w-full orange-gradient rounded-xl py-2 text-sm font-medium shadow-lg shadow-orange-500/20 hover:scale-[1.01] active:scale-[0.99] transition flex items-center justify-center gap-2">
          <Plus size={18} />
          New Chat
        </button>
      </div>

      <div className="px-2 pb-4 flex-1 overflow-y-auto custom-scroll">
        <div className="grid gap-1">
          {userTest.map((u) => {
            const active = String(params?.id ?? "") === String(u.id);

            return (
              <Link
                key={u.id}
                href={`/chat/${u.id}`}
                className={[
                  "group relative flex items-center gap-3 rounded-xl px-3 py-2.5",
                  "transition-all duration-200 ease-out",
                  active
                    ? "bg-[#243041] shadow-[0_0_0_1px_rgba(255,255,255,0.06)]"
                    : "hover:bg-white/5",
                ].join(" ")}
              >
                <span
                  className={[
                    "absolute left-0 top-2 bottom-2 w-[3px] rounded-full",
                    "transition-all duration-200",
                    active ? "opacity-100 orange-gradient" : "opacity-0",
                  ].join(" ")}
                />

                <div className="w-10 h-10 rounded-full bg-[#1F2937] overflow-hidden flex items-center justify-center shrink-0">
                  <span className="text-sm font-semibold">
                    {u.name?.[0]?.toUpperCase()}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium text-sm truncate">{u.name}</p>
                    <span className="text-xs text-white/50 shrink-0">
                      {u.lastSeen ?? "—"}
                    </span>
                  </div>

                  <p className="text-xs text-white/60 truncate">
                    {u.lastMessage ?? "No messages yet"}
                  </p>
                </div>

                <span
                  className={[
                    "ml-1 text-white/30 text-xs transition-all duration-200",
                    "group-hover:translate-x-0.5 group-hover:text-white/50",
                    active
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100",
                  ].join(" ")}
                >
                  ›
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
