import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'auto-repair-job-card',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@thirdbaymotors.example',
  referencePrefix: 'TB',
  sampleNotes: [
    'It’s doing this: squealing when I brake. First stop of the day. 2014 hatchback, blue.',
    'It’s doing this: shaking at speed, from about 60. I can leave it for the day.',
    'Just due. It’s been about six months. I’ll wait with a coffee.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Marlene Kowalczyk', email: 'marlene.kowalczyk@example.com', phone: '(614) 555-0104' },
    { name: 'Terrence Boyd', email: 'terrence.boyd@example.com', phone: '(614) 555-0112' },
    { name: 'Hodan Warsame', email: 'hodan.warsame@example.com', phone: '(614) 555-0119' },
    { name: 'Greg Lindholm', email: 'greg.lindholm@example.com', phone: '(614) 555-0125' },
    { name: 'Paulina Ortega', email: 'paulina.ortega@example.com', phone: '(614) 555-0131' },
    { name: 'Dale Whitaker', email: 'dale.whitaker@example.com', phone: '(614) 555-0147' },
    { name: 'Sunita Rao', email: 'sunita.rao@example.com', phone: '(614) 555-0153' },
    { name: 'Colin McAfee', email: 'colin.mcafee@example.com', phone: '(614) 555-0166' },
    { name: 'Brenda Tsai', email: 'brenda.tsai@example.com', phone: '(614) 555-0178' },
    { name: 'Andre Pettway', email: 'andre.pettway@example.com', phone: '(614) 555-0190' },
  ],
};
