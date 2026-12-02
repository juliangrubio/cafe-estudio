// Reparte los 1189 capítulos en 365 días de forma consecutiva (Génesis → Apocalipsis)
// y pareja en versículos: ningún día es una carga de 10 capítulos cortos ni de 4 largos.
// Función pura, así se puede probar con Node sin Vite.

export function buildPlan(counts, days = 365) {
  const chapters = []
  counts.forEach((book, b) => book.forEach((v, c) => chapters.push({ b, c: c + 1, v })))

  const total = chapters.reduce((n, ch) => n + ch.v, 0)
  const perDay = total / days
  const plan = []
  let i = 0
  let taken = 0

  for (let d = 1; d <= days; d++) {
    const daysLeft = days - d
    const target = d * perDay
    const todays = []
    // Siempre un capítulo como mínimo; después sigue mientras el capítulo siguiente
    // quede a mitad de camino dentro del objetivo acumulado y alcancen los capítulos
    // para los días restantes.
    do {
      todays.push(chapters[i])
      taken += chapters[i].v
      i++
    } while (
      i < chapters.length &&
      (d === days || (chapters.length - i > daysLeft && taken + chapters[i].v / 2 <= target))
    )
    plan.push(todays)
  }
  return plan
}
