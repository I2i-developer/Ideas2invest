import Image from 'next/image'
import styles from './AssociatePartners.module.css'

const associates = [
  { src: 'hdfc-life.svg', name: 'HDFC Life', width: 100, height: 50 },
  { src: 'bajaj.png', name: 'Bajaj Allianz', width: 180, height: 54 },
  { src: 'hdfc-ergo.png', name: 'HDFC ERGO', width: 55, height: 54 },
  { src: 'niva-bupa.png', name: 'Niva Bupa', width: 110, height: 50 },
  { src: 'pnb-housing.png', name: 'PNB Housing Finance', width: 140, height: 50 },
  { src: 'nuvama.jpg', name: 'Nuvama', width: 120, height: 34 },
]

export default function AssociatePartners() {
  return (
    <section className={styles.section} aria-labelledby="associate-partners-heading">
      <h2 id="associate-partners-heading" className={styles.heading}>Our Associates</h2>
      <div className={styles.logos}>
        {associates.map(associate => (
          <div className={styles.logo} key={associate.src}>
            <Image
              src={`/assets/images/banner/${associate.src}`}
              alt={associate.name}
              width={associate.width}
              height={associate.height}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
