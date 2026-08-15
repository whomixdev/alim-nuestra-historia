export type Letter = {
  id: string;
  title: string;
  preview: string;
  text: string;
  unlockDate?: string;
};

export const letters: Letter[] = [
  { id: "miss-you", title: "Para cuando me extrañes", preview: "Un pedacito de mí para acortar cualquier distancia.", text: "Si alguna vez me extrañas, vuelve a estas palabras. Aquí queda guardado un abrazo, de esos que no necesitan prisa ni explicación." },
  { id: "sad", title: "Para cuando estés triste", preview: "Ábrela en uno de esos días grises.", text: "No tienes que estar bien todo el tiempo. Descansa, respira y recuerda que no tienes que atravesarlo todo sola." },
  { id: "smile", title: "Para cuando necesites sonreír", preview: "Una pequeña pausa bonita.", text: "Ojalá esta carta consiga regalarte aunque sea una sonrisa pequeña. Esa ya sería una razón suficiente para haberla escrito." },
  { id: "love", title: "Para recordarte cuánto te quiero", preview: "Por si algún día las palabras se quedan cortas.", text: "Te quiero en lo sencillo: en las conversaciones, en las pausas, en los planes y en todo lo que todavía nos falta descubrir." },
  { id: "confidence", title: "Para cuando dudes de ti", preview: "Mírate por un momento con mis ojos.", text: "Hay mucho en ti que merece admiración. No olvides la fuerza con la que sigues, incluso cuando tú misma no alcanzas a verla." },
  { id: "sleep", title: "Para cuando no puedas dormir", preview: "Palabras suaves para una noche larga.", text: "Cierra los ojos. Imagina un lugar tranquilo y deja que el día termine. Mañana habrá otra oportunidad y este rincón seguirá aquí." },
  { id: "future", title: "Para nuestro futuro", preview: "Una página que todavía estamos escribiendo.", text: "No sé exactamente cómo se verán todos nuestros próximos capítulos, pero sí sé que quiero llenarlos de cuidado, paciencia y muchos recuerdos." },
  { id: "forever", title: "La carta que nunca quiero terminar", preview: "Porque algunas historias merecen otra página.", text: "Esta carta no termina aquí. Continuará en cada detalle, en cada fotografía y en todo aquello que decidamos construir juntos." },
];

export const feelingCards = [
  { icon: "🌷", title: "Tu sonrisa", words: ["calma", "ternura", "luz", "hogar"] },
  { icon: "◌", title: "Tu mirada", words: ["verdad", "complicidad", "paz", "magia"] },
  { icon: "🎀", title: "Tu forma de ser", words: ["auténtica", "dulce", "valiente", "única"] },
  { icon: "♡", title: "Tus pequeños detalles", words: ["cuidado", "presencia", "cariño", "memoria"] },
  { icon: "✦", title: "Lo que admiro de ti", words: ["fuerza", "esencia", "corazón", "constancia"] },
  { icon: "☾", title: "Lo que me haces sentir", words: ["tranquilidad", "alegría", "ilusión", "futuro"] },
];

const reasonSeeds = [
  "Tu manera de iluminar incluso los días tranquilos", "La calma que encuentro cuando hablamos", "La sinceridad que llevas contigo", "Tu forma de cuidar a quienes quieres", "La dulzura de tus pequeños gestos", "La fuerza que aparece cuando más la necesitas", "La emoción de imaginar nuevos recuerdos contigo", "Tu forma de hacer especial lo cotidiano", "La paz que puede caber en una conversación", "Tu risa cuando llega sin avisar",
  "La ternura que vive en tus palabras", "La manera en que sigues adelante", "Tu curiosidad por descubrir cosas nuevas", "La confianza que vamos construyendo", "Todo lo que expresas incluso cuando callas", "La ilusión que traen nuestros planes", "La forma en que conviertes un momento simple en recuerdo", "Tu sensibilidad para notar los detalles", "La alegría de saber que existes", "La honestidad de tu corazón",
  "La complicidad que nace poco a poco", "Tu capacidad de sorprenderme", "La calidez de tu compañía", "Tus sueños y la forma en que los defiendes", "La manera en que haces sentir cercana la distancia", "Tus ocurrencias inesperadas", "La tranquilidad de poder ser yo contigo", "El brillo especial de tus emociones", "Tu paciencia en los momentos importantes", "La forma en que una palabra tuya cambia mi día",
  "Lo bonito de aprender juntos", "Tu lado sensible", "Tu valentía aunque a veces no la notes", "La manera en que escuchas", "La esperanza que despiertas en mí", "La emoción de volver a encontrarnos", "La historia que todavía podemos escribir", "Tus silencios cómodos", "La autenticidad con la que vives", "La forma en que proteges lo que amas",
  "Tu manera de celebrar las cosas pequeñas", "Cada nueva versión de ti", "La confianza de contarnos lo que sentimos", "La sensación de hogar que puede traer tu presencia", "Tu forma de mirar el futuro", "La delicadeza de algunos de tus gestos", "La alegría que aparece al pensar en ti", "Tu capacidad de volver bonito un recuerdo", "La ilusión de conocerte cada día un poco más", "La libertad de compartir contigo",
  "La forma en que tu nombre ya guarda tantas emociones", "Tu manera de hacerme querer cuidar mejor los detalles", "Las conversaciones que se alargan sin darnos cuenta", "Los momentos que aún no tienen fotografía", "Tu energía cuando algo te emociona", "La confianza que crece con el tiempo", "Tu forma de mostrar cariño", "La paciencia que tienen los vínculos verdaderos", "La forma en que me inspiras a dar lo mejor", "La paz de saber que podemos hablar",
  "Las risas que todavía nos debemos", "Los lugares que algún día podremos conocer", "La belleza de avanzar sin apresurarnos", "Tu manera de ser irrepetible", "La emoción detrás de cada reencuentro", "Tu forma de guardar lo importante", "La certeza de que cada detalle cuenta", "La posibilidad de construir algo bonito", "Tu manera de convertir un día cualquiera en uno especial", "La confianza de compartir nuestros miedos",
  "La emoción de imaginar una fotografía nueva", "Tu capacidad para volver a intentarlo", "Lo mucho que expresan tus ojos", "La forma en que tus logros también me alegran", "La paciencia de aprender nuestras formas de querer", "La compañía incluso en los días normales", "Lo bonito de nuestras diferencias", "La forma en que podemos crecer juntos", "Tu presencia en mis pensamientos inesperados", "La sencillez de algunos momentos contigo",
  "La esperanza de todo lo que viene", "Tu manera de hacer que el tiempo se sienta distinto", "El cariño que cabe en una pequeña palabra", "Tu forma de llenar de significado una canción", "Los recuerdos que se quedan sin esfuerzo", "La tranquilidad de caminar paso a paso", "Tu esencia, incluso en los días difíciles", "La emoción de poder sorprenderte", "La manera en que me importan tus alegrías", "Todo lo que todavía quiero agradecerte",
  "La belleza de verte creer en ti", "La forma en que tu felicidad también me importa", "Los planes que todavía son solo sueños", "La emoción de crear este lugar para ti", "Cada capítulo que nos trajo hasta aquí", "La forma en que seguimos descubriéndonos", "La intención detrás de cada detalle", "La posibilidad de escribir muchas páginas más", "Porque contigo siempre encuentro otra razón", "Porque eres Alim, y esa ya es una razón completa",
];

