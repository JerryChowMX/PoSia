import { useState } from 'react';
import { TrendingUp, ArrowRight } from 'lucide-react';
import styles from './Testimonials.module.css';

const testimonials = [
    {
        metric: "+6% margen",
        time: "14 días",
        quote: "Vendía bien... pero no ganaba.",
        discovery: "Descubrí: \"Mi menú estaba desbalanceado.\"",
        business: "Taquería (2 sucursales)",
        location: "Saltillo"
    },
    {
        metric: "-35% merma",
        time: "3 semanas",
        quote: "Tiraba producto sin darme cuenta.",
        discovery: "Descubrí: \"Mi inventario no coincidía con las ventas.\"",
        business: "Restaurante familiar",
        location: "Monterrey"
    },
    {
        metric: "+12% ticket",
        time: "1 mes",
        quote: "No sabía qué platillos promover.",
        discovery: "Descubrí: \"Mi equipo no sugería los productos correctos.\"",
        business: "Cafetería (3 sucursales)",
        location: "CDMX"
    }
];

export function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                {/* Header */}
                <span className={styles.eyebrow}>Restaurantes Reales</span>

                <h2 className={styles.title}>
                    Más control.<br />
                    Menos estrés. <span className={styles.highlight}>Más margen.</span>
                </h2>

                <p className={styles.subtitle}>
                    PoSia te muestra lo que está pasando y qué hacer hoy.
                </p>

                {/* Carousel */}
                <div className={styles.carouselWrapper}>
                    <div
                        className={styles.carousel}
                        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                    >
                        {testimonials.map((item, index) => (
                            <div key={index} className={styles.card}>
                                <div className={styles.badge}>
                                    <TrendingUp className={styles.badgeIcon} />
                                    {item.metric} · {item.time}
                                </div>
                                <p className={styles.quote}>"{item.quote}"</p>
                                <p className={styles.discovery}>{item.discovery}</p>
                                <p className={styles.attribution}>
                                    {item.business} · {item.location}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Dots */}
                <div className={styles.dots}>
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            className={`${styles.dot} ${index === activeIndex ? styles.dotActive : ''}`}
                            onClick={() => setActiveIndex(index)}
                            aria-label={`View testimonial ${index + 1}`}
                        />
                    ))}
                </div>

                {/* CTA */}
                <div className={styles.ctaSection}>
                    <p className={styles.ctaLabel}>¿Quieres ver el tuyo?</p>
                    <button className={styles.ctaButton}>
                        Quiero mi diagnóstico
                        <ArrowRight className={styles.ctaIcon} />
                    </button>
                    <p className={styles.ctaNote}>Solo 1 minuto.</p>
                </div>
            </div>
        </section>
    );
}
