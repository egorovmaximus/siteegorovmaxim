export const siteConfig = {
  name: 'Maxim Egorov',
  nicknameLine: '(you can call me Max)',
  roles: [
    {
      org: 'Autretech',
      href: 'https://autretech.com/',
      badge: 'Wealth OS',
      title: 'Research and Development',
    },
    {
      org: 'AI Agents / Requirements Automation',
      href: 'https://bcs.ru/',
      badge: 'Product',
      title: 'Builder',
    },
    {
      org: 'Higher School of Economics',
      href: 'https://www.hse.ru/en/',
      badge: 'Master’s program',
      title: 'Business Analytics and Big Data Systems',
    },
    {
      org: 'Systems and Business Analysis',
      href: 'https://axenix.pro/',
      badge: 'Mentoring',
      title: 'Mentor',
    },
  ],
  about: {
    label: 'About',
    value: 'Analyst building AI-first workflows for products and teams',
  },
  location: {
    label: 'Current location',
    value: 'Moscow / RU — EU',
  },
  links: [
    { label: 'GitHub', href: 'https://github.com/egorovmaximus' },
    { label: 'Email', href: 'mailto:gmaxegor@gmail.com' },
    { label: 'Telegram', href: 'https://t.me/gmaxegor' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
