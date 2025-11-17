import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X, Send } from "lucide-react";

const ChatApp = ()=> {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi 👋 I'm your assistant. How can I help you today?",time:"10:50 AM",},
  ]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage = { from: "user", text: input };
    setMessages([...messages, newMessage]);

    // Simulate bot reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "Thanks for your message! 😊",time: "11:33", },
      ]);
    }, 800);

    setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Button */}
      {!open && (
        <motion.button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          <MessageCircle size={24} />
        </motion.button>
      )}

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="bg-white shadow-xl rounded-2xl w-80 h-96 flex flex-col overflow-hidden border border-gray-200"
          >
            {/* Header */}
            <div className="bg-blue-600 text-white p-3 flex justify-between items-center">
              <h2 className="text-lg font-semibold">Chat Swatantra AI</h2>
              <button onClick={() => setOpen(false)}>
                <X size={20} />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-gray-50">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.from === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`rounded-2xl px-3 py-2 max-w-[75%] text-sm ${
                      msg.from === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-900"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-3 border-t bg-white flex items-center space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type a message..."
                className="flex-1 p-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                onClick={handleSend}
                className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    )
}
export default ChatApp;
// import React, { useEffect, useRef, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { X, MessageSquare, Send, Trash2, ChevronDown } from "lucide-react";


// const ChatApp = () => {

// // FloatingChatbot_UI.jsx
// // Drop this single-file React component into a Tailwind + React app.
// // Requirements: tailwindcss configured, framer-motion and lucide-react installed.
// // npm install framer-motion lucide-react

// function FloatingChatbot({
//   title = "Assistant",
//   subtitle = "Ask me anything",
//   storageKey = "floating_chat_history_v1",
//   maxHistory = 200,
//   placeholder = "Type a message...",
//   onSend: externalSend,
// }) {
//   const [open, setOpen] = useState(false);
//   const [minimized, setMinimized] = useState(false);
//   const [query, setQuery] = useState("");
//   const [messages, setMessages] = useState(() => {
//     try {
//       const raw = localStorage.getItem(storageKey);
//       return raw ? JSON.parse(raw) : sampleHistory();
//     } catch (e) {
//       return sampleHistory();
//     }
//   });

//   const listRef = useRef(null);

//   useEffect(() => {
//     localStorage.setItem(storageKey, JSON.stringify(messages.slice(-maxHistory)));
//     scrollToBottom();
//   }, [messages]);

//   function sampleHistory() {
//     return [
//       {
//         id: genId(),
//         role: "assistant",
//         text: "Hi — I'm your assistant. Ask me to summarize, plan, or help with code.",
//         ts: Date.now() - 60000,
//       },
//       {
//         id: genId(),
//         role: "user",
//         text: "Show me an example of this chat UI.",
//         ts: Date.now() - 30000,
//       },
//     ];
//   }

//   function genId() {
//     return Math.random().toString(36).slice(2, 9);
//   }

//   function scrollToBottom() {
//     try {
//       if (listRef.current) {
//         listRef.current.scrollTop = listRef.current.scrollHeight;
//       }
//     } catch (e) {}
//   }

//   async function handleSend(e) {
//     e && e.preventDefault();
//     const trimmed = query.trim();
//     if (!trimmed) return;

//     const userMsg = { id: genId(), role: "user", text: trimmed, ts: Date.now() };
//     setMessages((m) => [...m, userMsg]);
//     setQuery("");

//     // If an external send handler is provided, call it and await a response.
//     // externalSend should be async and return either a string or an object { text }
//     if (externalSend && typeof externalSend === "function") {
//       try {
//         const result = await externalSend(trimmed, [...messages, userMsg]);
//         const assistantText = typeof result === "string" ? result : result?.text || "(no reply)";
//         const assistantMsg = { id: genId(), role: "assistant", text: assistantText, ts: Date.now() };
//         setMessages((m) => [...m, assistantMsg]);
//       } catch (err) {
//         const errorMsg = { id: genId(), role: "assistant", text: `Error: ${err?.message || err}` , ts: Date.now() };
//         setMessages((m) => [...m, errorMsg]);
//       }
//       return;
//     }

//     // Otherwise simulate a smart assistant reply (local echo + helpful hint)
//     setTimeout(() => {
//       const reply = `You wrote: "${trimmed}" — here's a suggested next step: try asking me to expand, summarize or convert to code.`;
//       const assistantMsg = { id: genId(), role: "assistant", text: reply, ts: Date.now() };
//       setMessages((m) => [...m, assistantMsg]);
//     }, 650);
//   }

