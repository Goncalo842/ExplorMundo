import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const handleSaberMais = () => {
    navigate("/sobre");
  };

  return (
    <div className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Descobre o mundo com o ExploreMundo</h1>
        <p className="hero-subtitle">
          A tua agência de viagens para aventuras inesquecíveis e experiências únicas.
        </p>
        <button className="hero-button" onClick={handleSaberMais}>
          Saber Mais
        </button>
      </div>
    </div>
  );
}
