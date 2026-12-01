import { useState } from "react";
import logoImg from "./imports/Logo.jpg";
import car1 from "./imports/WhatsApp_Image_2026-09-13_at_11.13.46_AM.jpeg";
import car3 from "./imports/WhatsApp_Image_2026-09f-13_at_11.13.46_AM.jpeg";
import car4 from "./imports/WhatsApp_Image_2f026-09-13_at_11.13.47_AM.jpeg";
import car4Thumb from "./imports/images__2_-Photoroom-9.png";
import car1Thumb from "./imports/5-8.png";
import car1Main from "./imports/5-9.png";
import car4Main from "./imports/images__2_-Photoroom-10.png";
import aguasClarasMain from "./imports/atlantico_1.png";
import colonShoppingMain from "./imports/1001912455.png";
import panamaCitySecond from "./imports/file_00000000c1c481f59b9df7f20e78b82f.png";
import tocumenStopoverMain from "./imports/file_00000000e77081f5b22c5e0d5b5087a12027.png";
import sanBlasThird from "./imports/san_blas_1.jpeg";
import sanBlasMain from "./imports/sanblas_nueva_1.jpeg";
import sanBlasCabanaPalmeras from "./imports/san_blas_cabana_palmeras.jpeg";
import sanBlasCabanasMar from "./imports/san_blas_cabanas_mar.jpeg";
import sanBlasIslaAguaCristalina from "./imports/san_blas_isla_agua_cristalina.png";
import monkeyIslandMain from "./imports/mono3-3.png";
import monkeyIslandSecond from "./imports/mono_2.png";
import monkeyIslandThird from "./imports/isla_mono_.png";
import emberaMain from "./imports/embe.jpeg";
import emberaSecond from "./imports/embe2.jpeg";
import emberaThird from "./imports/embe_3.png";
import aguasClarasThird from "./imports/atlantico.png";
import aguasClarasSecond from "./imports/alantico_3.jpeg";
import aguasClarasPuenteFrontal from "./imports/aguas_claras_puente_frontal.png";
import aguasClarasPuenteLateral from "./imports/aguas_claras_puente_lateral.png";
import aguasClarasColon2000 from "./imports/aguas_claras_colon_2000.jpeg";
import aguasClarasGrupoVisitantes from "./imports/aguas_claras_grupo_visitantes.png";
import sanBlasSecond from "./imports/sanblas_nueva_2.jpeg";
import airportHotelMain from "./imports/aerepu.jpeg";
import airportHotelSecond from "./imports/aereo3.jpeg";
import airportHotelThird from "./imports/aereo.jpeg";
import pacificBeachesMain from "./imports/Traslado_playa_del_Pacifico2.jpg.jpeg";
import pacificBeachesSecond from "./imports/Traslado_playa_del_Pacifico.jpg-1.jpeg";
import pacificBeachesThird from "./imports/Traslado_playa_del_Pacifico3.jpg-1.jpeg";
import atlanticCoastMain from "./imports/colon_14.jpeg";
import atlanticCoastSecond from "./imports/tour_atlantico5.jpeg";
import atlanticCoastThird from "./imports/tour_atlantico-2.jpeg";
import atlanticCoastIslaGrande from "./imports/tour_oceano_atlantico_isla_grande.jpeg";
import pacificHotelsMain from "./imports/Hotel_-PLAYA_DEL_PACI.jpeg";
import pacificHotelsSecond from "./imports/aereopuero_hotel_3.jpeg";
import pacificHotelsThird from "./imports/Hotel_-PLAYA_DEL_PACI2-1.jpeg";
import panamaCityBiomuseo from "./imports/ciudad_panama_biomuseo.png";
import panamaCityVieja from "./imports/ciudad_panama_vieja.png";
import panamaCityCintaCostera from "./imports/ciudad_panama_cinta_costera.png";
import panamaCityMercadoArtesanias from "./imports/ciudad_panama_mercado_artesanias.png";
import panamaCityAreaBancaria from "./imports/ciudad_panama_area_bancaria.png";
import panamaCityCanalMiraflores from "./imports/ciudad_panama_canal_miraflores.png";
import panamaCityCascoAntiguo from "./imports/ciudad_panama_casco_antiguo.png";
import panamaCityCascoAtardecer from "./imports/ciudad_panama_casco_atardecer.png";
import antonValleySecond from "./imports/Anton_.jpeg";
import antonValleyThird from "./imports/Anton_2.jpeg.png";
import antonValleyMain from "./imports/anton_3.png";
import antonValleyButterflyHouse from "./imports/anton_mariposario_anartia.png";
import antonValleyWaterfall from "./imports/anton_cascada.png";
import antonValleyFrogs from "./imports/anton_ranas.png";
import antonValleyMountains from "./imports/anton_montanas_atardecer.png";
import antonValleyHotSprings from "./imports/anton_pozos_termales.png";
import antonValleyMountainTrail from "./imports/anton_sendero_montana.png";

const MAX_GALLERY_IMAGES = 10;

// Cada tarjeta puede tener entre 1 y 10 fotos; solo agrega nuevas rutas o URLs cuando las necesites.
const createGallery = (...images: string[]) => images.slice(0, MAX_GALLERY_IMAGES);

const airportHotelGallery = createGallery(
  airportHotelMain,
  airportHotelSecond,
  airportHotelThird,
);

const pacificHotelsGallery = createGallery(
  pacificHotelsMain,
  pacificHotelsSecond,
  pacificHotelsThird,
);

const colonShoppingGallery = createGallery(
  colonShoppingMain,
);

const panamaCityGallery = createGallery(
  panamaCityCascoAtardecer,
  panamaCitySecond,
  panamaCityBiomuseo,
  panamaCityVieja,
  panamaCityCintaCostera,
  panamaCityMercadoArtesanias,
  panamaCityAreaBancaria,
  panamaCityCanalMiraflores,
  panamaCityCascoAntiguo,
);

const tocumenStopoverGallery = createGallery(
  tocumenStopoverMain,
  "https://images.unsplash.com/photo-1561588779-25db6ec67cf1?w=900&h=600&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1642469649318-6241cd0fe88e?w=900&h=600&fit=crop&auto=format",
);

const atlanticCoastGallery = createGallery(
  atlanticCoastMain,
  atlanticCoastSecond,
  atlanticCoastThird,
  atlanticCoastIslaGrande,
);

const sanBlasGallery = createGallery(
  sanBlasMain,
  sanBlasSecond,
  sanBlasThird,
  sanBlasCabanaPalmeras,
  sanBlasCabanasMar,
  sanBlasIslaAguaCristalina,
);

const pacificBeachesGallery = createGallery(
  pacificBeachesMain,
  pacificBeachesSecond,
  pacificBeachesThird,
);

const monkeyIslandGallery = createGallery(
  monkeyIslandMain,
  monkeyIslandSecond,
  monkeyIslandThird,
);

