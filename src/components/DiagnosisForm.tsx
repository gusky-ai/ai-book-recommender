'use client';

import { useState } from 'react';
import { ChevronRight, ChevronLeft, Send } from 'lucide-react';
import styles from './DiagnosisForm.module.css';

interface DiagnosisFormProps {
    onComplete: (data: any) => void;
}

export default function DiagnosisForm({ onComplete }: DiagnosisFormProps) {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        personality: '',
        values: '',
        readingHistory: '',
        worries: ''
    });

    const handleNext = () => setStep(s => s + 1);
    const handleBack = () => setStep(s => s - 1);

    const handleSubmit = () => {
        onComplete(formData);
    };

    return (
        <div className={styles.container}>
            <div className={`glass-panel ${styles.panel}`}>
                {/* Progress Bar */}
                <div className={styles.progressBar}>
                    <div
                        className={styles.progressFill}
                        style={{ width: `${(step / 3) * 100}%` }}
                    />
                </div>

                <div className={styles.content}>
                    {step === 1 && (
                        <div className={styles.step}>
                            <h2 className={`text-gradient ${styles.title}`}>あなたの性格について</h2>
                            <p className={styles.description}>自分をどのような人間だと思いますか？</p>
                            <textarea
                                className={styles.textarea}
                                placeholder="例：好奇心旺盛だけど、少し飽きっぽいところがあります..."
                                value={formData.personality}
                                onChange={(e) => setFormData({ ...formData, personality: e.target.value })}
                            />
                        </div>
                    )}

                    {step === 2 && (
                        <div className={styles.step}>
                            <h2 className={`text-gradient ${styles.title}`}>読書遍歴</h2>
                            <p className={styles.description}>今まで読んだ中で印象に残っている本は？</p>
                            <textarea
                                className={styles.textarea}
                                placeholder="例：『星の王子さま』。大人になって読み返して感動しました。"
                                value={formData.readingHistory}
                                onChange={(e) => setFormData({ ...formData, readingHistory: e.target.value })}
                            />
                        </div>
                    )}

                    {step === 3 && (
                        <div className={styles.step}>
                            <h2 className={`text-gradient ${styles.title}`}>今の悩み</h2>
                            <p className={styles.description}>今、心にかかっていることはありますか？</p>
                            <textarea
                                className={styles.textarea}
                                placeholder="例：将来のキャリアについて漠然とした不安があります..."
                                value={formData.worries}
                                onChange={(e) => setFormData({ ...formData, worries: e.target.value })}
                            />
                        </div>
                    )}

                    <div className={styles.controls}>
                        {step > 1 ? (
                            <button
                                onClick={handleBack}
                                className={styles.backButton}
                            >
                                <ChevronLeft className={styles.icon} />
                                戻る
                            </button>
                        ) : <div />}

                        {step < 3 ? (
                            <button
                                onClick={handleNext}
                                className={`btn-primary ${styles.nextButton}`}
                            >
                                次へ
                                <ChevronRight className={styles.icon} />
                            </button>
                        ) : (
                            <button
                                onClick={handleSubmit}
                                className={`btn-primary ${styles.nextButton}`}
                            >
                                診断する
                                <Send className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
