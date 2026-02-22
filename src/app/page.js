import GlassCard from "@/components/GlassCard";
import { Clock, Book, Target, Zap, GraduationCap, Brain, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center gap-16 text-center">
      <section className="flex flex-col lg:flex-row items-center justify-between gap-12 w-full text-left">
        <div className="flex-1 space-y-6">
          <div className="inline-flex flex-col items-start px-4 py-2 bg-purple/10 border border-purple/20 rounded-xl mb-6 backdrop-blur-sm animate-fade-in">
            <span className="text-xs font-semibold text-purple uppercase tracking-wider">Created By</span>
            <span className="text-sm font-medium text-purple-dark">Md. Mohsin • ID: 252925986</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-purple-dark purple-glow animate-fade-in">
            Manage Your Time, <br />
            <span className="text-purple">Master Your Life</span>
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl leading-relaxed">
            Unlock your potential as a student through the power of
            <span className="font-semibold text-purple"> Knowledge Management (KM)</span>.
            Stop wasting time and start achieving your goals effectively.
          </p>
          <div className="flex gap-4">
            <Link href="/discovery" className="bg-purple hover:bg-purple-dark text-white px-8 py-3 rounded-full font-semibold transition-all shadow-lg hover:shadow-purple/30 text-lg">
              Get Started
            </Link>
          </div>
        </div>
        <div className="flex-1 relative w-full h-[400px] lg:h-[500px]">
          <div className="absolute inset-0 bg-purple/20 blur-[100px] rounded-full"></div>
          <Image
            src="/assets/hero.png"
            alt="Time Management Abstract"
            fill
            className="object-contain animate-fade-in"
            priority
          />
        </div>
      </section>

      <section className="w-full space-y-8">
        <h2 className="text-4xl font-bold text-purple-dark">Key Benefits of KM</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <BenefitCard
            icon={<GraduationCap size={40} />}
            title="Better Grades"
            desc="Systematic planning ensures you never miss a deadline and have ample time for revision."
          />
          <BenefitCard
            icon={<Brain size={40} />}
            title="Reduced Stress"
            desc="By capturing and organizing tasks, you eliminate the mental load of trying to remember everything."
          />
          <BenefitCard
            icon={<ShieldCheck size={40} />}
            title="Increased Focus"
            desc="A clear schedule allows you to enter 'Deep Work' states more easily and stay productive."
          />
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        <QuickLink
          href="/discovery"
          icon={<SearchIcon />}
          title="Discovery"
          desc="How I gathered time-management wisdom"
        />
        <QuickLink
          href="/capture"
          icon={<CaptureIcon />}
          title="Capture"
          desc="Organizing and structuring knowledge"
        />
        <QuickLink
          href="/sharing"
          icon={<ShareIcon />}
          title="Sharing"
          desc="Collaborating and getting feedback"
        />
        <QuickLink
          href="/application"
          icon={<ApplyIcon />}
          title="Application"
          desc="Putting KM into daily practice"
        />
      </div>
    </div>
  );
}

const BenefitCard = ({ icon, title, desc }) => (
  <GlassCard className="flex flex-col items-center gap-4 hover:bg-purple/5 border-transparent hover:border-purple/20">
    <div className="text-purple p-4 bg-purple/10 rounded-full">{icon}</div>
    <h3 className="text-xl font-bold text-gray-800">{title}</h3>
    <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
  </GlassCard>
);

const QuickLink = ({ href, icon, title, desc }) => (
  <Link href={href}>
    <GlassCard className="h-full flex flex-col items-center gap-4 hover:border-purple/50">
      <div className="p-3 bg-purple/10 rounded-2xl text-purple">
        {icon}
      </div>
      <div>
        <h3 className="font-bold text-lg text-purple-dark">{title}</h3>
        <p className="text-xs text-gray-500 mt-1">{desc}</p>
      </div>
    </GlassCard>
  </Link>
);

const SearchIcon = () => <Target size={32} />;
const CaptureIcon = () => <Book size={32} />;
const ShareIcon = () => <Zap size={32} />;
const ApplyIcon = () => <Zap size={32} className="rotate-12" />;
