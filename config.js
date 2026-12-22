/* ============================================================
   WORK WITH ZANDÚ  ·  CONFIG
   Edit ONLY this file to update links, brands, team and payments.
   Anything left empty ('') hides itself or falls back gracefully.
   ============================================================ */
window.ZANDU_CONFIG = {

  /* Contact: every "write to us" button uses this address */
  email: 'contactomuncompany@gmail.com',
  /* María Sánchez (Project Manager), shown in the contact section */
  phone: '+1 786-442-7899',
  /* Mailing address shown in the contact section (first line is the company name). Set to [] to hide. */
  address: ['Mun Records LLC', '1046 NW 87th Ave, Apt 108', 'Miami, FL 33172, USA'],

  /* YouTube
     playlistId: the part after "list=" in the Live Sessions playlist URL.
     featured: up to 3 YouTube video IDs (the part after "v=" or youtu.be/). */
  youtube: {
    channel: 'https://www.youtube.com/@zanduofficial',
    playlistId: 'PLMytV-TI3jJoM_qK55KLDUGwfHoThTBfU',
    featured: [],
    /* Videos that play inside the page (pop-up player). Add one line per session:
       { id: 'YOUTUBE_VIDEO_ID', title: 'Artist · Song' }   (id = the part after v= or youtu.be/) */
    sessions: []
  },

  /* La Cabaña clips (pop-up player inside the page). One line per clip, either:
       { id: 'YOUTUBE_VIDEO_ID', title: 'La Cabaña · Miami' }                         (YouTube, set to UNLISTED)
       { src: 'assets/video/cabana-1.mp4', poster: 'assets/img/events/x.webp', title: '...' }   (file uploaded with the site) */
  cabana: { clips: [] },

  /* Videos inside the 3 home tickets (muted, looping; tap = sound on/off).
     Value = YouTube video ID, or { id: '...', start: 0, end: 0 } to loop only a part (seconds).
     Empty ('') = that ticket keeps its photo. */
  homeVideos: {
    ambassador: { src: 'assets/video/home-ambassador.mp4' },  /* Zandu x Portland Leather, 30 s clip */
    sessions: { src: 'assets/video/home-sessions.mp4' },      /* Live Session clip, 30 s */
    cabana: { src: 'assets/video/home-cabana.mp4' }          /* Teaser La Cabaña, 30 s clip */
  },

  /* "Who is Zandú" video (EPK video) */
  epkVideoId: 'cArtfLRaY_g',

  /* Teaser video at the top of the page.
     Drop the file at assets/video/teaser.mp4 (H.264, under 25 MB recommended). */
  teaser: {
    src: 'assets/video/teaser.mp4',
    poster: 'assets/img/frames/session-001.webp'
  },

  /* Stripe Payment Links (create them in Stripe > Payment Links, paste the URL).
     Empty = the button becomes "Write to us" instead. */
  stripe: {
    cabana: '',
    session: '',
    project: 'https://buy.stripe.com/aFafZgfqa1d5aCF5nsasg02',
    membership: 'https://spozz.club/artist/memberships/zanduofficial?b=s'
  },

  /* Social links */
  links: {
    instagram: 'https://www.instagram.com/zanduofficial',
    tiktok: 'https://www.tiktok.com/@zanduofficial',
    youtube: 'https://www.youtube.com/@zanduofficial',
    spotify: 'https://open.spotify.com/artist/1xzMxvoJMstSvMLv14NuI8',
    facebook: 'https://www.facebook.com/people/ZAND%C3%9A/100050691240190',
    spozz: 'https://spozz.club/artist/zanduofficial/'
  },
  spotifyArtistId: '1xzMxvoJMstSvMLv14NuI8',

  /* Brands that accompany the project (only confirmed collaborations).
     posts: list of Instagram post/reel URLs shown when hovering the logo ([] for none; with 2 or more the card shows a 1 / 2 switch). logo: '' shows the name as text until the logo file exists. */
  /* Brands list is kept OUT of the public site on purpose (conflict-of-interest risk). Backup lives in the separate 'Zandu Marcas Respaldo' folder. */
  brands: [],

  /* Team. photo: path inside assets/img/team/ (leave '' to show initials over a pencil-hatch placeholder).
     line: one sentence (en/es). Empty line = hidden. */
  team: [
    { name: 'Zandú', ig: 'zanduofficial', role: { en: 'Artist & project lead', es: 'Artista y líder del proyecto' }, photo: 'assets/img/team/zandu.webp', line: { en: '', es: '' } },
    { name: 'María Sánchez', ig: 'snvalentina', role: { en: 'Project Manager', es: 'Project Manager' }, photo: 'assets/img/team/maria-sanchez.webp', line: { en: '', es: '' } },
    { name: 'Jorge Castillejos', ig: 'jorgecastillejos', role: { en: 'Director', es: 'Director' }, photo: 'assets/img/team/jorge-castillejos.webp', line: { en: '', es: '' } },
    { name: 'Miguel González', ig: 'migueleduardogz', role: { en: 'Director / Filmmaker / Editor', es: 'Director / Filmmaker / Editor' }, photo: 'assets/img/team/miguel-gonzalez.webp', line: { en: '', es: '' } },
    { name: 'Kenny Montoya', ig: 'kennyveles', role: { en: 'Co-creative director', es: 'Codirector creativo' }, photo: 'assets/img/team/kenny-montoya.webp', line: { en: '', es: '' } },
    { name: 'Isabella Cantón', ig: 'isabellamcanton', role: { en: 'Stylist', es: 'Estilista' }, photo: 'assets/img/team/isabella-canton.webp', line: { en: '', es: '' } },
    { name: 'Luis Ramírez', ig: 'luisramirz_', role: { en: 'Music producer & sound editor', es: 'Productor musical y editor de sonido' }, photo: 'assets/img/team/luis-ramirez.webp', line: { en: '', es: '' } },
    { name: 'Gabriel Pérez', ig: 'yiyidejalacaer', role: { en: 'Music producer', es: 'Productor musical' }, photo: 'assets/img/team/gabriel-perez.webp', line: { en: '', es: '' } },
    { name: 'Daniel Bolaños', ig: 'isdanb_', role: { en: 'Filmmaker / Director', es: 'Filmmaker / Director' }, photo: 'assets/img/team/daniel-bolanos.webp', line: { en: '', es: '' } },
    { name: 'Regina Amezcua', ig: 'reginaameduuu', role: { en: 'Assistant director', es: 'Directora asistente' }, photo: 'assets/img/team/regina-amezcua.webp', line: { en: '', es: '' } },
    { name: 'Carlos Duque', ig: 'carlosduquess', role: { en: 'Production assistant', es: 'Asistente de producción' }, photo: 'assets/img/team/carlos-duque.webp', line: { en: '', es: '' } },
    { name: 'Isabel Lunar', ig: 'isabellunar_', role: { en: 'Production assistant', es: 'Asistente de producción' }, photo: 'assets/img/team/isabel-lunar.webp', line: { en: '', es: '' } }
  ]
};

/* loads the home videos script */
document.write('<script src="homevideo.js?v=4"><\/script>');
