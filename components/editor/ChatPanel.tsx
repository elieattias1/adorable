'use client'

import { useEffect, useRef, useState } from 'react'
import { Send, Zap, ImagePlus, X, ChevronDown } from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface AgentStep {
  name: string
  icon: string
  label: string
  done?: boolean
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  imageUrl?: string        // legacy single image (from DB history)
  imageUrls?: string[]     // new: multi-image
  created_at: string
  steps?: AgentStep[]
  isThinking?: boolean
  askOptions?: string[]
}

// ─── Context-aware suggestions by site type ───────────────────────────────────

const SUGGESTIONS_BY_TYPE: Record<string, string[]> = {
  restaurant: [
    'Add a curated wine list',
    'Add online reservations',
    'Add a photo gallery of signature dishes',
    'Add a "Meet the Chef" section with a portrait',
    'Add hours and address to the footer',
    'Add customer reviews with stars',
    'Feature today\'s specials',
    'Add a private events section',
  ],
  bakery: [
    'Add a showcase of today\'s pastries',
    'Add opening hours with icons',
    'Add an "Our Story" section',
    'Add online ordering',
    'Add a gallery of the bakehouse',
    'Make the hero copy more poetic',
    'Show prices on the best sellers',
    'Add a delivery or order-ahead pickup section',
  ],
  saas: [
    'Add a pricing section with 3 plans',
    'Add an FAQ with 6 common questions',
    'Add customer logos as social proof',
    'Add a product demo video or screenshot',
    'Add a testimonials section with avatars',
    'Make the main CTA more urgent',
    'Add key metrics (users, uptime…)',
    'Add an integrations or API section',
  ],
  portfolio: [
    'Add a project grid with images',
    'Add an "About" section with a photo',
    'Add a minimal contact form',
    'Add my technical skills',
    'Add logos of clients or brands I\'ve worked with',
    'Make the design even more minimal',
    'Add a services section',
    'Add my social links to the footer',
  ],
  shop: [
    'Add a promo banner at the top',
    'Add a "New Arrivals" section',
    'Add "Bestseller" and "New" badges',
    'Add customer reviews with stars',
    'Add a shipping & returns section',
    'Add a newsletter signup with a discount',
    'Add an Instagram gallery',
    'Add category filters',
  ],
  wellness: [
    'Add a treatment menu with durations and prices',
    'Add appointment booking',
    'Add a "Meet Our Therapists" section',
    'Add calming client testimonials',
    'Add hours and address',
    'Add a gallery of the space',
    'Switch to a light, calming design',
    'Add a packages and memberships section',
  ],
  default: [
    'Add a testimonials section with stars',
    'Add a complete contact form',
    'Add an FAQ with 5 questions',
    'Improve the hero copy',
    'Add a team section',
    'Change the color palette',
    'Add more dynamic animations',
    'Make the footer richer',
  ],
}

function getSuggestions(siteType?: string): string[] {
  if (!siteType) return SUGGESTIONS_BY_TYPE.default
  if (SUGGESTIONS_BY_TYPE[siteType]) return SUGGESTIONS_BY_TYPE[siteType]
  // Fuzzy match
  if (siteType.includes('restaurant') || siteType.includes('food') || siteType.includes('cafe')) return SUGGESTIONS_BY_TYPE.restaurant
  if (siteType.includes('bak') || siteType.includes('boulan')) return SUGGESTIONS_BY_TYPE.bakery
  if (siteType.includes('shop') || siteType.includes('store')) return SUGGESTIONS_BY_TYPE.shop
  if (siteType.includes('well') || siteType.includes('spa')) return SUGGESTIONS_BY_TYPE.wellness
  if (siteType.includes('portfolio') || siteType.includes('creative')) return SUGGESTIONS_BY_TYPE.portfolio
  if (siteType.includes('saas') || siteType.includes('tech')) return SUGGESTIONS_BY_TYPE.saas
  return SUGGESTIONS_BY_TYPE.default
}

