import { Trash2, Wallet, TrendingDown, Hourglass, UtensilsCrossed, Bike, ArrowRight } from 'lucide-react';
import styles from './Problems.module.css';

export function Problems() {
    const problems = [
        {
            icon: Trash2,
            title: "Merma y desperdicio",
            desc: "Tirando dinero a la basura"
        },
        {
            icon: Wallet,
            title: "Cierres que no cuadran",
            desc: "El efectivo se evapora"
        },
        {
            icon: TrendingDown,
            title: "Mucho trabajo poca ganancia",
            desc: "Vendes mucho, ganas poco"
        },
        {
            icon: Hourglass,
            title: "Horas muertas",
            desc: "Personal ocioso, nómina activa"
        },
        {
            icon: UtensilsCrossed,
            title: "Tu menú te traiciona",
            desc: "Platos estrella que pierden margen"
        },
        {
            icon: Bike,
            title: "Delivery sin utilidad",
            desc: "Las apps se quedan con todo"
        }
    ];

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <span className={styles.eyebrow}>
                    Cuida tu restaurante
                </span>

                <h2 className={styles.title}>
                    ¿Qué problema te <span className={styles.highlight}>cuesta dinero</span> hoy?
                </h2>

                <p className={styles.subtitle}>
                    PoSia detecta fugas invisibles que merman tu rentabilidad en tiempo real.
                </p>

                <div className={styles.grid}>
                    {problems.map((item, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <item.icon className={styles.icon} strokeWidth={2} />
                            </div>
                            <div className={styles.cardContent}>
                                <h3 className={styles.cardTitle}>{item.title}</h3>
                                <p className={styles.cardDescription}>{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <button className={styles.ctaButton}>
                    Ver mi diagnóstico
                    <ArrowRight className={styles.arrow} />
                </button>

                <p className={styles.ctaNote}>
                    Toma 1 minuto. No necesitas subir nada todavía.
                </p>
            </div>
        </section>
    );
}
