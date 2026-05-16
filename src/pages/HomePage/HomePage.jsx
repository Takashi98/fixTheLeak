import React from 'react';
import { Hero } from '../../sections/Hero/Hero';
import { WhyLeaksHappen } from '../../sections/WhyLeaksHappen/WhyLeaksHappen';
import { Services } from '../../sections/Services/Services';
import { WhyDifferent } from '../../sections/WhyDifferent/WhyDifferent';
import { Process } from '../../sections/Process/Process';
import { Work } from '../../sections/Work/Work';
import { Fit } from '../../sections/Fit/Fit';
import { Industries } from '../../sections/Industries/Industries';
import { FAQ } from '../../sections/FAQ/FAQ';
import { CTA } from '../../sections/CTA/CTA';

import { Contact } from '../../sections/Contact/Contact';

export const HomePage = () => {
  return (
    <>
      <Hero />
      <WhyLeaksHappen />
      <Services />
      <Work />
      <WhyDifferent />
      <Process />
      <Fit />
      <Industries />
      <Contact />
      <FAQ />
      <CTA />
    </>
  );
};
