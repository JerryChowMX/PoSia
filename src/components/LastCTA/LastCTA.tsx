import { UtensilsCrossed, Wallet, Target, Check, FileSpreadsheet, MonitorSmartphone, BarChart3, ArrowRight, MessageCircle } from 'lucide-react';
import styles from './LastCTA.module.css';

export function LastCTA() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                {/* Header */}
                <span className={styles.eyebrow}>Antes de que sigas scrolleando...</span>

                <h2 className={styles.title}>
                    Haz tu diagnóstico<br />
                    <span className={styles.highlight}>en 1 minuto.</span>
                </h2>

                <p className={styles.subtitle}>
                    Te decimos qué está frenando tu restaurante hoy.
                </p>

                {/* Steps */}
                <div className={styles.steps}>
                    <div className={styles.step}>
                        <div className={styles.stepIcon}>
                            <UtensilsCrossed className={styles.stepIconInner} />
                        </div>
                        <div className={styles.stepContent}>
                            <h3 className={styles.stepTitle}>1. Tu tipo de restaurante</h3>
                            <p className={styles.stepDesc}>Ajustamos el análisis a tu modelo.</p>
                        </div>
                    </div>

                    <div className={styles.step}>
                        <div className={styles.stepIcon}>
                            <Wallet className={styles.stepIconInner} />
                        </div>
                        <div className={styles.stepContent}>
                            <h3 className={styles.stepTitle}>2. Tu operación</h3>
                            <p className={styles.stepDesc}>Entendemos cómo fluye tu dinero.</p>
                        </div>
                    </div>

                    <div className={styles.step}>
                        <div className={styles.stepIcon}>
                            <Target className={styles.stepIconInner} />
                        </div>
                        <div className={styles.stepContent}>
                            <h3 className={styles.stepTitle}>3. Tu objetivo</h3>
                            <p className={styles.stepDesc}>Definimos la meta para este mes.</p>
                        </div>
                    </div>
                </div>

                {/* Trust Signals */}
                <div className={styles.trustRow}>
                    <div className={styles.trustBadge}>
                        <MonitorSmartphone className={styles.trustBadgeIcon} />
                        Sin instalar nada
                    </div>
                    <div className={styles.trustBadge}>
                        <Check className={styles.trustBadgeIcon} />
                        Sin cambiar POS
                    </div>
                    <div className={styles.trustBadge}>
                        <FileSpreadsheet className={styles.trustBadgeIcon} />
                        Sin Excel
                    </div>
                    <div className={styles.trustBadge}>
                        <MessageCircle className={styles.trustBadgeIcon} />
                        Directo en WhatsApp
                    </div>
                </div>

                {/* Example Diagnostic */}
                <div className={styles.exampleCard}>
                    <div className={styles.exampleLabel}>
                        <BarChart3 className={styles.exampleLabelIcon} />
                        Ejemplo de diagnóstico
                    </div>
                    <p className={styles.exampleTitle}>
                        Tu mayor fuga esta semana: <span className={styles.exampleHighlight}>merma en proteína (+18%).</span>
                    </p>
                    <p className={styles.exampleAction}>
                        Acción: ajusta compras mañana para reducir stock de seguridad en un 12%.
                    </p>
                </div>

                {/* CTA */}
                <div className={styles.ctaSection}>
                    <p className={styles.ctaPretext}>Abrimos WhatsApp con un demo listo</p>
                    <button className={styles.ctaButton}>
                        Probar PoSia por WhatsApp
                        <ArrowRight className={styles.ctaIcon} />
                    </button>
                    <p className={styles.ctaNote}>
                        Responde 5 preguntas y te mandamos tu primer insight
                    </p>
                </div>
            </div>
        </section>
    );
}
