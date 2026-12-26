import Figure5Section from '../Figure5Section';
import RealWorldSection from '../RealWorldSection';
import SimulationsSection from '../SimulationsSection';
import VisualRecordSection from '../VisualRecordSection';
import { Cite, Footer, Team } from '../Closing';

export default function PartClosing() {
  return (
    <>
      <Figure5Section />
      <RealWorldSection />
      <SimulationsSection />
      <VisualRecordSection />
      <Team />
      <Cite />
      <Footer />
    </>
  );
}
