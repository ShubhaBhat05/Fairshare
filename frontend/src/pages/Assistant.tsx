
import { useState } from 'react'
import {
  Bot,
  Send,
  Sparkles,
  User,
  RotateCcw,
} from 'lucide-react'

type Message = {
  id: number
  role: 'user' | 'assistant'
  text: string
}

const suggestions = [
  'Who do I owe money to?',
  'Summarize my expenses this month',
  'Which group spends the most?',
  'How can we settle our balances?',
]

function Assistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      text: "Hi! I'm your Expense Assistant. I can help you understand your group expenses, balances, spending patterns and settlements. What would you like to know?",
    },
  ])

  const [input, setInput] = useState('')

  const handleSend = () => {
    const text = input.trim()
    if (!text) return

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      text,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'assistant',
          text: "I'm currently running in demo mode. Once connected to the backend, I'll be able to analyse your actual group expenses, balances and settlement history to answer this question.",
        },
      ])
    }, 600)
  }

  const handleReset = () => {
    setMessages([
      {
        id: Date.now(),
        role: 'assistant',
        text: "Hi! I'm your Expense Assistant. I can help you understand your group expenses, balances, spending patterns and settlements. What would you like to know?",
      },
    ])
    setInput('')
  }

  return (
    <div className="flex min-h-[calc(100vh-180px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Assistant header */}
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <Bot size={23} />
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              AI Expense Assistant
            </h2>
            <div className="mt-1 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="text-xs text-slate-500">
                Demo mode
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={handleReset}
          title="New conversation"
          className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
        >
          <RotateCcw size={18} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {message.role === 'assistant' && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                <Bot size={19} />
              </div>
            )}

            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 sm:max-w-[75%] ${
                message.role === 'user'
                  ? 'rounded-br-md bg-indigo-600 text-white'
                  : 'rounded-bl-md bg-slate-100 text-slate-700'
              }`}
            >
              {message.text}
            </div>

            {message.role === 'user' && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-slate-700">
                <User size={19} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Suggested prompts */}
      {messages.length === 1 && (
        <div className="border-t border-slate-100 px-5 py-4 sm:px-6">
          <div className="mb-3 flex items-center gap-2 text-xs font-medium text-slate-500">
            <Sparkles size={15} className="text-indigo-500" />
            Suggested questions
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setInput(suggestion)}
                className="rounded-xl border border-slate-200 px-4 py-3 text-left text-sm text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-slate-200 p-4 sm:p-5">
        <div className="flex items-end gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-2 transition focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-100">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSend()
              }
            }}
            placeholder="Ask anything about your expenses..."
            rows={1}
            className="max-h-32 min-h-[44px] flex-1 resize-none bg-transparent px-3 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
          />

          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <Send size={18} />
          </button>
        </div>

        <p className="mt-2 text-center text-xs text-slate-400">
          AI insights are informational. Verify important settlement details.
        </p>
      </div>
    </div>
  )
}

export default Assistant
