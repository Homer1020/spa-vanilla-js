const Footer = () => {
  const date = new Date();
  return `
  <footer class="bg-dark py-4">
    <div class="container text-center">
      <span class="text-light text-uppercase">© ${date.getFullYear()} Homer Moncayo</span>
    </div>
  </footer>
  `;
}

export default Footer;