export const reasons = reasonSeeds.map((text, index) => ({
  id: index + 1,
  text,
  category: (["sentimiento", "detalle", "futuro", "especial"] as const)[index % 4],
}));

export const songs = [
  { title: "Niña Bonita (Versión Acústica)", artist: "Dstance", youtubeId: "Iq-YwZI6Mb4", note: "Para comenzar la rocola con una canción dulce, cercana y hecha para dedicar." },
  { title: "Siesta Freestyle", artist: "Lewis OfMan", youtubeId: "MLZj56EZzBc", note: "Una canción ligera para esos momentos en los que el mundo puede esperar." },
  { title: "No veo la hora", artist: "Noel Schajris", youtubeId: "cCXOMSS7Y-Q", note: "Porque hay encuentros que uno desea incluso antes de que llegue el momento." },
  { title: "Kilómetros", artist: "Sin Bandera", youtubeId: "oR5rpFzaBaA", note: "Para recordar que una distancia nunca cuenta toda la historia." },
  { title: "Eres mi bien", artist: "Grupo 5 y Noel Schajris", youtubeId: "WeaBzs9RyPU", note: "Una última canción para decir, sin complicarlo, cuánto significa alguien para ti." },
];

export const worldItems = [
  { icon: "🌻", title: "Flores", text: "Un rincón para guardar sus favoritas y lo que significan." },
  { icon: "♫", title: "Música", text: "Canciones que algún día tendrán una historia propia." },
  { icon: "◫", title: "Películas", text: "Historias para ver juntos, una noche tranquila." },
  { icon: "☾", title: "Curiosidades", text: "Pequeñas cosas que hacen que Alim sea Alim." },
  { icon: "♡", title: "Detalles", text: "Eso que parece pequeño, pero termina importándolo todo." },
  { icon: "✦", title: "Sueños", text: "Ideas y metas que merecen un lugar donde crecer." },
];

export const futureCards = [
  ["Un amanecer", "Ver cómo empieza un día nuevo y quedarnos un rato más, sin prisa."],
  ["Nuestro próximo lugar", "Conocer juntos un sitio que todavía no forma parte de nuestras fotografías."],
  ["Cada día 13", "Hacer de nuestro día una pausa para recordar por qué seguimos eligiéndonos."],
  ["Celebrar tus logros", "Estar presente en tus avances, incluso en los que parecen pequeños."],
  ["Una foto sin planear", "Guardar uno de esos momentos que salen bonitos precisamente porque no se prepararon."],
  ["Muchas páginas más", "Seguir construyendo una historia real, con paciencia, cariño y nuevos recuerdos."],
];

export const promises = [
  "Escucharte incluso cuando sea difícil encontrar las palabras.",
  "Cuidar los pequeños detalles que hacen grande una historia.",
  "Celebrar tus avances y acompañarte en tus días lentos.",
  "Seguir aprendiendo la mejor manera de quererte.",
  "Recordar que toda historia bonita también necesita paciencia.",
  "Hablar contigo con sinceridad, incluso cuando una conversación sea difícil.",
  "No dar por sentado el cariño que vamos construyendo.",
  "Respetar tus sueños y animarte a perseguirlos.",
  "Hacer espacio para reír, descansar y volver a empezar.",
  "Guardar cada día 13 como una fecha que habla de nosotros.",
  "Convertir los errores en una oportunidad para hacerlo mejor.",
  "Seguir escribiendo esta historia con hechos, no solamente con palabras.",
];
