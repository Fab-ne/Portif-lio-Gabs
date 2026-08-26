// Ano no rodapé
document.getElementById("year").textContent = new Date().getFullYear();

// Revela seções suavemente conforme o usuário rola a página
const revealTargets = document.querySelectorAll(
  ".timeline-item, .project-card, .skills-block, .cadence-diagram, .about-text"
);

revealTargets.forEach((el) => el.classList.add("reveal"));

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion) {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealTargets.forEach((el) => observer.observe(el));
}