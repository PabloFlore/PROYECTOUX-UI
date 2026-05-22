import * as React from "react";
import { useState } from "react";
import { Check, FileText, GraduationCap, Send, Calendar, Upload, AlertCircle, FileCheck } from "lucide-react";

export function Admissions() {
    const [currentStep, setCurrentStep] = useState(0);
    const [isSubmitted, setIsSubmitted] = useState(false);

    // --- ESTADOS DE SIMULACIÓN ADICIONALES ---
    const [uploadedFile, setUploadedFile] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [examStatus, setExamStatus] = useState<"not_started" | "completed">("not_started");

    // Función para simular la subida de un archivo
    const handleSimulateUpload = () => {
        setIsUploading(true);
        setTimeout(() => {
            setIsUploading(false);
            setUploadedFile("Mi_Portafolio_Arte_2026.pdf");
        }, 1500); // Simula 1.5 segundos de carga
    };

    const steps = [
        {
            id: 0,
            title: "Portafolio",
            description: "Presenta 15-20 obras que representen tu mejor trabajo artístico. Incluye una variedad de técnicas y medios.",
            icon: FileText,
            requirements: [
                "15-20 obras originales",
                "Imágenes de alta calidad (mín. 300 dpi)",
                "Descripción de cada trabajo",
                "Formato PDF (máx. 20 MB)"
            ]
        },
        {
            id: 1,
            title: "Examen de Admisión",
            description: "Participa en nuestra evaluación creativa que incluye ejercicios prácticos y entrevista personal.",
            icon: GraduationCap,
            requirements: [
                "Ejercicio práctico de 3 horas",
                "Entrevista con el comité",
                "Presentación de concepto",
                "Análisis crítico de obra"
            ]
        },
        {
            id: 2,
            title: "Documentación",
            description: "Completa tu solicitud con los documentos académicos y personales requeridos.",
            icon: FileText,
            requirements: [
                "Formulario de aplicación completo",
                "Transcripciones académicas oficiales",
                "Carta de motivación",
                "Dos cartas de recomendación"
            ]
        },
        {
            id: 3,
            title: "Plazos",
            description: "Mantente al tanto de las fechas límite importantes para el ciclo de admisiones actual.",
            icon: Calendar,
            requirements: [
                "Fecha límite de registro: 1 de Octubre",
                "Entrega de portafolio: 15 de Octubre",
                "Periodo de exámenes: Noviembre",
                "Resultados finales: Diciembre"
            ]
        }
    ];

    const currentStepData = steps[currentStep];

    // --- VISTA DE ÉXITO (CIERRE DE FLUJO / SIMULACIÓN DE DATOS) ---
    if (isSubmitted) {
        return (
            <div className="min-h-[80vh] bg-background flex flex-col items-center justify-center p-6 text-center">
                <div className="max-w-md border border-border p-8 lg:p-12 bg-card">
                    <div className="w-16 h-16 bg-foreground text-background flex items-center justify-center mx-auto mb-6">
                        <Check className="w-8 h-8 font-light" />
                    </div>
                    <h2 className="text-3xl font-light mb-4 text-foreground tracking-tight">
                        Solicitud Recibida
                    </h2>
                    <div className="w-12 h-[1px] bg-muted-foreground mx-auto mb-6" />
                    <p className="text-muted-foreground leading-relaxed mb-8 text-sm">
                        Tus datos de registro, portafolio subido ({uploadedFile || "Ninguno"}) y estatus de examen han sido simulados y procesados correctamente en el Frontend. El flujo "end-to-end" se ha completado con éxito.
                    </p>
                    <button
                        onClick={() => {
                            setIsSubmitted(false);
                            setCurrentStep(0);
                            setUploadedFile(null);
                            setExamStatus("not_started");
                        }}
                        className="w-full px-6 py-3 border border-foreground text-foreground hover:bg-muted transition-colors text-sm tracking-wide"
                    >
                        Reiniciar Proceso
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
                <div className="max-w-3xl">
                    <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 tracking-tight text-foreground">
                        Admissions
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed">
                        Únete a nuestra comunidad de artistas y diseñadores. Conoce el proceso de selección por pasos para el ciclo académico actual.
                    </p>
                </div>
            </section>

            {/* Steps Content Section */}
            <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24 lg:pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    {/* Left Side: Steps Indicator Timeline */}
                    <div className="lg:col-span-4 space-y-4">
                        {steps.map((step, index) => {
                            const StepIcon = step.icon;
                            const isActive = currentStep === index;
                            const isPast = currentStep > index;

                            return (
                                <button
                                    key={step.id}
                                    onClick={() => setCurrentStep(index)}
                                    className={`w-full flex items-center gap-4 p-4 border text-left transition-all duration-200 ${isActive
                                            ? "bg-card border-foreground"
                                            : "bg-background border-border hover:border-muted-foreground"
                                        }`}
                                >
                                    <div
                                        className={`w-10 h-10 flex items-shrink-0 items-center justify-center transition-colors ${isActive || isPast
                                                ? "bg-foreground text-background"
                                                : "bg-muted text-muted-foreground"
                                            }`}
                                    >
                                        {isPast ? <Check className="w-5 h-5" /> : <StepIcon className="w-5 h-5" />}
                                    </div>
                                    <div>
                                        <span className="text-xs text-muted-foreground block uppercase tracking-wider">
                                            Paso 0{index + 1}
                                        </span>
                                        <span className={`font-medium ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                                            {step.title}
                                        </span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Right Side: Step Active Details Card */}
                    <div className="lg:col-span-8 border border-border bg-card p-8 lg:p-12">
                        <div className="mb-8">
                            <h2 className="text-3xl font-light mb-4 text-foreground tracking-tight">
                                {currentStepData.title}
                            </h2>
                            <p className="text-muted-foreground leading-relaxed text-lg">
                                {currentStepData.description}
                            </p>
                        </div>

                        {/* --- INYECCIÓN INTERACTIVA DE SIMULACIÓN POR PASO --- */}
                        <div className="border-t border-border pt-8 mb-8">
                            {/* SIMULACIÓN PASO 1: SUBIR PORTAFOLIO */}
                            {currentStep === 0 && (
                                <div className="mb-8 p-6 border border-dashed border-border bg-background flex flex-col items-center justify-center text-center">
                                    {uploadedFile ? (
                                        <div className="flex flex-col items-center gap-2">
                                            <FileCheck className="w-8 h-8 text-foreground" />
                                            <p className="text-sm font-medium text-foreground">{uploadedFile}</p>
                                            <span className="text-xs text-muted-foreground">Archivo cargado exitosamente (Simulado)</span>
                                            <button
                                                onClick={() => setUploadedFile(null)}
                                                className="mt-2 text-xs underline text-muted-foreground hover:text-foreground"
                                            >
                                                Eliminar y cambiar
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center gap-3">
                                            <Upload className="w-8 h-8 text-muted-foreground" />
                                            <p className="text-sm text-muted-foreground">Selecciona o arrastra tu portafolio en PDF</p>
                                            <button
                                                onClick={handleSimulateUpload}
                                                disabled={isUploading}
                                                className="px-4 py-2 border border-foreground text-xs uppercase tracking-wider bg-foreground text-background hover:opacity-90 transition-opacity disabled:opacity-50"
                                            >
                                                {isUploading ? "Cargando..." : "Simular Carga de Archivo"}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* SIMULACIÓN PASO 2: PRESENTAR EXAMEN */}
                            {currentStep === 1 && (
                                <div className="mb-8 p-6 border border-border bg-background flex flex-col sm:flex-row items-center justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <AlertCircle className="w-5 h-5 text-muted-foreground" />
                                        <div className="text-left">
                                            <p className="text-sm font-medium text-foreground">Evaluación de Habilidades Creativas</p>
                                            <p className="text-xs text-muted-foreground">
                                                Estatus: {examStatus === "completed" ? "✅ Presentado con éxito" : "⏳ Pendiente por realizar"}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setExamStatus(examStatus === "completed" ? "not_started" : "completed")}
                                        className={`px-5 py-2 text-xs uppercase tracking-wider transition-colors ${examStatus === "completed"
                                                ? "border border-border text-muted-foreground hover:text-foreground"
                                                : "bg-foreground text-background hover:opacity-95"
                                            }`}
                                    >
                                        {examStatus === "completed" ? "Reiniciar Examen" : "Presentar Examen"}
                                    </button>
                                </div>
                            )}

                            <h3 className="text-sm font-medium uppercase tracking-wider text-foreground mb-6">
                                Requisitos obligatorios
                            </h3>
                            <ul className="space-y-4">
                                {currentStepData.requirements.map((req, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <div className="w-6 h-6 border border-foreground flex items-center justify-center flex-shrink-0 mt-0.5 bg-background">
                                            <div className="w-2 h-2 bg-foreground" />
                                        </div>
                                        <span className="text-muted-foreground leading-relaxed">{req}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Navigation Buttons */}
                        <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
                            <button
                                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                                disabled={currentStep === 0}
                                className="px-8 py-3 border border-foreground text-foreground hover:bg-muted transition-colors disabled:opacity-30 disabled:cursor-not-allowed text-sm"
                            >
                                Anterior
                            </button>
                            <button
                                onClick={() => {
                                    if (currentStep === steps.length - 1) {
                                        setIsSubmitted(true);
                                    } else {
                                        setCurrentStep(Math.min(steps.length - 1, currentStep + 1));
                                    }
                                }}
                                className="px-8 py-3 bg-foreground text-background hover:opacity-80 transition-opacity text-sm"
                            >
                                {currentStep === steps.length - 1 ? "Enviar Solicitud" : "Siguiente"}
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}