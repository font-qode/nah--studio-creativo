export const animacionTitulo = {
  initial: { opacity: 0, filter: "blur(8px)", y: 15 },
  whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
  transition: { duration: 0.7, ease: "easeOut" },
  viewport: { once: true },
};
