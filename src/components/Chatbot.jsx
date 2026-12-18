import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Trash2, Copy, Check, CornerDownRight } from "lucide-react";
import { CHATBOT_CONFIG } from "../../config/chatbot_config.js";
import searchIndex from "../knowledge/search_index.json";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [previousCategory, setPreviousCategory] = useState(null);

  const messagesEndRef = useRef(null);

  // Initialize with welcome message and suggested questions
  useEffect(() => {
    const savedMessages = localStorage.getItem("svc_chatbot_history");
    if (savedMessages) {
      try {
        const parsed = JSON.parse(savedMessages);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
          return;
        }
      } catch {
        localStorage.removeItem("svc_chatbot_history");
      }
    }
    setMessages([
      {
        id: "msg-welcome",
        sender: "bot",
        text: CHATBOT_CONFIG.welcomeMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        suggestions: CHATBOT_CONFIG.suggestedQuestions
      }
    ]);
  }, []);

  // Save history to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("svc_chatbot_history", JSON.stringify(messages));
    }
  }, [messages]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleSuggestionClick = (question) => {
    handleSendMessage(question);
  };

  const normalize = (str) => {
    return str.toLowerCase().replace(/[^a-z0-9]/g, "");
  };

  const STOP_WORDS = new Set([
    "does", "the", "college", "what", "is", "a", "of", "in", "to", "for", "and",
    "or", "on", "at", "about", "offer", "you", "me", "how", "tell", "any", "are",
    "there", "do", "have", "with", "their", "its", "they", "it", "who", "your"
  ]);

  // Local Search Matching Algorithm over search_index.json
  const retrieveAnswer = (query) => {
    const lowerQuery = query.toLowerCase().trim();
    const cleanQuery = lowerQuery.replace(/[?.!,;:]/g, "");
    const normalizedQuery = normalize(query);

    let bestQA = null;
    let maxScore = 0;

    const followUpPronouns = [
      "duration", "eligibility", "fees", "intake", "syllabus", "opportunities", "careers", "hod", "who leads"
    ];
    const isFollowUp = previousCategory && followUpPronouns.some((p) => lowerQuery.includes(p));

    const tokens = cleanQuery
      .split(/\s+/)
      .map((t) => t.trim())
      .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));

    searchIndex.forEach((qa) => {
      let score = 0;

      const normalizedQAQuestion = normalize(qa.question);
      if (normalizedQuery === normalizedQAQuestion) {
        score += 250;
      } else if (
        normalizedQAQuestion.includes(normalizedQuery) ||
        normalizedQuery.includes(normalizedQAQuestion)
      ) {
        score += 80;
      }

      qa.keywords.forEach((keyword) => {
        const normKeyword = normalize(keyword);
        if (normalizedQuery === normKeyword) {
          score += 150;
        } else if (normalizedQuery.includes(normKeyword)) {
          score += 50;
        }
      });

      if (tokens.length > 0) {
        let tokenMatches = 0;
        tokens.forEach((token) => {
          const normToken = normalize(token);
          if (!normToken) return;

          let keywordMatch = false;
          qa.keywords.forEach((k) => {
            if (normalize(k).includes(normToken)) {
              score += 25;
              keywordMatch = true;
            }
          });

          if (normalize(qa.question).includes(normToken)) {
            score += 15;
            keywordMatch = true;
          }

          if (normalize(qa.answer).includes(normToken)) {
            score += 3;
            keywordMatch = true;
          }

          if (keywordMatch) {
            tokenMatches++;
          }
        });

        if (tokenMatches > 1) {
          score += tokenMatches * 15;
        }
      }

      if (isFollowUp && qa.category === previousCategory && score > 0) {
        score += 40;
      }

      if (score > maxScore) {
        maxScore = score;
        bestQA = qa;
      }
    });

    const scoreThreshold = 45;
    if (bestQA && maxScore >= scoreThreshold) {
      setPreviousCategory(bestQA.category);
      return {
        answer: bestQA.answer,
        category: bestQA.category
      };
    }

    return {
      answer: "I'm sorry, I couldn't find that information. Please contact our support team for assistance.",
      category: null
    };
  };

  const handleSendMessage = (textToSend = null) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    if (!textToSend) {
      setInput("");
    }

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const result = retrieveAnswer(text);

      let suggestions = [];
      if (result.category === "courses" || result.category === "admissions") {
        suggestions = [
          "How does the admission process work?",
          "What courses are offered?",
          "Contact admissions office"
        ];
      } else if (result.category === "contact" || result.category === "branding") {
        suggestions = [
          "Where is the college located?",
          "What departments do you have?",
          "Why choose Sri Vidya Chetana?"
        ];
      } else {
        suggestions = CHATBOT_CONFIG.suggestedQuestions.filter((q) => q !== text);
      }

      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: result.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        suggestions: suggestions.slice(0, 3)
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 500);
  };

  const clearHistory = () => {
    localStorage.removeItem("svc_chatbot_history");
    setMessages([
      {
        id: "msg-welcome",
        sender: "bot",
        text: CHATBOT_CONFIG.welcomeMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        suggestions: CHATBOT_CONFIG.suggestedQuestions
      }
    ]);
    setPreviousCategory(null);
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatMessageText = (text) => {
    return text.split("\n").map((line, idx) => {
      let content = line;
      const isListItem = content.startsWith("* ") || content.startsWith("- ");
      if (isListItem) {
        content = content.substring(2);
      }

      const linkRegex = /\[(.*?)\]\((.*?)\)/g;

      const formatSpans = (txt) => {
        const parts = [];
        let lastIndex = 0;
        let match;
        linkRegex.lastIndex = 0;

        const linkMatches = [];
        while ((match = linkRegex.exec(txt)) !== null) {
          linkMatches.push({
            start: match.index,
            end: linkRegex.lastIndex,
            text: match[1],
            url: match[2]
          });
        }

        if (linkMatches.length === 0) {
          return txt.split("**").map((part, i) => {
            if (i % 2 === 1) {
              return (
                <strong key={i} className="font-bold text-[#1E3A8A]">
                  {part}
                </strong>
              );
            }
            return part.split("*").map((sp, j) => {
              if (j % 2 === 1) return <em key={j} className="italic">{sp}</em>;
              return sp;
            });
          });
        }

        linkMatches.forEach((lm, index) => {
          if (lm.start > lastIndex) {
            parts.push(txt.substring(lastIndex, lm.start));
          }
          parts.push(
            <a
              key={`link-${index}`}
              href={lm.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1E3A8A] underline font-semibold hover:text-amber-600 transition-colors"
            >
              {lm.text}
            </a>
          );
          lastIndex = lm.end;
        });

        if (lastIndex < txt.length) {
          parts.push(txt.substring(lastIndex));
        }

        return parts;
      };

      if (isListItem) {
        return (
          <li key={idx} className="ml-4 list-disc mb-1 text-slate-700 text-left">
            {formatSpans(content)}
          </li>
        );
      }

      if (content.trim().startsWith("###")) {
        return (
          <h4 key={idx} className="font-extrabold text-[#1E3A8A] mt-2 mb-1 text-sm font-display text-left">
            {formatSpans(content.replace("###", ""))}
          </h4>
        );
      }

      return (
        <p key={idx} className="mb-1.5 leading-relaxed text-slate-700 text-left">
          {formatSpans(content)}
        </p>
      );
    });
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 font-sans">
      {/* Floating Action Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-13 h-13 rounded-full shadow-lg flex items-center justify-center cursor-pointer bg-[#1E3A8A] hover:bg-[#0B192C] text-[#FBBF24] relative focus:outline-none border-2 border-amber-400/50 transition-colors"
        aria-label={isOpen ? "Close Campus Help Assistant" : "Open Campus Help Assistant"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X className="w-5 h-5 text-[#FBBF24]" />
        ) : (
          <div className="relative">
            <MessageSquare className="w-5 h-5 text-[#FBBF24]" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#F59E0B] rounded-full border border-[#1E3A8A]" />
          </div>
        )}
      </button>

      {/* Responsive Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            role="dialog"
            aria-label="Campus Help Assistant"
            className="fixed bottom-20 right-3 sm:right-6 w-[calc(100vw-1.5rem)] sm:w-[400px] max-w-[400px] h-[min(75vh,540px)] max-h-[calc(100dvh-6.5rem)] rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col bg-white z-50"
          >
            {/* Header */}
            <div className="px-4 py-3.5 bg-[#0B192C] text-white flex items-center justify-between border-b border-amber-400/20 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#1E3A8A] border border-amber-400/40 flex items-center justify-center font-extrabold text-[#FBBF24] text-xs shrink-0">
                  SVC
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm leading-tight truncate font-display">
                    {CHATBOT_CONFIG.name}
                  </h3>
                  <span className="text-[11px] text-slate-300 flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span>Instant Campus Q&amp;A</span>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {CHATBOT_CONFIG.features.enableHistoryClear && (
                  <button
                    type="button"
                    onClick={clearHistory}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors cursor-pointer text-slate-300 hover:text-white"
                    title="Clear Conversation"
                    aria-label="Clear Conversation"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors cursor-pointer text-slate-300 hover:text-white"
                  aria-label="Close Chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Body */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-slate-50">
              {messages.map((msg) => (
                <div key={msg.id} className="space-y-2">
                  <div
                    className={`flex items-start gap-2.5 ${
                      msg.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {msg.sender === "bot" && (
                      <div className="w-7 h-7 rounded-lg bg-[#1E3A8A] text-[#FBBF24] flex items-center justify-center text-[10px] font-extrabold shrink-0 mt-0.5">
                        SVC
                      </div>
                    )}

                    <div
                      className={`p-3 max-w-[82%] rounded-2xl text-xs sm:text-[13px] relative group shadow-xs ${
                        msg.sender === "user"
                          ? "rounded-tr-xs bg-[#1E3A8A] text-white"
                          : "rounded-tl-xs bg-white border border-slate-200/90 text-slate-800"
                      }`}
                    >
                      <div>
                        {msg.sender === "bot" ? (
                          formatMessageText(msg.text)
                        ) : (
                          <p className="text-white text-left leading-relaxed">{msg.text}</p>
                        )}
                      </div>

                      {msg.sender === "bot" && CHATBOT_CONFIG.features.enableCopyResponse && (
                        <button
                          type="button"
                          onClick={() => copyToClipboard(msg.text, msg.id)}
                          className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400 hover:text-[#1E3A8A] transition-colors cursor-pointer"
                          title="Copy Answer"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              <span className="text-emerald-600">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}

                      <div
                        className={`text-[10px] mt-1 text-right ${
                          msg.sender === "user" ? "text-blue-200" : "text-slate-400"
                        }`}
                      >
                        {msg.timestamp}
                      </div>
                    </div>
                  </div>

                  {/* Suggested Follow-up Questions */}
                  {msg.sender === "bot" &&
                    msg.suggestions &&
                    msg.suggestions.length > 0 &&
                    CHATBOT_CONFIG.features.enableSuggestedQuestions && (
                      <div className="pl-9 pr-2 flex flex-wrap gap-1.5">
                        {msg.suggestions.map((sug, sIdx) => (
                          <button
                            type="button"
                            key={sIdx}
                            onClick={() => handleSuggestionClick(sug)}
                            className="text-[11px] px-3 py-1.5 bg-white hover:bg-amber-50 border border-slate-200 hover:border-amber-300 text-[#1E3A8A] rounded-xl transition-colors text-left cursor-pointer inline-flex items-center gap-1 font-medium"
                          >
                            <CornerDownRight className="w-3 h-3 text-[#F59E0B] shrink-0" />
                            <span>{sug}</span>
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#1E3A8A] text-[#FBBF24] flex items-center justify-center text-[10px] font-extrabold shrink-0">
                    SVC
                  </div>
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-xs px-4 py-3 shadow-xs">
                    <div className="flex gap-1.5 items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Footer */}
            <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder="Ask about courses, admissions, or location..."
                aria-label="Ask a question"
                className="flex-grow px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#1E3A8A] focus:bg-white transition-colors text-slate-800"
              />
              <button
                type="button"
                onClick={() => handleSendMessage()}
                disabled={!input.trim()}
                className="p-2.5 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl cursor-pointer bg-[#1E3A8A] hover:bg-[#0B192C] text-[#FBBF24] disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors"
                title="Send Message"
                aria-label="Send Message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
