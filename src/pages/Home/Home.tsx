import styles from './Home.module.css'
import { Hero } from '../../components/Hero/Hero'
import { Problems } from '../../components/Problems/Problems'
import { DemoCTA } from '../../components/DemoCTA/DemoCTA'
import { Testimonials } from '../../components/Testimonials/Testimonials'
import { LastCTA } from '../../components/LastCTA/LastCTA'

export function HomePage() {
    return (
        <main className={styles.main}>
            <Hero />
            <Problems />
            <DemoCTA />
            <Testimonials />
            <LastCTA />
        </main>
    )
}