const ACCEPTED = 'image/jpeg,image/png,image/webp,image/gif'
const MAX_MB   = 5
const MAX_IMGS = 4

// ─── Props ────────────────────────────────────────────────────────────────────

interface ChatPanelProps {
  messages: ChatMessage[]
  isGenerating: boolean
  onSend: (message: string, imageFiles?: File[]) => void
  streamingText?: string
  currentSteps?: AgentStep[]
  siteType?: string
}

// ─── Agent thinking bubble ────────────────────────────────────────────────────

function ThinkingBubble({ text, steps }: { text: string; steps: AgentStep[] }) {
  return (
    <div className="flex justify-start">
      <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-600 to-pink-600 flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">
        <Zap className="w-3 h-3" />
      </div>
      <div className="max-w-[85%] flex flex-col gap-2">
        {/* Thinking text */}
        {text && (
          <div className="text-sm px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-gray-100 text-gray-600 leading-relaxed italic">
            {text}
            <span className="inline-block w-1 h-3.5 bg-violet-400 ml-1 animate-pulse rounded-sm" />
          </div>
        )}
        {/* Tool steps */}
        {steps.map((step, i) => (
          <div key={i} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs transition-all ${
            step.done
              ? 'bg-gray-100 border border-gray-200 text-gray-500'
              : 'bg-violet-50 border border-violet-200 text-violet-700'
          }`}>
            <span>{step.icon}</span>
            <span className="flex-1">{step.label}</span>
            {!step.done && (
              <div className="w-3 h-3 border border-violet-500 border-t-transparent rounded-full animate-spin flex-shrink-0" />
            )}
          </div>
        ))}
        {/* Dots if no text yet */}
        {!text && steps.length === 0 && (
          <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1">
            <div className="typing-dot" />
            <div className="typing-dot" />
            <div className="typing-dot" />
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Completed assistant message ──────────────────────────────────────────────

function AssistantMessage({ msg, onSendOption }: { msg: ChatMessage; onSendOption: (opt: string) => void }) {
  const [stepsOpen, setStepsOpen] = useState(false)
  const hasSteps = msg.steps && msg.steps.length > 0

  return (
    <div className="flex justify-start">
      <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-600 to-pink-600 flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">
        <Zap className="w-3 h-3" />
      </div>
      <div className="max-w-[85%] flex flex-col gap-1.5">
        {/* Steps disclosure (collapsed by default) */}
        {hasSteps && (
          <button
            onClick={() => setStepsOpen(v => !v)}
            className="flex items-center gap-1.5 text-[11px] text-violet-500/70 hover:text-violet-700 transition-colors self-start"
          >
            <ChevronDown className={`w-3 h-3 transition-transform ${stepsOpen ? 'rotate-180' : ''}`} />
            {msg.steps!.length} action{msg.steps!.length > 1 ? 's' : ''} completed
          </button>
        )}
        {stepsOpen && hasSteps && (
          <div className="flex flex-col gap-1">
            {msg.steps!.map((step, i) => (
              <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-violet-50 border border-violet-200 text-xs text-violet-700">
                <span>{step.icon}</span>
                <span>{step.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Main content */}
        {msg.content && (
          <div className="text-sm px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-gray-100 text-gray-700 leading-relaxed">
            {msg.content}
          </div>
        )}

        {/* Ask options — clickable to send as message */}
        {msg.askOptions && msg.askOptions.length > 0 && onSendOption && (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {msg.askOptions.map((opt, i) => (
              <button
                key={i}
                onClick={() => onSendOption(opt)}
                className="text-xs px-3 py-1.5 rounded-full bg-violet-50 border border-violet-200 text-violet-700 hover:bg-violet-100 hover:border-violet-300 transition-all cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Chat panel ───────────────────────────────────────────────────────────────

export default function ChatPanel({
  messages,
  isGenerating,
  onSend,
  streamingText = '',
  currentSteps = [],
  siteType,
}: ChatPanelProps) {
  const suggestions = getSuggestions(siteType)
  const [input,        setInput]        = useState('')
  const [imageFiles,   setImageFiles]   = useState<File[]>([])
  const [previewUrls,  setPreviewUrls]  = useState<string[]>([])
  const [imgError,     setImgError]     = useState<string | null>(null)
  const bottomRef    = useRef<HTMLDivElement>(null)
  const textareaRef  = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isGenerating, streamingText, currentSteps])

  useEffect(() => {
    return () => { previewUrls.forEach(u => URL.revokeObjectURL(u)) }
  }, [previewUrls])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? [])
    if (!picked.length) return
    const tooBig = picked.find(f => f.size > MAX_MB * 1024 * 1024)
    if (tooBig) { setImgError(`"${tooBig.name}" exceeds ${MAX_MB} MB`); e.target.value = ''; return }
    const combined = [...imageFiles, ...picked].slice(0, MAX_IMGS)
    setImgError(imageFiles.length + picked.length > MAX_IMGS ? `Maximum ${MAX_IMGS} images` : null)
    setImageFiles(combined)
    setPreviewUrls(combined.map((f, i) => previewUrls[i] ?? URL.createObjectURL(f)))
    e.target.value = ''
  }

  const removeImage = (idx: number) => {
    URL.revokeObjectURL(previewUrls[idx])
    setImageFiles(prev => prev.filter((_, i) => i !== idx))
    setPreviewUrls(prev => prev.filter((_, i) => i !== idx))
    setImgError(null)
  }

  const clearImages = () => {
    previewUrls.forEach(u => URL.revokeObjectURL(u))
    setImageFiles([]); setPreviewUrls([]); setImgError(null)
  }

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault()
    const msg = input.trim()
    if ((!msg && imageFiles.length === 0) || isGenerating) return
    onSend(msg, imageFiles.length > 0 ? imageFiles : undefined)
    setInput('')
    clearImages()
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSubmit() }
  }

  const handleTextareaInput = () => {
    if (!textareaRef.current) return
    textareaRef.current.style.height = 'auto'
    textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`
  }

  const canSend = (input.trim().length > 0 || imageFiles.length > 0) && !isGenerating

  return (
    <div className="flex flex-col h-full bg-white border-l border-gray-200">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-4 h-12 border-b border-gray-200 flex-shrink-0">
        <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-600 to-pink-600 flex items-center justify-center">
          <Zap className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="text-sm font-semibold text-gray-900">Adorable</span>
        {isGenerating && (
          <div className="ml-auto flex items-center gap-1.5 text-xs text-violet-600">
            <div className="w-3.5 h-3.5 border border-violet-500 border-t-transparent rounded-full animate-spin" />
            Thinking…
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 min-h-0">

        {/* Empty state */}
        {messages.length === 0 && !isGenerating && (
          <div className="text-center py-8">
            <p className="text-gray-500 text-sm mb-4">Describe what you want to change…</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {suggestions.slice(0, 4).map(s => (
                <button
                  key={s}
                  onClick={() => onSend(s)}
                  className="text-xs px-3 py-1.5 rounded-full bg-gray-50 border border-gray-200 text-gray-500 hover:text-gray-900 hover:border-gray-300 transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Message history */}
        {messages.map(msg => {
          const displayUrls = msg.imageUrls?.length ? msg.imageUrls : msg.imageUrl ? [msg.imageUrl] : []
          return (
            <div key={msg.id}>
              {msg.role === 'user' ? (
                <div className="flex justify-end">
                  <div className="max-w-[85%] flex flex-col gap-1.5 items-end">
                    {displayUrls.length > 0 && (
                      <div className={`flex gap-1.5 flex-wrap justify-end ${displayUrls.length > 1 ? 'max-w-[220px]' : ''}`}>
                        {displayUrls.map((url, i) => (
                          <img key={i} src={url} alt={`image ${i + 1}`}
                            className={`object-cover rounded-xl rounded-br-sm border border-gray-200 ${displayUrls.length === 1 ? 'max-h-48 max-w-full' : 'h-20 w-20'}`} />
                        ))}
                      </div>
                    )}
                    {msg.content && (
                      <div className="text-sm px-3.5 py-2.5 rounded-2xl rounded-br-sm bg-gradient-to-br from-violet-600 to-pink-600 text-white leading-relaxed">
                        {msg.content}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <AssistantMessage msg={msg} onSendOption={onSend} />
              )}
            </div>
          )
        })}

        {/* Live agent thinking (while generating) */}
        {isGenerating && (
          <ThinkingBubble text={streamingText} steps={currentSteps} />
        )}

        {/* Suggestions after conversation */}
        {messages.length >= 2 && !isGenerating && (
          <div className="pt-2">
            <p className="text-[11px] text-gray-400 mb-2">Suggestions:</p>
            <div className="flex flex-wrap gap-1.5">
              {suggestions.slice(0, 3).map(s => (
                <button
                  key={s}
                  onClick={() => onSend(s)}
                  className="text-xs px-2.5 py-1 rounded-full bg-gray-50 border border-gray-200 text-gray-500 hover:text-gray-900 hover:border-gray-300 transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex-shrink-0 p-3 border-t border-gray-200">
        {/* Image previews */}
        {previewUrls.length > 0 && (
          <div className="flex gap-2 flex-wrap mb-2 ml-1">
            {previewUrls.map((url, i) => (
              <div key={i} className="relative">
                <img src={url} alt={`preview ${i + 1}`} className="h-16 w-16 object-cover rounded-xl border border-gray-200" />
                <button type="button" onClick={() => removeImage(i)}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-500">
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            {previewUrls.length < MAX_IMGS && (
              <button type="button" onClick={() => fileInputRef.current?.click()} disabled={isGenerating}
                className="h-16 w-16 rounded-xl border border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 hover:text-gray-600 hover:border-gray-400 transition-colors">
                <ImagePlus className="w-4 h-4" />
                <span className="text-[9px] mt-0.5">{previewUrls.length}/{MAX_IMGS}</span>
              </button>
            )}
          </div>
        )}
        {imgError && <p className="text-xs text-red-500 mb-1.5 ml-1">{imgError}</p>}

        <div className="flex items-end gap-2 bg-gray-50 border border-gray-200 focus-within:border-violet-400 rounded-xl px-3 py-2 transition-colors">
          <input ref={fileInputRef} type="file" accept={ACCEPTED} multiple onChange={handleFileChange} className="hidden" />
          {previewUrls.length === 0 && (
            <button type="button" onClick={() => fileInputRef.current?.click()} disabled={isGenerating}
              className="flex-shrink-0 text-gray-400 hover:text-gray-600 disabled:opacity-40 transition-colors pb-0.5" title="Attach images">
              <ImagePlus className="w-4 h-4" />
            </button>
          )}
          <textarea
            ref={textareaRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onInput={handleTextareaInput}
            onKeyDown={handleKeyDown}
            disabled={isGenerating}
            rows={1}
            maxLength={2000}
            placeholder={isGenerating ? 'The agent is thinking…' : imageFiles.length > 0 ? `Describe how to use ${imageFiles.length > 1 ? 'these images' : 'this image'}…` : 'Edit your site…'}
            className="flex-1 bg-transparent text-gray-900 text-sm outline-none resize-none placeholder-gray-400 leading-relaxed"
            style={{ minHeight: '24px', maxHeight: '120px' }}
          />
          <button type="submit" disabled={!canSend}
            className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 disabled:opacity-40 flex items-center justify-center transition-all">
            <Send className="w-3.5 h-3.5 text-white" />
          </button>
        </div>
        <p className="text-[10px] text-gray-400 mt-1.5 text-center">
          Enter to send · Shift+Enter for a new line
        </p>
      </form>
    </div>
  )
}
