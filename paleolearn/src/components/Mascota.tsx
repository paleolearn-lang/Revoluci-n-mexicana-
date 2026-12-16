// "Tinterillo": tintero con cara y una pluma. Mascota original de PaleoLearn.
interface Props {
  animo?: 'feliz' | 'triste' | 'neutral'
  tamano?: number
  className?: string
}

export default function Mascota({ animo = 'feliz', tamano = 96, className = '' }: Props) {
  const boca =
    animo === 'feliz'
      ? 'M40 70 Q50 80 60 70'
      : animo === 'triste'
        ? 'M41 76 Q50 68 59 76'
        : 'M42 73 L58 73'
  return (
    <svg
      width={tamano}
      height={tamano}
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Tinterillo, la mascota"
    >
      {/* Pluma */}
      <path d="M62 34 C70 14 84 4 94 2 C90 14 80 28 66 38 Z" fill="#f3e8d2" stroke="#7a4b1e" strokeWidth="2" />
      <path d="M64 36 L90 6" stroke="#7a4b1e" strokeWidth="1.5" />
      {/* Cuello del tintero */}
      <rect x="36" y="28" width="28" height="12" rx="3" fill="#5a3612" />
      {/* Cuerpo */}
      <path d="M22 48 Q22 38 34 38 L66 38 Q78 38 78 48 L78 84 Q78 94 66 94 L34 94 Q22 94 22 84 Z" fill="#2b1d12" />
      <ellipse cx="38" cy="50" rx="6" ry="3" fill="#ffffff" opacity="0.18" />
      {/* Ojos */}
      <circle cx="40" cy="60" r="6" fill="#fff" />
      <circle cx="60" cy="60" r="6" fill="#fff" />
      <circle cx={animo === 'triste' ? 40 : 41} cy={animo === 'triste' ? 62 : 61} r="3" fill="#2b1d12" />
      <circle cx={animo === 'triste' ? 60 : 61} cy={animo === 'triste' ? 62 : 61} r="3" fill="#2b1d12" />
      {animo === 'triste' && (
        <>
          <path d="M33 52 L45 55" stroke="#d8a031" strokeWidth="2" strokeLinecap="round" />
          <path d="M67 52 L55 55" stroke="#d8a031" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {/* Mejillas y boca */}
      <circle cx="32" cy="70" r="3" fill="#c2412d" opacity="0.5" />
      <circle cx="68" cy="70" r="3" fill="#c2412d" opacity="0.5" />
      <path d={boca} stroke="#d8a031" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  )
}
