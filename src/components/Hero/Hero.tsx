import styles from './Hero.module.css';
import { usePoll } from '../../context/PollContext';

export function Hero() {
    const { openPoll } = usePoll();

    return (
        <section className={styles.hero}>
            {/* Background Video */}
            <div className={styles.videoContainer}>
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className={styles.video}
                >
                    <source src="https://pub-133bca7682d4441786bb0c9805fab9e7.r2.dev/Jan_18__1026_60s_202601181227_0x83w.mp4" type="video/mp4" />
                </video>
                <div className={styles.overlay}></div>
            </div>

            {/* Content */}
            <div className={styles.content}>
                <h1 className={styles.headline}>
                    Tu restaurante ya tiene los datos.
                    <br />
                    <span className={styles.highlight}>PoSia te ayuda a entenderlos.</span>
                </h1>

                <button onClick={openPoll} className={styles.cta}>
                    Comenzar
                </button>
            </div>
        </section>
    );
}
