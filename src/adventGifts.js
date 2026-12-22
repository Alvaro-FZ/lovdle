/**
 * Calendario de adviento: 24 sorpresas (1 por día de diciembre).
 *
 * Coloca tus archivos en: public/gifts/
 *   - Imágenes:  public/gifts/dia-01/foto-01.jpg  -> src: '/gifts/dia-01/foto-01.jpg'
 *   - Vídeos:    public/gifts/dia-01/video-01.mp4 -> src: '/gifts/dia-01/video-01.mp4'
 *   - Audios:    public/gifts/dia-01/audio-01.mp3 -> src: '/gifts/dia-01/audio-01.mp3'
 *
 * También puedes usar URLs externas (https://...) en src/url.
 *
 * Tipos soportados:
 *   - text       : { day, type:'text',       title, body }
 *   - image      : { day, type:'image',      title, src, caption? }
 *   - video      : { day, type:'video',      title, src, caption? }
 *   - audio      : { day, type:'audio',      title, src, caption? }
 *   - link       : { day, type:'link',       title, url, label?, body? }
 *   - letter     : { day, type:'letter',     title, body, signature?, seal? }
 *   - carousel   : { day, type:'carousel',   title, items: [{ type:'image'|'video'|'audio', src, caption? }, ...] }
 *   - coupon     : { day, type:'coupon',     title, body, uses?: number, note? }
 *   - kiss-timer : { day, type:'kiss-timer', title, body? }
 */
