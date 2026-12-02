// DATOS DE MUESTRA. Reemplaza todo esto con los datos reales de la iglesia y del programa.
// Los campos vacíos ('') se ocultan en la pantalla.

export const CHURCH = {
  name: 'Iglesia Ejemplo',
  program: 'Café Estudio',
  tagline: 'Un café, una Biblia, un año.',
  // Enlace de invitación del grupo de WhatsApp (Ajustes del grupo → Invitar con un enlace).
  whatsapp: 'https://chat.whatsapp.com/REEMPLAZAR',
  address: 'Calle Ejemplo 123, Ciudad',
  mapsQuery: 'Calle Ejemplo 123, Ciudad',
  schedule: [
    { day: 'Domingos', time: '10:00', what: 'Reunión general' },
    { day: 'Miércoles', time: '20:00', what: 'Café Estudio presencial' },
  ],
  instagram: '',
  email: 'hola@ejemplo.org',
  phone: '',
  // Nombre de quienes reciben el buzón privado.
  inboxTargets: ['Pastor', 'Líder de Café Estudio', 'Consejería'],
}

// Mientras no haya servidor, el buzón privado y los grupos solo guardan en el dispositivo.
// Cuando conectes un backend (Supabase, Firebase, etc.) cambia esto a true.
export const BACKEND_CONNECTED = false
