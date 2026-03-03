"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef } from "react";
import { useParams } from "next/navigation";
import {
  Paperclip,
  Smile,
  SendHorizonal,
  ArrowLeft,
  Phone,
  Video,
} from "lucide-react";

import messagesTest from "../../../data/messageTest.json";

const ME_ID = "u0";

const mock = [
  {
    id: "mx1",
    chatId: "c_u1_u0",
    senderId: "u1",
    text: "whats upp?",
    createdAt: "2026-03-03T12:30:00.000Z",
  },
  {
    id: "mx2",
    chatId: "c_u1_u0",
    senderId: "u0",
    text: "once again",
    createdAt: "2026-03-03T12:31:00.000Z",
  },
];

function formatTime(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function ChatPage() {
  const params = useParams();
  const id = String(params?.id ?? "");

  const chatMessages = useMemo(() => {
    const data = Array.isArray(messagesTest) ? messagesTest : [];
    const all = data.length ? data : mock;

    const chatIdA = `c_${id}_${ME_ID}`;
    const chatIdB = `c_${ME_ID}_${id}`;

    return all
      .filter((m) => m.chatId === chatIdA || m.chatId === chatIdB)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }, [id]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "auto" });
  }, [id, chatMessages.length]);

  return (
    <div className="h-screen flex flex-col overflow-hidden mobile-slide-in">
      {/* Header */}
      <div className="h-14 bg-[#111827] border-b border-white/10 px-3 flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href="/"
            className="md:hidden w-9 h-9 rounded-full hover:bg-white/5 transition flex items-center justify-center"
            aria-label="Back"
          >
            <ArrowLeft size={18} />
          </Link>

          <div className="w-9 h-9 rounded-full bg-[#1F2937] flex items-center justify-center text-sm font-semibold">
            {id?.[1]?.toUpperCase() ?? "U"}
          </div>

          <div className="min-w-0">
            <div className="font-semibold text-sm truncate">Chat with {id}</div>
            <div className="text-xs text-white/50">online</div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            className="w-9 h-9 rounded-full hover:bg-white/5 transition flex items-center justify-center text-white/80"
            aria-label="Call"
          >
            <Phone size={18} />
          </button>
          <button
            type="button"
            className="w-9 h-9 rounded-full hover:bg-white/5 transition flex items-center justify-center text-white/80"
            aria-label="Video call"
          >
            <Video size={18} />
          </button>
        </div>
      </div>

      <div className="flex-1 bg-[#0f1724] overflow-y-auto custom-scroll px-4 py-3 flex flex-col justify-end">
        <div className="space-y-3">
          {chatMessages.length === 0 ? (
            <div className="text-white/60 text-sm">
              No messages for <span className="text-white">{id}</span>
            </div>
          ) : (
            chatMessages.map((m) => {
              const mine = m.senderId === ME_ID;

              return (
                <div
                  key={m.id}
                  className={mine ? "flex justify-end" : "flex justify-start"}
                >
                  <div className="max-w-[80%]">
                    <div
                      className={[
                        "px-4 py-2 rounded-2xl text-sm",
                        mine
                          ? "orange-gradient text-white rounded-br-md"
                          : "bg-[#1F2937] text-white rounded-bl-md",
                      ].join(" ")}
                    >
                      {m.text}
                    </div>

                    <div className={mine ? "text-right" : "text-left"}>
                      <span className="text-[11px] text-white/40">
                        {formatTime(m.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      <div className="h-16 bg-[#111827] px-4 flex items-center">
        <div className="flex w-full items-center gap-2 bg-[#0f1724] border border-white/20 rounded-full px-3 py-1">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            id="chat-file"
          />

          <label
            htmlFor="chat-file"
            className="w-10 h-10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/5 transition cursor-pointer"
            aria-label="Attach image"
          >
            <Paperclip size={18} />
          </label>

          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none px-1"
          />

          <button
            type="button"
            aria-label="Emoji"
            className="w-10 h-10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/5 transition"
            title="Win + ."
          >
            <Smile size={18} />
          </button>

          <button
            type="button"
            aria-label="Send"
            className="orange-gradient w-10 h-10 min-w-[40px] rounded-full flex items-center justify-center text-white transition hover:scale-105 active:scale-95"
          >
            <SendHorizonal size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
