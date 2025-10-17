{
  "meta": {
    "project": "Matrix-based secure messaging system (3 coordinated web apps; single Matrix identity)",
    "principles": ["Confidentiality", "Non-repudiation", "Synchronization (real-time across apps)"],
    "audience": ["Security-conscious teams", "Enterprises", "Open-source/DevOps orgs"],
    "goals": ["Trust-first UI", "Low cognitive load", "Frictionless E2EE", "Fast room/space navigation", "Consistent branding across 3 variants"]
  },
  "brand_variants": [
    {
      "id": "aqua-cipher",
      "descriptor": "Oceanic, calm, high-trust",
      "palette": {
        "primary": "#0E7C86",
        "primary-600": "#0B6A73",
        "primary-50": "#E6F6F7",
        "ink": "#1F2A33",
        "bg": "#FFFFFF",
        "surface": "#F6FAFB",
        "accent": "#2BAF8A",
        "info": "#2F80ED",
        "warning": "#E2B93B",
        "danger": "#D64545",
        "success": "#1EA672"
      },
      "gradients_ok": {
        "hero": "linear-gradient(135deg, #E6F6F7 0%, #F6FAFB 60%, #FFFFFF 100%)",
        "accent_strip": "linear-gradient(90deg, rgba(14,124,134,0.08) 0%, rgba(43,175,138,0.08) 100%)"
      }
    },
    {
      "id": "graphite-mist",
      "descriptor": "Sober, enterprise, analytical",
      "palette": {
        "primary": "#2A6378",
        "primary-600": "#224F60",
        "primary-50": "#ECF4F7",
        "ink": "#1C2128",
        "bg": "#FFFFFF",
        "surface": "#F7F9FA",
        "accent": "#3F9FB3",
        "info": "#2D7FF9",
        "warning": "#D6A300",
        "danger": "#C73737",
        "success": "#1C8D6F"
      },
      "gradients_ok": {
        "hero": "linear-gradient(180deg, #ECF4F7 0%, #FFFFFF 100%)",
        "accent_strip": "linear-gradient(90deg, rgba(42,99,120,0.08) 0%, rgba(63,159,179,0.08) 100%)"
      }
    },
    {
      "id": "canyon-mint",
      "descriptor": "Warm minimal, humane, approachable",
      "palette": {
        "primary": "#49A39A",
        "primary-600": "#3C897F",
        "primary-50": "#EAF7F5",
        "ink": "#222426",
        "bg": "#FFFFFF",
        "surface": "#FBF9F6",
        "accent": "#D9A66A",
        "info": "#3A8DDE",
        "warning": "#E6B458",
        "danger": "#C34C4C",
        "success": "#2E9B70"
      },
      "gradients_ok": {
        "hero": "linear-gradient(160deg, #FBF9F6 0%, #FFFFFF 100%)",
        "accent_strip": "linear-gradient(90deg, rgba(73,163,154,0.08) 0%, rgba(217,166,106,0.08) 100%)"
      }
    }
  ],
  "css_tokens": {
    "how_to_apply": "Use data-theme on the html tag per app. Default to aqua-cipher if not set.",
    "variables_root": ":root{--radius:10px;--btn-radius:8px;--btn-shadow:0 1px 2px rgba(0,0,0,.06);--easing-standard:cubic-bezier(.2,.8,.2,1);--duration-quick:160ms;--duration-medium:260ms;--ring-offset:2px;} html[data-theme='aqua-cipher']{--brand:#0E7C86;--brand-600:#0B6A73;--bg:#FFFFFF;--surface:#F6FAFB;--ink:#1F2A33;--accent:#2BAF8A;--info:#2F80ED;--warning:#E2B93B;--danger:#D64545;--success:#1EA672;} html[data-theme='graphite-mist']{--brand:#2A6378;--brand-600:#224F60;--bg:#FFFFFF;--surface:#F7F9FA;--ink:#1C2128;--accent:#3F9FB3;--info:#2D7FF9;--warning:#D6A300;--danger:#C73737;--success:#1C8D6F;} html[data-theme='canyon-mint']{--brand:#49A39A;--brand-600:#3C897F;--bg:#FFFFFF;--surface:#FBF9F6;--ink:#222426;--accent:#D9A66A;--info:#3A8DDE;--warning:#E6B458;--danger:#C34C4C;--success:#2E9B70;}",
    "tailwind_mapping": {
      "bg-background": "bg-[hsl(var(--background))] (already present in index.css)",
      "brand": "text-[color:var(--brand)]",
      "btn": "rounded-[var(--btn-radius)] shadow-[var(--btn-shadow)]"
    },
    "helper_utilities": {
      "noise_css": ".noise-overlay{position:absolute;inset:0;pointer-events:none;background-image:url('data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'1200\' height=\'800\'><filter id=\'n\'><feTurbulence type=\'fractalNoise\' baseFrequency=\'.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/></filter><rect width=\'100%\' height=\'100%\' filter=\'url(%23n)\' opacity=\'0.03\'/></svg>');}",
      "grad_bg_classes": {
        "aqua-cipher": "bg-[linear-gradient(135deg,_#E6F6F7_0%,_#F6FAFB_60%,_#FFFFFF_100%)]",
        "graphite-mist": "bg-[linear-gradient(180deg,_#ECF4F7_0%,_#FFFFFF_100%)]",
        "canyon-mint": "bg-[linear-gradient(160deg,_#FBF9F6_0%,_#FFFFFF_100%)]"
      }
    }
  },
  "typography": {
    "fonts": {
      "heading": "Space Grotesk",
      "body": "IBM Plex Sans",
      "mono": "Source Code Pro"
    },
    "include_via_google": [
      "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
    ],
    "tailwind_scale": {
      "h1": "text-4xl sm:text-5xl lg:text-6xl tracking-tight",
      "h2": "text-base md:text-lg font-semibold tracking-tight text-[color:var(--ink)]",
      "body": "text-base md:text-base text-[color:var(--ink)]",
      "small": "text-sm text-[color:var(--ink)]/70"
    }
  },
  "layout_patterns": {
    "app_shell": "Mobile-first: header (48-56px), content, composer docked. Desktop >=1024px: CSS grid with 3 panels.",
    "grid_desktop": "grid grid-cols-[280px_1fr_360px] xl:grid-cols-[320px_1fr_380px] h-dvh",
    "grid_tablet": "md:grid md:grid-cols-[280px_1fr]",
    "left_nav_panel": "hidden md:flex md:flex-col border-r bg-[color:var(--surface)]",
    "center_timeline": "flex flex-col bg-[color:var(--bg)]",
    "right_thread_panel": "hidden lg:flex lg:flex-col border-l bg-[color:var(--surface)]",
    "composer_dock": "sticky bottom-0 border-t bg-[color:var(--surface)]",
    "thread_mobile": "Use Drawer from ./components/ui/drawer.jsx for threads on <lg"
  },
  "components": {
    "paths": {
      "button": "/app/frontend/src/components/ui/button.jsx",
      "input": "/app/frontend/src/components/ui/input.jsx",
      "textarea": "/app/frontend/src/components/ui/textarea.jsx",
      "avatar": "/app/frontend/src/components/ui/avatar.jsx",
      "badge": "/app/frontend/src/components/ui/badge.jsx",
      "scroll-area": "/app/frontend/src/components/ui/scroll-area.jsx",
      "tooltip": "/app/frontend/src/components/ui/tooltip.jsx",
      "popover": "/app/frontend/src/components/ui/popover.jsx",
      "dropdown-menu": "/app/frontend/src/components/ui/dropdown-menu.jsx",
      "dialog": "/app/frontend/src/components/ui/dialog.jsx",
      "drawer": "/app/frontend/src/components/ui/drawer.jsx",
      "tabs": "/app/frontend/src/components/ui/tabs.jsx",
      "command": "/app/frontend/src/components/ui/command.jsx",
      "sonner": "/app/frontend/src/components/ui/sonner.jsx",
      "skeleton": "/app/frontend/src/components/ui/skeleton.jsx",
      "switch": "/app/frontend/src/components/ui/switch.jsx",
      "sheet": "/app/frontend/src/components/ui/sheet.jsx",
      "separator": "/app/frontend/src/components/ui/separator.jsx"
    },
    "button_guidelines": {
      "variants": {
        "primary": "bg-[color:var(--brand)] hover:bg-[color:var(--brand-600)] text-white border border-transparent",
        "secondary": "bg-white hover:bg-[color:var(--surface)] text-[color:var(--ink)] border border-[color:var(--brand)]/20",
        "ghost": "bg-transparent hover:bg-black/5 text-[color:var(--ink)] border border-transparent"
      },
      "shape": "Professional/Corporate: radius 6-8px",
      "motion": "transition-colors duration-200 ease-[var(--easing-standard)]",
      "sizes": {
        "sm": "h-9 px-3 text-sm",
        "md": "h-10 px-4 text-sm",
        "lg": "h-11 px-5 text-base"
      },
      "focus": "outline-none ring-2 ring-[color:var(--brand)] ring-offset-[var(--ring-offset)] ring-offset-[color:var(--bg)]"
    },
    "chat_primitives": {
      "room_list_item": {
        "layout": "grid grid-cols-[40px_1fr_auto] items-center gap-3 px-3 py-2 rounded-md hover:bg-black/5",
        "states": ["default", "active:bg-[color:var(--brand)]/10 border-[color:var(--brand)]/40", "unread:font-semibold"],
        "left": "Avatar + E2EE lock",
        "right": "unread badge + timestamp"
      },
      "message_bubble": {
        "incoming": "max-w-[80%] rounded-2xl rounded-bl-sm bg-[color:var(--surface)] text-[color:var(--ink)] px-3 py-2 shadow-sm",
        "outgoing": "max-w-[80%] rounded-2xl rounded-br-sm bg-[color:var(--brand)]/10 text-[color:var(--ink)] px-3 py-2 border border-[color:var(--brand)]/20",
        "meta": "text-xs text-[color:var(--ink)]/60 mt-1"
      },
      "composer": {
        "wrap": "flex items-end gap-2 p-2",
        "input": "min-h-[44px] max-h-[160px] grow bg-white border border-black/10 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[color:var(--brand)]",
        "toolbar": "flex items-center gap-1",
        "attach_btn": "h-9 w-9 rounded-md hover:bg-black/5 flex items-center justify-center",
        "send_btn": "h-10 px-4 bg-[color:var(--brand)] text-white rounded-md hover:bg-[color:var(--brand-600)]"
      },
      "encryption_badge": {
        "states": {
          "verified": {"icon": "Lock", "color": "var(--success)", "text": "End-to-end encrypted"},
          "unverified": {"icon": "ShieldAlert", "color": "var(--warning)", "text": "Unverified device. Verify to trust."},
          "degraded": {"icon": "AlertTriangle", "color": "var(--danger)", "text": "Encryption issue. Tap to review."}
        },
        "placement": ["room header right", "room list row suffix", "tooltip-rich on hover"]
      }
    },
    "iconography": {
      "library": "lucide-react",
      "examples": [
        "import { Lock, ShieldAlert, AlertTriangle, Copy, Send, Search, Paperclip, Plus, Check } from 'lucide-react'"
      ]
    }
  },
  "encryption_and_identity": {
    "matrix_id_display": "Show full @user:homeserver in header. Add Copy with tooltip and toast.",
    "verification_flow": [
      "On new device detected: inline banner in room header with ShieldAlert icon",
      "CTA opens dialog with steps (QR, emoji SAS, or manual key)"
    ],
    "status_colors": {
      "ok": "var(--success)",
      "attention": "var(--warning)",
      "problem": "var(--danger)"
    }
  },
  "threading": {
    "pattern": "Slack/Element-like threads. On desktop, right panel shows thread timeline. On mobile, Drawer slides up full height.",
    "interactions": [
      "Click message -> 'Open thread' in popover",
      "New replies badge increments with subtle scale animation",
      "Link back to parent message with highlight on hover"
    ]
  },
  "micro_interactions": {
    "principles": ["No universal transitions", "Prefer transform+opacity only", "Respect prefers-reduced-motion"],
    "examples_js": {
      "install": "npm i framer-motion",
      "message_enter": "import { motion } from 'framer-motion'\nexport const Bubble = ({ children, outgoing }) => (\n  <motion.div initial={{ y: 6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.18, ease: [0.2,0.8,0.2,1] }} className={outgoing ? '...outgoing classes...' : '...incoming classes...'} data-testid='message-bubble'>\n    {children}\n  </motion.div>\n)"
    }
  },
  "accessibility": {
    "contrast": "Maintain WCAG AA: text vs background >= 4.5:1",
    "focus": "All focusable elements show visible ring using brand color",
    "aria": "Announce encryption states, delivery status. Provide aria-live polite for toasts.",
    "keyboard": "Full navigation without mouse. Thread open via Enter. Escape to close Drawer/Dialog.",
    "reduced_motion": "Respect prefers-reduced-motion: reduce animation distances and durations"
  },
  "testing_attributes": {
    "naming": "Use kebab-case describing role. Always include data-testid on buttons, links, inputs, menus, critical info blocks.",
    "required": [
      "data-testid='login-form'",
      "data-testid='login-submit-button'",
      "data-testid='matrix-id-display'",
      "data-testid='room-list'",
      "data-testid='room-list-item'",
      "data-testid='room-header'",
      "data-testid='encryption-status-badge'",
      "data-testid='message-bubble'",
      "data-testid='message-composer-input'",
      "data-testid='message-send-button'",
      "data-testid='thread-open-button'",
      "data-testid='thread-panel'",
      "data-testid='sync-status'",
      "data-testid='settings-open-button'",
      "data-testid='logout-button'"
    ]
  },
  "libraries": {
    "install": [
      "npm i lucide-react framer-motion emoji-mart",
      "npm i recharts --save (optional analytics view)",
      "npm i three @react-three/fiber @react-three/drei --save (optional subtle hero visual)"
    ],
    "usage_snippets": {
      "toast_copy": "import { toast } from 'sonner'\nconst copyId = async (id) => { await navigator.clipboard.writeText(id); toast.success('Matrix ID copied', { id: 'copy-id' }) }",
      "emoji_picker": "import { Picker } from 'emoji-mart' // render in Popover for reactions and composer"
    }
  },
  "screen_skeletons": {
    "login": "Header with brand mark + brief E2EE statement. Form: homeserver, username, password, SSO button. Show encryption assurance line with Lock icon.",
    "chat": "3-panel layout as defined. Header: room title, encryption badge, members, actions. Timeline: bubbles, day dividers, typing bar. Composer: attach, emoji, send.",
    "settings": "Tabs: Profile, Security (device list, cross-sign), Notifications, Appearance (theme select among 3 variants)."
  },
  "sample_markup_js": {
    "room_header": "import { Tooltip, TooltipTrigger, TooltipContent } from './components/ui/tooltip'\nimport { Separator } from './components/ui/separator'\nimport { Lock, ShieldAlert } from 'lucide-react'\nexport const RoomHeader = ({ title, encrypted=true, verified=true }) => (\n  <div className='flex items-center justify-between px-4 h-14 border-b bg-[color:var(--bg)]' data-testid='room-header'>\n    <div className='flex items-center gap-2'>\n      <h1 className='text-base md:text-lg font-semibold'>{title}</h1>\n      <Separator orientation='vertical' className='h-4' />\n      <Tooltip>\n        <TooltipTrigger asChild>\n          <div className='inline-flex items-center gap-1' data-testid='encryption-status-badge'>\n            {verified ? <Lock size={16} color='var(--success)' /> : <ShieldAlert size={16} color='var(--warning)' />}\n            <span className='text-xs text-[color:var(--ink)]/70 hidden sm:inline'>{verified ? 'E2EE' : 'Unverified'}</span>\n          </div>\n        </TooltipTrigger>\n        <TooltipContent>{verified ? 'End-to-end encrypted' : 'Unverified device. Verify to trust.'}</TooltipContent>\n      </Tooltip>\n    </div>\n    <div className='flex items-center gap-2'>\n      {/* actions */}\n    </div>\n  </div>\n)",
    "composer": "import { Button } from './components/ui/button'\nimport { Textarea } from './components/ui/textarea'\nimport { Paperclip, Send } from 'lucide-react'\nexport const Composer = () => (\n  <div className='p-2 border-t bg-[color:var(--surface)]' data-testid='message-composer'>\n    <div className='flex items-end gap-2'>\n      <button className='h-9 w-9 rounded-md hover:bg-black/5 flex items-center justify-center' data-testid='attach-file-button' aria-label='Attach file'><Paperclip size={18} /></button>\n      <Textarea className='min-h-[44px] max-h-[160px] grow' placeholder='Write a message…' data-testid='message-composer-input' />\n      <Button className='h-10 px-4' data-testid='message-send-button'><Send size={18} /></Button>\n    </div>\n  </div>\n)"
  },
  "room_management": {
    "spaces_and_rooms": "Use Command component for fast search/creation. Use Dialog for New Room. Use DropdownMenu for room actions.",
    "empty_states": {
      "rooms": "No rooms yet — Create your first secure room",
      "threads": "Select a message to view thread"
    }
  },
  "realtime_sync_feedback": {
    "pattern": "Top banner or footer chip with subtle pulse when syncing.",
    "classes": "fixed bottom-3 right-3 bg-[color:var(--ink)] text-white rounded-full px-3 py-1 text-xs shadow" ,
    "data_testid": "data-testid='sync-status'"
  },
  "gradients_usage_rules": {
    "restriction": [
      "Never use dark/saturated gradients or purple/pink stacks.",
      "Do not exceed 20% of viewport.",
      "No gradients on text-heavy content or small UI elements (<100px)."
    ],
    "where_to_use": ["Hero/login backdrop", "Section separators", "Decorative overlays only"],
    "fallback": "If gradient harms readability, switch to solid surface/bg colors"
  },
  "images": {
    "use": "Large, abstract security/backbone visuals only in hero/login; not inside chat timeline.",
    "overlay": "Add 2-3% noise overlay to avoid flatness"
  },
  "image_urls": [
    {
      "category": "hero/login-bg",
      "description": "Abstract web structure in teal fog (security mesh metaphor)",
      "url": "https://images.unsplash.com/photo-1607605156665-0a6861d59428?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      "category": "empty-state/rooms",
      "description": "Subtle mesh texture (teal chain link, conveys protection)",
      "url": "https://images.unsplash.com/photo-1618767451283-c9705dff0874?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      "category": "banner/accent",
      "description": "Clean mesh pattern for banners or docs",
      "url": "https://images.pexels.com/photos/7430/pexels-photo.jpg"
    }
  ],
  "instructions_to_main_agent": [
    "1) Add the Google Fonts link tag to index.html and set body { font-family: 'IBM Plex Sans', system-ui; } headings use 'Space Grotesk'.",
    "2) In index.css, append css_tokens.variables_root and ensure tailwind uses CSS variables via existing :root mapping.",
    "3) Mount data-theme on html for each app: aqua-cipher, graphite-mist, canyon-mint.",
    "4) Build the app shell grid using layout_patterns.grid_desktop; collapse right panel below lg; use Drawer for threads on mobile.",
    "5) Use only shadcn components from /app/frontend/src/components/ui/*.jsx for menus, dialogs, drawers, tabs, inputs, toasts.",
    "6) Add lucide-react icons for encryption and actions. Do not inline SVGs from unknown sources.",
    "7) Add data-testid attributes listed in testing_attributes.required to all interactive/critical elements.",
    "8) Implement micro-interactions with framer-motion. Never use transition: all; scope transitions to color/opacity/transform only.",
    "9) Enforce gradient rules. Keep gradients limited to hero/login and decorative strips; never on content cards.",
    "10) Wire Toaster from ./components/ui/sonner.jsx at app root; use toast for copies, errors, and key verification confirmations.",
    "11) Verify color contrast in both light and dark preferences (if dark mode is added later).",
    "12) Provide empty states and skeletons during initial Matrix sync and room loads.",
    "13) For message threading, sync selection across the 3 apps via shared Matrix identity; keep UI consistent while colors/gradients differ by theme.",
    "14) Use Tooltip for all security icons; always provide a textual explanation of encryption state."
  ],
  "appendix_general_ui_ux_guidelines_raw": "- You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms\n- You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text\n- NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json\n\n **GRADIENT RESTRICTION RULE**\nNEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc\nNEVER use dark gradients for logo, testimonial, footer etc\nNEVER let gradients cover more than 20% of the viewport.\nNEVER apply gradients to text-heavy content or reading areas.\nNEVER use gradients on small UI elements (<100px width).\nNEVER stack multiple gradient layers in the same viewport.\n\n**ENFORCEMENT RULE:**\n    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors\n\n**How and where to use:**\n   • Section backgrounds (not content backgrounds)\n   • Hero section header content. Eg: dark to light to dark color\n   • Decorative overlays and accent elements only\n   • Hero section with 2-3 mild color\n   • Gradients creation can be done for any angle say horizontal, vertical or diagonal\n\n- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**\n\n</Font Guidelines>\n\n- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. \n   \n- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.\n\n- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.\n   \n- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly\n    Eg: - if it implies playful/energetic, choose a colorful scheme\n           - if it implies monochrome/minimal, choose a black–white/neutral scheme\n\n**Component Reuse:**\n\t- Prioritize using pre-existing components from src/components/ui when applicable\n\t- Create new components that match the style and conventions of existing components when needed\n\t- Examine existing components to understand the project's component patterns before creating new ones\n\n**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component\n\n**Best Practices:**\n\t- Use Shadcn/UI as the primary component library for consistency and accessibility\n\t- Import path: ./components/[component-name]\n\n**Export Conventions:**\n\t- Components MUST use named exports (export const ComponentName = ...)\n\t- Pages MUST use default exports (export default function PageName() {...})\n\n**Toasts:**\n  - Use `sonner` for toasts\"\n  - Sonner component are located in `/app/src/components/ui/sonner.tsx`\n\nUse 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals."
}
