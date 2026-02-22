import GlassCard from "@/components/GlassCard";
import { Users, MessageSquare, ThumbsUp, Users2, Quote, Star } from "lucide-react";
import Image from "next/image";

export default function Sharing() {
    return (
        <div className="space-y-16">
            <section className="flex flex-col md:flex-row items-center gap-12 text-left">
                <div className="flex-1 space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-purple-dark text-purple">Knowledge Sharing</h1>
                    <p className="text-gray-600 max-w-2xl">
                        The third step: collaborating with others to refine ideas and improve the quality of our knowledge.
                        Feedback from peers and mentors was crucial in shaping this website.
                    </p>
                </div>
                <div className="flex-1 relative w-full h-[300px] md:h-[400px]">
                    <Image
                        src="/assets/sharing.png"
                        alt="Collaboration and Sharing"
                        fill
                        className="object-contain"
                    />
                </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <GlassCard className="space-y-6">
                    <h2 className="text-2xl font-bold text-purple flex items-center gap-2 text-purple">
                        <Users2 size={24} />
                        Collaboration Flow
                    </h2>
                    <div className="space-y-4">
                        <ShareStep
                            icon={<MessageSquare className="text-blue-500" />}
                            title="Discussion with Friends"
                            desc="Sharing initial time-management ideas with peers to see what resonates."
                        />
                        <ShareStep
                            icon={<ThumbsUp className="text-green-500" />}
                            title="Lecturer Feedback"
                            desc="Consulting with academic mentors for professional input on project structure."
                        />
                        <ShareStep
                            icon={<Users className="text-purple" />}
                            title="Group Meetings"
                            desc="Collective brainstorming sessions to exchange productivity hacks."
                        />
                    </div>
                </GlassCard>

                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-purple-dark text-purple">Testimonials</h2>
                    <div className="grid grid-cols-1 gap-4">
                        <TestimonialCard
                            name="Sarah J."
                            role="Fellow Student"
                            content="The layout is really clean! Adding the daily schedule actually helped me reorganize my morning revision."
                        />
                        <TestimonialCard
                            name="Dr. Aris"
                            role="Project Lecturer"
                            content="Great application of KM processes. The flow from discovery to application is logically sound and well-presented."
                        />
                    </div>
                </section>
            </div>

            <GlassCard className="bg-white/40 border-l-4 border-l-purple p-8 text-center">
                <Quote className="text-purple/20 absolute -top-4 -left-4" size={80} />
                <h3 className="text-xl font-bold text-purple-dark italic mb-2 relative z-10">
                    "This project wasn't built in isolation. Peer feedback drove the most meaningful improvements."
                </h3>
                <div className="flex justify-center gap-1 mt-4">
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} className="text-purple fill-purple" />)}
                </div>
            </GlassCard>
        </div>
    );
}

const ShareStep = ({ icon, title, desc }) => (
    <div className="flex gap-4 p-4 bg-white/30 rounded-xl hover:bg-white/50 transition-all border border-transparent hover:border-white/60">
        <div className="shrink-0 mt-1">{icon}</div>
        <div>
            <h4 className="font-bold text-gray-800">{title}</h4>
            <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
        </div>
    </div>
);

const TestimonialCard = ({ name, role, content }) => (
    <div className="p-4 glass rounded-xl bg-white/50 border border-purple/10 space-y-2">
        <p className="text-gray-700 italic text-sm">"{content}"</p>
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple/20 rounded-full flex items-center justify-center text-purple text-xs font-bold">
                {name[0]}
            </div>
            <div>
                <h5 className="font-bold text-gray-800 text-xs">{name}</h5>
                <p className="text-[10px] text-gray-500">{role}</p>
            </div>
        </div>
    </div>
);
