import { onMounted, onUnmounted, ref } from 'vue'

// Devuelve el id de la sección que cruza una línea al 40% de la pantalla.
export function useActiveSection(ids) {
  const active = ref(ids[0])
  let observer

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting)
        if (current) active.value = current.target.id
      },
      { rootMargin: '-40% 0px -60% 0px' },
    )
    for (const id of ids) observer.observe(document.getElementById(id))
  })

  onUnmounted(() => observer.disconnect())

  return active
}