const antonValleyGallery = createGallery(
  antonValleyButterflyHouse,
  antonValleyMain,
  antonValleySecond,
  antonValleyThird,
  antonValleyWaterfall,
  antonValleyFrogs,
  antonValleyMountains,
  antonValleyHotSprings,
  antonValleyMountainTrail,
);

const emberaGallery = createGallery(
  emberaMain,
  emberaSecond,
  emberaThird,
);

const aguasClarasGallery = createGallery(
  aguasClarasGrupoVisitantes,
  aguasClarasMain,
  aguasClarasSecond,
  aguasClarasThird,
  aguasClarasPuenteFrontal,
  aguasClarasPuenteLateral,
  aguasClarasColon2000,
);

const services = [
  {
    id: 1,
    emoji: "✈️🏨",
    category: "Transporte",
    title: "Aeropuerto → Hotel",
    subtitle: "Traslado Directo ",
    description: "Traslado cómodo y puntual entre el Aeropuerto Internacional de Tocumen y tu hotel en Ciudad de Panamá.",
    includes: ["Traslado directo desde la terminal hasta tu hotel\u00A0\u00A0\u00A0", "Agua y snacks"],
    basePersons: "1 – 2 personas",
    basePrice: 30,
    extraLabel: "Persona adicional",
    extraPrice: 5,
    color: "primary",
    images: airportHotelGallery,
    options: null,
  },
  {
    id: 2,
    emoji: "🌊🏖️",
    category: "Transporte",
    title: "Aeropuerto → Hoteles de Playas del Pacífico",
    subtitle: "Transporte Privado",
    description: "Viaja directo desde el aeropuerto a los hoteles de playa en el Océano Pacífico panameño.",
    includes: ["Traslado en auto,ida y vuelta", "Agua,sodas,frutas y snacks"],
    basePersons: "1 – 4 personas",
    basePrice: 250,
    extraLabel: "Persona adicional",
    extraPrice: 15,
    color: "accent",
    images: pacificHotelsGallery,
    options: null,
  },
  {
    id: 3,
    emoji: "🛍️🏙️",
    category: "Tour",
    title: "Zona Libre de Colón",
    subtitle: "",
    description: "¡El paraíso de las compras te espera! Visita la zona franca más grande de América y la segunda del mundo: un enclave logístico de Panamá con las mejores marcas libres de impuestos. Salidas desde el centro de la ciudad o el aeropuerto.",
    includes: ["Traslado en auto,ida y vuelta", "Agua,sodas,frutas y snacks"],
    excludes: ["Boletos de entrada"],
    basePersons: "1 – 4 personas",
    basePrice: 200,
    extraLabel: "Persona adicional",
    extraPrice: 15,
    color: "primary",
    images: colonShoppingGallery,
    options: [
      "Salida desde el Centro de la Ciudad",
      "Salida directo desde el Aeropuerto",
    ],
  },
  {
    id: 4,
    emoji: "🏛️🦜",
    category: "Tour",
    title: "Ciudad de Panamá",
    subtitle: "Tour de 5 Horas • 2 opciones",
    description: "Descubre la historia, cultura y arquitectura de Ciudad de Panamá con un guía experto.",
    includes: ["Traslado en auto\u00A0\u00A0", "Agua,sodas,frutas y snacks"],
    excludes: ["Boletos de entrada\u00A0\u00A0\u00A0· Almuerzo"],
    basePersons: "1 – 2 personas",
    basePrice: 150,
    extraLabel: "Persona adicional",
    extraPrice: 15,
    color: "accent",
    images: panamaCityGallery,
    options: null,
    tourOptions: [
      {
        label: "Opción 1",
        stops: ["Panamá La Vieja", "Canal de Panamá", "Calzada de Amador", "Mercado de Artesanías"],
      },
      {
        label: "Opción 2",
        stops: ["Casco Viejo", "Museo del Canal", "Biomuseo", "Mercado de Artesanías"],
      },
    ],
    extension: { label: "Extensión 6–7 horas", price: 35, unit: "por persona" },
  },
  {
    id: 5,
    emoji: "🛫⏱️",
    category: "Tour",
    title: "StopOver en Tocumen",
    subtitle: "Tour durante tu escala",
    description: "Aprovecha tu escala en el Aeropuerto de Tocumen para conocer Ciudad de Panamá.",
    includes: ["Traslado en auto\u00A0\u00A0", "Agua,sodas,frutas y snacks"],
    excludes: ["Boletos de entrada\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0· Almuerzo"],
    basePersons: "1 – 2 personas",
    basePrice: 140,
    extraLabel: "Persona adicional",
    extraPrice: 15,
    color: "primary",
    images: tocumenStopoverGallery,
    options: null,
  },
  {
    id: 6,
    emoji: "🌊🐠",
    category: "Transporte",
    title: "Tour Océano Atlántico",
    subtitle: "Playa La Angosta hasta Isla Grande",
    description: "Explora las hermosas aguas cristalinas y los paradisíacos paisajes caribeños de la Costa Arriba de Colón",
    includes: ["Transporte en auto de ida y vuelta", "Agua, frutas,sodas y snacks"],
    excludes: ["Boletos de entrada", "Boletos de lancha", "Almuerzo"],
    basePersons: "1 – 4 personas",
    basePrice: 300,
    extraLabel: "Persona adicional",
    extraPrice: 15,
    color: "accent",
    images: atlanticCoastGallery,
    options: null,
  },
  {
    id: 7,
    emoji: "🏝️🌺",
    category: "Tour",
    title: "San Blas",
    subtitle: "Pasa Día • Todo Incluido",
    description: "Vive un día inolvidable en las cristalinas aguas de San Blas, territorio del pueblo Guna Yala.",
    includes: ["Transporte terrestre y acuático", "Visita a 2 islas y piscina natural", "Almuerzo y refresco", "Impuestos de puerto y Comarca"],
    stayOptions: ["1 noche / 2 días", "2 noches / 3 días"],
    basePersons: null,
    basePrice: 160,
    priceUnit: "Extranjero ",
    nationalPrice: 110,
    extraLabel: null,
    extraPrice: null,
    color: "primary",
    images: sanBlasGallery,
    options: null,
  },
  {
    id: 8,
    emoji: "🏄🌴",
    category: "Transporte",
    title: "Traslado a las Playas del Pacífico",
    subtitle: " Desde Gorgona hasta Santa Clara ",
    description: "Descubre el Pacífico panameño: disfruta de un día de sol y tranquilidad en Playa del pacifico.",
    includes: ["Transporte\u00A0\u00A0ida y vuelta", "Agua, frutas,sodas y snacks"],
    basePersons: "1 – 4 personas",
    basePrice: 250,
    extraLabel: "Persona adicional",
    extraPrice: 15,
    color: "accent",
    images: pacificBeachesGallery,
    options: null,
  },
  {
    id: 9,
    emoji: "🐒🦋",
    category: "Tour",
    title: "Isla de los Monos • Gamboa",
    subtitle: "Parque Nacional Soberanía - Tour de 3 a 4 Horas\u00A0\u00A0\u00A0",
    description: "Explora la biodiversidad única del Canal de Panamá. Monos, tucanes y flora tropical.",
    includes: ["Traslado completo en auto y lancha", "Agua, frutas,sodas y snacks"],
    basePersons: null,
    basePrice: 95,
    priceUnit: "Por persona ( minimo 3 personas)",
    extraLabel: "4 personas en adelante",
    extraPrice: 90,
    extraUnit: "por persona",
    color: "primary",
    images: monkeyIslandGallery,
    options: null,
  },
  {
    id: 10,
    emoji: "🌋🦚",
    category: "Tour",
    title: "El Valle de Antón",
    subtitle: "Guía Certificado",
    description: "El Valle de Antón, cráter volcánico habitado, te ofrece tres experiencias distintas para todos los gustos.",
    includes: ["Traslado en auto de ida y vuelta", "Acompañamiento de guía certificado", "Agua, frutas,sodas y snacks"],
    excludes: ["Boletos de entrada\u00A0\u00A0\u00A0·Almuerzo\u00A0\u00A0\u00A0·\u00A0\u00A0Propinas"],
    basePersons: "1 – 4 personas",
    basePrice: 250,
    extraLabel: "Persona adicional",
    extraPrice: 20,
    color: "accent",
    images: antonValleyGallery,
    options: null,
  },
  {
    id: 11,
    emoji: "🪶🛶",
    category: "Tour",
    title: "Comunidad Emberá",
    subtitle: "Río Chagres • Aguas del Canal",
    description: "Navega por las aguas del Canal de Panamá para llegar a la comunidad indígena Emberá.",
    includes: ["Traslado en auto y lancha, ida y vuelta", "Charla cultural y danzas tradicionales", "Tatuaje ancestral temporal gratuito (propina opcional)", "Almuerzo con comida local", "Agua, frutas,Sodas y snacks", "Boletos de entrada"],
    basePersons: null,
    basePrice: 140,
    priceUnit: "por persona (mínimo 2 personas)",
    extraLabel: "Persona adicional",
    extraPrice: 80,
    extraUnit: "por persona",
    color: "primary",
    images: emberaGallery,
    options: null,
  },
  {
    id: 12,
    emoji: "⚓🏰",
    category: "Tour",
    title: 'Tour Histórico Atlántico "Aguas Claras"',
    subtitle: "Colón, Canal & Fuerte San Lorenzo",
    description: "El tour más completo del Atlántico. Puente Atlántico, Puerto Colón 2,000, Aguas Claras y Fuerte San Lorenzo.",
    includes: ["Transporte\u00A0\u00A0ida y vuelta", "Agua, frutas,sodas y snacks"],
    excludes: ["Boletos de entrada\u00A0\u00A0\u00A0· Almuerzo"],
    basePersons: "1 – 4 personas",
    basePrice: 400,
    extraLabel: "Persona adicional",
    extraPrice: 90,
    color: "accent",
    images: aguasClarasGallery,
    options: [
      "Paso por el Puente Atlántico",
      "Puerto Colón 2,000",
      "Canal de Panamá — Aguas Claras",
      "Fuerte San Lorenzo",
    ],
  },
];

