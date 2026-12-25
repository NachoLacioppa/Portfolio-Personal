// v-reveal: muestra el elemento con una transición cuando entra en pantalla.
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    entry.target.classList.add('reveal--visible')
    observer.unobserve(entry.target)
  }
})

export default {
  beforeMount: (el) => el.classList.add('reveal'),
  mounted: (el) => observer.observe(el),
  unmounted: (el) => observer.unobserve(el),
}
