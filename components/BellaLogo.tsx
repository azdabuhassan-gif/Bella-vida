interface Props {
  className?: string
  color?: string
}

export default function BellaLogo({ className = '', color = 'var(--bella-white)' }: Props) {
  return (
    <svg
      viewBox="0 0 200 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Bella"
    >
      <text
        x="100"
        y="48"
        textAnchor="middle"
        fill={color}
        fontSize="52"
        fontFamily="var(--font-cormorant), 'Cormorant Garamond', serif"
        fontWeight="300"
        letterSpacing="8"
      >
        BELLA
      </text>
    </svg>
  )
}
