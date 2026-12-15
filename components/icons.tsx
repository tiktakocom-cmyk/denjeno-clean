// SVG replacements for the Material Symbols used by the Stitch pages.
// Icons are hand-drawn SVG paths (outlined style) used across the new pages.
import type { SVGProps } from 'react'

type IconName =
  | 'call' | 'arrow_back' | 'arrow_upward' | 'expand_more' | 'architecture'
  | 'verified_user' | 'precision_manufacturing' | 'handshake' | 'location_on'
  | 'send' | 'check_circle' | 'mail' | 'design_services' | 'groups'
  | 'photo_library' | 'info' | 'lightbulb' | 'carpenter' | 'straighten'
  | 'receipt_long' | 'shield' | 'square_foot' | 'construction' | 'height'
  | 'schedule' | 'chevron_left' | 'chat' | 'calendar_today' | 'link'
  | 'bolt' | 'calculate' | 'format_list_numbered' | 'palette' | 'handyman'
  | 'kitchen' | 'air' | 'edit_document' | 'compare' | 'countertops'
  | 'door_sliding' | 'tv' | 'home_work' | 'verified' | 'water_drop'
  | 'cleaning_services' | 'balance' | 'layers' | 'description' | 'chair'
  | 'menu_book' | 'search' | 'search_off' | 'filter_list' | 'storefront'
  | 'medical_services' | 'checkroom' | 'wb_incandescent' | 'light_mode'
  | 'coffee' | 'task_alt' | 'format_paint'

