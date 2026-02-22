import GlassCard from "@/components/GlassCard";
import { CheckCircle2, Layout, Clock, Trash2, Sun, Sunset, Moon, Sparkles, TrendingUp } from "lucide-react";
import Image from "next/image";

export default function Application() {
    return (
        <div className="space-y-16">
            <section className="flex flex-col md:flex-row-reverse items-center gap-12 text-left">
                <div className="flex-1 space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-purple-dark text-purple">Knowledge Application</h1>
                    <p className="text-gray-600 max-w-2xl">
                        The final step: putting research into action through design, content, and practical study tools.
                        KM application is where theory meets reality.
                    </p>
                </div>
                <div className="flex-1 relative w-full h-[300px] md:h-[400px]">
                    <Image
                        src="/assets/application.png"
                        alt="Applying Success"
                        fill
                        className="object-contain"
                    />
                </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <GlassCard className="space-y-4">
                        <h2 className="text-2xl font-bold text-purple truncate text-purple">Action Implementation</h2>
                        <div className="space-y-3">
                            <AppAction text="Designed a simple and clean glassmorphism layout" />
                            <AppAction text="Integrated practical study tips based on research" />
                            <AppAction text="Created a sample daily schedule for students" />
                            <AppAction text="Removed unnecessary content based on peer feedback" />
                        </div>
                    </GlassCard>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-purple-dark text-purple">Transformation Story</h2>
                        <GlassCard className="bg-purple/5 border-purple/10">
                            <div className="flex gap-4">
                                <Sparkles className="text-purple shrink-0" size={32} />
                                <div className="space-y-2">
                                    <h3 className="font-bold text-gray-800">From Chaos to Clarity</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        Before applying these KM processes, my schedule was scattered. By capturing my tasks in Google Calendar
                                        and sharing ideas with my peers, I found a routine that allowed me to finish my assignments 2 days
                                        before the deadline, leaving my weekends completely free for hobbies.
                                    </p>
                                </div>
                            </div>
                        </GlassCard>
                    </section>
                </div>

                <GlassCard className="bg-white/50">
                    <h2 className="text-2xl font-bold text-purple-dark text-purple mb-6 flex items-center gap-2">
                        <Clock size={24} />
                        Sample Daily Schedule
                    </h2>
                    <div className="space-y-8 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-purple/20">
                        <ScheduleSection
                            time="Morning"
                            icon={<Sun className="text-orange-400" />}
                            items={["1 hour revision", "30 minutes exercise"]}
                        />
                        <ScheduleSection
                            time="Afternoon"
                            icon={<Sunset className="text-purple-light" />}
                            items={["Attend classes", "Complete assignments"]}
                        />
                        <ScheduleSection
                            time="Night"
                            icon={<Moon className="text-purple-dark" />}
                            items={["Review lessons", "Plan for the next day"]}
                        />
                    </div>
                </GlassCard>
            </div>

            <GlassCard className="!bg-purple text-white text-center p-12 overflow-hidden relative shadow-2xl mb-12">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <TrendingUp size={200} />
                </div>
                <h2 className="text-3xl font-bold mb-4 relative z-10">Start Your Application Today</h2>
                <p className="max-w-xl mx-auto opacity-90 relative z-10">
                    Knowledge is only powerful when applied. Take these tools, capture your own routine,
                    and start managing your time properly!
                </p>
            </GlassCard>
        </div>
    );
}

const AppAction = ({ text }) => (
    <div className="flex items-center gap-3 p-3 bg-white/40 rounded-lg border border-white/40">
        <CheckCircle2 className="text-purple shrink-0" size={20} />
        <span className="text-gray-700 text-sm font-medium">{text}</span>
    </div>
);

const ScheduleSection = ({ time, icon, items }) => (
    <div className="relative pl-12">
        <div className="absolute left-1 top-1 w-6 h-6 bg-white border-2 border-purple rounded-full flex items-center justify-center z-10">
            <div className="w-2 h-2 bg-purple rounded-full" />
        </div>
        <div className="flex items-center gap-2 mb-2">
            {icon}
            <h3 className="font-bold text-purple-dark uppercase tracking-wider text-xs">{time}</h3>
        </div>
        <ul className="space-y-1">
            {items.map((item, idx) => (
                <li key={idx} className="text-gray-600 text-sm">• {item}</li>
            ))}
        </ul>
    </div>
);
