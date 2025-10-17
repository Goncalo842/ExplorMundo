function Footer() {
  const ano = new Date().getFullYear();
  return (
    <footer>
      © {ano} ExploreMundo - Todos os direitos reservados.
    </footer>
  );
}

export default Footer;