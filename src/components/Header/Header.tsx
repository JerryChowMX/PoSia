import styles from './Header.module.css'
import { usePoll } from '../../context/PollContext'

export function Header() {
    const { openPoll } = usePoll();

    return (
        <header className={styles.header}>
            <a href="/" className={styles.logo}>PoSia</a>

            <nav className={styles.nav}>
                <a href="#">Productos</a>
                <a href="#">Precio</a>
                <a href="#">Contacto</a>
            </nav>

            <button onClick={openPoll} className={styles.cta}>Comenzar</button>
        </header>
    )
}
