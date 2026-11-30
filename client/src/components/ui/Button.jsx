import { Link } from 'react-router-dom'

// shared classes for both variants — height, shape, text size, weight, layout
const base =
  'inline-flex items-center justify-center gap-2 h-16 rounded-full text-[22px] font-semibold leading-none transition-opacity focus-visible:outline-none w-full'

const variants = {
  primary: 'bg-ink text-paper font-bold',
  secondary: 'border-2 border-ink bg-paper-light text-ink font-semibold',
}

export default function Button({ variant = 'primary', to, children, className = '', ...props }) {
  const cls = `${base} ${variants[variant]} ${className}`

  // When a "to" prop is present the button navigates; render a React Router Link.
  // Link is an <a> under the hood, so it gets keyboard focus and the focus-visible
  // outline from index.css automatically.
  // Without "to" we render a plain <button>, which is correct for in-page actions.
  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}
