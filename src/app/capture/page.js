import GlassCard from "@/components/GlassCard";
import { LayoutGrid, ListTodo, Calendar, Tool, AlertCircle, TrendingUp, Smartphone, Laptop, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function Capture() {
    return (
        <div className="space-y-16">
            <section className="flex flex-col md:flex-row-reverse items-center gap-12 text-left">
                <div className="flex-1 space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-purple-dark text-purple">Knowledge Capture</h1>
                    <p className="text-gray-600 max-w-2xl">
                        The second step: structuring gathered information into actionable categories and tools.
                        I organized my findings into a system that makes time management intuitive and easy to track.
                    </p>
                </div>
                <div className="flex-1 relative w-full h-[300px] md:h-[400px]">
                    <Image
                        src="/assets/capture.png"
                        alt="Structuring Knowledge"
                        fill
                        className="object-contain"
                    />
                </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <GlassCard className="lg:col-span-2 space-y-6">
                    <h2 className="text-2xl font-bold text-purple flex items-center gap-2 text-purple">
                        <LayoutGrid size={24} />
                        Structural Organization
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <CaptureSection
                            title="Causes of Poor Management"
                            icon={<AlertCircle className="text-red-500" />}
                            items={["Procrastination", "Lack of clear goals", "Oversleeping", "Social media distractions"]}
                        />
                        <CaptureSection
                            title="Importance of Planning"
                            icon={<TrendingUp className="text-green-500" />}
                            items={["Reduces anxiety", "Increases productivity", "Ensures deadlines are met", "Self-discipline"]}
                        />
                    </div>
                </GlassCard>

                <div className="space-y-6">
                    <GlassCard className="bg-purple/10 border-purple/40">
                        <h3 className="text-xl font-bold flex items-center gap-2 text-purple-dark text-purple">
                            <Calendar size={20} />
                            Useful Tools
                        </h3>
                        <ul className="mt-4 space-y-2 text-gray-800 font-medium">
                            <li>• Google Calendar</li>
                            <li>• Notion / Trello</li>
                            <li>• Simple To-do list</li>
                            <li>• Pomodoro Timers</li>
                        </ul>
                    </GlassCard>

                    <GlassCard className="border-purple/30 bg-purple/5">
                        <h3 className="font-bold text-purple-dark text-purple flex items-center gap-2">
                            <ListTodo size={20} />
                            Quick Tip
                        </h3>
                        <p className="mt-2 text-sm text-gray-700">
                            Categorize your content into sections and use images or bullet points to make it clear and easy to understand.
                        </p>
                    </GlassCard>
                </div>
            </div>

            <section className="space-y-8">
                <h2 className="text-3xl font-bold text-purple-dark text-purple text-center">Tool Spotlight: Google Calendar</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <GlassCard className="space-y-4 bg-white/40">
                        <h3 className="text-xl font-bold text-gray-800">Why I recommend it?</h3>
                        <ul className="space-y-3">
                            <SpotlightItem text="Cloud sync across all your student devices." />
                            <SpotlightItem text="Visual time-blocking for exams and classes." />
                            <SpotlightItem text="Notification alerts before your tasks begin." />
                            <SpotlightItem text="Free and accessible for everyone." />
                        </ul>
                    </GlassCard>
                    <div className="flex justify-center gap-6">
                        <ToolIcon icon={<Smartphone size={48} />} label="Mobile" />
                        <ToolIcon icon={<Laptop size={48} />} label="Desktop" />
                    </div>
                </div>
            </section>
        </div>
    );
}

const CaptureSection = ({ title, icon, items }) => (
    <div className="p-4 bg-white/40 rounded-xl border border-white/60">
        <div className="flex items-center gap-2 mb-3">
            {icon}
            <h3 className="font-bold text-gray-800">{title}</h3>
        </div>
        <ul className="space-y-2">
            {items.map((item, idx) => (
                <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple rounded-full" />
                    {item}
                </li>
            ))}
        </ul>
    </div>
);

const SpotlightItem = ({ text }) => (
    <li className="flex items-center gap-3 text-gray-700">
        <CheckCircle2 className="text-green-500 shrink-0" size={20} />
        <span className="text-sm font-medium">{text}</span>
    </li>
);

const ToolIcon = ({ icon, label }) => (
    <div className="flex flex-col items-center gap-2 p-6 glass rounded-2xl bg-white/50 text-purple border-purple/20">
        {icon}
        <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{label}</span>
    </div>
);
