/**
 * Your 4 personal projects. Edit each entry with your real data.
 *
 * For each project provide:
 *   - title: Short name (e.g. "E-commerce Shop")
 *   - description: 1–2 sentences: what it does, tech used, your role
 *   - tags: Technologies (e.g. React, Node.js, Tailwind)
 *   - links: Live site and/or source code. Use type: 'live' or 'code' for accessible labels.
 *   - image: Optional. Use null, or a path like "/projects/screenshot-1.png" (put image in public/projects/)
 */
export const projects = [
  {
    id: '1',
    title: 'Rex Cleaning',
    description:
      'Landing and service site for a cleaning business. Built with React and Vite; handles layout, sections, and contact flow. Solo build.',
    tags: ['React', 'Vite', 'JavaScript', 'CSS'],
    links: [
      { label: 'Live', href: 'https://rex-cleaning.vercel.app/', type: 'live' },
      { label: 'Code', href: 'https://github.com/uyirex10/rex-cleaning', type: 'code' },
    ],
    image: '/projects/rex-cleaning.png',
  },
  {
    id: '2',
    title: 'Sereni Space',
    description:
      'Wellness-themed site with multiple pages and a calm, focused UI. Built with React, Tailwind, and Vite. Solo build.',
    tags: ['React', 'Tailwind', 'Vite', 'JavaScript'],
    links: [
      { label: 'Live', href: 'https://sereni-space.vercel.app/', type: 'live' },
      { label: 'Code', href: 'https://github.com/uyirex10/sereni-space', type: 'code' },
    ],
    image: '/projects/sereni-space.png',
  },
  {
    id: '3',
    title: 'Rex Fashion',
    description:
      'E-commerce storefront for fashion and products. Built with React; includes product listing and cart flow. Solo build.',
    tags: ['React', 'JavaScript'],
    links: [
      { label: 'Live', href: 'https://rex-fashion.netlify.app/', type: 'live' },
      { label: 'Code', href: 'https://github.com/uyirex10/rex-shop', type: 'code' },
    ],
    image: '/projects/rex-fashion.png',
  },
  {
    id: '4',
    title: 'The Wild Oasis',
    description:
      'Hotel or cabin booking–style app for a nature retreat. Built with React; showcases stays and booking experience. Solo build.',
    tags: ['React', 'JavaScript'],
    links: [
      { label: 'Live', href: 'https://the-wide-oasis.vercel.app/', type: 'live' },
      { label: 'Code', href: 'https://github.com/uyirex10/the-wide-oasis', type: 'code' },
    ],
    image: '/projects/the-wild-oasis.png',
  },
]
