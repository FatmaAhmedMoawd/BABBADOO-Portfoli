import React from 'react';
import { Clock, Mail, MapPin } from 'lucide-react';
import { contactContentAr } from '@/shared/content/ar/contact';
import { cn } from '@/shared/lib/cn';

const CONTACT_EMAIL = 'info@babbadoo.app';
const CONTACT_PHONE_DISPLAY = '01036366655';
const CONTACT_PHONE_TEL = '+201036366655';

interface InfoBlockProps {
  icon: React.ReactNode;
  label: string;
  first?: boolean;
  children: React.ReactNode;
}

const InfoBlock: React.FC<InfoBlockProps> = ({ icon, label, first = false, children }) => (
  <div
    className={cn(
      'flex items-center gap-4 py-5',
      !first && 'border-t border-[#E7CD7B]/16'
    )}
  >
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E7CD7B]/40 bg-[#E7CD7B]/14 text-[#E7CD7B]">
      {icon}
    </span>
    <div className="min-w-0">
      <p className="text-[13px] font-bold text-[#E7CD7B]">{label}</p>
      {children}
    </div>
  </div>
);

export interface ContactInfoCardProps {
  className?: string;
}

/**
 * Dark companion card for the contact form: address, direct contact and hours.
 * Stretches to the height of the form beside it.
 */
export const ContactInfoCard: React.FC<ContactInfoCardProps> = ({ className }) => {
  const { info } = contactContentAr;

  return (
    <aside
      className={cn(
        'relative flex h-full flex-col overflow-hidden rounded-[22px] border border-[#E7CD7B]/22 bg-gradient-to-b from-[#1B1917] to-[#131211] p-6 text-[#F3EEE4] shadow-[0_26px_60px_-30px_rgba(0,0,0,0.45)] sm:p-7 lg:p-8',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E7CD7B]/85 to-transparent"
      />

      <div className="flex flex-1 flex-col justify-center">
        <h3 className="text-xl font-bold text-white">{info.title.text}</h3>

        <div className="mt-5">
          <InfoBlock
            first
            icon={<MapPin className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />}
            label={info.addressLabel.text}
          >
            <p className="text-sm leading-relaxed text-[#F1ECE2]">{info.addressValue.text}</p>
            <p className="mt-0.5 text-xs text-[#F1ECE2]/55">{info.addressNote.text}</p>
          </InfoBlock>

          <InfoBlock
            icon={<Mail className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />}
            label={info.contactLabel.text}
          >
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              dir="ltr"
              className="block text-sm leading-relaxed text-[#F1ECE2] transition-colors hover:text-[#E7CD7B]"
            >
              {CONTACT_EMAIL}
            </a>
            <a
              href={`tel:${CONTACT_PHONE_TEL}`}
              dir="ltr"
              className="block text-sm leading-relaxed text-[#F1ECE2] transition-colors hover:text-[#E7CD7B]"
            >
              {CONTACT_PHONE_DISPLAY}
            </a>
          </InfoBlock>

          <InfoBlock
            icon={<Clock className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />}
            label={info.hoursLabel.text}
          >
            <p className="text-sm leading-relaxed text-[#F1ECE2]">{info.hoursValue.text}</p>
            <p className="mt-0.5 text-xs text-[#F1ECE2]/55">{info.hoursNote.text}</p>
          </InfoBlock>
        </div>
      </div>
    </aside>
  );
};
