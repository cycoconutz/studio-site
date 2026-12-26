import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import ShowcaseGallery from '../components/ShowcaseGallery';
import ServiceMatrix from '../components/ServiceMatrix';
import ProcessTimeline from '../components/ProcessTimeline';
import AboutSpec from '../components/AboutSpec';
import ContactBand from '../components/ContactBand';
import StructuredData from '../components/StructuredData';
import useDocumentMeta from '../hooks/useDocumentMeta';

export default function Home() {
  useDocumentMeta(
    'Full-stack development, designed like engineering',
    'Independent full-stack developer for web design, website builds, dashboards, SEO optimization and AI integration. Explore eight live demos and start a project.'
  );

  return (
    <div className="home">
      <Header />
      <main id="main">
        <Hero />
        <ShowcaseGallery />
        <ServiceMatrix />
        <ProcessTimeline />
        <AboutSpec />
        <ContactBand />
        <StructuredData />
      </main>
      <Footer />
    </div>
  );
}
