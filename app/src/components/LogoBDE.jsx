// Le logo officiel du BDE : phénix et dôme dans l'anneau « BDE IAE PARIS •
// SORBONNE ». Le fichier est blanc sur transparent et sert de masque, comme
// pour LogoMark : la couleur vient de `currentColor`, donc de la charte
// (bleu nuit sur l'en-tête blanc, jaune sur le pied de page bleu nuit).
// Le texte de l'anneau devient illisible sous 48 px de haut.
export default function LogoBDE({ className = 'h-12' }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block aspect-[389/410] shrink-0 bg-current ${className}`}
      style={{
        WebkitMaskImage: 'url(/logo-bde.png)',
        maskImage: 'url(/logo-bde.png)',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
      }}
    />
  )
}
