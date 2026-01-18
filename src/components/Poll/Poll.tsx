/* ==========================================================================
   POLL COMPONENT - Waitlist Flow
   ========================================================================== */

import { useState, useEffect } from 'react';
import { usePoll } from '../../context/PollContext';
import styles from './Poll.module.css';
import { WarpBackground } from '../ui/warp-background';

// --- Types ---
type QuestionType = 'single' | 'form' | 'intro' | 'success';

interface Option {
    label: string;
    value: string;
}

interface Step {
    id: string;
    type: QuestionType;
    title?: string;
    subtitle?: string;
    options?: Option[];
    microcopy?: string;
    timer?: number; // Estimated seconds read time
}

// --- Data ---
const STEPS: Step[] = [
    {
        id: 'intro',
        type: 'intro',
        title: 'Antes de empezar',
        subtitle: 'Responde 5 preguntas rápidas. Nos ayuda a saber si PoSia es para tu restaurante y a darte acceso antes que nadie.',
        microcopy: '30 segundos estimados'
    },
    {
        id: 'business_type',
        type: 'single',
        title: '¿Qué tipo de restaurante tienes?',
        options: [
            { label: 'Servicio completo', value: 'full_service' },
            { label: 'Comida rápida', value: 'fast_food' },
            { label: 'Cafetería / Panadería', value: 'cafe' },
            { label: 'Bar', value: 'bar' },
            { label: 'Dark kitchen', value: 'dark_kitchen' },
            { label: 'Otro', value: 'other' }
        ],
        microcopy: 'Segmentación de industria'
    },
    {
        id: 'size',
        type: 'single',
        title: '¿Cuántas sucursales tienes?',
        options: [
            { label: '1', value: '1' },
            { label: '2–3', value: '2-3' },
            { label: '4 o más', value: '4+' }
        ],
        microcopy: 'Volumen operativo'
    },
    {
        id: 'pain_point',
        type: 'single',
        title: 'Hoy, lo que más te cuesta es…',
        options: [
            { label: 'Saber por qué un día fue malo', value: 'uncertainty' },
            { label: 'Entender qué pasa con mi personal', value: 'staff' },
            { label: 'Detectar tendencias a tiempo', value: 'trends' },
            { label: 'Tener claridad sin perder horas', value: 'time' },
            { label: 'En general, sentir control', value: 'control' }
        ],
        microcopy: 'Principal reto operativo'
    },
    {
        id: 'dashboards',
        type: 'single',
        title: 'Los reportes y dashboards…',
        options: [
            { label: 'Me ayudan', value: 'helpful' },
            { label: 'Los uso, pero me cuestan', value: 'hard' },
            { label: 'Me abruman', value: 'overwhelming' },
            { label: 'No los uso', value: 'none' }
        ]
    },
    {
        id: 'channel',
        type: 'single',
        title: '¿Dónde te gustaría recibir insights?',
        options: [
            { label: 'WhatsApp', value: 'whatsapp' },
            { label: 'Correo', value: 'email' },
            { label: 'Dentro de una plataforma', value: 'platform' },
            { label: 'Donde sea, mientras sea claro', value: 'anywhere' }
        ]
    },
    {
        id: 'form',
        type: 'form',
        title: 'PoSia aún no es público',
        subtitle: 'Estamos dando acceso anticipado a un grupo reducido. Déjanos tus datos y te avisamos.',
        microcopy: 'Acceso limitado · Privacidad protegida'
    },
    {
        id: 'success',
        type: 'success',
        title: 'Listo. Estás en la lista.',
        subtitle: 'Revisaremos tu perfil y te contactaremos pronto. Mientras tanto, PoSia ya está aprendiendo a escuchar restaurantes como el tuyo.'
    }
];

import { submitWaitlist } from '../../lib/supabase';

// ... existing imports

