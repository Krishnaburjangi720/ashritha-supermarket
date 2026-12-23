export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export const SITE_BRAND = {
  name: 'Ashritha Supermarket',
  groupIdentity: 'Part of Ashritha Group',
  headline: 'Fresh everyday essentials, close to home.',
  heroSupporting:
    'Discover Ashritha Supermarket — welcoming neighbourhood stores, part of Ashritha Group.',
  description:
    'Ashritha Supermarket is a neighbourhood grocery destination, part of Ashritha Group, showcasing fresh produce, everyday pantry staples, and welcoming in-store spaces.',
  heroImage: {
    src: '/images/hero-supermarket.jpg',
    alt: 'Fresh produce display inside a welcoming neighbourhood grocery store with wooden tables of fruits and greens',
    width: 1280,
    height: 853,
  },
} as const;

export const PRIMARY_NAV: readonly NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Departments', href: '/departments/' },
  { label: 'Experience', href: '/experience/' },
  { label: 'Stores', href: '/stores/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
] as const;

export const FOOTER_NAV: readonly NavLink[] = [
  { label: 'About', href: '/about/' },
  { label: 'Departments', href: '/departments/' },
  { label: 'Experience', href: '/experience/' },
  { label: 'Stores', href: '/stores/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Privacy', href: '/privacy/' },
] as const;

export const CORPORATE_INTRO = {
  eyebrow: 'Part of Ashritha Group',
  heading: 'A welcoming neighbourhood supermarket designed for everyday kitchens.',
  body: 'Ashritha Supermarket brings together fresh ingredients, familiar pantry staples, and calm, well-organised aisles so local households can explore what they need with ease. As part of Ashritha Group, our focus is straightforward hospitality, dependable shelves, and clear guidance to our physical stores.',
  note: 'Illustrative brand copy and sample store previews shown pending client verification.',
} as const;

export const ABOUT_CONTENT = {
  eyebrow: 'About Us',
  heading: 'About Ashritha Supermarket',
  lead: 'A brand-first neighbourhood grocery destination, part of Ashritha Group.',
  sections: [
    {
      title: 'Our Group Identity',
      body: 'Ashritha Supermarket operates as part of Ashritha Group. This website presents our supermarket brand identity, six core grocery departments, and the calm, welcoming in-store atmosphere designed for everyday household visits.',
    },
    {
      title: 'Designed Around Everyday Households',
      body: 'From early-morning vegetables and fresh dairy to staple rice, pulses, cooking essentials, snacks, and home care, our stores are organised around the rhythms of daily cooking and home upkeep.',
    },
    {
      title: 'Informational Brand Presence',
      body: 'This corporate website helps visitors learn about our store departments and locate physical branches. Official corporate background, verified store addresses, and approved brand milestones will be added prior to public launch.',
    },
  ],
  pendingNote:
    'Brand story, mission statement, and verified corporate background copy are awaiting client approval before live publication.',
} as const;

export const CONTACT_CONTENT = {
  eyebrow: 'Customer Assistance',
  heading: 'Contact & Visit Support',
  lead: 'Helpful guidance for planning your in-store visit and reaching Ashritha Supermarket assistance.',
  informationalNotice:
    'This website is purely informational and static. It does not use an online enquiry form, lead-submission system, or automated chat.',
  channels: [
    {
      label: 'Telephone Assistance',
      status: 'Verified phone number — pending client input',
      detail:
        'Official store and corporate telephone numbers will be published here once confirmed by Ashritha Supermarket.',
    },
    {
      label: 'Email Support',
      status: 'Verified support email — pending client input',
      detail:
        'Official customer service email addresses will be listed here when supplied prior to launch.',
    },
    {
      label: 'Store Directions & Hours',
      status: 'Branch addresses & hours — pending verification',
      detail:
        'Use our Store Directory to preview branch cards. Verified street addresses, map links, and opening hours will appear there once confirmed.',
    },
  ],
  helpTopics: [
    {
      title: 'Locating a Physical Store',
      description:
        'Visit the Store Directory to search branches by name or neighbourhood area and review available in-store details.',
      href: '/stores/',
      cta: 'Browse store directory',
    },
    {
      title: 'Exploring Store Departments',
      description:
        'Preview our six core grocery aisles — from fresh produce and dairy to rice, pulses, snacks, and home care.',
      href: '/departments/',
      cta: 'View departments',
    },
    {
      title: 'In-Store Experience & Assistance',
      description:
        'Learn how our aisles are arranged for comfortable browsing and everyday kitchen inspiration before you visit.',
      href: '/experience/',
      cta: 'Explore the experience',
    },
  ],
} as const;

export const PRIVACY_CONTENT = {
  eyebrow: 'Draft Policy — Pending Client Approval',
  heading: 'Privacy Notice',
  lead: 'Informational disclosure explaining how this static brand website operates.',
  draftBanner:
    'Draft Notice: This privacy statement is illustrative template wording awaiting final review and approval by Ashritha Supermarket prior to publication.',
  commitments: [
    {
      title: 'Purely Informational Static Website',
      body: 'This website exists strictly to introduce the Ashritha Supermarket brand, showcase store departments and the in-store experience, and help visitors locate physical stores.',
    },
    {
      title: 'No Personal Information Collected or Transmitted',
      body: 'There are no user accounts, login portals, online checkout flows, or contact/lead-submission forms on this site. No personal data is collected, stored, or transmitted to any backend server.',
    },
    {
      title: 'No Shopping-List Storage, Tracking, or Analytics',
      body: 'This website does not save shopping lists, does not write to browser local storage or session storage, and does not load third-party tracking cookies, advertising pixels, or analytics scripts.',
    },
    {
      title: 'Self-Hosted Assets & Fonts',
      body: 'Typography and visual assets on this site are bundled locally with the static site export so normal browsing does not require external font or analytics requests.',
    },
  ],
  verificationFooter:
    'Approved legal wording and verified privacy contact details will replace this draft notice before the site goes live.',
} as const;
