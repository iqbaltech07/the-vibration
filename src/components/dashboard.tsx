'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, ArrowRight, Loader2, RefreshCcw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const Dashboard = () => {
    const [birthDate, setBirthDate] = useState('');
    const [result, setResult] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleAnalyze = async () => {
        if (!birthDate) return;

        setLoading(true);
        setError('');
        setResult(null);

        try {
            const response = await fetch('/api/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ birthDate }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to analyze');
            }

            setResult(data.result);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setResult(null);
        setBirthDate('');
        setError('');
    };

    return (
        <div className="w-full max-w-2xl mx-auto p-4">
            <AnimatePresence mode="wait">
                {!result ? (
                    <motion.div
                        key="input-section"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="glass-card rounded-2xl p-8 md:p-12 text-center space-y-8 relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-violet-500 via-fuchsia-500 to-violet-500 animate-gradient-x" />

                        <div className="space-y-4">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-violet-500/20 text-violet-300 mb-4 animate-pulse">
                                <Sparkles size={32} />
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-linear-to-r from-white via-violet-200 to-white tracking-tight">
                                Cosmic Resonance
                            </h1>
                            <p className="text-zinc-400 text-lg">
                                Discover the hidden frequency of your soul. Enter your birth date below.
                            </p>
                        </div>

                        <div className="max-w-md mx-auto space-y-6">
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-violet-400 transition-colors">
                                    <Calendar size={20} />
                                </div>
                                <input
                                    type="date"
                                    value={birthDate}
                                    onChange={(e) => setBirthDate(e.target.value)}
                                    className="w-full bg-zinc-900/50 border border-zinc-800 text-white rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all placeholder:text-zinc-600 appearance-none"
                                />
                            </div>

                            <button
                                onClick={handleAnalyze}
                                disabled={!birthDate || loading}
                                className="w-full bg-linear-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-medium py-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-violet-500/20 hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98]"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" />
                                        Aligning Stars...
                                    </>
                                ) : (
                                    <>
                                        Reveal My Vibration
                                        <ArrowRight size={20} />
                                    </>
                                )}
                            </button>

                            {error && (
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-red-400 text-sm"
                                >
                                    {error}
                                </motion.p>
                            )}
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="result-section"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card rounded-2xl p-8 md:p-12 relative overflow-hidden"
                    >
                        <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-violet-500 to-transparent opacity-50" />

                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h2 className="text-3xl font-bold text-white mb-2">Soul Frequency</h2>
                                <p className="text-violet-300 flex items-center gap-2">
                                    <Calendar size={16} />
                                    Born {new Date(birthDate).toLocaleDateString(undefined, { dateStyle: 'long' })}
                                </p>
                            </div>
                            <button
                                onClick={handleReset}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-white"
                                title="Analyze another date"
                            >
                                <RefreshCcw size={20} />
                            </button>
                        </div>

                        <div className="prose prose-invert prose-violet max-w-none text-zinc-300">
                            <ReactMarkdown
                                components={{
                                    h1: (props: any) => <h3 className="text-xl font-semibold text-white mt-6 mb-3" {...props} />,
                                    h2: (props: any) => <h3 className="text-xl font-semibold text-white mt-6 mb-3" {...props} />,
                                    h3: (props: any) => <h4 className="text-lg font-medium text-violet-200 mt-4 mb-2" {...props} />,
                                    strong: (props: any) => <span className="text-violet-300 font-semibold" {...props} />,
                                    ul: (props: any) => <ul className="list-disc list-inside space-y-2 my-4" {...props} />,
                                    li: (props: any) => <li className="text-zinc-300" {...props} />,
                                    p: (props: any) => <p className="leading-relaxed mb-4" {...props} />,
                                }}
                            >
                                {result}
                            </ReactMarkdown>
                        </div>

                        <div className="mt-8 pt-8 border-t border-white/10 text-center">
                            <p className="text-zinc-500 text-sm italic">
                                Resonate with your truth.
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Dashboard;