const fleet = [
  {
    img: car1Main,
    thumb: car1Thumb,
    name: "Chevrolet Suburban Z71",
    tag: "SUV Premium",
    desc: "Potencia y espacio para grupos y equipaje voluminoso",
    pax: "Hasta 7 pasajeros",
    dark: true,
  },
  {
    img: car4Main,
    thumb: car4Thumb,
    name: "Forthing T5L Negro",
    tag: "SUV Moderno",
    desc: "Tecnología de vanguardia y diseño elegante",
    pax: "Hasta 7 pasajeros",
    dark: false,
  },
  {
    img: car3,
    name: "Toyota HiAce",
    tag: "Van Grupal",
    desc: "Capacidad máxima para grupos y tours compartidos",
    pax: "Hasta 12 pasajeros",
    dark: false,
  },
];

type Service = typeof services[0];
type Language = "es" | "en";

const englishServices: Record<number, Partial<Service>> = {
  1: {
    category: "Transportation",
    title: "Airport → Hotel",
    subtitle: "Direct Transfer",
    description: "Comfortable and punctual transfer between Tocumen International Airport and your hotel in Panama City.",
    includes: ["Direct transfer from the terminal to your hotel", "Water and snacks"],
    basePersons: "1–2 people",
    extraLabel: "Additional person",
  },
  2: {
    category: "Transportation",
    title: "Airport → Pacific Beach Hotels",
    subtitle: "Private Transportation",
    description: "Travel directly from the airport to beach hotels on Panama's Pacific coast.",
    includes: ["Round-trip private transportation", "Water, sodas, fruit and snacks"],
    basePersons: "1–4 people",
    extraLabel: "Additional person",
  },
  3: {
    title: "Colón Free Zone",
    description: "A shopper's paradise awaits! Visit the largest free-trade zone in the Americas and the second largest in the world, with top tax-free brands. Departures from downtown or the airport.",
    includes: ["Round-trip private transportation", "Water, sodas, fruit and snacks"],
    excludes: ["Admission tickets"],
    basePersons: "1–4 people",
    extraLabel: "Additional person",
    options: ["Departure from downtown Panama City", "Departure directly from the airport"],
  },
  4: {
    title: "Panama City",
    subtitle: "5-Hour Tour • 2 options",
    description: "Discover the history, culture and architecture of Panama City with an expert guide.",
    includes: ["Private transportation", "Water, sodas, fruit and snacks"],
    excludes: ["Admission tickets", "Lunch"],
    basePersons: "1–2 people",
    extraLabel: "Additional person",
    tourOptions: [
      { label: "Option 1", stops: ["Panamá Viejo", "Panama Canal", "Amador Causeway", "Handicraft Market"] },
      { label: "Option 2", stops: ["Casco Viejo", "Canal Museum", "Biomuseo", "Handicraft Market"] },
    ],
    extension: { label: "6–7 hour extension", price: 35, unit: "per person" },
  },
  5: {
    title: "Tocumen Stopover",
    subtitle: "Tour during your layover",
    description: "Make the most of your layover at Tocumen Airport and discover Panama City.",
    includes: ["Private transportation", "Water, sodas, fruit and snacks"],
    excludes: ["Admission tickets", "Lunch"],
    basePersons: "1–2 people",
    extraLabel: "Additional person",
  },
  6: {
    category: "Transportation",
    title: "Atlantic Ocean Tour",
    subtitle: "La Angosta Beach to Isla Grande",
    description: "Explore the crystal-clear waters and stunning Caribbean scenery of Colón's Costa Arriba.",
    includes: ["Round-trip private transportation", "Water, fruit, sodas and snacks"],
    excludes: ["Admission tickets", "Boat tickets", "Lunch"],
    basePersons: "1–4 people",
    extraLabel: "Additional person",
  },
  7: {
    title: "San Blas",
    subtitle: "Day Trip • All Inclusive",
    description: "Enjoy an unforgettable day in the crystal-clear waters of San Blas, home of the Guna Yala people.",
    includes: ["Ground and boat transportation", "Visit to 2 islands and a natural pool", "Lunch and a soft drink", "Port and regional taxes"],
    stayOptions: ["1 night / 2 days", "2 nights / 3 days"],
    priceUnit: "International visitor",
  },
  8: {
    category: "Transportation",
    title: "Transfer to the Pacific Beaches",
    subtitle: "From Gorgona to Santa Clara",
    description: "Discover Panama's Pacific coast and enjoy a relaxing day by the sea.",
    includes: ["Round-trip transportation", "Water, fruit, sodas and snacks"],
    basePersons: "1–4 people",
    extraLabel: "Additional person",
  },
  9: {
    title: "Monkey Island • Gamboa",
    subtitle: "Soberanía National Park • 3–4 Hour Tour",
    description: "Explore the unique biodiversity of the Panama Canal: monkeys, toucans and tropical flora.",
    includes: ["Round-trip car and boat transportation", "Water, fruit, sodas and snacks"],
    priceUnit: "Per person (minimum 3 people)",
    extraLabel: "4 people or more",
    extraUnit: "per person",
  },
  10: {
    title: "El Valle de Antón",
    subtitle: "Certified Guide",
    description: "El Valle de Antón, an inhabited volcanic crater, offers three unique experiences for every taste.",
    includes: ["Round-trip transportation", "Certified guide", "Water, fruit, sodas and snacks"],
    excludes: ["Admission tickets", "Lunch", "Tips"],
    basePersons: "1–4 people",
    extraLabel: "Additional person",
  },
  11: {
    title: "Emberá Community",
    subtitle: "Chagres River • Canal Waters",
    description: "Sail through the waters of the Panama Canal to reach an Indigenous Emberá community.",
    includes: ["Round-trip car and boat transportation", "Cultural talk and traditional dances", "Complimentary temporary ancestral tattoo (tip optional)", "Local lunch", "Water, fruit, sodas and snacks", "Admission tickets"],
    priceUnit: "Per person (minimum 2 people)",
    extraLabel: "Additional person",
    extraUnit: "per person",
  },
  12: {
    title: 'Atlantic Historical Tour "Aguas Claras"',
    subtitle: "Colón, Canal & Fort San Lorenzo",
    description: "The most complete Atlantic tour: Atlantic Bridge, Colón 2000 Port, Aguas Claras and Fort San Lorenzo.",
    includes: ["Round-trip transportation", "Water, fruit, sodas and snacks"],
    excludes: ["Admission tickets", "Lunch"],
    basePersons: "1–4 people",
    extraLabel: "Additional person",
    options: ["Crossing the Atlantic Bridge", "Colón 2000 Port", "Panama Canal — Aguas Claras", "Fort San Lorenzo"],
  },
};

