import { Reveal } from '@/components/motion/reveal';
import { ServiceCard } from '@/components/services/service-card';

export function Services() {
  return (
    <section id="services" className="bg-white pt-32 md:pt-32">
      <Reveal className="page-width text-center">
        <p className="mb-4 text-sm font-medium">Our Services</p>
        <h2 className="mb-24 text-3xl font-medium tracking-tight md:mb-32 md:text-5xl">
          Geospatial Services for the modern age
        </h2>
      </Reveal>
      <ServiceCard
        title="Remote Sensing & Surveillance"
        description="We operate at the forefront of orbital surveillance, deploying high-frequency satellite data pipelines to maintain a continuous watch over Ghana's critical ecosystems. By automating the detection of environmental anomalies—such as illegal mining and forest encroachment—we provide stakeholders with rapid, high-fidelity intelligence that facilitates immediate and targeted intervention. This proactive approach transforms traditional remote sensing into a real-time sentinel for national conservation and resource management."
        ctaText="Learn More"
        layout="text-left"
        image="/media/ship-detection.webp"
        imageAlt="Satellite imagery with detected ships highlighted"
      />

      <ServiceCard
        title="Predictive Spatial Analytics"
        description="Moving beyond static observation, our analytical framework utilizes robust statistical modeling to forecast the trajectory of national resources. From agricultural yield optimization and climate vulnerability assessments to complex land-use simulations, we translate multidimensional spatial data into quantitative insights. This foresight empowers decision-makers to mitigate risks before they materialize, ensuring long-term resilience for Ghana's agricultural and environmental sectors."
        ctaText="Learn More"
        layout="text-right"
        image="/media/farm-analysis.webp"
        imageAlt="Satellite analysis of agricultural fields"
      />

      <ServiceCard
        title="Digital Decision Making Support"
        description="We built the technical infrastructure that connects complex geospatial data to the individuals who shape policy. By developing bespoke web-based portals and maintaining a secure, cloud-native Spatial Data Infrastructure (SDI), we ensure that high-quality intelligence is both accessible and functional. Our commitment to professional engineering guarantees that decision-makers in government and the private sector have the intuitive tools they need to navigate a rapidly changing geographical landscape."
        ctaText="Learn More"
        layout="text-left"
        image="/media/parliament.webp"
        imageAlt="Policymakers gathered in Ghana's Parliament"
      />
    </section>
  );
}