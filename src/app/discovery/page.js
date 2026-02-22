import GlassCard from "@/components/GlassCard";
import { Search, Globe, Youtube, Users, Lightbulb, ClipboardCheck, Database, FileText } from "lucide-react";
import Image from "next/image";

export default function Discovery() {
    return (
        <div className="space-y-16">
            <section className="flex flex-col md:flex-row items-center gap-12 text-left">
                <div className="flex-1 space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-purple-dark text-purple">Knowledge Discovery</h1>
                    <p className="text-gray-600 max-w-2xl">
                        The first step in KM: gathering information to understand the root causes of time management issues.
                        I explored multiple dimensions of productivity to build a holistic understanding.
                    </p>
                </div>
                <div className="flex-1 relative w-full h-[300px] md:h-[400px]">
                    <Image
                        src="/assets/discovery.png"
                        alt="Research and Discovery"
                        fill
                        className="object-contain"
                    />
                </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <GlassCard className="space-y-4">
                    <div className="flex items-center gap-3 text-purple font-bold text-xl">
                        <Search size={24} />
                        <h2>How I Gathered Information</h2>
                    </div>
                    <ul className="space-y-3 text-gray-700">
                        <DiscoveryItem icon={<Globe size={18} />} text="Online research articles & academic journals" />
                        <DiscoveryItem icon={<Youtube size={18} />} text="Educational videos on productivity and focus" />
                        <DiscoveryItem icon={<Users size={18} />} text="Discussion with classmates about their struggles" />
                        <DiscoveryItem icon={<Lightbulb size={18} />} text="Brainstorming sessions to identify personal issues" />
                    </ul>
                </GlassCard>

                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-purple-dark text-purple">Research Methodology</h2>
                    <div className="grid grid-cols-1 gap-4">
                        <MethodNode
                            icon={<Database className="text-purple" />}
                            title="Data Collection"
                            desc="Gathering qualitative and quantitative data from diverse sources."
                        />
                        <MethodNode
                            icon={<ClipboardCheck className="text-purple" />}
                            title="Analysis"
                            desc="Filtering information to find common patterns in student procrastination."
                        />
                        <MethodNode
                            icon={<FileText className="text-purple" />}
                            title="Synthesis"
                            desc="Combining insights to create actionable time management strategies."
                        />
                    </div>
                </section>
            </div>

            <GlassCard className="bg-purple/5 border-purple/20 text-center">
                <h2 className="text-2xl font-bold text-purple-dark text-purple mb-4">Core Discovery</h2>
                <p className="text-xl text-gray-800 leading-relaxed italic max-w-3xl mx-auto">
                    "Through this research, I understood that poor time management is often the primary cause of stress and low academic performance among students."
                </p>
            </GlassCard>
        </div>
    );
}

const DiscoveryItem = ({ icon, text }) => (
    <li className="flex items-start gap-3 p-3 bg-white/30 rounded-lg hover:bg-white/50 transition-colors">
        <span className="mt-1 text-purple">{icon}</span>
        <span>{text}</span>
    </li>
);

const MethodNode = ({ icon, title, desc }) => (
    <div className="flex gap-4 p-4 glass rounded-xl border-l-4 border-l-purple bg-white/40">
        <div className="shrink-0 mt-1">{icon}</div>
        <div>
            <h4 className="font-bold text-gray-800">{title}</h4>
            <p className="text-sm text-gray-600">{desc}</p>
        </div>
    </div>
);