const localizeServices = (language: Language) =>
  language === "en"
    ? services.map(service => ({ ...service, ...englishServices[service.id] } as Service))
    : services;

const pick = (language: Language, spanish: string, english: string) =>
  language === "es" ? spanish : english;

function FleetSection({ language }: { language: Language }) {
  const [active, setActive] = useState(0);
  const localizedFleet = fleet.map((vehicle, index) => ({
    ...vehicle,
    name: index === 1 ? pick(language, vehicle.name, "Black Forthing T5L") : vehicle.name,
    tag: [
      pick(language, "SUV Premium", "Premium SUV"),
      pick(language, "SUV Moderno", "Modern SUV"),
      pick(language, "Van Grupal", "Group Van"),
    ][index],
    desc: [
      pick(language, vehicle.desc, "Power and space for groups and bulky luggage"),
      pick(language, vehicle.desc, "Cutting-edge technology and elegant design"),
      pick(language, vehicle.desc, "Maximum capacity for groups and shared tours"),
    ][index],
    pax: [
      pick(language, vehicle.pax, "Up to 7 passengers"),
      pick(language, vehicle.pax, "Up to 7 passengers"),
      pick(language, vehicle.pax, "Up to 12 passengers"),
    ][index],
  }));

  return (
    <section className="bg-[#00357a] overflow-hidden">
      {/* Section header */}
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono-label text-xs tracking-[0.3em] text-[#a8c4e8] uppercase mb-2">{pick(language, "Nuestra Flota", "Our Fleet")}</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-white leading-tight">
            {pick(language, "Vehículos de ", "First-class ")}<span className="italic text-[#bc0f1c]">{pick(language, "primera clase", "vehicles")}</span>
          </h2>
        </div>
        <p className="text-sm text-[#a8c4e8] max-w-xs leading-relaxed">
          {pick(language, "Flota moderna, climatizada y con mantenimiento preventivo para tu total seguridad y comodidad.", "A modern, air-conditioned fleet with preventive maintenance for your complete safety and comfort.")}
        </p>
      </div>

      {/* Featured vehicle — large display */}
      <div className="max-w-6xl mx-auto px-6 pb-6">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#001d45] via-[#00245e] to-[#001530] border border-white/10 shadow-2xl">
          {/* Decorative light beam */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-full opacity-20"
              style={{ background: "radial-gradient(ellipse at 50% -10%, #ffffff 0%, transparent 65%)" }}
            />
            {/* Ground reflection line */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </div>

          <div className="relative flex flex-col md:flex-row items-center gap-0 min-h-[340px]">
            {/* Vehicle image */}
            <div className="flex-1 flex items-center justify-center px-8 py-10 relative">
              {localizedFleet.map((v, i) => (
                <img
                  key={i}
                  src={v.img}
                  alt={v.name}
                  className="absolute max-h-60 w-auto object-contain transition-all duration-700"
                  style={{
                    opacity: active === i ? 1 : 0,
                    transform: active === i ? "translateX(0) scale(1)" : "translateX(24px) scale(0.97)",
                    filter: v.dark
                      ? "brightness(1.12) contrast(0.92) drop-shadow(0 16px 40px rgba(0,0,0,0.7))"
                      : "brightness(0.96) contrast(1.06) drop-shadow(0 16px 40px rgba(0,0,0,0.55)) saturate(0.9)",
                    mixBlendMode: "normal",
                  }}
                />
              ))}
              {/* Ground shadow */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-6 rounded-full"
                style={{ background: "radial-gradient(ellipse, rgba(0,0,0,0.45) 0%, transparent 70%)", filter: "blur(8px)" }} />
            </div>

            {/* Info panel */}
            <div className="w-full md:w-72 bg-white/5 backdrop-blur-sm border-t md:border-t-0 md:border-l border-white/10 p-8 flex flex-col gap-5">
              <div>
                <span className="inline-block text-[10px] font-mono-label tracking-widest uppercase bg-[#bc0f1c] text-white px-2.5 py-1 rounded-full mb-3">
                  {localizedFleet[active].tag}
                </span>
                <h3 className="font-display text-2xl font-semibold text-white leading-tight mb-2">
                  {localizedFleet[active].name}
                </h3>
                <p className="text-sm text-[#a8c4e8] leading-relaxed">{localizedFleet[active].desc}</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <span className="text-base">👥</span>
                <span className="font-mono-label text-xs tracking-wide">{localizedFleet[active].pax}</span>
              </div>
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/10">
                {[
                  { icon: "❄️", label: "A/C" },
                  { icon: "📶", label: "WiFi" },
                  { icon: "🧳", label: pick(language, "Maletero", "Luggage") },
                ].map(f => (
                  <div key={f.label} className="flex flex-col items-center gap-1 flex-1">
                    <span className="text-lg">{f.icon}</span>
                    <span className="text-[10px] font-mono-label text-[#a8c4e8] tracking-wide">{f.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Thumbnail selector */}
      <div className="max-w-6xl mx-auto px-6 pb-14">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {localizedFleet.map((v, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative rounded-xl overflow-hidden border-2 transition-all duration-300 group cursor-pointer ${
                active === i
                  ? "border-[#bc0f1c] shadow-lg shadow-[#bc0f1c]/30"
                  : "border-white/10 hover:border-white/30"
              }`}
              style={{ background: "linear-gradient(135deg, #001d45 0%, #00245e 100%)" }}
            >
              <div className="px-4 pt-4 pb-2 flex items-center justify-center h-28">
                <img
                  src={(v as any).thumb ?? v.img}
                  alt={v.name}
                  className="max-h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  style={{
                    filter: v.dark
                      ? "brightness(1.1) contrast(0.93) drop-shadow(0 4px 12px rgba(0,0,0,0.6))"
                      : "brightness(0.95) contrast(1.05) drop-shadow(0 4px 12px rgba(0,0,0,0.4)) saturate(0.9)",
                  }}
                />
              </div>
              <div className={`px-3 pb-3 text-center border-t border-white/10 pt-2 transition-colors ${active === i ? "bg-[#bc0f1c]/10" : ""}`}>
                <p className="text-xs font-semibold text-white truncate">{v.name}</p>
                <p className="text-[10px] font-mono-label text-[#a8c4e8] mt-0.5">{v.tag}</p>
              </div>
              {active === i && (
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-[#bc0f1c]" />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceDetails({ service, language, blueAccent = false }: { service: Service; language: Language; blueAccent?: boolean }) {
  if (!service.includes) return null;

  return (
    <div className="space-y-3 text-sm leading-relaxed">
      <div>
        <p className="font-semibold text-primary mb-1.5">✨ {pick(language, "Incluye", "Includes")}</p>
        <ul className="space-y-1 text-muted">
          {service.includes.map(item => (
            <li key={item} className="flex gap-2">
              <span className="text-primary shrink-0" aria-hidden="true">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      {service.excludes && (
        <div className="rounded-lg bg-bg border border-border p-3">
          <p className={`font-semibold mb-1 ${blueAccent ? "text-primary" : "text-accent"}`}>❌ {pick(language, "No incluye", "Not included")}</p>
          <p className="text-muted">{service.excludes.join(" · ")}</p>
        </div>
      )}
      {service.stayOptions && (
        <div className="rounded-lg bg-bg border border-border p-3">
          <p className="font-semibold text-primary mb-1">🏡 {pick(language, "Opciones de estadía", "Stay options")}</p>
          <p className="text-muted">{service.stayOptions.join(" · ")}</p>
          <p className="text-xs text-muted mt-1">{pick(language, "Consulta disponibilidad y tarifa. El precio de pasa día no aplica a las estadías.", "Ask about availability and rates. The day-trip price does not apply to overnight stays.")}</p>
        </div>
      )}
    </div>
  );
}

function ServiceCard({ service, onBook, language }: { service: Service; onBook: (s: Service) => void; language: Language }) {
  const [expanded, setExpanded] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const hasTourOptions = "tourOptions" in service && (service as any).tourOptions;
  const gallery = service.images;
  const showPreviousImage = () => setActiveImage(current => (current - 1 + gallery.length) % gallery.length);
  const showNextImage = () => setActiveImage(current => (current + 1) % gallery.length);

  return (
    <>
      <article className="rounded-2xl border border-[#d0dcea] bg-white shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col group">
        <div className="relative h-48 overflow-hidden bg-[#e8eef5]">
          <button
            type="button"
            onClick={() => setGalleryOpen(true)}
            className="absolute inset-0 w-full h-full cursor-zoom-in"
            aria-label={pick(language, `Ampliar galería de ${service.title}`, `Open gallery for ${service.title}`)}
          >
            <img
              src={gallery[activeImage]}
              alt={pick(language, `${service.title}, imagen ${activeImage + 1} de ${gallery.length}`, `${service.title}, image ${activeImage + 1} of ${gallery.length}`)}
              className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
            <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-mono-label tracking-wide text-white backdrop-blur-sm">
              {pick(language, "Ver galería", "View gallery")}
            </span>
          </button>
        <div className="absolute top-3 left-3">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full font-mono-label tracking-wide text-white bg-[#00357a]">
            {service.category}
          </span>
        </div>
          <div className="absolute bottom-4 left-4 text-3xl leading-none drop-shadow-sm pointer-events-none">{service.emoji}</div>

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={showPreviousImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-2xl leading-none text-[#00357a] shadow-md transition hover:bg-white active:scale-95"
                aria-label={pick(language, "Ver imagen anterior", "View previous image")}
              >
                ‹
              </button>
              <button
                type="button"
                onClick={showNextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-2xl leading-none text-[#00357a] shadow-md transition hover:bg-white active:scale-95"
                aria-label={pick(language, "Ver imagen siguiente", "View next image")}
              >
                ›
              </button>
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5" aria-label={pick(language, `Imagen ${activeImage + 1} de ${gallery.length}`, `Image ${activeImage + 1} of ${gallery.length}`)}>
                {gallery.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    className={`h-2 rounded-full shadow-sm transition-all ${
                      activeImage === index ? "w-5 bg-white" : "w-2 bg-white/55 hover:bg-white/80"
                    }`}
                    aria-label={pick(language, `Ver imagen ${index + 1}`, `View image ${index + 1}`)}
                  />
                ))}
              </div>
              <span className="absolute bottom-3.5 right-3 rounded-full bg-black/55 px-2 py-1 text-[10px] font-mono-label text-white backdrop-blur-sm">
                {activeImage + 1}/{gallery.length}
              </span>
            </>
          )}
        </div>

        <div className="flex flex-col flex-1 p-5 gap-4">
        <div>
          <p className="text-xs text-[#5a7290] font-mono-label tracking-wider uppercase mb-1">{service.subtitle}</p>
          <h3 className="font-display text-xl font-semibold text-[#0f1f2e] leading-tight">{service.title}</h3>
        </div>

        <p className="text-sm text-[#5a7290] leading-relaxed">{service.description}</p>
        <ServiceDetails service={service} language={language} blueAccent />

        {/* Price block */}
        <div className="rounded-xl bg-[#f0f4f8] border border-[#d0dcea] p-4 space-y-2">
          {service.basePrice === null ? (
            <p className="font-semibold text-primary">{pick(language, "Precio por consultar", "Price upon request")}</p>
          ) : service.basePersons ? (
            <>
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-[#5a7290] font-mono-label">{service.basePersons}</span>
                <span className="text-2xl font-display font-semibold text-[#00357a]">
                  B/.{service.basePrice}
                </span>
              </div>
              {service.extraLabel && service.extraPrice && (
                <div className="flex items-baseline justify-between border-t border-[#d0dcea] pt-2">
                  <span className="text-xs text-[#5a7290] font-mono-label">{service.extraLabel}</span>
                  <span className="text-base font-mono-label font-medium text-[#00357a]">
                    + B/.{service.extraPrice}
                  </span>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-[#5a7290] font-mono-label">{(service as any).priceUnit}</span>
                <span className="text-2xl font-display font-semibold text-[#00357a]">
                  B/.{service.basePrice}
                </span>
              </div>
              {service.extraLabel && service.extraPrice && (
                <div className="flex items-baseline justify-between border-t border-[#d0dcea] pt-2">
                  <span className="text-xs text-[#5a7290] font-mono-label">
                    {service.extraLabel}{(service as any).extraUnit ? ` (${(service as any).extraUnit})` : ""}
                  </span>
                  <span className="text-base font-mono-label font-medium text-[#00357a]">
                    B/.{service.extraPrice}
                  </span>
                </div>
              )}
            </>
          )}
          {"nationalPrice" in service && (service as any).nationalPrice && (
            <div className="flex items-baseline justify-between border-t border-[#d0dcea] pt-2">
              <span className="text-xs text-[#5a7290] font-mono-label">{pick(language, "Nacionales", "Panamanian nationals")}</span>
              <span className="text-base font-mono-label font-medium text-[#00357a]">
                B/.{(service as any).nationalPrice}
              </span>
            </div>
          )}
          {"extension" in service && (service as any).extension && (
            <div className="flex items-baseline justify-between border-t border-[#d0dcea] pt-2">
              <span className="text-xs text-[#5a7290] font-mono-label">{(service as any).extension.label}</span>
              <span className="text-base font-mono-label font-medium text-[#00357a]">
                + B/.{(service as any).extension.price}/{(service as any).extension.unit}
              </span>
            </div>
          )}
        </div>

        {/* Expandable options */}
        {(service.options || hasTourOptions) && (
          <div>
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-xs text-[#5a7290] hover:text-[#00357a] transition-colors font-mono-label tracking-wide flex items-center gap-1.5"
            >
              <span>{expanded ? "▲" : "▼"}</span>
              {expanded ? pick(language, "Ocultar detalles", "Hide details") : pick(language, "Ver paradas / opciones", "View stops / options")}
            </button>
            {expanded && (
              <div className="mt-3 space-y-3">
                {service.options && (
                  <ul className="space-y-1.5">
                    {service.options.map((o, i) => (
                      <li key={i} className="flex gap-2 text-sm text-[#0f1f2e]">
                        <span className="text-[#00357a] mt-0.5 shrink-0 font-bold">→</span>
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {hasTourOptions && (service as any).tourOptions.map((opt: any, i: number) => (
                  <div key={i} className="rounded-lg border border-[#d0dcea] bg-[#f8fafc] p-3">
                    <p className="text-xs font-mono-label text-[#00357a] font-semibold mb-2 tracking-wide">{opt.label}</p>
                    <ul className="space-y-1">
                      {opt.stops.map((stop: string, j: number) => (
                        <li key={j} className="flex gap-2 text-sm text-[#0f1f2e]">
                          <span className="text-[#00357a] shrink-0 font-bold">·</span>
                          <span>{stop}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="mt-auto">
          <button
            onClick={() => onBook(service)}
            className="w-full rounded-xl py-3 text-sm font-semibold bg-[#00357a] text-white hover:bg-[#00275a] active:scale-95 transition-all duration-200 tracking-wide shadow-sm"
          >
            {service.basePrice === null ? pick(language, "Solicitar cotización", "Request a quote") : pick(language, "Reservar este servicio", "Book this service")}
          </button>
        </div>
        </div>
      </article>

      {galleryOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#00152f]/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={pick(language, `Galería de ${service.title}`, `Gallery for ${service.title}`)}
          onClick={() => setGalleryOpen(false)}
        >
          <div className="relative w-full max-w-5xl" onClick={event => event.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between gap-4 text-white">
              <div>
                <p className="text-xs font-mono-label uppercase tracking-[0.2em] text-[#a8c4e8]">{pick(language, "Galería", "Gallery")}</p>
                <h3 className="font-display text-xl font-semibold">{service.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-xl transition hover:bg-white/20"
                aria-label={pick(language, "Cerrar galería", "Close gallery")}
              >
                ×
              </button>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-black shadow-2xl">
              <img
                src={gallery[activeImage]}
                alt={pick(language, `${service.title}, imagen ampliada ${activeImage + 1} de ${gallery.length}`, `${service.title}, enlarged image ${activeImage + 1} of ${gallery.length}`)}
                className="h-[60vh] min-h-72 w-full object-contain"
              />
              <button
                type="button"
                onClick={showPreviousImage}
                className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-3xl text-[#00357a] shadow-lg transition hover:bg-white active:scale-95"
                aria-label={pick(language, "Ver imagen anterior", "View previous image")}
              >
                ‹
              </button>
              <button
                type="button"
                onClick={showNextImage}
                className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-3xl text-[#00357a] shadow-lg transition hover:bg-white active:scale-95"
                aria-label={pick(language, "Ver imagen siguiente", "View next image")}
              >
                ›
              </button>
            </div>

            <div className="mt-3 flex justify-center gap-2 overflow-x-auto pb-1">
              {gallery.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    activeImage === index ? "border-[#bc0f1c]" : "border-white/20 opacity-65 hover:opacity-100"
                  }`}
                  aria-label={pick(language, `Ver imagen ${index + 1}`, `View image ${index + 1}`)}
                >
                  <img src={image} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function BookingModal({ service, onClose, language }: { service: Service; onClose: () => void; language: Language }) {
  const [persons, setPersons] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [method, setMethod] = useState<"visa" | "paypal" | "yappy" | "cash">("visa");
  const [submitted, setSubmitted] = useState(false);

  const calcPrice = () => {
    if (service.basePrice === null) return null;
    if (!service.basePersons) {
      const baseCount =
        (service as any).priceUnit?.includes("mínimo 2") ||
        (service as any).priceUnit?.includes("minimum 2")
          ? 2
          : 1;
      return service.basePrice * Math.max(persons, baseCount);
    }
    const maxBase = service.basePersons.includes("4") ? 4 : 2;
    if (persons <= maxBase) return service.basePrice;
    return service.basePrice + (persons - maxBase) * (service.extraPrice ?? 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const isPrimary = service.color === "primary";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-white rounded-2xl border border-[#d0dcea] shadow-2xl overflow-y-auto max-h-[90vh]">
        {/* Modal header bar */}
        <div className="bg-[#00357a] px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div>
            <p className="text-xs text-[#a8c4e8] font-mono-label tracking-wider uppercase">{service.category}</p>
            <h3 className="font-display text-lg font-semibold text-white leading-tight">{service.title}</h3>
          </div>
          <button onClick={onClose} className="text-[#a8c4e8] hover:text-white transition-colors text-xl">✕</button>
        </div>

        {submitted ? (
          <div className="p-10 text-center space-y-4">
            <div className="text-5xl">✅</div>
            <h3 className="font-display text-2xl text-[#00357a]">{pick(language, "¡Solicitud enviada!", "Request sent!")}</h3>
            <p className="text-[#5a7290] text-sm leading-relaxed">
              {pick(language, "Gracias", "Thank you")}, <strong className="text-[#0f1f2e]">{name}</strong>. {pick(language, "Hemos recibido tu reserva para", "We have received your booking request for")}{" "}
              <strong className="text-[#0f1f2e]">{service.title}</strong>.<br />
              {pick(language, "Te contactaremos al correo", "We will contact you at")} <strong className="text-[#0f1f2e]">{email}</strong> {pick(language, "con los detalles de pago.", "with payment details.")}
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-8 py-3 rounded-xl bg-[#bc0f1c] text-white font-semibold hover:bg-[#960c17] transition-colors"
            >
              {pick(language, "Cerrar", "Close")}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <ServiceDetails service={service} language={language} />
            {service.id === 7 && <p className="text-sm text-muted">{pick(language, "Tarifa de pasa día: B/. 110 por persona, exclusiva para nacionales.", "Day-trip rate: B/. 110 per person, exclusively for Panamanian nationals.")}</p>}
            {service.basePrice === null && <p className="text-sm text-muted">{pick(language, "La tarifa se confirmará según tu destino y número de personas antes de realizar cualquier pago.", "The rate will be confirmed based on your destination and group size before any payment is made.")}</p>}
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[#5a7290] font-mono-label tracking-wide block mb-1.5">{pick(language, "Nombre completo", "Full name")}</label>
                <input
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full rounded-lg bg-[#f0f4f8] border border-[#d0dcea] text-[#0f1f2e] text-sm px-3 py-2.5 outline-none focus:border-[#00357a] transition-colors placeholder:text-[#a0b4c8]"
                />
              </div>
              <div>
                <label className="text-xs text-[#5a7290] font-mono-label tracking-wide block mb-1.5">{pick(language, "Correo electrónico", "Email address")}</label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="correo@ejemplo.com"
                  className="w-full rounded-lg bg-[#f0f4f8] border border-[#d0dcea] text-[#0f1f2e] text-sm px-3 py-2.5 outline-none focus:border-[#00357a] transition-colors placeholder:text-[#a0b4c8]"
                />
              </div>
              <div>
                <label className="text-xs text-[#5a7290] font-mono-label tracking-wide block mb-1.5">{pick(language, "Fecha del servicio", "Service date")}</label>
                <input
                  required
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  className="w-full rounded-lg bg-[#f0f4f8] border border-[#d0dcea] text-[#0f1f2e] text-sm px-3 py-2.5 outline-none focus:border-[#00357a] transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-[#5a7290] font-mono-label tracking-wide block mb-1.5">{pick(language, "Número de personas", "Number of people")}</label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPersons(Math.max(1, persons - 1))}
                    className="w-9 h-9 rounded-lg bg-[#f0f4f8] border border-[#d0dcea] text-[#0f1f2e] hover:border-[#00357a] transition-colors text-lg flex items-center justify-center font-bold"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-mono-label text-[#0f1f2e] text-lg font-medium">{persons}</span>
                  <button
                    type="button"
                    onClick={() => setPersons(persons + 1)}
                    className="w-9 h-9 rounded-lg bg-[#f0f4f8] border border-[#d0dcea] text-[#0f1f2e] hover:border-[#00357a] transition-colors text-lg flex items-center justify-center font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Total */}
            <div className="rounded-xl bg-[#f0f4f8] border border-[#d0dcea] p-4 flex items-center justify-between">
              <span className="text-sm text-muted">{service.basePrice === null ? pick(language, "Tarifa", "Rate") : pick(language, "Total estimado", "Estimated total")}</span>
              <span className={`text-2xl font-display font-semibold ${isPrimary ? "text-primary" : "text-accent"}`}>
                {service.basePrice === null ? pick(language, "Por consultar", "Upon request") : `B/.${calcPrice()}`}
              </span>
            </div>

            {/* Payment methods */}
            {service.basePrice !== null && <div>
              <p className="text-xs text-[#5a7290] font-mono-label tracking-wide mb-2.5">{pick(language, "Método de pago", "Payment method")}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(["visa", "paypal", "yappy", "cash"] as const).map(m => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMethod(m)}
                    className={`rounded-xl border py-3 px-2 text-center transition-all duration-200 ${
                      method === m
                        ? "border-[#00357a] bg-[#00357a]/10 text-[#00357a]"
                        : "border-[#d0dcea] bg-[#f0f4f8] text-[#5a7290] hover:border-[#00357a]/40"
                    }`}
                  >
                    <div className="text-lg mb-1">
                      {m === "visa" ? "💳" : m === "paypal" ? "🅿️" : m === "yappy" ? "📱" : "B/."}
                    </div>
                    <div className="text-xs font-mono-label font-semibold tracking-wide">
                      {m === "visa" ? "Visa" : m === "paypal" ? "PayPal" : m === "yappy" ? "Yappy" : pick(language, "Efectivo", "Cash")}
                    </div>
                    {m === "visa" && <div className="text-[10px] text-[#5a7290] mt-0.5">Pagadito</div>}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-[#a0b4c8] mt-2 font-mono-label">
                {method === "visa"
                  ? pick(language, "Pago seguro procesado por Pagadito. Acepta Visa, MasterCard y tarjetas locales.", "Secure payment processed by Pagadito. Visa, MasterCard and local cards accepted.")
                  : method === "paypal"
                  ? pick(language, "Serás redirigido a PayPal para completar tu pago de forma segura.", "You will be redirected to PayPal to complete your payment securely.")
                  : method === "yappy"
                  ? pick(language, "Recibirás un enlace de pago por Yappy al número registrado.", "You will receive a Yappy payment link at your registered number.")
                  : pick(language, "Puedes pagar en efectivo al conductor o guía al iniciar el servicio.", "You can pay cash to the driver or guide when the service begins.")}
              </p>
            </div>}

            <button
              type="submit"
              className="w-full rounded-xl py-3.5 font-semibold bg-[#bc0f1c] text-white hover:bg-[#960c17] active:scale-95 transition-all duration-200 tracking-wide shadow-sm"
            >
              {service.basePrice === null ? pick(language, "Solicitar cotización →", "Request quote →") : pick(language, "Confirmar reserva →", "Confirm booking →")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>("es");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [booking, setBooking] = useState<Service | null>(null);
  const localizedServices = localizeServices(language);
  const categories = [
    { id: "all", label: pick(language, "Todos", "All") },
    { id: "tour", label: pick(language, "Tour", "Tour") },
    { id: "transport", label: pick(language, "Transporte", "Transportation") },
  ];

  const filtered = localizedServices.filter(s => {
    const matchCat =
      filter === "all" ||
      (filter === "tour" && services.find(original => original.id === s.id)?.category === "Tour") ||
      (filter === "transport" && services.find(original => original.id === s.id)?.category === "Transporte");
    const matchSearch =
      search === "" ||
      [s.title, s.subtitle, s.description, ...(s.includes ?? [])].some(text =>
        text.toLowerCase().includes(search.toLowerCase())
      );
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-[#f0f4f8]">

      {/* Navbar */}
      <nav className="bg-[#00357a] shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src={logoImg}
              alt="KD Services logo"
              className="h-14 w-14 rounded-full object-cover border-2 border-white/20 shadow-lg"
            />
            <div>
              <p className="font-display font-semibold text-white text-lg leading-none tracking-wide">KD Services</p>
              <p className="font-mono-label text-[10px] text-[#a8c4e8] tracking-[0.2em] uppercase mt-0.5">{pick(language, "Tours & Transporte Privado · Panamá", "Tours & Private Transportation · Panama")}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex rounded-xl border border-white/20 bg-white/10 p-1" aria-label={pick(language, "Seleccionar idioma", "Select language")}>
              {(["es", "en"] as const).map(option => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setLanguage(option);
                    setBooking(null);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    language === option ? "bg-white text-[#00357a] shadow-sm" : "text-[#a8c4e8] hover:text-white"
                  }`}
                  aria-pressed={language === option}
                >
                  {option.toUpperCase()}
                </button>
              ))}
            </div>
            <span className="hidden sm:inline-flex text-xs text-[#a8c4e8] font-mono-label tracking-widest uppercase border border-white/20 rounded-full px-3 py-1.5">
              💳 {pick(language, "Pago en línea", "Online payment")}
            </span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(https://images.unsplash.com/photo-1598041543955-0d88c390f3b5?w=1600&h=600&fit=crop&auto=format)` }}
        />
        <div className="absolute inset-0 bg-[#00357a]/75" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <p className="font-mono-label text-xs tracking-[0.3em] text-[#a8c4e8] uppercase mb-4">
            {pick(language, "Catálogo de Servicios", "Service Catalog")}
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-semibold text-white leading-none mb-4">
            {pick(language, "Descubre Panamá", "Discover Panama")}
          </h1>
          <p className="font-display italic text-xl md:text-2xl text-[#a8c4e8] font-light max-w-xl mx-auto mb-8">
            {pick(language, "Transfers privados y tours exclusivos a los destinos más memorables del istmo.", "Private transfers and exclusive tours to the isthmus's most memorable destinations.")}
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            {[
              `✅ ${pick(language, "Guías expertos", "Expert guides")}`,
              `💳 ${pick(language, "Pago en línea", "Online payment")}`,
              `🚐 ${pick(language, "Transporte privado", "Private transportation")}`,
              `🌍 ${pick(language, "Grupos pequeños", "Small groups")}`,
            ].map(tag => (
              <span key={tag} className="px-3 py-1.5 rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm">
                {tag}
              </span>
            ))}
          </div>
        </div>
        {/* Red accent bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#bc0f1c]" />
      </header>

      {/* Fleet Showcase */}
      <FleetSection language={language} />

      {/* Filters */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#d0dcea] shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-3 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="flex gap-2">
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => setFilter(c.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  filter === c.id
                    ? "bg-[#00357a] text-white shadow-sm"
                    : "bg-[#f0f4f8] border border-[#d0dcea] text-[#5a7290] hover:border-[#00357a]/40 hover:text-[#00357a]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={pick(language, "Buscar servicio...", "Search services...")}
            className="w-full sm:w-64 rounded-xl bg-[#f0f4f8] border border-[#d0dcea] text-[#0f1f2e] text-sm px-4 py-2 outline-none focus:border-[#00357a] transition-colors placeholder:text-[#a0b4c8]"
          />
        </div>
      </div>

      {/* Grid */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-[#5a7290]">
            <p className="text-4xl mb-4">🔍</p>
            <p className="font-display text-xl">{pick(language, "No se encontraron servicios", "No services found")}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(s => (
              <ServiceCard key={s.id} service={s} onBook={setBooking} language={language} />
            ))}
          </div>
        )}
      </main>

      {/* Payment strip */}
      <section className="border-t border-[#d0dcea] bg-white">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono-label text-[#5a7290] tracking-wide uppercase mb-1">{pick(language, "Métodos de pago aceptados", "Accepted payment methods")}</p>
            <p className="text-sm text-[#0f1f2e] font-medium">{pick(language, "Pagos seguros, rápidos y confiables", "Secure, fast and reliable payments")}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { icon: "💳", name: "Visa\u00A0\u00A0", sub: pick(language, "Tarjetas locales e internacionales", "Local and international cards") },
              { icon: "🅿️", name: "PayPal", sub: pick(language, "Cuenta o tarjeta PayPal", "PayPal account or card") },
              { icon: "📱", name: "Yappy", sub: pick(language, "App móvil", "Mobile app") },
              { icon: "💵", name: pick(language, "Efectivo", "Cash"), sub: pick(language, "Pago al iniciar el servicio", "Pay when the service begins") },
            ].map(p => (
              <div key={p.name} className="rounded-xl border border-[#d0dcea] bg-[#f0f4f8] px-4 py-3 text-center min-w-[110px]">
                <div className="text-2xl mb-1">{p.icon}</div>
                <div className="text-xs font-semibold text-[#0f1f2e]">{p.name}</div>
                <div className="text-[10px] text-[#5a7290] mt-0.5">{p.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#00357a]">
        <div className="h-1 bg-[#bc0f1c]" />
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="KD Services" className="h-10 w-10 rounded-full object-cover border border-white/20" />
            <div>
              <p className="font-display font-semibold text-white text-base tracking-wide">KD Services Panamá</p>
              <p className="font-mono-label text-[10px] text-[#a8c4e8] tracking-wide mt-0.5">{pick(language, "Tours & Transporte Privado", "Tours & Private Transportation")}</p>
            </div>
          </div>
          <div className="text-center sm:text-right">
            <p className="font-display italic text-[#a8c4e8] text-sm">{pick(language, "Tu aventura panameña comienza aquí", "Your Panamanian adventure starts here")}</p>
            <p className="text-[10px] font-mono-label text-[#6a8fb0] tracking-wide mt-1">
              {pick(language, "Todos los precios en Balboas (B/.) · Paridad 1:1 con el dólar estadounidense", "All prices in Balboas (B/.) · 1:1 parity with the US dollar")}
            </p>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {booking && <BookingModal service={booking} onClose={() => setBooking(null)} language={language} />}
    </div>
  );
}
