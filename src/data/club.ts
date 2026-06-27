/** Core club information used across the site. */
export const club = {
  name: 'Green City Arts & Sports Club',
  shortName: 'Green City Club',
  tagline: 'Celebrating Culture, Sports, Friendship and Community Service',
  established: 'A village community of around 20 members',
  about:
    'Green City Arts & Sports Club is a small village-based community club from Kannannumon, Perunad. We are a close circle of around 20 friends who come together to celebrate Onam, play sports, host arts and cultural programs, and support neighbours in need.',
  address: {
    line1: 'Kannannumon',
    line2: 'Perunad',
    line3: 'Ranny',
    district: 'Pathanamthitta',
    state: 'Kerala',
    pin: '689711',
  },
  contact: {
    phone: '+91 98470 00000',
    phoneDisplay: '+91 98470 00000',
    whatsapp: '+91 98470 00000',
    whatsappLink: 'https://wa.me/919847000000',
    email: 'greencityclub.perunad@gmail.com',
  },
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
  // Google Maps embed centred on Perunad, Ranny, Pathanamthitta
  mapsEmbed:
    'https://www.google.com/maps?q=Perunad,Ranny,Pathanamthitta,Kerala&output=embed',
  mapsLink: 'https://www.google.com/maps/place/Perunad,+Kerala',
}

export const fullAddress = `${club.address.line1}, ${club.address.line2}, ${club.address.line3}, ${club.address.district}, ${club.address.state} - ${club.address.pin}`
