export const highlights = [
  {
    title: 'Reusable React Components',
    description:
      'Keep UI pieces independent so they can move from Vite into Next.js without rewrites.',
  },
  {
    title: 'Next.js-Friendly Styling',
    description:
      'CSS Modules work in both Vite and Next.js, which makes migration much smoother.',
  },
  {
    title: 'Portable Data Layer',
    description:
      'Static content is separated from rendering logic, making it easy to swap in API data later.',
  },
]

export const checklist = [
  'Use components that receive props instead of reading from the DOM directly.',
  'Avoid browser-only APIs during render so pages can be server-rendered later.',
  'Keep page-level UI in a pages folder to mirror future Next.js routes.',
]
