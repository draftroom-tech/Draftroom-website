import { useState, useMemo } from 'react';
import { DriveVideo } from './DriveVideo';

const categories = ['All', 'Short Form', 'Long Form', 'Government Project'];

const projects = [
  // Short Form
  { id: 1, title: 'Advertise Example', category: 'Short Form', videoUrl: 'https://drive.google.com/file/d/1G8-4_TAq5hNwm0Qc2DmSSJ8TAxjNFSKb/view?usp=drive_link' },
  { id: 2, title: 'After Effects Premium', category: 'Short Form', videoUrl: 'https://drive.google.com/file/d/1wfbx33UgiNErAf_5M-EK7yaap3WA3Ld9/view?usp=sharing' },
  { id: 3, title: 'After Effects (2nd)', category: 'Short Form', videoUrl: 'https://drive.google.com/file/d/1K1jpSm1yfqDOV-tLBFNiJfi7jxTQ3PlR/view?usp=sharing' },
  { id: 4, title: 'After Effects (3rd)', category: 'Short Form', videoUrl: 'https://drive.google.com/file/d/1I8qUrVsRBHGlv9hUjurQpF6RFlp6fxP8/view?usp=sharing' },
  { id: 5, title: 'Animations', category: 'Short Form', videoUrl: 'https://drive.google.com/file/d/1d9IdPE5SJrRR_kQUoaPin_xYkz2k1UgP/view?usp=sharing' },
  { id: 6, title: 'Brand Deal Example', category: 'Short Form', videoUrl: 'https://drive.google.com/file/d/1ChDGSf0dKJoCj225bEDwWq6oBnxKaZvZ/view?usp=sharing' },
  { id: 7, title: 'Brand Reels', category: 'Short Form', videoUrl: 'https://drive.google.com/file/d/1B5Fd6FUmG-3TzYg13Kyz7hmB8BjCFvrK/view?usp=sharing' },
  { id: 8, title: 'Instagram Reel Example', category: 'Short Form', videoUrl: 'https://drive.google.com/file/d/1oOED20WVkMFzXFOuOAPCI5nK5NMCPXXL/view?usp=sharing' },
  { id: 9, title: 'Meanbuy', category: 'Short Form', videoUrl: 'https://drive.google.com/file/d/1mRiKX_rCmz3tVrFiLm7TJTSCDERUKWy9/view?usp=sharing' },
  { id: 10, title: 'Montage Reel Example', category: 'Short Form', videoUrl: 'https://drive.google.com/file/d/1kPyjX4tkh5H2ENozfJM6-y-M5Lr7ZJ7E/view?usp=sharing' },
  { id: 11, title: 'North Korea Travel Vlog Hook', category: 'Short Form', videoUrl: 'https://drive.google.com/file/d/1sxPAqa6fNubt1rwkzHtlVssJWLJ4iq-u/view?usp=sharing' },
  { id: 12, title: 'Social Media Ad Example', category: 'Short Form', videoUrl: 'https://drive.google.com/file/d/1PvKHBZ6nSCSFUWKeaGDZK5f6aK6OVpPV/view?usp=sharing' },
  { id: 13, title: 'Talking Heads After Effect', category: 'Short Form', videoUrl: 'https://drive.google.com/file/d/1qT5Yya3n8CHRoRi_0HKAo55zIw3abxx5/view?usp=sharing' },
  
  // Long Form
  { id: 14, title: 'After Effects Mp4', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/1SitV4na70CC0GmPea2ns-ogqmlPEjxma/view?usp=sharing' },
  { id: 15, title: 'Animation MP4', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/172KFLtn4Z6njHpyU836MPx46oK9yL_W_/view?usp=sharing' },
  { id: 16, title: 'Beautiful Storytelling MP4', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/1dInpgZSwfETxDt3VrcFEhZntuVq5nHXW/view?usp=sharing' },
  { id: 17, title: 'Clean Edit Product Review', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/1SCVHggfTZXN_zelJ1ykh6jeTTkZRhCZd/view?usp=sharing' },
  { id: 18, title: 'Dropshipping', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/1PoodAHFwJNquJ_g2EY_vroEau8rEOBpo/view?usp=sharing' },
  { id: 19, title: 'Event Vlog', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/1E4xYimBHE9AmWDk-f4V4kGTXm1kWMPsM/view?usp=sharing' },
  { id: 20, title: 'Explanation', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/1tUKvqqRtCHyV9mLTxoyYPAie79jtc4Qn/view?usp=sharing' },
  { id: 21, title: 'Fun Vlog Type', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/1pcpdZkLsDYGhhs6tHRTQvjbKPy2Z7Vjt/view?usp=sharing' },
  { id: 22, title: 'Fun Vlog', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/1lU9DklinQwyadkdFK2N6VD0FYZfzASj0/view?usp=sharing' },
  { id: 23, title: 'Funny Informative Video', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/1NGzc48PgcfqEQLTrKWyiW7ikxmD8uiA_/view?usp=sharing' },
  { id: 24, title: 'Iman Gadhzi Style', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/16LI0y62lwke-V7QEgxFFj8kcSAy2aNqG/view?usp=sharing' },
  { id: 25, title: 'North Korea Vlog', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/1F7Bm96svf2wku-S9I_lQhfeUg-e4ynZW/view?usp=sharing' },
  { id: 26, title: 'Product Reviews', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/1g_JHq-Nd4Td3yGX3QFU7hrYufxxbITyB/view?usp=sharing' },
  { id: 27, title: 'Self Help', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/1qNQCteMGF_5_wPknysnwYdfUswV0J-hx/view?usp=sharing' },
  { id: 28, title: 'Serious Vlog', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/1ujl6jAS3C9o5JEWQmKIlZLKK380e_RuJ/view?usp=sharing' },
  { id: 29, title: 'Slow Paced Animation', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/1V427KHpKW7vLxDBCi-yNpZ520w2WNvG0/view?usp=sharing' },
  { id: 30, title: 'Vlog Funny', category: 'Long Form', videoUrl: 'https://drive.google.com/file/d/1bSC06W1BGT1h2iIrBM7NVsrRV09BlIXT/view?usp=sharing' },
  
  // Government Project
  { id: 31, title: 'Mahabubabad with Subs', category: 'Government Project', videoUrl: 'https://drive.google.com/file/d/1AKzyIz3lpa4bxI4j2tlFJ9dKDF6qUZ_p/view?usp=sharing' },
  { id: 32, title: 'Nagarkurnool', category: 'Government Project', videoUrl: 'https://drive.google.com/file/d/1ZUbsZL3ZqmUcQQylChMGTJ9_WFIYGriv/view?usp=sharing' },
  { id: 33, title: 'TGIC Panchayat', category: 'Government Project', videoUrl: 'https://drive.google.com/file/d/1vUq-FVafrkFT7qA0ACn5fncA39m_uo1j/view?usp=sharing' },
];

const ProjectCard = ({ project, index }: { project: (typeof projects)[number]; index: number }) => (
  <div className="group relative bg-dr-bg border border-dr-border rounded-lg overflow-hidden hover:border-dr-accent transition-all duration-300 hover:shadow-glow text-left">
    <div className="aspect-video relative overflow-hidden bg-black">
      <DriveVideo videoUrl={project.videoUrl} title={project.title} index={index} />
    </div>

    <div className="p-4">
      <h3 className="text-sm md:text-base font-medium text-dr-text group-hover:text-gradient transition-colors line-clamp-2">
        {project.title}
      </h3>
      <span className="inline-block mt-2 px-3 py-1 bg-dr-layer rounded-full text-xs text-dr-accent uppercase tracking-wide">
        {project.category}
      </span>
    </div>
  </div>
);

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const filteredProjects = useMemo(
    () =>
      activeCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <>
      <section id="projects" className="py-20 md:py-32 bg-black">
        <div className="container px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading uppercase tracking-tight mb-4">
              Our <span className="text-gradient">Work</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-dr-accent to-dr-accent2 mx-auto mt-6 mb-8"></div>
            <p className="text-dr-muted text-lg max-w-2xl mx-auto">
              Stories that captivate, engage, and inspire action.
            </p>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12" role="group" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`px-6 py-2.5 rounded-full text-sm font-medium uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-dr-accent to-dr-accent2 text-white shadow-glow'
                    : 'bg-dr-bg border border-dr-border text-dr-muted hover:border-dr-accent hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects grid - using optimized lazy-loaded cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1400px] mx-auto">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