//   function clearHistory() {
//     setMessages([]);
//     localStorage.removeItem(storageKey);
//   }

//   function toggleOpen() {
//     setOpen((o) => !o);
//     setMinimized(false);
//   }

//   function formatTime(ts) {
//     const d = new Date(ts);
//     return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
//   }

//   return (
//     <div className="fixed z-50 right-6 bottom-6">
//       {/* Floating button */}
//       <div className="flex items-end justify-end">
//         <AnimatePresence>
//           {!open && (
//             <motion.button
//               initial={{ scale: 0 }}
//               animate={{ scale: 1 }}
//               exit={{ scale: 0 }}
//               onClick={toggleOpen}
//               aria-label="Open chat"
//               className="group relative w-16 h-16 rounded-2xl shadow-2xl bg-gradient-to-br from-indigo-600 to-indigo-400 text-white flex items-center justify-center ring-4 ring-white/10 hover:scale-105 focus:outline-none"
//             >
//               <MessageSquare className="w-7 h-7" />
//               <span className="absolute -top-1 -right-1 bg-white text-indigo-600 text-xs font-semibold rounded-full px-2 py-0.5 shadow">3</span>
//             </motion.button>
//           )}
//         </AnimatePresence>
//       </div>

//       {/* Chat panel */}
//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, y: 40 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: 20 }}
//             transition={{ type: "spring", stiffness: 360, damping: 30 }}
//             className="mt-4 w-96 max-w-[26rem] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl ring-1 ring-black/8 overflow-hidden flex flex-col"
//             role="dialog"
//             aria-label="Chat assistant"
//           >
//             <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-sky-400 flex items-center justify-center text-white font-bold">AI</div>
//                 <div>
//                   <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">{title}</div>
//                   <div className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</div>
//                 </div>
//               </div>

//               <div className="flex items-center gap-2">
//                 <button
//                   title="Minimize"
//                   onClick={() => setMinimized((m) => !m)}
//                   className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
//                 >
//                   <ChevronDown className="w-4 h-4 text-slate-600 dark:text-slate-300" />
//                 </button>
//                 <button
//                   title="Clear"
//                   onClick={clearHistory}
//                   className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
//                 >
//                   <Trash2 className="w-4 h-4 text-slate-600 dark:text-slate-300" />
//                 </button>
//                 <button
//                   title="Close"
//                   onClick={() => setOpen(false)}
//                   className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
//                 >
//                   <X className="w-4 h-4 text-slate-600 dark:text-slate-300" />
//                 </button>
//               </div>
//             </div>

//             {/* Conversation area */}
//             <div className={`flex-1 transition-[height] ${minimized ? "h-12" : "h-80"} px-3 py-3 flex flex-col gap-3`}>
//               {minimized ? (
//                 <div className="flex items-center justify-between px-3">
//                   <div className="text-sm text-slate-600 dark:text-slate-300">Conversation minimized</div>
//                   <div className="text-xs text-slate-400">{messages.length} messages</div>
//                 </div>
//               ) : (
//                 <div
//                   ref={listRef}
//                   className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-rounded scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800"
//                 >
//                   <ul className="flex flex-col gap-3">
//                     {messages.map((m) => (
//                       <li key={m.id} className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
//                         {m.role === "assistant" && (
//                           <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-sm font-semibold text-slate-800 dark:text-white">AI</div>
//                         )}

//                         <div className={`max-w-[78%] p-3 rounded-2xl text-sm leading-5 ${m.role === "user" ? "bg-indigo-600 text-white rounded-br-none" : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-bl-none"}`}>
//                           <div className="whitespace-pre-wrap break-words">{m.text}</div>
//                           <div className="mt-1 text-[11px] opacity-60 text-right">{formatTime(m.ts)}</div>
//                         </div>

//                         {m.role === "user" && (
//                           <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-semibold">U</div>
//                         )}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}

