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
 *   - text     : { day, type:'text',     title, body }
 *   - image    : { day, type:'image',    title, src, caption? }
 *   - video    : { day, type:'video',    title, src, caption? }
 *   - audio    : { day, type:'audio',    title, src, caption? }
 *   - link     : { day, type:'link',     title, url, label?, body? }
 *   - letter   : { day, type:'letter',   title, body, signature?, seal? }
 *   - carousel : { day, type:'carousel', title, items: [{ type:'image'|'video', src, caption? }, ...] }
 *   - coupon   : { day, type:'coupon',   title, body, uses?: number, note? }
 */
export const ADVENT_GIFTS = [
  { day: 1, type: 'image', title: '1 de enero', src: '/gifts/foto-01.jpeg', caption: 'FELIZ AÑO NUEVOOOO' },
  { day: 2, type: 'video', title: '18 de enero', src: '/gifts/video-02.mp4', caption: 'Pero que bonita eres 🩵' },
  { day: 3,
    type: 'carousel',
    title: '1 de febrero',
    items: [
      { type: 'image', src: '/gifts/foto-03-1.jpg', caption: 'Viajecito a Alicante' },
      { type: 'image', src: '/gifts/foto-03-2.jpg', caption: 'Viajecito a Alicante' },
      { type: 'image', src: '/gifts/foto-03-3.jpg', caption: 'Viajecito a Alicante' },
    ],
  },
  { day: 4, type: 'image', title: '4 de febrero', src: '/gifts/foto-04.png', caption: 'Empecé a hacer tu sorpresa de San Valentín' },
  { day: 5,
    type: 'coupon',
    title: 'Día 5 · Vale especial',
    body: 'Vale por lo que tú quieras 💖',
    note: 'Puedes canjearlo cuando quieras. Tú eliges el plan, el capricho o lo que se te ocurra (dentro de ciertos límites).',
    uses: 5,
  },
  { day: 6, type: 'carousel', title: '15 de marzo', items: [
      { type: 'image', src: '/gifts/foto-06-1.jpg', caption: 'Día de picnic' },
      { type: 'image', src: '/gifts/foto-06-2.jpg', caption: 'Día de picnic' },
      { type: 'image', src: '/gifts/foto-06-3.jpg', caption: 'Día de picnic' },
      { type: 'image', src: '/gifts/foto-06-4.jpg', caption: 'Día de picnic' },
    ],
  },
  { day: 7, type: 'carousel', title: '4 de abril', items: [
      { type: 'image', src: '/gifts/foto-07-1.jpg', caption: 'Al observatoriooo' },
      { type: 'image', src: '/gifts/foto-07-2.jpg', caption: 'Al observatoriooo' },
    ],
  },
  { day: 8,
    type: 'coupon',
    title: 'Día 8 · Vale especial',
    body: 'Vale por cena romántica 💖',
    note: 'Puedes canjearlo cuando quieras.',
    uses: 1,
  },
  { day: 9, type: 'carousel', title: 'Remix', items: [
      { type: 'image', src: '/gifts/foto-09-1.jpg', caption: 'En Italia 🥲' },
      { type: 'image', src: '/gifts/foto-09-2.jpeg', caption: 'Uña pintadaaa' },
      { type: 'image', src: '/gifts/foto-09-3.jpg', caption: 'Mayamis jijijji' },
      { type: 'image', src: '/gifts/foto-09-4.jpg', caption: 'No preguntes :3' },
      { type: 'image', src: '/gifts/foto-09-5.jpg', caption: 'En San Isidro' },
      { type: 'video', src: '/gifts/video-09-1.mp4', caption: 'El mejor baile de mi vida' },
    ],
   },
  { day: 10, type: 'image', title: 'Flores para mi amor', src: '/gifts/foto-10.jpeg', caption: 'Si no las has recibido aún, te las debo :3' },
  { day: 11, type: 'carousel', title: 'Mención honorífica', items: [
      { type: 'image', src: '/gifts/foto-11-1.jpg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/foto-11-2.jpeg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/foto-11-3.jpg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/foto-11-4.jpeg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/foto-11-5.jpeg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/foto-11-6.jpeg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/foto-11-7.jpg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/foto-11-8.jpeg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/foto-11-9.jpg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/foto-11-10.jpeg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/foto-11-11.jpg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/foto-11-12.jpg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/foto-11-13.JPG', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/foto-11-14.jpg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/foto-11-15.jpg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/foto-11-16.jpg', caption: 'Sesión intensiva de lengüita' },
    ],
   },
  { day: 12, type: 'carousel', title: 'Junio contigo 🩵', items: [
      { type: 'image', src: '/gifts/foto-12-1.jpg', caption: 'Te amo' },
      { type: 'image', src: '/gifts/foto-12-2.jpeg', caption: 'Si lees esto' },
      { type: 'image', src: '/gifts/foto-12-3.jpg', caption: 'Dime' },
      { type: 'image', src: '/gifts/foto-12-4.jpg', caption: 'Que soy un caracolito lindo' },
    ],
  },
  { day: 13, type: 'carousel', title: '11 de julio', items: [
      { type: 'image', src: '/gifts/foto-13-1.JPG', caption: 'Me encanta esta foto' },
      { type: 'image', src: '/gifts/foto-13-2.JPG', caption: 'Y esta también' },
      { type: 'video', src: '/gifts/video-13-1.mp4', caption: 'Dios quería que no fueramos a ver lavandas' },
      { type: 'image', src: '/gifts/foto-13-3.JPG', caption: 'Que bonitos somos en verdad' },
      { type: 'image', src: '/gifts/foto-13-4.JPG', caption: 'AAYYYYYY 🤭' },
      { type: 'video', src: '/gifts/video-13-2.mp4', caption: 'A este qué le pasa?' },
    ],
  }, // JULIO
  { day: 14, type: 'image', title: 'Día 14', src: '/gifts/foto-14.jpg', caption: 'Placeholder: foto.' }, // JULIO
  { day: 15, type: 'link', title: 'Día 15', url: 'https://example.com', label: 'Ver sorpresa', body: 'Placeholder: enlace a algo bonito.' }, // AGOSTO
  { day: 16, type: 'text', title: 'Día 16', body: 'Placeholder: vale por elegir la película.' }, // AGOSTO
  { day: 17, type: 'video', title: 'Día 17', src: '/gifts/video-17.mp4', caption: 'Placeholder: vídeo.' }, // SEPTIEMBRE
  { day: 18, type: 'image', title: 'Día 18', src: '/gifts/foto-18.jpg', caption: 'Placeholder: foto.' }, // SEPTIEMBRE
  { day: 19, type: 'text', title: 'Día 19', body: 'Placeholder: algo que admiro de ti.' }, // OCTUBRE
  { day: 20, type: 'audio', title: 'Día 20', src: '/gifts/audio-20.mp3', caption: 'Placeholder: audio.' }, // OCTUBRE
  { day: 21, type: 'image', title: 'Día 21', src: '/gifts/foto-21.jpg', caption: 'Placeholder: foto.' }, // NOVIEMBRE
  { day: 22, type: 'text', title: 'Día 22', body: 'Placeholder: un deseo para nosotros.' }, // NOVIEMBRE
  { day: 23, type: 'video', title: 'Día 23', src: '/gifts/video-23.mp4', caption: 'Placeholder: vídeo.' }, // DICIEMBRE
  {
    day: 24,
    type: 'letter',
    title: 'Día 24',
    seal: '❤️',
    body: `Para el amor de mi vida, 
    
    Tras una larga pelea con mi yo interno, he decidido escribir esta carta.
    
    Últimamente la vida nos ha dado golpes bajos, han habido noches de largas conversaciones, lágrimas y pensamientos que nos han torturado mentalmente por cosas que escapan a nuestro control.
    Escribo esto después de una de esas noches, en las que he estado pensando en nosotros... en la vida... ni siquiera sé si leerás esto.
    
    El amor que siento por tí me ha ayudado a superar mis peores momentos y a disfrutar de mis mejores días, y me dás muchas razones para quererte:

    Me has regalado sonrisas, amor, compañía, y tiempo de calidad. Me has abierto la puerta a tu vida, me has mostrado lugares hermosos que si no fuera por tí, ni siquiera sabría que existen.
    Me has enseñado recetas riquísimas y gastronomías deliciosas.
    Me has enseñado a ser mejor persona, más responsable y cada vez menos distraído.
    Hasta las películas y series que me has mostrado me han enseñado a ver la vida desde otro punto de vista.
    
    Lo mejor de todo es que esto solo es el principio de nuestra historia, me hace mucha ilusión pensar en todo lo que nos queda por vivir.
    
    Todo en la vida tiene sus momentos, largos o cortos pero siempre terminan para que empiece algo nuevo.
    Confío en que vamos a ser capaces de superar cualquier obstáculo, ante todo quiero que lo hagamos juntos.

    Si te sientes triste, lee esta carta y recuerda que todo tiene su momento y su solución siempre.

    Gracias por este año tan maravilloso, por mostrarme la vida de otra perspectiva y por llenar mi vida de felicidad.
    De verdad eres lo mejor que me ha pasado en la vida, y el año que viene lo seguirás siendo.
    
    Para Patricia Andrea Lara Mendoza, muchas gracias por enseñarme que no soy la mejor persona del mundo, porque esa eres tú.
    Te amo y te quiero con toda mi alma, te deseo lo mejor para el 2027.`,
    signature: 'Con amor Álvaro',
  }, // DICIEMBREss
];