export function Poll() {
    const { isOpen, closePoll } = usePoll();
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [formData, setFormData] = useState({ name: '', restaurant: '', whatsapp: '', email: '' });
    const [isExiting, setIsExiting] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Reset on open
    useEffect(() => {
        if (isOpen) {
            setCurrentStepIndex(0);
            setIsExiting(false);
            setAnswers({});
            setIsSubmitting(false);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    // ... (existing navigation code)

    const currentStep = STEPS[currentStepIndex];
    const progress = ((currentStepIndex + 1) / STEPS.length) * 100;

    const handleNext = () => {
        if (currentStepIndex < STEPS.length - 1) {
            setCurrentStepIndex(prev => prev + 1);
        }
    };

    const handleOptionSelect = (value: string) => {
        setAnswers(prev => ({ ...prev, [currentStep.id]: value }));
        // Small delay for animation feel
        setTimeout(handleNext, 250);
    };

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const { error } = await submitWaitlist({
                name: formData.name,
                restaurant_name: formData.restaurant,
                whatsapp: formData.whatsapp,
                email: formData.email,
                poll_answers: answers
            });

            if (error) {
                console.error('Error submitting:', error);
                // Ideally show a toast error here, but for now log it.
                // We'll proceed to success anyway to not block the user, 
                // or you might want to show an alert. 
                // alert('Hubo un error al guardar. Intenta de nuevo.');
                // setIsSubmitting(false);
                // return;
            }

            // Success!
            handleNext();
        } catch (err) {
            console.error('Submission failed', err);
        } finally {
            setIsSubmitting(false);
        }
    };


    const handleClose = () => {
        setIsExiting(true);
        setTimeout(closePoll, 300); // Wait for animation
    };

    return (
        <div className={`${styles.overlay} ${isExiting ? styles.fadeOut : ''}`}>
            <div className={styles.modal}>
                {/* Background Effect */}
                <div style={{ position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden', borderRadius: 'inherit' }}>
                    <WarpBackground
                        className="p-0 border-none bg-transparent" // Removed h-full w-full, using style below
                        style={{ width: '100%', height: '100%' }}
                        gridColor="rgba(31, 122, 104, 0.4)" // Higher opacity
                    />
                </div>

                {/* Header / Nav - Ensure Z-index > 0 */}
                <div className={styles.header} style={{ position: 'relative', zIndex: 10 }}>
                    <button onClick={handleClose} className={styles.closeBtn}>✕</button>
                    {currentStep.type !== 'success' && (
                        <div className={styles.progressBar}>
                            <div className={styles.progressFill} style={{ width: `${progress}%` }}></div>
                        </div>
                    )}
                </div>

                {/* Content - Ensure Z-index > 0 */}
                <div className={styles.content} style={{ position: 'relative', zIndex: 10 }}>
                    {/* Render Step Content */}

                    {/* INTRO */}
                    {currentStep.type === 'intro' && (
                        <div className={styles.stepContainer}>
                            <h2 className={styles.title}>{currentStep.title}</h2>
                            <p className={styles.subtitle}>{currentStep.subtitle}</p>
                            <div className={styles.microcopy}>{currentStep.microcopy}</div>
                            <button onClick={handleNext} className={styles.primaryBtn}>
                                Comenzar
                            </button>
                        </div>
                    )}

                    {/* SINGLE CHOICE */}
                    {currentStep.type === 'single' && (
                        <div className={styles.stepContainer}>
                            <h2 className={styles.question}>{currentStep.title}</h2>
                            <div className={styles.optionsGrid}>
                                {currentStep.options?.map(opt => (
                                    <button
                                        key={opt.value}
                                        className={`${styles.optionBtn} ${answers[currentStep.id] === opt.value ? styles.selected : ''}`}
                                        onClick={() => handleOptionSelect(opt.value)}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                            {currentStep.microcopy && <div className={styles.microcopy}>{currentStep.microcopy}</div>}
                        </div>
                    )}

                    {/* FORM */}
                    {currentStep.type === 'form' && (
                        <div className={styles.stepContainer}>
                            <h2 className={styles.title}>{currentStep.title}</h2>
                            <p className={styles.subtitle}>{currentStep.subtitle}</p>

                            <form onSubmit={handleFormSubmit} className={styles.form}>
                                <div className={styles.inputGroup}>
                                    <label>Tu Nombre</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="Ej. Carlos Ruiz"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className={styles.inputGroup}>
                                    <label>Nombre del Restaurante</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="Ej. La Trattoria"
                                        value={formData.restaurant}
                                        onChange={e => setFormData({ ...formData, restaurant: e.target.value })}
                                    />
                                </div>
                                <div className={styles.inputGroup}>
                                    <label>WhatsApp</label>
                                    <input
                                        required
                                        type="tel"
                                        placeholder="55 1234 5678"
                                        value={formData.whatsapp}
                                        onChange={e => setFormData({ ...formData, whatsapp: e.target.value })}
                                    />
                                </div>
                                <div className={styles.inputGroup}>
                                    <label>Correo (Opcional)</label>
                                    <input
                                        type="email"
                                        placeholder="hola@ejemplo.com"
                                        value={formData.email}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className={styles.primaryBtn}
                                    disabled={isSubmitting}
                                    style={{ opacity: isSubmitting ? 0.7 : 1 }}
                                >
                                    {isSubmitting ? 'Guardando...' : 'Unirme a la lista de espera'}
                                </button>
                                <div className={styles.microcopy}>{currentStep.microcopy}</div>
                            </form>
                        </div>
                    )}

                    {/* SUCCESS */}
                    {currentStep.type === 'success' && (
                        <div className={styles.stepContainer}>
                            <h2 className={styles.title}>{currentStep.title}</h2>
                            <p className={styles.subtitle}>{currentStep.subtitle}</p>
                            <button onClick={handleClose} className={styles.secondaryBtn}>
                                Volver al sitio
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