//               {/* Input area */}
//               {!minimized && (
//                 <form onSubmit={handleSend} className="mt-1">
//                   <label htmlFor="chat-input" className="sr-only">Message</label>
//                   <div className="flex gap-2 items-center">
//                     <input
//                       id="chat-input"
//                       value={query}
//                       onChange={(e) => setQuery(e.target.value)}
//                       placeholder={placeholder}
//                       className="flex-1 px-3 py-2 rounded-full border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100"
//                     />
//                     <button
//                       type="submit"
//                       className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-indigo-600 text-white hover:brightness-105 focus:ring-2 focus:ring-indigo-300"
//                     >
//                       <Send className="w-4 h-4" />
//                       <span className="text-sm hidden md:inline">Send</span>
//                     </button>
//                   </div>
//                 </form>
//               )}
//             </div>

//             <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
//               Tip: Connect <span className="font-semibold">onSend</span> prop to hook up a real API.
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }
// export default ChatApp;

// import React, { useEffect, useRef, useState } from "react";
// import { motion, AnimatePresence } from "motion/react";
// import { X, MessageSquare, Send, Trash2, ChevronDown } from "lucide-react";

// // ✅ Main App component that renders the chatbot
// export default function ChatApp() {
//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
//       <h1 className="text-2xl font-bold p-6">My React Page</h1>
//       <p className="px-6 text-gray-600 dark:text-gray-400">
//         Scroll around, the chatbot stays fixed at the bottom right.
//       </p>
//       {/* ✅ Floating chatbot */}
//       <FloatingChatbot />
//     </div>
//   );
// }

// // ✅ The floating chatbot component
// function FloatingChatbot({
//   title = "Assistant",
//   subtitle = "Ask me anything",
//   storageKey = "floating_chat_history_v1",
//   maxHistory = 200,
//   placeholder = "Type a message...",
//   onSend: externalSend,
// }) {
//   const [open, setOpen] = useState(false);
//   const [minimized, setMinimized] = useState(false);
//   const [query, setQuery] = useState("");
//   const [messages, setMessages] = useState(() => {
//     try {
//       const raw = localStorage.getItem(storageKey);
//       return raw ? JSON.parse(raw) : sampleHistory();
//     } catch {
//       return sampleHistory();
//     }
//   });

//   const listRef = useRef(null);

//   useEffect(() => {
//     localStorage.setItem(storageKey, JSON.stringify(messages.slice(-maxHistory)));
//     scrollToBottom();
//   }, [messages]);

//   function sampleHistory() {
//     return [
//       {
//         id: genId(),
//         role: "assistant",
//         text: "Hi — I'm your assistant. Ask me to summarize, plan, or help with code.",
//         ts: Date.now() - 60000,
//       },
//       {
//         id: genId(),
//         role: "user",
//         text: "Show me an example of this chat UI.",
//         ts: Date.now() - 30000,
//       },
//     ];
//   }

//   function genId() {
//     return Math.random().toString(36).slice(2, 9);
//   }

//   function scrollToBottom() {
//     if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
//   }

//   async function handleSend(e) {
//     e?.preventDefault();
//     const trimmed = query.trim();
//     if (!trimmed) return;

//     const userMsg = { id: genId(), role: "user", text: trimmed, ts: Date.now() };
//     setMessages((m) => [...m, userMsg]);
//     setQuery("");

//     if (externalSend && typeof externalSend === "function") {
//       try {
//         const result = await externalSend(trimmed, [...messages, userMsg]);
//         const assistantText =
//           typeof result === "string" ? result : result?.text || "(no reply)";
//         const assistantMsg = {
//           id: genId(),
//           role: "assistant",
//           text: assistantText,
//           ts: Date.now(),
//         };
//         setMessages((m) => [...m, assistantMsg]);
//       } catch (err) {
//         const errorMsg = {
//           id: genId(),
//           role: "assistant",
//           text: `Error: ${err?.message || err}`,
//           ts: Date.now(),
//         };
//         setMessages((m) => [...m, errorMsg]);
//       }
//       return;
//     }

//     // Simulated local reply
//     setTimeout(() => {
//       const reply = `You wrote: "${trimmed}" — try asking me to expand, summarize, or convert to code.`;
//       const assistantMsg = {
//         id: genId(),
//         role: "assistant",
//         text: reply,
//         ts: Date.now(),
//       };
//       setMessages((m) => [...m, assistantMsg]);
//     }, 650);
//   }

//   function clearHistory() {
//     setMessages([]);
//     localStorage.removeItem(storageKey);
//   }

//   function toggleOpen() {
//     setOpen((o) => !o);
//     setMinimized(false);
//   }

//   function formatTime(ts) {
//     const d = new Date(ts);
//     return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
//   }

