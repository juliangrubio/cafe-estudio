// GRUPOS DE MUESTRA. `members` es el número actual de personas; el cupo es de 5 a 10.
// Cuando haya backend, esta lista vendrá del servidor.

export const GROUP_MIN = 5
export const GROUP_MAX = 10

export const GROUPS = [
  { id: 'lunes-juan', name: 'Mesa de los lunes', topic: 'Evangelio de Juan', when: 'Lunes 20:00', mode: 'Presencial', place: 'Salón principal', members: 7 },
  { id: 'madrugada', name: 'Café de madrugada', topic: 'Plan de lectura anual', when: 'Sábados 8:00', mode: 'En línea', place: 'Videollamada', members: 4 },
  { id: 'salmos', name: 'Salmos y mate', topic: 'Los Salmos', when: 'Miércoles 21:00', mode: 'En línea', place: 'Videollamada', members: 9 },
  { id: 'matrimonios', name: 'Mesa de matrimonios', topic: 'Proverbios para el hogar', when: 'Viernes 21:00', mode: 'Presencial', place: 'Casa de familia', members: 10 },
]
