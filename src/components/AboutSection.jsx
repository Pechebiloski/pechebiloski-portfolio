import SectionHeading from "./SectionHeading";

export default function AboutSection() {
  return (
    <section className="portfolio-section about-section" id="about" aria-labelledby="about-title">
      <div className="section-inner">
        <SectionHeading
          index="01"
          label="Sobre mim"
          title="Tecnologia com"
          accent="curiosidade."
          id="about-title"
        />
        <div className="about-grid">
          <p className="about-copy">
            Como estudante de Ciência da Computação, gosto de entender como
            uma ideia pode virar uma solução — e o que posso aprimorar no
            processo.
          </p>
          <p className="about-note">
            Tenho interesse em frontend e backend, análise e engenharia de
            dados, automação e segurança da informação. Sigo aprendendo por
            meio dos estudos e dos projetos que desenvolvo.
          </p>
        </div>
      </div>
    </section>
  );
}
