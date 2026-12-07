/**
 * Calendario de adviento: 24 sorpresas (1 por día de diciembre).
 *
 * Coloca tus archivos en: public/gifts/
 *   - Imágenes:  public/gifts/foto-01.jpg  -> src: '/gifts/foto-01.jpg'
 *   - Vídeos:    public/gifts/video-01.mp4 -> src: '/gifts/video-01.mp4'
 *   - Audios:    public/gifts/audio-01.mp3 -> src: '/gifts/audio-01.mp3'
 *
 * También puedes usar URLs externas (https://...) en src/url.
 *
 * Tipos soportados:
 *   - text  : { day, type:'text',  title, body }
 *   - image : { day, type:'image', title, src, caption? }
 *   - video : { day, type:'video', title, src, caption? }
 *   - audio : { day, type:'audio', title, src, caption? }
 *   - link  : { day, type:'link',  title, url, label?, body? }
 */
export const ADVENT_GIFTS = [
  { day: 1, type: 'text', title: 'Día 1', body: 'Placeholder: escribe aquí tu primera sorpresa 💌' },
  { day: 2, type: 'image', title: 'Día 2', src: '/gifts/foto-02.jpg', caption: 'Placeholder: una foto especial.' },
  { day: 3, type: 'text', title: 'Día 3', body: 'Placeholder: un recuerdo bonito de los dos.' },
  { day: 4, type: 'audio', title: 'Día 4', src: '/gifts/audio-04.mp3', caption: 'Placeholder: una nota de voz.' },
  { day: 5, type: 'text', title: 'Día 5', body: 'Placeholder: vale por un abrazo gigante.' },
  { day: 6, type: 'image', title: 'Día 6', src: '/gifts/foto-06.jpg', caption: 'Placeholder: otra foto juntos.' },
  { day: 7, type: 'link', title: 'Día 7', url: 'https://example.com', label: 'Abrir sorpresa', body: 'Placeholder: un enlace especial.' },
  { day: 8, type: 'text', title: 'Día 8', body: 'Placeholder: una razón por la que me gustas.' },
  { day: 9, type: 'video', title: 'Día 9', src: '/gifts/video-09.mp4', caption: 'Placeholder: un vídeo cortito.' },
  { day: 10, type: 'text', title: 'Día 10', body: 'Placeholder: un plan que quiero hacer contigo.' },
  { day: 11, type: 'image', title: 'Día 11', src: '/gifts/foto-11.jpg', caption: 'Placeholder: un momento favorito.' },
  { day: 12, type: 'audio', title: 'Día 12', src: '/gifts/audio-12.mp3', caption: 'Placeholder: una canción o audio.' },
  { day: 13, type: 'text', title: 'Día 13', body: 'Placeholder: mensaje sorpresa.' },
  { day: 14, type: 'image', title: 'Día 14', src: '/gifts/foto-14.jpg', caption: 'Placeholder: foto.' },
  { day: 15, type: 'link', title: 'Día 15', url: 'https://example.com', label: 'Ver sorpresa', body: 'Placeholder: enlace a algo bonito.' },
  { day: 16, type: 'text', title: 'Día 16', body: 'Placeholder: vale por elegir la película.' },
  { day: 17, type: 'video', title: 'Día 17', src: '/gifts/video-17.mp4', caption: 'Placeholder: vídeo.' },
  { day: 18, type: 'image', title: 'Día 18', src: '/gifts/foto-18.jpg', caption: 'Placeholder: foto.' },
  { day: 19, type: 'text', title: 'Día 19', body: 'Placeholder: algo que admiro de ti.' },
  { day: 20, type: 'audio', title: 'Día 20', src: '/gifts/audio-20.mp3', caption: 'Placeholder: audio.' },
  { day: 21, type: 'image', title: 'Día 21', src: '/gifts/foto-21.jpg', caption: 'Placeholder: foto.' },
  { day: 22, type: 'text', title: 'Día 22', body: 'Placeholder: un deseo para nosotros.' },
  { day: 23, type: 'video', title: 'Día 23', src: '/gifts/video-23.mp4', caption: 'Placeholder: vídeo.' },
  { day: 24, type: 'text', title: 'Día 24', body: 'Placeholder: tu regalo grande de Nochebuena. ❤️' },
];