//   return (
//     <div className="fixed z-50 right-6 bottom-6">
//       {/* Floating button */}
//       {!open && (
//         <motion.button
//           initial={{ scale: 0 }}
//           animate={{ scale: 1 }}
//           exit={{ scale: 0 }}
//           onClick={toggleOpen}
//           aria-label="Open chat"
//           className="group relative w-16 h-16 rounded-2xl shadow-2xl bg-gradient-to-br from-indigo-600 to-indigo-400 text-white flex items-center justify-center ring-4 ring-white/10 hover:scale-105 focus:outline-none"
//         >
//           <MessageSquare className="w-7 h-7" />
//           <span className="absolute -top-1 -right-1 bg-white text-indigo-600 text-xs font-semibold rounded-full px-2 py-0.5 shadow">
//             3
//           </span>
//         </motion.button>
//       )}

//       {/* Chat panel */}
//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, y: 40 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: 20 }}
//             transition={{ type: "spring", stiffness: 360, damping: 30 }}
//             className="mt-4 w-96 max-w-[26rem] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl ring-1 ring-black/8 overflow-hidden flex flex-col"
//           >
//             <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-sky-400 flex items-center justify-center text-white font-bold">
//                   AI
//                 </div>
//                 <div>
//                   <div className="text-sm font-semibold">{title}</div>
//                   <div className="text-xs text-slate-500 dark:text-slate-400">
//                     {subtitle}
//                   </div>
//                 </div>
//               </div>

//               <div className="flex items-center gap-2">
//                 <button
//                   title="Minimize"
//                   onClick={() => setMinimized((m) => !m)}
//                   className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
//                 >
//                   <ChevronDown className="w-4 h-4" />
//                 </button>
//                 <button
//                   title="Clear"
//                   onClick={clearHistory}
//                   className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
//                 >
//                   <Trash2 className="w-4 h-4" />
//                 </button>
//                 <button
//                   title="Close"
//                   onClick={() => setOpen(false)}
//                   className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             {/* Chat area */}
//             <div
//               className={`flex-1 transition-[height] ${
//                 minimized ? "h-12" : "h-80"
//               } px-3 py-3 flex flex-col gap-3`}
//             >
//               {minimized ? (
//                 <div className="flex items-center justify-between px-3">
//                   <div className="text-sm text-slate-600 dark:text-slate-300">
//                     Conversation minimized
//                   </div>
//                   <div className="text-xs text-slate-400">
//                     {messages.length} messages
//                   </div>
//                 </div>
//               ) : (
//                 <div
//                   ref={listRef}
//                   className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-rounded scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800"
//                 >
//                   <ul className="flex flex-col gap-3">
//                     {messages.map((m) => (
//                       <li
//                         key={m.id}
//                         className={`flex gap-3 ${
//                           m.role === "user" ? "justify-end" : "justify-start"
//                         }`}
//                       >
//                         {m.role === "assistant" && (
//                           <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-sm font-semibold">
//                             AI
//                           </div>
//                         )}
//                         <div
//                           className={`max-w-[78%] p-3 rounded-2xl text-sm leading-5 ${
//                             m.role === "user"
//                               ? "bg-indigo-600 text-white rounded-br-none"
//                               : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-bl-none"
//                           }`}
//                         >
//                           <div className="whitespace-pre-wrap break-words">
//                             {m.text}
//                           </div>
//                           <div className="mt-1 text-[11px] opacity-60 text-right">
//                             {formatTime(m.ts)}
//                           </div>
//                         </div>
//                         {m.role === "user" && (
//                           <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-semibold">
//                             U
//                           </div>
//                         )}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}

//               {/* Input */}
//               {!minimized && (
//                 <form onSubmit={handleSend} className="mt-1">
//                   <div className="flex gap-2 items-center">
//                     <input
//                       value={query}
//                       onChange={(e) => setQuery(e.target.value)}
//                       placeholder={placeholder}
//                       className="flex-1 px-3 py-2 rounded-full border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100"
//                     />
//                     <button
//                       type="submit"
//                       className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-indigo-600 text-white hover:brightness-105 focus:ring-2 focus:ring-indigo-300"
//                     >
//                       <Send className="w-4 h-4" />
//                       <span className="text-sm hidden md:inline">Send</span>
//                     </button>
//                   </div>
//                 </form>
//               )}
//             </div>

//             <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
//               Tip: Connect <span className="font-semibold">onSend</span> to your
//               API for real chat.
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }
