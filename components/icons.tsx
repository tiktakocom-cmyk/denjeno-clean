// SVG replacements for the Material Symbols used by the new home/about design.
// Only the icons actually used in those two pages are defined here.
import type { SVGProps } from 'react'

type IconName =
  | 'call' | 'arrow_back' | 'arrow_upward' | 'expand_more' | 'architecture'
  | 'verified_user' | 'precision_manufacturing' | 'handshake' | 'location_on'
  | 'send' | 'check_circle' | 'mail' | 'design_services' | 'groups'
  | 'photo_library' | 'info' | 'lightbulb' | 'carpenter' | 'straighten'
  | 'receipt_long' | 'shield' | 'square_foot' | 'construction' | 'height'
  | 'schedule'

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
}

export default function Icon({ name, ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false" {...props}>{paths[name]}</svg>
}
