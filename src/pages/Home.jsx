import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="hero">
      <div className="hero-content">
        <h1>Descobre o mundo com o ExploreMundo</h1>
        <p>A tua agência de viagens para aventuras inesquecíveis e experiências únicas.</p>
        <button onClick={() => navigate("/sobre")}>Saber Mais</button>
      </div>
    </div>
  );
}