const paths: Record<IconName, React.ReactNode> = {
  call: <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.57 3.6a1 1 0 0 1-.25 1z" />,
  arrow_back: <path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z" />,
  arrow_upward: <path d="m4 12 1.4 1.4L11 7.8V20h2V7.8l5.6 5.6L20 12l-8-8z" />,
  expand_more: <path d="m12 15.4-6-6L7.4 8l4.6 4.6L16.6 8 18 9.4z" />,
  architecture: <><path d="M12 3 2 8v2h20V8zM4 11v8H2v2h20v-2h-2v-8h-2v8h-3v-8h-2v8h-2v-8H9v8H6v-8z" /></>,
  verified_user: <><path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5z" /><path d="m10.5 15.2-3-3L6 13.6l4.5 4.5 7.5-7.5-1.4-1.4z" /></>,
  precision_manufacturing: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9 7 7m10 10 2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" fill="none" stroke="currentColor" strokeWidth="1.6" /></>,
  handshake: <><path d="m11 6 2-2 4 1 1 3-2 1-1.5-1.5L13 9l-2-3z" /><path d="M2 13l4-4 3 1 3 3 2-1 4 2-1 4-3-1-3-2-3-1-3 3z" /></>,
  location_on: <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7m0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5" />,
  send: <path d="M2 21 23 12 2 3v7l15 2-15 2z" />,
  check_circle: <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m-2 15-5-5 1.4-1.4L10 14.2l7.6-7.6L19 8z" />,
  mail: <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 4-8 5-8-5V6l8 5 8-5z" />,
  design_services: <><path d="M3 14l7-7 3 3-7 7-3 1z" /><path d="m14 4 6 6-3 3-6-6zM4 20h6" fill="none" stroke="currentColor" strokeWidth="1.6" /></>,
  groups: <path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6m0 2c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.3-4-8-4m8 0c-.3 0-.7 0-1.1.1 1.3 1 2.1 2.2 2.1 3.9v2h5v-2c0-2.7-5.3-4-6-4" />,
  photo_library: <path d="M22 16V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2m-11-5 2 2.5 3-4 4 5H8zM2 6v14a2 2 0 0 0 2 2h14v-2H4V6z" />,
  info: <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m1 15h-2v-6h2zm0-8h-2V7h2z" />,
  lightbulb: <path d="M9 21h6v-1H9zm3-19a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2" />,
  carpenter: <path d="M19.7 7.3 16.7 4.3l-2 2-2-2-7.4 7.4 3 3 2-2 4 4 2-2-2.5-2.5 5.9-5.9zM5 16l3 3-2 2-3-3z" />,
  straighten: <path d="M21 6H3a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1m-2 9h-2v-3h2zm-4 0h-2v-5h2zm-4 0h-2v-3h2zm-4 0H5v-5h2z" />,
  receipt_long: <path d="M19 2H5v20l2-1.5 2 1.5 2-1.5 2 1.5 2-1.5 2 1.5 2-1.5V2zm-2 15H7v-2h10zm0-4H7v-2h10zm0-4H7V7h10z" />,
  shield: <path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5z" />,
  square_foot: <path d="M3 3v18h18V3zm3 3h4v2H8v2h2v2H8v2H6zm6 0h4v2h-2v2h2v2h-2v2h-2zm-6 8h2v2H6zm6 0h2v2h-2z" />,
  construction: <path d="m21 6-3-3-2 2-2-2-2 2 2 2-6 6 3 3 6-6 2 2 2-2-2-2zM4 20l3-3-2-2-3 3v2z" />,
  height: <path d="M13 6.99 16 10l-1.4 1.4-1.6-1.6V17h-2V9.8l-1.6 1.6L8 10l3-3zM5 3h2v2H5zm12 0h2v2h-2zM5 19h2v2H5zm12 0h2v2h-2z" />,
  schedule: <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m1 11h-4v-2h2V7h2z" />,
  chevron_left: <path d="m15.4 5.4 1.4 1.4-5.4 5.4 5.4 5.4-1.4 1.4-6.8-6.8z" />,
  chat: <path d="M4 4h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 4V6a2 2 0 0 1 2-2zm3 5h10v2H7zm0 4h6v2H7z" />,
  calendar_today: <path d="M7 2v2H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2zm10 7v8H5v-8zm-1.5 3H8.5v2h7zm0-3H8.5v2h7z" />,
  link: <path d="M10.2 13.8a4.5 4.5 0 0 0 6.3 0l2.6-2.6a4.5 4.5 0 0 0-6.3-6.3l-1 1-1.4-1.4a6 6 0 0 0-8.5 8.5l2.5 2.5a6 6 0 0 0 8.5 0l1-1 1.4 1.4a6 6 0 0 1-8.5 8.5L2.2 20.1a6 6 0 0 1-2.5-4.6l2.3-2.3a4.5 4.5 0 0 0 6.4-.3zM8 10.2a4.5 4.5 0 0 0 0 6.3l-1 1a4.5 4.5 0 0 0 6.3 6.3" fill="none" stroke="currentColor" strokeWidth="1.7" />,
  bolt: <path d="M13 2 4.5 13.5H11l-1.5 8.5L19.5 10H13z" />,
  calculate: <path d="M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm2 3h8v3H8zm0 5h3v3H8zm5 0h3v3h-3zm-5 5h3v3H8zm5 0h3v3h-3z" />,
  format_list_numbered: <path d="M7 4h13v2H7zm0 5h13v2H7zm0 5h13v2H7zM3 4h2v2H3zm0 5h2v2H3zm0 5h2v2H3z" />,
  palette: <path d="M12 2a10 10 0 0 0-10 10 10 10 0 0 0 10 10 1.5 1.5 0 0 0 1.1-2.4c-.6-.8-.4-2 .3-2.6a1.6 1.6 0 0 1 1.4-.4h1.7a4.5 4.5 0 0 0 4.4-5A10 10 0 0 0 12 2m-5 7a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8m5-1.4a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8m5 1.4a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8" />,
  handyman: <path d="M22.3 3.7 17.3 8.7a5.5 5.5 0 0 1-7.8 6.8l-3.6 3.6a2.1 2.1 0 0 1-3-3l3.6-3.6a5.5 5.5 0 0 1 6.8-7.8L15.7 3.7l-1.2 1.2 2.9 2.9-2.4 2.4-2.4-2.4-1.7 1.7 3.5 3.5 2.9-2.9 1.1 1.1z" />,
  kitchen: <path d="M4 3h16a1 1 0 0 1 1 1v3H3V4a1 1 0 0 1 1-1zM3 10h18v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm2 3v4h6v-4zm8 0v4h6v-4z" />,
  air: <path d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7a2.4 2.4 0 1 1-2.4 2.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />,
  edit_document: <path d="M14 2h-7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8M8 9h3" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  compare: <path d="M12 2 2 8l10 6 10-6zM2 13l10 6 10-6V22l-10-6zM22 13l-10 6L2 13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  countertops: <path d="M3 4h18l-1.5 8H4.5zM4 16h16v5H4zM7 7h10" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  door_sliding: <path d="M5 2h14a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm0 0h8l2 4h-10zM3 11h7v8H3z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  tv: <path d="M3 4h18a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm5 18h8v-2h-8z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  home_work: <path d="M3 10.5 12 3l9 7.5v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  verified: <path d="m12 2-2.1 1.6-3 .4-1.5 2.6L4.5 8.7 5.2 11.8l-1 3 2.8 1.8 1 2.9 3.5.3L11.5 22l1.5-1.6 3-.3 1.5-2.5 1.5-1.9 1.7-2.8-.8-3.2-2.8-1.8.1-3L6.6 10 6.9 7.7l-2.6-2.5 2.4-2 .9-3 2.9-.3zM9.5 15.6l1.4 1.4 3-3" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  water_drop: <path d="M12 2s-6 7.4-6 11a6 6 0 0 0 12 0c0-3.6-6-11-6-11z" />,
  cleaning_services: <path d="M4 4h16v6H4zm2 8h12v9H6zm4-4h4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  balance: <path d="M12 3v3m0 0h-6l3-6 3 6zm0 0h6l-3-6-3 6zm0 0v15m5-3v-6a3 3 0 1 1 6 0v6zm-17 0v-6a3 3 0 1 1 6 0v6z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  layers: <path d="m12 2 10 6-10 6L2 8zm0 10 8 4.8L12 23.6 4 22.8z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  description: <path d="M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm1 6h10M7 12h10M7 16h7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  chair: <path d="M6 2h2v10H6zm6-2h2v12h-2zm4-2h2v10h-2zM3 12h18v4H3zm2 6v1h2v-1zm12 0v1h2v-1z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  menu_book: <path d="M4 3h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 5v8m4-8v8m4-8v8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  search: <path d="M21 21 16.2 16.2M10.5 2a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />,
  search_off: <path d="M21 21 16.2 16.2M10.5 2a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM3.5 3.5l14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />,
  filter_list: <path d="M4 5h16M7 12h10m-6 7h2m-4 0h10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />,
  storefront: <path d="M4 3h16l1 5H3zm0 8h16v10H4zm4 0v6h8v-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  medical_services: <path d="M12 3v18M3 12h18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />,
  checkroom: <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12zm0 3.4a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />,
  wb_incandescent: <path d="M12 2a6 6 0 0 0-4 10.5V15h8v-2.5A6 6 0 0 0 12 2zm-3 17h6v-1.5H9zm-1.5 3h9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  light_mode: <path d="M12 2v2m0 16v2m10-10h-2M4 12H2m14.5-7.5-1.4 1.4m-9.2 9.2-1.4 1.4m0-13.2-1.4-1.4m0 18.2 1.4-1.4M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />,
  coffee: <path d="M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zm3-4c0 1 1 1 1 2m6-2c0 1 1 1 1 2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  task_alt: <path d="m3 12 4 4L13 8m-2 14H4v-2m10-14h7v7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />,
  format_paint: <path d="M10.3 20.9a2 2 0 0 0 1.4 2h1.6a2 2 0 0 0 1.4-2l-1.3-3.3h3.2a2 2 0 0 0 2.4-2.7l-.2-3.1L11.7 2a2 2 0 0 0-2.5 0l-.8 3.5-3.7 10.1a2 2 0 0 0 1.6 3h3.8z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />,
}

export default function Icon({ name, ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false" {...props}>{paths[name]}</svg>
}
