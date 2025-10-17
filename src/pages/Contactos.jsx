import { useState } from "react";

function Contactos() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    assunto: ""
  });

  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  // Atualiza os campos do formulário
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setErrors({ ...errors, [e.target.name]: "" }); // limpa erro ao digitar
  };

  // Validação simples do formulário
  const validate = () => {
    const newErrors = {};
    if (!formData.nome.trim()) newErrors.nome = "Nome é obrigatório";
    if (!formData.email.trim()) newErrors.email = "Email é obrigatório";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email inválido";
    if (!formData.assunto.trim()) newErrors.assunto = "Assunto é obrigatório";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccessMsg("");
    } else {
      // Sucesso
      setErrors({});
      setSuccessMsg("Mensagem enviada com sucesso!");
      setFormData({ nome: "", email: "", assunto: "" }); // limpa formulário
    }
  };

  return (
    <div className="page-container">
      <h2>Contactos</h2>
      <p>Preencha o formulário abaixo para nos contactar.</p>

      <form onSubmit={handleSubmit} className="contact-form">
        {/* Nome */}
        <div className="form-group">
          <label>Nome</label>
          <input 
            type="text"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
          />
          {errors.nome && <span className="error">{errors.nome}</span>}
        </div>

        {/* Email */}
        <div className="form-group">
          <label>Email</label>
          <input 
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        {/* Assunto */}
        <div className="form-group">
          <label>Assunto</label>
          <input 
            type="text"
            name="assunto"
            value={formData.assunto}
            onChange={handleChange}
          />
          {errors.assunto && <span className="error">{errors.assunto}</span>}
        </div>

        <button type="submit">Enviar</button>

        {successMsg && <p className="success">{successMsg}</p>}
      </form>
    </div>
  );
}

export default Contactos;