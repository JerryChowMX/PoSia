import { BarChart3, MoreHorizontal, Send, ArrowRight, Check, MessageCircle, MonitorSmartphone, FileSpreadsheet } from 'lucide-react';
import styles from './DemoCTA.module.css';

export function DemoCTA() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                {/* Header Text */}
                <span className={styles.eyebrow}>
                    En lugar de buscar reportes...
                </span>

                <h2 className={styles.title}>
                    Pregúntale a tu restaurante.
                    <br />
                    <span className={styles.highlight}>PoSia te contesta.</span>
                </h2>

                <p className={styles.subtitle}>
                    PoSia analiza tu POS en tiempo real para que tomes decisiones rápidas sin complicaciones.
                </p>

                {/* Chat Interface */}
                <div className={styles.chatCard}>
                    {/* Chat Header */}
                    <div className={styles.chatHeader}>
                        <div className={styles.avatar}>
                            <BarChart3 className={styles.avatarIcon} />
                            <div className={styles.statusDot} />
                        </div>
                        <div className={styles.headerInfo}>
                            <span className={styles.contactName}>PoSia - Insights</span>
                            <span className={styles.statusText}>En línea • Conectado a tu POS</span>
                        </div>
                        <MoreHorizontal className={styles.headerActions} />
                    </div>

                    {/* Chat Content */}
                    <div className={styles.chatBody}>
                        {/* Posia Message */}
                        <div className={styles.messageGroup}>
                            <span className={styles.messageLabel}>PoSia</span>
                            <div className={`${styles.messageBubble} ${styles.received}`}>
                                Hola, estoy conectada a <strong>tu POS</strong>. ¿En qué puedo ayudarte hoy?
                            </div>
                        </div>

                        {/* User Message */}
                        <div className={`${styles.messageGroup} ${styles.messageGroupRight}`}>
                            <span className={`${styles.messageLabel} ${styles.labelRight}`}>TÚ</span>
                            <div className={`${styles.messageBubble} ${styles.sent}`}>
                                Siento que el cierre no cuadra hoy. ¿Ves algo raro?
                            </div>
                        </div>

                        {/* Posia Response with Analysis */}
                        <div className={styles.messageGroup}>
                            <span className={styles.messageLabel}>PoSia</span>
                            <div className={`${styles.messageBubble} ${styles.received}`}>
                                Detecté una anomalía en el <strong>"Cierre que no cuadra"</strong>. Hay una discrepancia de <strong>$145.00</strong> en la mesa 12.
                                <br /><br />
                                También noté una <strong>"Merma"</strong> inusual en la proteína del plato "Bowl Salmón". Sugiero revisar el inventario.
                            </div>
                        </div>

                        {/* User Message 2 */}
                        <div className={`${styles.messageGroup} ${styles.messageGroupRight}`}>
                            <span className={`${styles.messageLabel} ${styles.labelRight}`}>TÚ</span>
                            <div className={`${styles.messageBubble} ${styles.sent}`}>
                                ¿Qué me recomiendas para el fin de semana?
                            </div>
                        </div>

                        {/* Posia Response 2 */}
                        <div className={styles.messageGroup}>
                            <span className={styles.messageLabel}>PoSia</span>
                            <div className={`${styles.messageBubble} ${styles.received}`}>
                                Basado en tu historial, activa un <strong>"Menú inteligente"</strong>: promociona el "Risotto de Setas" el viernes. Tiene el margen más alto y es tendencia en tu zona hoy.
                            </div>
                        </div>
                    </div>

                    {/* Chat Input */}
                    <div className={styles.chatInputArea}>
                        <span className={styles.placeholder}>Pregunta sobre ventas, personal o inventario...</span>
                        <div className={styles.sendButton}>
                            <Send size={16} />
                        </div>
                    </div>
                </div>

                {/* Status Update */}
                <div className={styles.updateStatus}>
                    <div className={styles.greenDot}></div>
                    Actualizado hace 5 min
                </div>

                {/* CTA Button */}
                <button className={styles.whatsappButton}>
                    Abrir demo en WhatsApp
                    <ArrowRight className={styles.ctaIcon} />
                </button>

                {/* Trust Signals */}
                <div className={styles.trustSignals}>
                    <div className={styles.trustItem}>
                        <MonitorSmartphone className={styles.checkIcon} />
                        Sin instalar nada
                    </div>
                    <div className={styles.trustItem}>
                        <Check className={styles.checkIcon} />
                        Sin cambiar POS
                    </div>
                    <div className={styles.trustItem}>
                        <FileSpreadsheet className={styles.checkIcon} />
                        Sin Excel
                    </div>
                    <div className={styles.trustItem}>
                        <MessageCircle className={styles.checkIcon} />
                        Directo en WhatsApp
                    </div>
                </div>
            </div>
        </section>
    );
}
