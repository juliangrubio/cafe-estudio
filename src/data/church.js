// DATOS DE MUESTRA. Reemplaza todo esto con los datos reales de la iglesia y del programa.
// Los campos vacíos ('') se ocultan en la pantalla.

export const CHURCH = {
  name: 'Iglesia Brazos Abiertos',
  program: 'Café Estudio',
  tagline: 'Un café, una Biblia, un año.',
  // Enlace de invitación del grupo de WhatsApp (Ajustes del grupo → Invitar con un enlace).
  whatsapp: 'https://chat.whatsapp.com/REEMPLAZAR',
  address: 'Corrientes 3621, Santa Fe',
  mapsQuery: 'Corrientes 3621, Santa Fe',
  schedule: [
    { day: 'Sábados', time: '20:00', what: 'Reunión general' },
    { day: 'Domingos', time: '10:00', what: 'Reunión general' },
    { day: 'Domingos', time: '19:00', what: 'Reunión general' },
    { day: 'Martes', time: '19:45', what: 'Café Estudio presencial' },
  ],
  instagram: 'instagram.com/brazos',
  email: 'hola@brazos.org',
  phone: '3425342342',
  // Nombre de quienes reciben el buzón privado.
  inboxTargets: ['Pastor', 'Líder de Café Estudio', 'Consejería'],
};

// Mientras no haya servidor, el buzón privado y los grupos solo guardan en el dispositivo.
// Cuando conectes un backend (Supabase, Firebase, etc.) cambia esto a true.
export const BACKEND_CONNECTED = false;