export const ADVENT_GIFTS = [
  { day: 1, type: 'image', title: '1 de enero', src: '/gifts/dia-01/foto-01.jpeg', caption: 'FELIZ AÑO NUEVOOOO' },
  { day: 2, type: 'video', title: '18 de enero', src: '/gifts/dia-02/video-02.mp4', caption: 'Pero que bonita eres 🩵' },
  { day: 3,
    type: 'carousel',
    title: '1 de febrero',
    items: [
      { type: 'image', src: '/gifts/dia-03/foto-03-1.jpg', caption: 'Viajecito a Alicante' },
      { type: 'image', src: '/gifts/dia-03/foto-03-2.jpg', caption: 'Viajecito a Alicante' },
      { type: 'image', src: '/gifts/dia-03/foto-03-3.jpg', caption: 'Viajecito a Alicante' },
    ],
  },
  { day: 4, type: 'image', title: '4 de febrero', src: '/gifts/dia-04/foto-04.png', caption: 'Empecé a hacer tu sorpresa de San Valentín' },
  { day: 5,
    type: 'coupon',
    title: 'Día 5 · Vale especial',
    body: 'Vale por lo que tú quieras 💖',
    note: 'Puedes canjearlo cuando quieras. Tú eliges el plan, el capricho o lo que se te ocurra (dentro de ciertos límites).',
    uses: 5,
  },
  { day: 6, type: 'carousel', title: '15 de marzo', items: [
      { type: 'image', src: '/gifts/dia-06/foto-06-1.jpg', caption: 'Día de picnic' },
      { type: 'image', src: '/gifts/dia-06/foto-06-2.jpg', caption: 'Día de picnic' },
      { type: 'image', src: '/gifts/dia-06/foto-06-3.jpg', caption: 'Día de picnic' },
      { type: 'image', src: '/gifts/dia-06/foto-06-4.jpg', caption: 'Día de picnic' },
    ],
  },
  { day: 7, type: 'carousel', title: '4 de abril', items: [
      { type: 'image', src: '/gifts/dia-07/foto-07-1.jpg', caption: 'Al observatoriooo' },
      { type: 'image', src: '/gifts/dia-07/foto-07-2.jpg', caption: 'Al observatoriooo' },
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
      { type: 'image', src: '/gifts/dia-09/foto-09-1.jpg', caption: 'En Italia 🥲' },
      { type: 'image', src: '/gifts/dia-09/foto-09-2.jpeg', caption: 'Uña pintadaaa' },
      { type: 'image', src: '/gifts/dia-09/foto-09-3.jpg', caption: 'Mayamis jijijji' },
      { type: 'image', src: '/gifts/dia-09/foto-09-4.jpg', caption: 'No preguntes :3' },
      { type: 'image', src: '/gifts/dia-09/foto-09-5.jpg', caption: 'En San Isidro' },
      { type: 'video', src: '/gifts/dia-09/video-09-1.mp4', caption: 'El mejor baile de mi vida' },
    ],
   },
  { day: 10, type: 'image', title: 'Flores para mi amor', src: '/gifts/dia-10/foto-10.jpeg', caption: 'Si no las has recibido aún, te las debo :3' },
  { day: 11, type: 'carousel', title: 'Mención honorífica', items: [
      { type: 'image', src: '/gifts/dia-11/foto-11-1.jpg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/dia-11/foto-11-2.jpeg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/dia-11/foto-11-3.jpg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/dia-11/foto-11-4.jpeg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/dia-11/foto-11-5.jpeg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/dia-11/foto-11-6.jpeg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/dia-11/foto-11-7.jpg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/dia-11/foto-11-8.jpeg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/dia-11/foto-11-9.jpg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/dia-11/foto-11-10.jpeg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/dia-11/foto-11-11.jpg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/dia-11/foto-11-12.jpg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/dia-11/foto-11-13.JPG', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/dia-11/foto-11-14.jpg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/dia-11/foto-11-15.jpg', caption: 'Sesión intensiva de lengüita' },
      { type: 'image', src: '/gifts/dia-11/foto-11-16.jpg', caption: 'Sesión intensiva de lengüita' },
    ],
   },
  { day: 12, type: 'carousel', title: 'Junio contigo 🩵', items: [
      { type: 'image', src: '/gifts/dia-12/foto-12-1.jpg', caption: 'Te amo' },
      { type: 'image', src: '/gifts/dia-12/foto-12-2.jpeg', caption: 'Si lees esto' },
      { type: 'image', src: '/gifts/dia-12/foto-12-3.jpg', caption: 'Dime' },
      { type: 'image', src: '/gifts/dia-12/foto-12-4.jpg', caption: 'Que soy un caracolito lindo' },
    ],
  },
  { day: 13, type: 'carousel', title: '11 de julio', items: [
      { type: 'image', src: '/gifts/dia-13/foto-13-1.JPG', caption: 'Me encanta esta foto' },
      { type: 'image', src: '/gifts/dia-13/foto-13-2.JPG', caption: 'Y esta también' },
      { type: 'video', src: '/gifts/dia-13/video-13-1.mp4', caption: 'Dios quería que no fueramos a ver lavandas' },
      { type: 'image', src: '/gifts/dia-13/foto-13-3.JPG', caption: 'Que bonitos somos en verdad' },
      { type: 'image', src: '/gifts/dia-13/foto-13-4.JPG', caption: 'AAYYYYYY 🤭' },
      { type: 'video', src: '/gifts/dia-13/video-13-2.mp4', caption: 'A este qué le pasa?' },
    ],
  }, // JULIO
  {
    day: 14,
    type: 'kiss-timer',
    title: 'Día 14 · Reto del beso',
    body: 'Elige el tiempo, confirma... tengo que correr a darte un beso antes de que llegue a cero.',
  }, // JULIO
  { day: 15, type: 'carousel', title: '12 de agosto', items: [
      { type: 'image', src: '/gifts/dia-15/foto-15-1.webp', caption: 'Día de eclipse 🌌' },
      { type: 'image', src: '/gifts/dia-15/foto-15-2.JPG', caption: 'Día de eclipse 🌌' },
      { type: 'image', src: '/gifts/dia-15/foto-15-3.JPG', caption: 'Día de eclipse 🌌' },
      { type: 'image', src: '/gifts/dia-15/foto-15-4.JPG', caption: 'Día de eclipse 🌌' },
      { type: 'image', src: '/gifts/dia-15/foto-15-5.JPG', caption: 'Día de eclipse 🌌' },
      { type: 'video', src: '/gifts/dia-15/video-15-1.mp4', caption: 'Día de eclipse 🌌' },
      { type: 'video', src: '/gifts/dia-15/video-15-2.mp4', caption: 'Día de eclipse 🌌' },
      { type: 'video', src: '/gifts/dia-15/video-15-3.mp4', caption: 'Momento gatito' },
    ] }, // AGOSTO
  { day: 16, type: 'carousel', title: 'Agosto bonito', items: [
      { type: 'image', src: '/gifts/dia-16/foto-16-1.jpg', caption: 'Viaje a Bilvaooo' },
      { type: 'image', src: '/gifts/dia-16/foto-16-2.jpg', caption: 'Viaje a Bilvaooo' },
      { type: 'image', src: '/gifts/dia-16/foto-16-3.webp', caption: 'Viaje a Bilvaooo' },
      { type: 'image', src: '/gifts/dia-16/foto-16-4.jpg', caption: 'Viaje a Bilvaooo' },
      { type: 'image', src: '/gifts/dia-16/foto-16-5.jpg', caption: 'Viaje a Bilvaooo' },
      { type: 'image', src: '/gifts/dia-16/foto-16-6.jpg', caption: 'Viaje a Bilvaooo' },
      { type: 'image', src: '/gifts/dia-16/foto-16-7.jpg', caption: 'Viaje a Bilvaooo' },
      { type: 'image', src: '/gifts/dia-16/foto-16-8.jpg', caption: 'Viaje a Bilvaooo' },
      { type: 'video', src: '/gifts/dia-16/video-16-1.mp4', caption: 'Viaje a Bilvaooo' },
      { type: 'video', src: '/gifts/dia-16/video-16-2.mp4', caption: 'Viaje a Bilvaooo' },
    ] }, // AGOSTO
  { day: 17, type: 'carousel', title: 'Día 17', items: [
      { type: 'image', src: '/gifts/dia-17/foto-17-1.jpg', caption: 'Que romántico :3.' },
      { type: 'image', src: '/gifts/dia-17/foto-17-2.jpeg', caption: 'Holi caracoli!' },
      { type: 'image', src: '/gifts/dia-17/foto-17-3.jpg', caption: 'Y eso?!??!?' },
      { type: 'image', src: '/gifts/dia-17/foto-17-4.jpg', caption: 'Uyyuyuyuy' },
      { type: 'image', src: '/gifts/dia-17/foto-17-5.jpg', caption: 'Culpa del arbolito pendejo' },
      { type: 'image', src: '/gifts/dia-17/foto-17-6.jpeg', caption: 'UY UN GORDITO' },
      { type: 'audio', src: '/gifts/dia-17/audio-17-1.mp3', caption: 'Sin palabras...' },
    ] }, // SEPTIEMBRE
  { day: 18, type: 'carousel', title: 'Mención honorífica pt. 2', items: [
      { type: 'image', src: '/gifts/dia-18/foto-18-1.jpeg', caption: 'Tenía que hacerme el guapo' },
      { type: 'image', src: '/gifts/dia-18/foto-18-2.jpg', caption: 'Lo siento mi amor' },
      { type: 'image', src: '/gifts/dia-18/foto-18-3.jpeg', caption: 'Me pasé en este día en verdad' },
      { type: 'image', src: '/gifts/dia-18/foto-18-4.jpg', caption: 'Pero quería que vieras' },
      { type: 'image', src: '/gifts/dia-18/foto-18-5.jpg', caption: 'Que novio tan apuesto tienes' },
      { type: 'image', src: '/gifts/dia-18/foto-18-6.jpg', caption: 'Mira mira mira' },
      { type: 'image', src: '/gifts/dia-18/foto-18-7.jpg', caption: 'Menuda barbaridad de fotos' },
      { type: 'image', src: '/gifts/dia-18/foto-18-8.jpeg', caption: 'Aprovecho para decirte' },
      { type: 'image', src: '/gifts/dia-18/foto-18-9.jpeg', caption: 'Te amo mucho mi amor' },
      { type: 'image', src: '/gifts/dia-18/foto-18-10.jpg', caption: 'Esta es un espectáculo' },
    ] }, // SEPTIEMBRE
  { day: 19, type: 'carousel', title: 'Primera mitad de octubre', items: [
      { type: 'image', src: '/gifts/dia-19/foto-19-1.jpg', caption: 'ANIVERSARIOOO' },
      { type: 'image', src: '/gifts/dia-19/foto-19-2.jpeg', caption: 'ANIVERSARIOOO' },
      { type: 'image', src: '/gifts/dia-19/foto-19-3.jpg', caption: 'ANIVERSARIOOO' },
      { type: 'image', src: '/gifts/dia-19/foto-19-4.jpg', caption: 'Comida riquita riquita' },
      { type: 'image', src: '/gifts/dia-19/foto-19-5.jpg', caption: 'Comida riquita riquita' },
      { type: 'image', src: '/gifts/dia-19/foto-19-6.jpg', caption: 'Comida riquita riquita' },
      { type: 'image', src: '/gifts/dia-19/foto-19-7.jpg', caption: 'Día de parque muy lindo (te amo)' },
      { type: 'image', src: '/gifts/dia-19/foto-19-8.jpg', caption: 'Día de parque muy lindo (te amo)' },
      { type: 'image', src: '/gifts/dia-19/foto-19-9.jpg', caption: 'Día de parque muy lindo (te amo)' },
      { type: 'video', src: '/gifts/dia-19/video-19-1.mp4', caption: 'Día de parque muy lindo (te amo)' },
      { type: 'video', src: '/gifts/dia-19/video-19-2.mp4', caption: 'Día de parque muy lindo (te amo)' },
      { type: 'image', src: '/gifts/dia-19/foto-19-10.jpg', caption: 'Día de parque muy lindo (te amo)' },
      { type: 'image', src: '/gifts/dia-19/foto-19-11.jpg', caption: 'Día de parque muy lindo (te amo)' },
      { type: 'image', src: '/gifts/dia-19/foto-19-12.jpg', caption: 'Día de parque muy lindo (te amo)' },
      { type: 'video', src: '/gifts/dia-19/video-19-3.mp4', caption: 'Día de parque muy lindo (te amo)' },
      { type: 'image', src: '/gifts/dia-19/foto-19-13.jpg', caption: 'Día de parque muy lindo (te amo)' },
    ] }, // OCTUBRE
  { day: 20, type: 'carousel', title: 'Segunda mitad de octubre', items: [
      { type: 'video', src: '/gifts/dia-20/video-20-1.mp4', caption: 'Momento rata' },
      { type: 'video', src: '/gifts/dia-20/video-20-2.mp4', caption: 'Momento rata' },
      { type: 'image', src: '/gifts/dia-20/foto-20-1.jpg', caption: 'Día de parque :3' },
      { type: 'image', src: '/gifts/dia-20/foto-20-2.jpg', caption: 'Día de parque :3' },
      { type: 'image', src: '/gifts/dia-20/foto-20-3.jpg', caption: 'Día de parque :3' },
      { type: 'image', src: '/gifts/dia-20/foto-20-4.jpg', caption: 'Día de parque :3' },
      { type: 'image', src: '/gifts/dia-20/foto-20-5.jpeg', caption: 'Día de parque :3' },
      { type: 'image', src: '/gifts/dia-20/foto-20-6.jpg', caption: 'Histórico' },
      { type: 'video', src: '/gifts/dia-20/video-20-3.mp4', caption: ':3' },
    ] }, // OCTUBRE
  { day: 21, type: 'carousel', title: 'Noviembre :3', items: [
      { type: 'image', src: '/gifts/dia-21/foto-21-1.jpg', caption: 'Estoy guapo o no?' },
      { type: 'image', src: '/gifts/dia-21/foto-21-2.jpg', caption: 'Aquí con tu gatito' },
      { type: 'image', src: '/gifts/dia-21/foto-21-3.jpeg', caption: 'Este día fue surrealista la verdad' },
      { type: 'video', src: '/gifts/dia-21/video-21-1.mp4', caption: 'Jijijijjiji' },
      { type: 'video', src: '/gifts/dia-21/video-21-2.mp4', caption: 'Día de Ikeaaaa' }
    ] }, // NOVIEMBRE
  { day: 22, type: 'carousel', title: 'Día 22', items: [
      { type: 'image', src: '/gifts/dia-22/foto-22-1.jpg', caption: 'Atardecer de caracolis' },
      { type: 'image', src: '/gifts/dia-22/foto-22-2.jpg', caption: 'Atardecer de caracolis' },
      { type: 'image', src: '/gifts/dia-22/foto-22-3.jpg', caption: 'Atardecer de caracolis' },
      { type: 'image', src: '/gifts/dia-22/foto-22-4.jpg', caption: 'Atardecer de caracolis' },
      { type: 'image', src: '/gifts/dia-22/foto-22-5.jpg', caption: 'Que guapa te ves 🩵' },
      { type: 'image', src: '/gifts/dia-22/foto-22-6.jpg', caption: 'ocho mil fotos y un par buenas 🥲' },
      { type: 'image', src: '/gifts/dia-22/foto-22-7.jpg', caption: 'Bonus clip' },
      { type: 'image', src: '/gifts/dia-22/foto-22-8.jpg', caption: 'Bonus clip 2' }
    ] }, // NOVIEMBRE
  { day: 23, type: 'carousel', title: 'Diciembre', items: [
      { type: 'image', src: '/gifts/dia-23/foto-23-12.jpg', caption: 'Eres mi lugar seguro' },
      { type: 'image', src: '/gifts/dia-23/foto-23-2.jpg', caption: 'Mi sonrisa diaria' },
      { type: 'image', src: '/gifts/dia-23/foto-23-3.jpg', caption: 'La luz de mi vida' },
      { type: 'image', src: '/gifts/dia-23/foto-23-4.jpg', caption: 'El calor que me hace falta' },
      { type: 'image', src: '/gifts/dia-23/foto-23-5.jpg', caption: 'La que me contagia felicidad' },
      { type: 'image', src: '/gifts/dia-23/foto-23-6.jpg', caption: 'La que me alegra siempre' },
      { type: 'image', src: '/gifts/dia-23/foto-23-7.jpg', caption: 'Mi estrella favorita' },
      { type: 'image', src: '/gifts/dia-23/foto-23-8.jpg', caption: 'Que nunca deja de brillar' },
      { type: 'image', src: '/gifts/dia-23/foto-23-9.jpg', caption: 'Mi princesa Disney' },
      { type: 'image', src: '/gifts/dia-23/foto-23-10.jpg', caption: 'Y yo tu principe (espero)' },
      { type: 'image', src: '/gifts/dia-23/foto-23-11.jpg', caption: 'El amor de mi vida' },
      { type: 'image', src: '/gifts/dia-23/foto-23-1.jpg', caption: 'Te deseo' },
      { type: 'video', src: '/gifts/dia-23/video-23-1.mp4', caption: 'Feliz Navidad mi amor' }
    ] }, // DICIEMBRE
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