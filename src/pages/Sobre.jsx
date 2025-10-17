import Card from "../components/Card";
import { FaGlobe, FaUsers, FaMapMarkedAlt } from "react-icons/fa";

export default function Sobre() {
  return (
    <div className="page-container">
      <h2>Sobre a ExploreMundo</h2>
      <p>
        A nossa agência dedica-se a tornar cada viagem inesquecível, com experiências únicas e sustentáveis.
      </p>

      <div className="cards-grid">
        <Card 
          title="Missão" 
          description="Inspirar viagens únicas e sustentáveis." 
          icon={<FaGlobe />} 
        />
        <Card 
          title="Destinos" 
          description="Explorar locais exóticos e culturais pelo mundo." 
          icon={<FaMapMarkedAlt />} 
        />
        <Card 
          title="Equipa" 
          description="Guias experientes e apaixonados por aventura." 
          icon={<FaUsers />} 
        />
      </div>
    </div>
  );
}
