// v-reveal: muestra el elemento con un fade in cuando entra en pantalla.
// El valor opcional es la demora en milisegundos: v-reveal="120".
const observer = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, boundingClientRect, target } of entries) {
      // Al cargar, también se muestra lo que ya está a la vista o quedó por encima.
      if (!isIntersecting && boundingClientRect.top > window.innerHeight) continue
      target.classList.add('reveal--visible')
      observer.unobserve(target)
    }
  },
  { rootMargin: '0px 0px -15% 0px' },
)

export default {
  beforeMount(el, { value }) {
    el.classList.add('reveal')
    if (value) el.style.setProperty('--reveal-delay', `${value}ms`)
  },
  mounted: (el) => observer.observe(el),
  unmounted: (el) => observer.unobserve(el),
}
