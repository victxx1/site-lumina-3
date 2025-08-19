import React from 'react';
import Section from './Section';

interface ServiceCardProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ imageSrc, imageAlt, title, description }) => {
  return (
    <div className={`rounded-xl shadow-lg p-6 flex flex-col items-center text-center bg-[#5b1f00]`}>
      <div className="w-32 h-32 mb-4 bg-luminaCardBg rounded-full flex items-center justify-center">
        {/* Placeholder para a imagem */}
        <img src={imageSrc} alt={imageAlt} className="w-28 h-28 object-contain" />
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-white">{description}</p>
    </div>
  );
};

const Services: React.FC = () => {
  return (
    <Section id="services" title="Nossos Serviços" bgColor="bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
        <ServiceCard
          imageSrc="/assets/simbolo 1.png"
          imageAlt="Símbolo 1"
          title="Automação Inteligente"
          description="Na Lumina, desenvolvemos soluções de automação baseadas em inteligência artificial para otimizar seus processos de negócio."
          bgColor="bg-luminaAccentBrown"
        />
        <ServiceCard
          imageSrc="/assets/simbolo 2.png"
          imageAlt="Símbolo 2"
          title="Agentes de IA Personalizados"
          description="Criamos agentes de IA sob medida para as necessidades específicas da sua empresa."
          bgColor="bg-luminaAccentBrown"
        />
        <ServiceCard
          imageSrc="/assets/simbolo3.png"
          imageAlt="Símbolo 3"
          title="Otimização de Processos"
          description="Nossos sistemas aprendem e se adaptam, garantindo eficiência máxima e resultados consistentemente na otimização de processos."
          bgColor="bg-luminaAccentBrown"
        />
      </div>
    </Section>
  );
};

export default Services;
