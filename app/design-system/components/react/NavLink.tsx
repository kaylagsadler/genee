import Link from 'next/link'

type NavLinkProps = {
  href: string
  label: string
  className?: string
}

export default function NavLink({ href, label, className }: NavLinkProps) {
  return (
    <Link className={`nav-link${className ? ` ${className}` : ''}`} data-text={label} href={href}>
      <span className="nav-link__label">{label}</span>
    </Link>
  )
}
