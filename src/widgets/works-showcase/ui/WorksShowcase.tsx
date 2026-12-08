import React from 'react';
import { flags } from '@/shared/config/flags';
import { facts } from '@/shared/content/facts';
import { workContentAr } from '@/shared/content/ar/work';
import { Card } from '@/shared/ui/Card';
import { Heading } from '@/shared/ui/Heading';
import { Chip } from '@/shared/ui/Chip';

export const WorksShowcase: React.FC = () => {
  // Only render if flag is ON and approved works exist
  if (!flags.showWorks || facts.worksApproved.value.length === 0) {
    return null;
  }

  const { hero, projects, illustrativeDisclaimer } = workContentAr;

  return (
    <section className="py-14 sm:py-20 border-t border-[#231F20]">
      <div className="babbadoo-container px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-start">
          <Heading level={2} kicker={hero.badge.text}>
            {hero.headline.text}
          </Heading>
          <p className="text-sm text-[#E0DDDC] font-medium mt-2 max-w-xl">
            {hero.lead.text}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project.id} variant="interactive" className="flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#E7CD7B] font-medium">{project.sector}</span>
                  <Chip variant="gold">{project.status}</Chip>
                </div>
                <h3 className="text-lg font-bold text-[#FFFFFF]">{project.businessName}</h3>
                <p className="text-xs text-[#E0DDDC] font-medium leading-relaxed">{project.need}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-start">
          <p className="text-xs text-[#E0DDDC] font-medium/80">{illustrativeDisclaimer.text}</p>
        </div>
      </div>
    </section>
  );
};
