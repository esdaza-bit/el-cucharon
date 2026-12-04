/* ==========================================================
   El Cucharón · data.js
   Recetario local de la casa (datos que filtra main.js)
   ========================================================== */

const RECETAS = [
  {
    id: 1, nombre: 'Tortilla de patatas', categoria: 'principal', dificultad: 'media',
    tiempo: 40, raciones: 4, icono: '🥔',
    ingredientes: ['6 huevos', '4 patatas', '1 cebolla', 'Aceite de oliva', 'Sal'],
    pasos: 'Pela y corta las patatas y la cebolla. Fríelas a fuego medio hasta que estén tiernas. Escúrrelas, mézclalas con los huevos batidos y cuaja la tortilla por ambos lados.'
  },
  {
    id: 2, nombre: 'Gazpacho andaluz', categoria: 'entrante', dificultad: 'fácil',
    tiempo: 15, raciones: 4, icono: '🍅',
    ingredientes: ['1 kg de tomate', '1 pepino', '1 pimiento verde', '1 diente de ajo', 'Aceite, vinagre y sal'],
    pasos: 'Trocea todas las verduras, tritúralas con el aceite, el vinagre y la sal, cuela la mezcla y déjala enfriar en la nevera al menos una hora.'
  },
  {
    id: 3, nombre: 'Paella valenciana', categoria: 'principal', dificultad: 'difícil',
    tiempo: 75, raciones: 6, icono: '🥘',
    ingredientes: ['400 g de arroz bomba', 'Pollo y conejo', 'Judía verde y garrofó', 'Tomate rallado', 'Azafrán', 'Romero'],
    pasos: 'Sofríe la carne y las verduras, añade el tomate, el agua y el azafrán. Cuando hierva, reparte el arroz y cuece 18 minutos sin remover. Deja reposar 5 minutos.'
  },
  {
    id: 4, nombre: 'Croquetas de jamón', categoria: 'entrante', dificultad: 'media',
    tiempo: 60, raciones: 6, icono: '🧆',
    ingredientes: ['100 g de jamón serrano', '80 g de mantequilla', '90 g de harina', '1 l de leche', 'Huevo y pan rallado'],
    pasos: 'Haz una bechamel espesa con la mantequilla, la harina y la leche, añade el jamón picado y deja enfriar. Forma las croquetas, rebózalas y fríelas.'
  },
  {
    id: 5, nombre: 'Crema catalana', categoria: 'postre', dificultad: 'media',
    tiempo: 30, raciones: 4, icono: '🍮',
    ingredientes: ['500 ml de leche', '4 yemas', '100 g de azúcar', '20 g de maicena', 'Canela y piel de limón'],
    pasos: 'Infusiona la leche con la canela y el limón. Mezcla las yemas con azúcar y maicena, añade la leche y cuece hasta espesar. Enfría y quema azúcar por encima.'
  },
  {
    id: 6, nombre: 'Lentejas estofadas', categoria: 'principal', dificultad: 'fácil',
    tiempo: 50, raciones: 4, icono: '🍲',
    ingredientes: ['300 g de lentejas', '1 chorizo', '1 zanahoria', '1 patata', 'Pimentón'],
    pasos: 'Pon todos los ingredientes troceados en la olla con agua, añade el pimentón y cuece a fuego lento unos 45 minutos hasta que las lentejas estén tiernas.'
  },
  {
    id: 7, nombre: 'Pan con tomate', categoria: 'entrante', dificultad: 'fácil',
    tiempo: 5, raciones: 2, icono: '🍞',
    ingredientes: ['Pan de payés', '2 tomates maduros', 'Aceite de oliva virgen extra', 'Sal'],
    pasos: 'Tuesta el pan, frota el tomate cortado por la mitad, aliña con aceite y una pizca de sal.'
  },
  {
    id: 8, nombre: 'Arroz con leche', categoria: 'postre', dificultad: 'fácil',
    tiempo: 45, raciones: 6, icono: '🍚',
    ingredientes: ['150 g de arroz', '1 l de leche', '120 g de azúcar', 'Canela en rama', 'Piel de limón'],
    pasos: 'Cuece el arroz en la leche con la canela y el limón a fuego suave, removiendo, durante 40 minutos. Añade el azúcar al final y sirve con canela molida.'
  },
  {
    id: 9, nombre: 'Pulpo a la gallega', categoria: 'principal', dificultad: 'difícil',
    tiempo: 60, raciones: 4, icono: '🐙',
    ingredientes: ['1 pulpo de 2 kg', 'Patatas', 'Pimentón de la Vera', 'Sal gorda', 'Aceite de oliva'],
    pasos: 'Asusta el pulpo tres veces en agua hirviendo y cuécelo unos 40 minutos. Córtalo con tijera sobre las patatas cocidas y aliña con pimentón, sal y aceite.'
  },
  {
    id: 10, nombre: 'Salmorejo cordobés', categoria: 'entrante', dificultad: 'fácil',
    tiempo: 15, raciones: 4, icono: '🥣',
    ingredientes: ['1 kg de tomate', '200 g de pan', '1 diente de ajo', '150 ml de aceite', 'Huevo duro y jamón'],
    pasos: 'Tritura el tomate con el pan, el ajo y la sal, añade el aceite poco a poco hasta emulsionar. Sirve frío con huevo duro y jamón picado.'
  },
  {
    id: 11, nombre: 'Torrijas', categoria: 'postre', dificultad: 'media',
    tiempo: 35, raciones: 6, icono: '🥖',
    ingredientes: ['1 barra de pan del día anterior', '1 l de leche', '2 huevos', 'Azúcar y canela', 'Aceite para freír'],
    pasos: 'Remoja las rebanadas de pan en leche infusionada, pásalas por huevo, fríelas y rebózalas en azúcar con canela.'
  },
  {
    id: 12, nombre: 'Fabada asturiana', categoria: 'principal', dificultad: 'media',
    tiempo: 150, raciones: 6, icono: '🫘',
    ingredientes: ['500 g de fabes', 'Compango (chorizo, morcilla, panceta)', 'Azafrán', 'Agua'],
    pasos: 'Deja las fabes en remojo la noche anterior. Cuécelas con el compango a fuego muy lento unas 2 horas y media, "asustándolas" con agua fría de vez en cuando.'
  }
];
