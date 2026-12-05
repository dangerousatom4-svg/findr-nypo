/* ==========================================================================
   Campus & Colony — Virtual Lost & Found Board (Single Common JS Document)
   ========================================================================== */

export const STORAGE_KEY = 'colony_lost_found_v1';
export const THEME_STORAGE_KEY = 'colony_lf_theme_v1';
export const LANG_STORAGE_KEY = 'colony_lf_lang_v1';

export const DEFAULT_MAP_CENTER = { lat: 37.4275, lng: -122.1697 };

export const CATEGORIES = [
  'Electronics',
  'Bottles/Tiffins',
  'ID/Cards',
  'Keys',
  'Books/Stationery',
  'Other',
];

const STOP_WORDS = new Set([
  'the',
  'and',
  'for',
  'with',
  'near',
  'from',
  'left',
  'lost',
  'found',
  'item',
  'this',
  'that',
  'has',
  'have',
  'was',
  'were',
  'are',
  'into',
  'inside',
  'outside',
  'small',
  'big',
  'one',
  'two',
  'block',
  'room',
  'matte',
  'glossy',
  'finish',
  'plastic',
  'metal',
  'steel',
  'clear',
  'pair',
  'school',
  'colony',
  'mine',
  'please',
  'desk',
]);

/* --------------------------------------------------------------------------
   1. Multilingual Dictionaries & Helpers
   -------------------------------------------------------------------------- */

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', locale: 'en-US' },
  { code: 'es', label: 'Español', locale: 'es-ES' },
  { code: 'hi', label: 'हिन्दी', locale: 'hi-IN' },
  { code: 'fr', label: 'Français', locale: 'fr-FR' },
];

export const TRANSLATIONS = {
  en: {
    brandName: 'Campus & Colony',
    navBoard: 'Board',
    navMap: 'Map Explorer',
    navResolved: 'Resolved',
    postItemBtn: 'Post Item',
    themeDark: 'Dark mode',
    themeLight: 'Light mode',
    langLabel: 'Language',
    heroEyebrow: 'Schools & Residential Colonies',
    heroTitle: 'Lost & Found Desk',
    heroDesc:
      'Log found items, describe lost belongings with exact GPS pins, and connect privately without sharing public contact numbers.',
    reportLostCta: 'Report Recently Lost',
    addFoundCta: 'Add Found Product',
    statLost: 'Lost',
    statFound: 'Found',
    statPinned: 'GPS Pinned',
    statReturned: 'Returned',
    filterAll: 'All',
    filterLostOnly: 'Lost Only',
    filterFoundOnly: 'Found Only',
    originAll: 'All',
    originMine: 'My Posts',
    originDemo: 'Demo',
    clearDemo: 'Clear Demo',
    restoreDemo: 'Restore Demo',
    allCategories: 'All Categories',
    searchPlaceholder:
      'Smart search: describe an item, mark, or school (e.g. black calculator science)...',
    recommendationsHeading: 'Recommended similar listings',
    recommendationsSub:
      'Ranked by matching description, identifying marks, and category',
    mapExplorerTitle: 'Community GPS Map Explorer',
    mapExplorerSub:
      'Switch between Road View and Satellite View to inspect exact school & colony pins.',
    roadView: 'Road View',
    satelliteView: 'Satellite View',
    myPostsBadge: 'My Post',
    demoBadge: 'Demo',
    statusLost: 'Lost',
    statusFound: 'Found',
    statusReturned: 'Returned',
    whereLabel: 'Where',
    whenLabel: 'When',
    marksLabel: 'Marks',
    gpsPinnedLabel: 'Exact GPS',
    locateOnMap: 'View Pin',
    connectMine: 'This is Mine',
    connectFound: 'I Found This',
    managePin: 'Manage / Return',
    messageCountSingle: 'message',
    messageCountPlural: 'messages',
    emptyActiveTitle: 'No matching active items',
    emptyResolvedTitle: 'No returned items yet',
    emptySub: 'Try clearing your filters or post a new lost or found item.',
    smartBannerMatchFound: 'Potential matches found for',
    smartBannerDismiss: 'Dismiss',
    smartBannerView: 'Connect',
    catElectronics: 'Electronics',
    catBottles: 'Bottles/Tiffins',
    catIds: 'ID/Cards',
    catKeys: 'Keys',
    catBooks: 'Books/Stationery',
    catOther: 'Other',
    postModalTitle: 'Post a Lost or Found Item',
    postTypeLost: 'I Lost Something',
    postTypeFound: 'I Found Something',
    fieldNameLost: 'Lost Product Name',
    fieldNameFound: 'Found Product Name',
    placeholderNameLost: 'e.g. Casio Scientific Calculator, Blue Hoodie',
    placeholderNameFound: 'e.g. Silver Watch, Red Water Bottle',
    fieldCategory: 'Category',
    fieldWhere: 'School / Colony & Exact Spot',
    placeholderWhere: 'e.g. Oakridge High — Science Block Room 204',
    fieldGpsTitle: 'Exact GPS Location (Optional — Recommended for Schools)',
    useMyGps: 'Use My Current GPS',
    clearGps: 'Clear Pin',
    gpsHint:
      'Click anywhere on the map or drag the pin to mark the exact building, gate, or playground.',
    gpsSelected: 'Pinned coordinates',
    gpsNone: 'No GPS pin set yet',
    fieldWhenLost: 'When Lost',
    fieldWhenFound: 'When Found',
    fieldDescription: 'Short Description',
    placeholderDescription: 'Describe color, brand, size, or condition...',
    fieldMarks: 'Identifying Marks (Optional)',
    placeholderMarks: 'e.g. Initials on back, sticker, slight scratch',
    fieldPhoto: 'Photo (Optional)',
    photoRemove: 'Remove photo',
    liveSimilarTitle: 'Similar items already on the board',
    liveSimilarSub: 'Check if someone already posted this before submitting',
    fieldContactSecret: 'Private Contact / Drop-off Desk (Hidden publicly)',
    placeholderContact:
      'e.g. Flat B-204, Security Gate, or phone (unlocked only with PIN)',
    fieldPin: '4-Digit Management PIN',
    pinHint: 'Used later to view messages, mark as Returned, or delete.',
    cancelBtn: 'Cancel',
    submitPostBtn: 'Publish to Board',
    connectTitleMine: 'This is Mine — Send Proof',
    connectTitleFound: 'I Found This — Message Owner',
    connectPrivacyNote:
      'Phone numbers & emails stay private. Describe something unique to verify ownership or arrange pickup.',
    fieldYourName: 'Your Name / Class or Flat',
    placeholderYourName: 'e.g. Priya (Grade 10B) or Flat C-402',
    fieldYourContact: 'Private Reply Info (Only visible to poster)',
    placeholderYourContact: 'e.g. Room / Intercom / Email / Phone',
    fieldYourMessage: 'Message / Verification Details',
    placeholderYourMessage: 'Describe a sticker, mark, or safe handoff spot...',
    sendSafeMsgBtn: 'Send Private Message',
    pinModalTitle: 'Manage Listing with PIN',
    pinUnlockPrompt:
      'Enter the 4-digit PIN set when posting (Demo items use 1234).',
    pinPlaceholder: '4-digit PIN',
    unlockBtn: 'Unlock',
    unlockedContactLabel: 'Private Contact / Drop-off',
    unlockedInboxTitle: 'Private Messages',
    noMessagesYet: 'No private messages received yet.',
    markReturnedBtn: 'Mark as Returned',
    deletePostBtn: 'Delete Listing',
    mapModalTitle: 'Exact Item Location',
    quotaBannerTitle: 'Google Maps demo quota exceeded —',
    quotaBannerLink: 'switch to your own API key in Google AI Studio',
    quotaBannerEnd:
      'to restore interactive map tiles. Exact GPS coordinates remain saved below.',
    quotaFallbackTitle:
      'Map tiles temporarily unavailable (Demo quota limit)',
    toastPosted: 'Listing published to the board!',
    toastMessageSent: 'Private message sent safely.',
    toastReturned: 'Marked as Returned and moved to Resolved.',
    toastDeleted: 'Listing removed.',
    toastDemoCleared: 'Demo listings cleared. Your posts remain safe.',
    toastDemoRestored: 'Demo listings restored.',
    toastGpsUpdated: 'GPS pin updated from your current location.',
    toastGpsError:
      'Could not read device GPS. Click the map to drop a pin manually.',
    toastPinWrong: 'Incorrect 4-digit PIN.',
    errNameRequired: 'Please enter the product or item name.',
    errLocationLost: 'Please enter where you last saw or lost the product.',
    errLocationFound: 'Please enter where you found the product.',
    errDateRequired: 'Please select the date and time.',
    errDescriptionShort:
      'Please add a short description (at least 6 characters).',
    errContactRequired:
      'Please enter a private contact method or desk drop-off detail.',
    errPinInvalid: 'Please enter a valid 4-digit numeric PIN (e.g. 4821).',
    errConnectInvalid:
      'Please fill in your name, private contact, and message.',
    closeBtn: 'Close',
  },
  es: {
    brandName: 'Campus y Colonia',
    navBoard: 'Tablero',
    navMap: 'Mapa GPS',
    navResolved: 'Resueltos',
    postItemBtn: 'Publicar',
    themeDark: 'Modo oscuro',
    themeLight: 'Modo claro',
    langLabel: 'Idioma',
    heroEyebrow: 'Escuelas y Colonias Residenciales',
    heroTitle: 'Mesa de Objetos Perdidos',
    heroDesc:
      'Registra objetos encontrados, describe lo que perdiste con pin GPS exacto y conecta en privado sin exponer tu teléfono.',
    reportLostCta: 'Reportar Perdido',
    addFoundCta: 'Agregar Encontrado',
    statLost: 'Perdidos',
    statFound: 'Encontrados',
    statPinned: 'Con GPS',
    statReturned: 'Devueltos',
    filterAll: 'Todos',
    filterLostOnly: 'Solo Perdidos',
    filterFoundOnly: 'Solo Encontrados',
    originAll: 'Todos',
    originMine: 'Mis Avisos',
    originDemo: 'Demo',
    clearDemo: 'Quitar Demo',
    restoreDemo: 'Restaurar Demo',
    allCategories: 'Todas las Categorías',
    searchPlaceholder: 'Búsqueda inteligente: describe objeto, marca o escuela...',
    recommendationsHeading: 'Publicaciones similares recomendadas',
    recommendationsSub:
      'Ordenado por coincidencia en descripción, señas y categoría',
    mapExplorerTitle: 'Explorador GPS de la Comunidad',
    mapExplorerSub:
      'Cambia entre Vista de Calles y Vista Satélite para ver pines exactos.',
    roadView: 'Vista Calles',
    satelliteView: 'Vista Satélite',
    myPostsBadge: 'Mío',
    demoBadge: 'Demo',
    statusLost: 'Perdido',
    statusFound: 'Encontrado',
    statusReturned: 'Devuelto',
    whereLabel: 'Dónde',
    whenLabel: 'Cuándo',
    marksLabel: 'Señas',
    gpsPinnedLabel: 'GPS Exacto',
    locateOnMap: 'Ver Pin',
    connectMine: 'Es Mío',
    connectFound: 'Lo Encontré',
    managePin: 'Gestionar / Devolver',
    messageCountSingle: 'mensaje',
    messageCountPlural: 'mensajes',
    emptyActiveTitle: 'No hay publicaciones activas',
    emptyResolvedTitle: 'Aún no hay objetos devueltos',
    emptySub: 'Prueba limpiando los filtros o publica un nuevo aviso.',
    smartBannerMatchFound: 'Posibles coincidencias para',
    smartBannerDismiss: 'Cerrar',
    smartBannerView: 'Conectar',
    catElectronics: 'Electrónica',
    catBottles: 'Botellas / Loncheras',
    catIds: 'ID / Tarjetas',
    catKeys: 'Llaves',
    catBooks: 'Libros / Papelería',
    catOther: 'Otros',
    postModalTitle: 'Publicar Objeto Perdido o Encontrado',
    postTypeLost: 'Perdí Algo',
    postTypeFound: 'Encontré Algo',
    fieldNameLost: 'Nombre del Objeto Perdido',
    fieldNameFound: 'Nombre del Objeto Encontrado',
    placeholderNameLost: 'ej. Calculadora científica, Sudadera azul',
    placeholderNameFound: 'ej. Reloj plateado, Botella roja',
    fieldCategory: 'Categoría',
    fieldWhere: 'Escuela / Colonia y Lugar Exacto',
    placeholderWhere: 'ej. Colegio Oakridge — Laboratorio 204',
    fieldGpsTitle: 'Ubicación GPS Exacta (Opcional — Recomendado)',
    useMyGps: 'Usar mi GPS actual',
    clearGps: 'Quitar Pin',
    gpsHint:
      'Haz clic en el mapa o arrastra el pin para marcar el edificio o patio exacto.',
    gpsSelected: 'Coordenadas fijadas',
    gpsNone: 'Sin pin GPS aún',
    fieldWhenLost: 'Cuándo se perdió',
    fieldWhenFound: 'Cuándo se encontró',
    fieldDescription: 'Descripción Corta',
    placeholderDescription: 'Describe color, marca, tamaño o estado...',
    fieldMarks: 'Señas Particulares (Opcional)',
    placeholderMarks: 'ej. Iniciales atrás, calcomanía, rayón',
    fieldPhoto: 'Foto (Opcional)',
    photoRemove: 'Quitar foto',
    liveSimilarTitle: 'Objetos similares ya publicados',
    liveSimilarSub: 'Revisa si alguien ya publicó esto antes de enviar',
    fieldContactSecret: 'Contacto Privado / Caseta (Oculto al público)',
    placeholderContact: 'ej. Depto B-204, Caseta o teléfono',
    fieldPin: 'PIN de 4 dígitos',
    pinHint: 'Úsalo después para ver mensajes, marcar Devuelto o borrar.',
    cancelBtn: 'Cancelar',
    submitPostBtn: 'Publicar en Tablero',
    connectTitleMine: 'Es Mío — Enviar Prueba',
    connectTitleFound: 'Lo Encontré — Escribir al Dueño',
    connectPrivacyNote:
      'Teléfonos y correos permanecen ocultos. Describe un detalle único para verificar.',
    fieldYourName: 'Tu Nombre / Grado o Depto',
    placeholderYourName: 'ej. Sofía (9B) o Depto C-402',
    fieldYourContact: 'Contacto Privado (Solo lo ve el autor)',
    placeholderYourContact: 'ej. Salón / Extensión / Correo / Teléfono',
    fieldYourMessage: 'Mensaje / Detalles de Verificación',
    placeholderYourMessage: 'Describe una seña o punto seguro de entrega...',
    sendSafeMsgBtn: 'Enviar Mensaje Privado',
    pinModalTitle: 'Gestionar con PIN',
    pinUnlockPrompt: 'Ingresa el PIN de 4 dígitos (los de Demo usan 1234).',
    pinPlaceholder: 'PIN de 4 dígitos',
    unlockBtn: 'Desbloquear',
    unlockedContactLabel: 'Contacto Privado / Entrega',
    unlockedInboxTitle: 'Mensajes Privados',
    noMessagesYet: 'Aún no hay mensajes privados.',
    markReturnedBtn: 'Marcar como Devuelto',
    deletePostBtn: 'Eliminar Aviso',
    mapModalTitle: 'Ubicación Exacta del Objeto',
    quotaBannerTitle: 'Cuota demo de Google Maps agotada —',
    quotaBannerLink: 'cambia a tu propia clave en Google AI Studio',
    quotaBannerEnd:
      'para restaurar el mapa. Las coordenadas GPS siguen guardadas.',
    quotaFallbackTitle:
      'Mapa temporalmente no disponible (límite de cuota demo)',
    toastPosted: '¡Aviso publicado en el tablero!',
    toastMessageSent: 'Mensaje privado enviado con seguridad.',
    toastReturned: 'Marcado como Devuelto y movido a Resueltos.',
    toastDeleted: 'Aviso eliminado.',
    toastDemoCleared: 'Ejemplos demo quitados. Tus avisos siguen guardados.',
    toastDemoRestored: 'Ejemplos demo restaurados.',
    toastGpsUpdated: 'Pin GPS actualizado con tu ubicación actual.',
    toastGpsError:
      'No se pudo leer tu GPS. Haz clic en el mapa para fijar el pin.',
    toastPinWrong: 'PIN de 4 dígitos incorrecto.',
    errNameRequired: 'Por favor escribe el nombre del objeto.',
    errLocationLost: 'Indica dónde viste o perdiste el objeto.',
    errLocationFound: 'Indica dónde encontraste el objeto.',
    errDateRequired: 'Selecciona fecha y hora.',
    errDescriptionShort: 'Agrega una descripción corta (mínimo 6 caracteres).',
    errContactRequired: 'Ingresa un contacto privado o punto de entrega.',
    errPinInvalid: 'Ingresa un PIN numérico válido de 4 dígitos.',
    errConnectInvalid: 'Completa tu nombre, contacto privado y mensaje.',
    closeBtn: 'Cerrar',
  },
  hi: {
    brandName: 'कैंपस और कॉलोनी',
    navBoard: 'बोर्ड',
    navMap: 'मैप एक्सप्लोरर',
    navResolved: 'वापस मिले',
    postItemBtn: 'पोस्ट करें',
    themeDark: 'डार्क मोड',
    themeLight: 'लाइट मोड',
    langLabel: 'भाषा',
    heroEyebrow: 'स्कूल और आवासीय कॉलोनी',
    heroTitle: 'खोया-पाया सहायता डेस्क',
    heroDesc:
      'मिले हुए सामान दर्ज करें, खोई वस्तु का विवरण और सटीक GPS लोकेशन जोड़ें, और फ़ोन नंबर दिखाए बिना सुरक्षित संदेश भेजें।',
    reportLostCta: 'खोया सामान दर्ज करें',
    addFoundCta: 'मिला सामान जोड़ें',
    statLost: 'खोया',
    statFound: 'मिला',
    statPinned: 'GPS पिन',
    statReturned: 'वापस हुआ',
    filterAll: 'सभी',
    filterLostOnly: 'केवल खोया',
    filterFoundOnly: 'केवल मिला',
    originAll: 'सभी',
    originMine: 'मेरी पोस्ट',
    originDemo: 'डेमो',
    clearDemo: 'डेमो हटाएं',
    restoreDemo: 'डेमो वापस लाएं',
    allCategories: 'सभी श्रेणियां',
    searchPlaceholder: 'स्मार्ट खोज: सामान, निशान या स्कूल लिखें...',
    recommendationsHeading: 'मिलती-जुलती पोस्ट की सिफारिशें',
    recommendationsSub: 'विवरण, पहचान चिह्न और श्रेणी के आधार पर',
    mapExplorerTitle: 'कम्युनिटी GPS मैप एक्सप्लोरर',
    mapExplorerSub:
      'सटीक स्कूल और कॉलोनी पिन देखने के लिए रोड और सैटेलाइट व्यू बदलें।',
    roadView: 'रोड व्यू',
    satelliteView: 'सैटेलाइट व्यू',
    myPostsBadge: 'मेरी पोस्ट',
    demoBadge: 'डेमो',
    statusLost: 'खोया',
    statusFound: 'मिला',
    statusReturned: 'वापस मिला',
    whereLabel: 'स्थान',
    whenLabel: 'समय',
    marksLabel: 'पहचान',
    gpsPinnedLabel: 'सटीक GPS',
    locateOnMap: 'पिन देखें',
    connectMine: 'यह मेरा है',
    connectFound: 'मुझे मिला',
    managePin: 'प्रबंधित करें',
    messageCountSingle: 'संदेश',
    messageCountPlural: 'संदेश',
    emptyActiveTitle: 'कोई सक्रिय पोस्ट नहीं मिली',
    emptyResolvedTitle: 'अभी तक कोई सामान वापस नहीं हुआ',
    emptySub: 'फ़िल्टर साफ़ करें या नई पोस्ट जोड़ें।',
    smartBannerMatchFound: 'संभावित मिलान मिले:',
    smartBannerDismiss: 'बंद करें',
    smartBannerView: 'संपर्क करें',
    catElectronics: 'इलेक्ट्रॉनिक्स',
    catBottles: 'बोतल / टिफ़िन',
    catIds: 'आईडी / कार्ड',
    catKeys: 'चाबियां',
    catBooks: 'किताबें / स्टेशनरी',
    catOther: 'अन्य',
    postModalTitle: 'खोया या मिला सामान पोस्ट करें',
    postTypeLost: 'मेरा सामान खो गया',
    postTypeFound: 'मुझे सामान मिला है',
    fieldNameLost: 'खोए सामान का नाम',
    fieldNameFound: 'मिले सामान का नाम',
    placeholderNameLost: 'जैसे: कैसियो कैलकुलेटर, नीली जैकेट',
    placeholderNameFound: 'जैसे: चांदी की घड़ी, लाल बोतल',
    fieldCategory: 'श्रेणी',
    fieldWhere: 'स्कूल / कॉलोनी और सटीक जगह',
    placeholderWhere: 'जैसे: ओकरिज स्कूल — साइंस ब्लॉक कमरा 204',
    fieldGpsTitle: 'सटीक GPS लोकेशन (वैकल्पिक — स्कूलों के लिए उपयोगी)',
    useMyGps: 'मेरा वर्तमान GPS उपयोग करें',
    clearGps: 'पिन हटाएं',
    gpsHint: 'सटीक इमारत या गेट चुनने के लिए मैप पर क्लिक करें या पिन खींचें।',
    gpsSelected: 'चयनित निर्देशांक',
    gpsNone: 'कोई GPS पिन सेट नहीं',
    fieldWhenLost: 'कब खोया',
    fieldWhenFound: 'कब मिला',
    fieldDescription: 'संक्षिप्त विवरण',
    placeholderDescription: 'रंग, ब्रांड, आकार या स्थिति लिखें...',
    fieldMarks: 'पहचान के निशान (वैकल्पिक)',
    placeholderMarks: 'जैसे: पीछे नाम के अक्षर, स्टिकर',
    fieldPhoto: 'फ़ोटो (वैकल्पिक)',
    photoRemove: 'फ़ोटो हटाएं',
    liveSimilarTitle: 'बोर्ड पर पहले से मौजूद मिलते-जुलते सामान',
    liveSimilarSub:
      'पोस्ट करने से पहले जांचें कि किसी ने इसे पहले ही दर्ज किया है या नहीं',
    fieldContactSecret: 'निजी संपर्क / जमा डेस्क (सार्वजनिक रूप से गुप्त)',
    placeholderContact: 'जैसे: फ्लैट B-204 या सुरक्षा गेट',
    fieldPin: '4-अंकीय पिन',
    pinHint: 'संदेश देखने, वापस मार्क करने या हटाने के लिए उपयोगी।',
    cancelBtn: 'रद्द करें',
    submitPostBtn: 'बोर्ड पर प्रकाशित करें',
    connectTitleMine: 'यह मेरा है — प्रमाण भेजें',
    connectTitleFound: 'मुझे मिला — मालिक को संदेश भेजें',
    connectPrivacyNote:
      'फ़ोन नंबर और ईमेल गुप्त रहते हैं। सत्यापन के लिए कोई खास निशान बताएं।',
    fieldYourName: 'आपका नाम / कक्षा या फ्लैट',
    placeholderYourName: 'जैसे: प्रिया (कक्षा 10B) या फ्लैट C-402',
    fieldYourContact: 'निजी उत्तर संपर्क (केवल पोस्टकर्ता को दिखेगा)',
    placeholderYourContact: 'जैसे: कमरा / ईमेल / फ़ोन',
    fieldYourMessage: 'संदेश / पहचान विवरण',
    placeholderYourMessage: 'कोई निशान या सुरक्षित मिलने की जगह लिखें...',
    sendSafeMsgBtn: 'निजी संदेश भेजें',
    pinModalTitle: 'पिन से प्रबंधित करें',
    pinUnlockPrompt: 'पोस्ट करते समय रखा गया 4-अंकीय पिन डालें (डेमो के लिए 1234)।',
    pinPlaceholder: '4-अंकीय पिन',
    unlockBtn: 'खोलें',
    unlockedContactLabel: 'निजी संपर्क / जमा स्थान',
    unlockedInboxTitle: 'निजी संदेश',
    noMessagesYet: 'अभी तक कोई निजी संदेश नहीं आया है।',
    markReturnedBtn: 'वापस मिला मार्क करें',
    deletePostBtn: 'पोस्ट हटाएं',
    mapModalTitle: 'सामान की सटीक लोकेशन',
    quotaBannerTitle: 'Google Maps डेमो कोटा समाप्त —',
    quotaBannerLink: 'Google AI Studio में अपनी API कुंजी चुनें',
    quotaBannerEnd: 'मैप टाइल्स बहाल करने के लिए। GPS निर्देशांक सुरक्षित हैं।',
    quotaFallbackTitle:
      'मैप टाइल्स अस्थायी रूप से अनुपलब्ध (डेमो कोटा सीमा)',
    toastPosted: 'पोस्ट सफलतापूर्वक बोर्ड पर जुड़ गई!',
    toastMessageSent: 'निजी संदेश सुरक्षित रूप से भेजा गया।',
    toastReturned: 'वापस मिला के रूप में चिह्नित किया गया।',
    toastDeleted: 'पोस्ट हटा दी गई।',
    toastDemoCleared: 'डेमो पोस्ट हटा दी गईं। आपकी पोस्ट सुरक्षित हैं।',
    toastDemoRestored: 'डेमो पोस्ट वापस आ गईं।',
    toastGpsUpdated: 'वर्तमान लोकेशन से GPS पिन अपडेट हो गया।',
    toastGpsError: 'GPS नहीं मिल सका। मैप पर क्लिक करके पिन लगाएं।',
    toastPinWrong: 'गलत 4-अंकीय पिन।',
    errNameRequired: 'कृपया सामान का नाम लिखें।',
    errLocationLost: 'कृपया बताएं कि सामान आख़िरी बार कहाँ खोया।',
    errLocationFound: 'कृपया बताएं कि सामान कहाँ मिला।',
    errDateRequired: 'कृपया दिनांक और समय चुनें।',
    errDescriptionShort: 'कृपया कम से कम 6 अक्षरों का संक्षिप्त विवरण लिखें।',
    errContactRequired: 'कृपया निजी संपर्क या डेस्क विवरण दर्ज करें।',
    errPinInvalid: 'कृपया मान्य 4-अंकीय पिन दर्ज करें।',
    errConnectInvalid: 'कृपया अपना नाम, निजी संपर्क और संदेश भरें।',
    closeBtn: 'बंद करें',
  },
  fr: {
    brandName: 'Campus & Quartier',
    navBoard: 'Tableau',
    navMap: 'Carte GPS',
    navResolved: 'Rendus',
    postItemBtn: 'Publier',
    themeDark: 'Mode sombre',
    themeLight: 'Mode clair',
    langLabel: 'Langue',
    heroEyebrow: 'Écoles & Résidences',
    heroTitle: 'Bureau Objets Trouvés',
    heroDesc:
      'Signalez les objets trouvés ou perdus avec un point GPS précis, et échangez en privé sans exposer votre numéro.',
    reportLostCta: 'Signaler une Perte',
    addFoundCta: 'Objet Trouvé',
    statLost: 'Perdus',
    statFound: 'Trouvés',
    statPinned: 'Avec GPS',
    statReturned: 'Rendus',
    filterAll: 'Tous',
    filterLostOnly: 'Perdus',
    filterFoundOnly: 'Trouvés',
    originAll: 'Tous',
    originMine: 'Mes Annonces',
    originDemo: 'Démo',
    clearDemo: 'Effacer Démo',
    restoreDemo: 'Restaurer Démo',
    allCategories: 'Toutes Catégories',
    searchPlaceholder:
      'Recherche intelligente : décrivez objet, marque ou école...',
    recommendationsHeading: 'Annonces similaires recommandées',
    recommendationsSub: 'Classées selon la description, les marques et la catégorie',
    mapExplorerTitle: 'Explorateur GPS de la Communauté',
    mapExplorerSub:
      'Basculez entre Vue Plan et Vue Satellite pour localiser chaque école.',
    roadView: 'Vue Plan',
    satelliteView: 'Vue Satellite',
    myPostsBadge: 'Moi',
    demoBadge: 'Démo',
    statusLost: 'Perdu',
    statusFound: 'Trouvé',
    statusReturned: 'Rendu',
    whereLabel: 'Où',
    whenLabel: 'Quand',
    marksLabel: 'Signes',
    gpsPinnedLabel: 'GPS Exact',
    locateOnMap: 'Voir Carte',
    connectMine: 'C’est le Mien',
    connectFound: 'Je l’ai Trouvé',
    managePin: 'Gérer / Rendre',
    messageCountSingle: 'message',
    messageCountPlural: 'messages',
    emptyActiveTitle: 'Aucune annonce active correspondante',
    emptyResolvedTitle: 'Aucun objet rendu pour le moment',
    emptySub: 'Modifiez vos filtres ou publiez une nouvelle annonce.',
    smartBannerMatchFound: 'Correspondances possibles pour',
    smartBannerDismiss: 'Fermer',
    smartBannerView: 'Contacter',
    catElectronics: 'Électronique',
    catBottles: 'Gourdes / Boîtes',
    catIds: 'Cartes / ID',
    catKeys: 'Clés',
    catBooks: 'Livres / Papeterie',
    catOther: 'Autre',
    postModalTitle: 'Publier un Objet Perdu ou Trouvé',
    postTypeLost: 'J’ai Perdu',
    postTypeFound: 'J’ai Trouvé',
    fieldNameLost: 'Nom de l’Objet Perdu',
    fieldNameFound: 'Nom de l’Objet Trouvé',
    placeholderNameLost: 'ex. Calculatrice Casio, Sweat bleu',
    placeholderNameFound: 'ex. Montre argentée, Gourde rouge',
    fieldCategory: 'Catégorie',
    fieldWhere: 'École / Résidence & Lieu Exact',
    placeholderWhere: 'ex. Lycée Oakridge — Salle 204',
    fieldGpsTitle: 'Position GPS Exacte (Optionnel — Recommandé)',
    useMyGps: 'Ma Position GPS',
    clearGps: 'Effacer Pin',
    gpsHint:
      'Cliquez sur la carte ou déplacez le marqueur sur le bâtiment exact.',
    gpsSelected: 'Coordonnées fixées',
    gpsNone: 'Aucun pin GPS défini',
    fieldWhenLost: 'Date de perte',
    fieldWhenFound: 'Date de découverte',
    fieldDescription: 'Description Courte',
    placeholderDescription: 'Couleur, marque, taille ou état...',
    fieldMarks: 'Signes Distinctifs (Optionnel)',
    placeholderMarks: 'ex. Initiales au dos, autocollant, rayure',
    fieldPhoto: 'Photo (Optionnelle)',
    photoRemove: 'Retirer la photo',
    liveSimilarTitle: 'Objets similaires déjà publiés',
    liveSimilarSub:
      'Vérifiez si l’objet a déjà été signalé avant de publier',
    fieldContactSecret: 'Contact Privé / Accueil (Masqué au public)',
    placeholderContact: 'ex. Loge gardien, Apt B-204 ou téléphone',
    fieldPin: 'Code PIN à 4 chiffres',
    pinHint: 'Requis pour lire les messages, marquer Rendu ou supprimer.',
    cancelBtn: 'Annuler',
    submitPostBtn: 'Publier sur le Tableau',
    connectTitleMine: 'C’est le Mien — Envoyer une Preuve',
    connectTitleFound: 'Je l’ai Trouvé — Écrire au Propriétaire',
    connectPrivacyNote:
      'Les numéros restent privés. Décrivez un détail unique pour vérifier.',
    fieldYourName: 'Votre Nom / Classe ou Apt',
    placeholderYourName: 'ex. Camille (3e B) ou Apt C-402',
    fieldYourContact: 'Contact Privé (Visible par l’auteur seul)',
    placeholderYourContact: 'ex. Salle / Email / Téléphone',
    fieldYourMessage: 'Message / Détails de Vérification',
    placeholderYourMessage:
      'Décrivez un signe distinctif ou lieu de remise...',
    sendSafeMsgBtn: 'Envoyer Message Privé',
    pinModalTitle: 'Gérer l’Annonce avec PIN',
    pinUnlockPrompt: 'Entrez le code PIN à 4 chiffres (Démo : 1234).',
    pinPlaceholder: 'PIN à 4 chiffres',
    unlockBtn: 'Déverrouiller',
    unlockedContactLabel: 'Contact Privé / Dépôt',
    unlockedInboxTitle: 'Messages Privés',
    noMessagesYet: 'Aucun message privé reçu.',
    markReturnedBtn: 'Marquer comme Rendu',
    deletePostBtn: 'Supprimer l’Annonce',
    mapModalTitle: 'Position Exacte de l’Objet',
    quotaBannerTitle: 'Quota démo Google Maps dépassé —',
    quotaBannerLink: 'utilisez votre propre clé API dans Google AI Studio',
    quotaBannerEnd:
      'pour restaurer les tuiles. Les coordonnées GPS restent enregistrées.',
    quotaFallbackTitle: 'Carte temporairement indisponible (limite démo)',
    toastPosted: 'Annonce publiée sur le tableau !',
    toastMessageSent: 'Message privé envoyé en sécurité.',
    toastReturned: 'Marqué comme Rendu et archivé.',
    toastDeleted: 'Annonce supprimée.',
    toastDemoCleared: 'Exemples démo effacés. Vos annonces restent intactes.',
    toastDemoRestored: 'Exemples démo restaurés.',
    toastGpsUpdated: 'Pin GPS mis à jour depuis votre position.',
    toastGpsError: 'GPS indisponible. Cliquez sur la carte pour placer le pin.',
    toastPinWrong: 'Code PIN incorrect.',
    errNameRequired: 'Veuillez saisir le nom de l’objet.',
    errLocationLost: 'Indiquez où vous avez perdu l’objet.',
    errLocationFound: 'Indiquez où vous avez trouvé l’objet.',
    errDateRequired: 'Veuillez choisir une date et heure.',
    errDescriptionShort: 'Ajoutez une courte description (min. 6 caractères).',
    errContactRequired: 'Indiquez un contact privé ou lieu de dépôt.',
    errPinInvalid: 'Saisissez un code PIN valide à 4 chiffres.',
    errConnectInvalid: 'Veuillez remplir votre nom, contact privé et message.',
    closeBtn: 'Fermer',
  },
};

const CATEGORY_KEY_MAP = {
  Electronics: 'catElectronics',
  'Bottles/Tiffins': 'catBottles',
  'ID/Cards': 'catIds',
  Keys: 'catKeys',
  'Books/Stationery': 'catBooks',
  Other: 'catOther',
};

export function t(lang, key) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  return dict[key] || TRANSLATIONS.en[key] || key;
}

export function translateCategory(lang, category) {
  const key = CATEGORY_KEY_MAP[category];
  return key ? t(lang, key) : category;
}

export function getLocaleForLang(lang) {
  const found = SUPPORTED_LANGUAGES.find((l) => l.code === lang);
  return found ? found.locale : 'en-US';
}

/* --------------------------------------------------------------------------
   2. Pure Domain Logic, Smart Search, Smart Matching & Storage
   -------------------------------------------------------------------------- */

export function hashPin(pin) {
  let hash = 2166136261;
  const salted = 'lf-colony-' + String(pin);
  for (let i = 0; i < salted.length; i++) {
    hash ^= salted.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
}

export function isValidPin(pin) {
  return /^\d{4}$/.test(String(pin || '').trim());
}

export function isSampleItem(item) {
  return Boolean(item && (item.isSample || String(item.id || '').startsWith('sample-')));
}

export function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
}

export function getDistanceKm(a, b) {
  if (
    !a ||
    !b ||
    !Number.isFinite(a.lat) ||
    !Number.isFinite(a.lng) ||
    !Number.isFinite(b.lat) ||
    !Number.isFinite(b.lng)
  ) {
    return null;
  }
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const s1 = Math.sin(dLat / 2);
  const s2 = Math.sin(dLng / 2);
  const h = s1 * s1 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * s2 * s2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function findSmartMatches(candidate, allItems) {
  const targetType = candidate.type === 'lost' ? 'found' : 'lost';
  const candidateTokens = new Set([
    ...tokenize(candidate.name),
    ...tokenize(candidate.description),
    ...tokenize(candidate.identifyingMarks || ''),
    ...tokenize(candidate.location),
  ]);

  const scored = [];

  for (const existing of allItems) {
    if (existing.status !== 'active' || existing.type !== targetType) continue;
    if (candidate.id && existing.id === candidate.id) continue;

    const existingTokens = new Set([
      ...tokenize(existing.name),
      ...tokenize(existing.description),
      ...tokenize(existing.identifyingMarks || ''),
      ...tokenize(existing.location),
    ]);

    const overlap = [];
    candidateTokens.forEach((tok) => {
      if (existingTokens.has(tok)) overlap.push(tok);
    });

    const sameCategory = existing.category === candidate.category;
    const distKm = getDistanceKm(candidate.gps, existing.gps);
    const nearbyBonus = distKm !== null && distKm <= 2 ? 1 : 0;
    const score = overlap.length * 2 + (sameCategory ? 1 : 0) + nearbyBonus;

    if (overlap.length > 0 || (sameCategory && String(candidate.name || '').trim().length >= 3)) {
      scored.push({
        item: existing,
        score,
        matchedKeywords: overlap,
        sameCategory,
        distanceKm: distKm,
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 4);
}

export function recommendSimilarItems(queryText, items, options = {}) {
  const raw = String(queryText || '').trim().toLowerCase();
  if (raw.length < 2) return [];

  const queryTokens = Array.from(new Set(tokenize(raw)));
  const rawWords = raw.split(/\s+/).filter((w) => w.length >= 2);
  const limit = options.limit || 4;
  const results = [];

  for (const item of items) {
    if (item.status !== 'active') continue;
    if (options.excludeId && item.id === options.excludeId) continue;

    const nameText = String(item.name || '').toLowerCase();
    const descText = String(item.description || '').toLowerCase();
    const marksText = String(item.identifyingMarks || '').toLowerCase();
    const locText = String(item.location || '').toLowerCase();
    const fullText = `${nameText} ${descText} ${marksText} ${locText} ${String(item.category || '').toLowerCase()}`;

    const itemTokens = new Set([
      ...tokenize(nameText),
      ...tokenize(descText),
      ...tokenize(marksText),
      ...tokenize(locText),
    ]);

    const matchedKeywords = [];
    for (const qTok of queryTokens) {
      if (itemTokens.has(qTok)) {
        matchedKeywords.push(qTok);
      } else {
        for (const itTok of itemTokens) {
          if (itTok.length >= 4 && qTok.length >= 4 && (itTok.startsWith(qTok) || qTok.startsWith(itTok))) {
            matchedKeywords.push(itTok);
            break;
          }
        }
      }
    }

    const uniqueMatched = Array.from(new Set(matchedKeywords));
    const phraseHit = fullText.includes(raw) ? 4 : 0;
    let partialWordHits = 0;
    for (const w of rawWords) {
      if (w.length >= 3 && fullText.includes(w)) {
        partialWordHits += 1;
      }
    }

    const sameCategory = options.category && options.category !== 'all' && item.category === options.category;
    const oppositeBonus = options.preferredOppositeType && item.type === options.preferredOppositeType ? 1 : 0;

    const score =
      uniqueMatched.length * 3 +
      phraseHit +
      partialWordHits +
      (sameCategory ? 1 : 0) +
      oppositeBonus;

    if (uniqueMatched.length > 0 || phraseHit > 0 || partialWordHits >= 2) {
      results.push({
        item,
        score,
        matchedKeywords:
          uniqueMatched.length > 0
            ? uniqueMatched
            : rawWords.filter((w) => fullText.includes(w)).slice(0, 4),
        sameCategory: Boolean(sameCategory),
      });
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit);
}

export function computeBoardStats(items) {
  const activeItems = items.filter((it) => it.status === 'active');
  const resolvedItems = items.filter((it) => it.status === 'returned');

  return {
    lostActive: activeItems.filter((it) => it.type === 'lost').length,
    foundActive: activeItems.filter((it) => it.type === 'found').length,
    activeTotal: activeItems.length,
    resolvedTotal: resolvedItems.length,
    userPostsTotal: items.filter((it) => !isSampleItem(it)).length,
    samplePostsTotal: items.filter((it) => isSampleItem(it)).length,
    pinnedTotal: activeItems.filter(
      (it) => it.gps && Number.isFinite(it.gps.lat) && Number.isFinite(it.gps.lng),
    ).length,
  };
}

export function filterItems(items, criteria) {
  const query = String(criteria.searchQuery || '').trim().toLowerCase();
  const queryTokens = tokenize(query);

  const filtered = items.filter((it) => {
    if (criteria.board === 'active' && it.status !== 'active') return false;
    if (criteria.board === 'resolved' && it.status !== 'returned') return false;

    if (criteria.board === 'active' && criteria.status !== 'all' && it.type !== criteria.status) {
      return false;
    }

    if (criteria.category !== 'all' && it.category !== criteria.category) {
      return false;
    }

    if (criteria.origin === 'user' && isSampleItem(it)) return false;
    if (criteria.origin === 'sample' && !isSampleItem(it)) return false;

    if (query) {
      const haystack = `${it.name} ${it.description} ${it.identifyingMarks || ''} ${it.location} ${it.category}`.toLowerCase();
      if (haystack.includes(query)) return true;
      if (queryTokens.length > 0) {
        const matchesAnyToken = queryTokens.some((tok) => haystack.includes(tok));
        if (!matchesAnyToken) return false;
      } else {
        return false;
      }
    }

    return true;
  });

  if (query) {
    filtered.sort((a, b) => {
      const scoreItem = (it) => {
        const text = `${it.name} ${it.description} ${it.identifyingMarks || ''} ${it.location}`.toLowerCase();
        let s = text.includes(query) ? 10 : 0;
        for (const tok of queryTokens) {
          if (text.includes(tok)) s += 2;
        }
        return s;
      };
      return scoreItem(b) - scoreItem(a);
    });
  }

  return filtered;
}

export function formatDateTime(isoString, locale) {
  if (!isoString) return 'Unknown time';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return String(isoString);
  return date.toLocaleString(locale || undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function toLocalInputValue(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return (
    date.getFullYear() +
    '-' +
    pad(date.getMonth() + 1) +
    '-' +
    pad(date.getDate()) +
    'T' +
    pad(date.getHours()) +
    ':' +
    pad(date.getMinutes())
  );
}

export function getSampleItems(nowMs = Date.now()) {
  const hoursAgo = (h) => new Date(nowMs - h * 3600 * 1000).toISOString();
  const defaultPinHash = hashPin('1234');

  return [
    {
      id: 'sample-1',
      type: 'found',
      name: 'Blue Milton Insulated Water Bottle',
      category: 'Bottles/Tiffins',
      location: 'Oakridge School — Basketball Court Bench',
      gps: { lat: 37.4283, lng: -122.1712 },
      dateTime: hoursAgo(2),
      description:
        'Navy blue steel water bottle with a small planet sticker near the screw cap.',
      identifyingMarks: 'Saturn sticker near the cap, matte finish',
      photo: '',
      contactSecret: 'Security Desk / Guard Room (Ext. 104)',
      pinHash: defaultPinHash,
      status: 'active',
      createdAt: hoursAgo(2),
      returnedAt: null,
      isSample: true,
      messages: [
        {
          id: 'msg-sample-1',
          senderName: 'Ananya (Grade 8A)',
          senderContact: 'ananya.parent@example.com',
          message: 'I think this is mine! The sticker is Saturn with a blue ring.',
          sentAt: hoursAgo(1),
        },
      ],
    },
    {
      id: 'sample-2',
      type: 'lost',
      name: 'Casio fx-991EX Scientific Calculator',
      category: 'Electronics',
      location: 'Westfield Academy — Science Block Room 204',
      gps: { lat: 37.4264, lng: -122.1678 },
      dateTime: hoursAgo(5),
      description:
        'Black scientific calculator left on the second row desk after Math period.',
      identifyingMarks: 'Initials R.K. written in silver marker on the back',
      photo: '',
      contactSecret: 'rohan.k@schoolmail.example (98xxx-xx210)',
      pinHash: defaultPinHash,
      status: 'active',
      createdAt: hoursAgo(5),
      returnedAt: null,
      isSample: true,
      messages: [],
    },
    {
      id: 'sample-3',
      type: 'found',
      name: 'Bunch of 3 Brass Keys with Red Tag',
      category: 'Keys',
      location: 'Greenview Colony — Park Main Gate',
      gps: { lat: 37.4301, lng: -122.1654 },
      dateTime: hoursAgo(9),
      description:
        'Two house keys and one mailbox key on a silver ring with a faded red plastic tag.',
      photo: '',
      contactSecret: 'Flat A-102, Mrs. Nair',
      pinHash: defaultPinHash,
      status: 'active',
      createdAt: hoursAgo(9),
      returnedAt: null,
      isSample: true,
      messages: [],
    },
    {
      id: 'sample-4',
      type: 'lost',
      name: 'Student ID Card (Grade 9B)',
      category: 'ID/Cards',
      location: 'Oakridge School — Cafeteria Counter',
      gps: { lat: 37.4271, lng: -122.1726 },
      dateTime: hoursAgo(14),
      description:
        'Laminated student ID card inside a clear plastic pouch with a navy blue lanyard.',
      photo: '',
      contactSecret: 'Class Teacher 9B / 97xxx-xx445',
      pinHash: defaultPinHash,
      status: 'active',
      createdAt: hoursAgo(14),
      returnedAt: null,
      isSample: true,
      messages: [],
    },
    {
      id: 'sample-5',
      type: 'found',
      name: 'Blue Spiral Physics Notebook & Geometry Box',
      category: 'Books/Stationery',
      location: 'Greenview Colony — Block C Lift Lobby',
      gps: { lat: 37.4249, lng: -122.1705 },
      dateTime: hoursAgo(20),
      description:
        'Classmate blue spiral register and a metal Camlin geometry box left on the lobby bench.',
      photo: '',
      contactSecret: 'Block C Security Desk / Flat C-301',
      pinHash: defaultPinHash,
      status: 'active',
      createdAt: hoursAgo(20),
      returnedAt: null,
      isSample: true,
      messages: [],
    },
  ];
}

export function clearSampleItems(items) {
  return items.filter((item) => !isSampleItem(item));
}

export function restoreSampleItems(items, nowMs = Date.now()) {
  const userItems = items.filter((item) => !isSampleItem(item));
  const samples = getSampleItems(nowMs);
  return [...userItems, ...samples];
}

export function validatePostInput(payload) {
  if (!String(payload.name || '').trim()) {
    return { valid: false, errorKey: 'errNameRequired', field: 'name' };
  }
  if (!String(payload.location || '').trim()) {
    return {
      valid: false,
      errorKey: payload.type === 'lost' ? 'errLocationLost' : 'errLocationFound',
      field: 'location',
    };
  }
  if (!payload.dateTime) {
    return { valid: false, errorKey: 'errDateRequired', field: 'dateTime' };
  }
  if (String(payload.description || '').trim().length < 6) {
    return { valid: false, errorKey: 'errDescriptionShort', field: 'description' };
  }
  if (!String(payload.contactSecret || '').trim()) {
    return { valid: false, errorKey: 'errContactRequired', field: 'contactSecret' };
  }
  if (!isValidPin(payload.pin)) {
    return { valid: false, errorKey: 'errPinInvalid', field: 'pin' };
  }
  return { valid: true };
}

export function createLostFoundItem(payload, now = new Date()) {
  const gps =
    payload.gps &&
    Number.isFinite(Number(payload.gps.lat)) &&
    Number.isFinite(Number(payload.gps.lng))
      ? {
          lat: Number(Number(payload.gps.lat).toFixed(6)),
          lng: Number(Number(payload.gps.lng).toFixed(6)),
        }
      : null;

  return {
    id: `item-${now.getTime()}-${Math.random().toString(36).slice(2, 6)}`,
    type: payload.type,
    name: String(payload.name || '').trim(),
    category: payload.category,
    location: String(payload.location || '').trim(),
    gps,
    dateTime: payload.dateTime,
    description: String(payload.description || '').trim(),
    identifyingMarks: String(payload.identifyingMarks || '').trim() || undefined,
    photo: payload.photo || '',
    contactSecret: String(payload.contactSecret || '').trim(),
    pinHash: hashPin(String(payload.pin || '').trim()),
    status: 'active',
    createdAt: now.toISOString(),
    returnedAt: null,
    isSample: false,
    messages: [],
  };
}

export function loadItemsFromStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const defaults = getSampleItems();
      saveItemsToStorage(defaults);
      return defaults;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    const defaults = getSampleItems();
    saveItemsToStorage(defaults);
    return defaults;
  } catch {
    return getSampleItems();
  }
}

export function saveItemsToStorage(items) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

/* --------------------------------------------------------------------------
   3. Google Maps Platform Integration (Road & Satellite Views + GPS Pins)
   -------------------------------------------------------------------------- */

const USAGE_ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];
const DEMO_MAP_ID = 'DEMO_MAP_ID';

let bootstrapInitialized = false;
let quotaErrorActive = false;
let consoleTapInstalled = false;

export function resolveMapTypeId(viewMode) {
  return viewMode === 'satellite' ? 'hybrid' : 'roadmap';
}

function installMapsQuotaListeners(onQuotaExceeded) {
  if (typeof window === 'undefined') return;

  const triggerQuota = () => {
    if (!quotaErrorActive) {
      quotaErrorActive = true;
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
    if (typeof onQuotaExceeded === 'function') {
      onQuotaExceeded();
    }
  };

  window.gm_authFailure = () => {
    triggerQuota();
  };

  if (!consoleTapInstalled) {
    consoleTapInstalled = true;
    const origError = console.error;
    console.error = (...args) => {
      try {
        const joined = args.map((a) => String(a ?? '')).join(' ');
        if (
          joined.includes('OverQuotaMapError') ||
          joined.includes('QuotaExceededError') ||
          joined.includes('RefererNotAllowedMapError')
        ) {
          triggerQuota();
        }
      } catch {
        // ignore inspection errors
      }
      origError.apply(console, args);
    };
  }

  if (typeof onQuotaExceeded === 'function') {
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }
}

function ensureMapsBootstrapLoader() {
  if (bootstrapInitialized) return;
  const apiKey = typeof window !== 'undefined' ? import.meta.env.VITE_GOOGLE_MAPS_API_KEY : '';
  if (!apiKey) {
    throw new Error('VITE_GOOGLE_MAPS_API_KEY is not configured.');
  }

  bootstrapInitialized = true;
  if (window.google?.maps?.importLibrary) return;

  ((g) => {
    var h,
      a,
      k,
      p = 'The Google Maps JavaScript API',
      c = 'google',
      l = 'importLibrary',
      q = '__ib__',
      m = document,
      b = window;
    b = b[c] || (b[c] = {});
    var d = b.maps || (b.maps = {}),
      r = new Set(),
      e = new URLSearchParams(),
      u = () =>
        h ||
        (h = new Promise(async (f, n) => {
          await (a = m.createElement('script'));
          e.set('libraries', [...r] + '');
          for (k in g) {
            e.set(
              k.replace(/[A-Z]/g, (t) => '_' + t[0].toLowerCase()),
              g[k],
            );
          }
          e.set('callback', c + '.maps.' + q);
          a.src = `https://maps.${c}apis.com/maps/api/js?` + e;
          d[q] = f;
          a.onerror = () => (h = n(new Error(p + ' could not load.')));
          a.nonce = m.querySelector('script[nonce]')?.nonce || '';
          m.head.append(a);
        }));
    d[l]
      ? console.warn(p + ' only loads once. Ignoring:', g)
      : (d[l] = (f, ...n) => r.add(f) && u().then(() => d[l](f, ...n)));
  })({
    key: apiKey,
    v: 'weekly',
  });
}

async function loadMapsLibraries() {
  ensureMapsBootstrapLoader();
  const [mapsLib, markerLib, coreLib] = await Promise.all([
    window.google.maps.importLibrary('maps'),
    window.google.maps.importLibrary('marker'),
    window.google.maps.importLibrary('core'),
  ]);

  return {
    Map: mapsLib.Map,
    InfoWindow: mapsLib.InfoWindow,
    AdvancedMarkerElement: markerLib.AdvancedMarkerElement,
    PinElement: markerLib.PinElement,
    ColorScheme: coreLib.ColorScheme,
    LatLngBounds: coreLib.LatLngBounds,
  };
}

function requestBrowserGeolocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        });
      },
      (err) => reject(err),
      { enableHighAccuracy: true, timeout: 9000, maximumAge: 30000 },
    );
  });
}

function renderMapFallback(container, titleText, coords) {
  container.innerHTML = '';
  const box = document.createElement('div');
  box.className = 'map-fallback-box';

  const title = document.createElement('p');
  title.className = 'map-fallback-title';
  title.textContent = titleText;
  box.appendChild(title);

  if (coords && Number.isFinite(coords.lat) && Number.isFinite(coords.lng)) {
    const coordEl = document.createElement('p');
    coordEl.className = 'map-fallback-coords';
    coordEl.textContent = `GPS: ${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}`;
    box.appendChild(coordEl);
  }

  container.appendChild(box);
}

class GpsPickerController {
  constructor(container, options) {
    this.container = container;
    this.options = options;
    this.map = null;
    this.marker = null;
    this.AdvancedMarkerElement = null;
    this.PinElement = null;
    this.destroyed = false;
  }

  async mount() {
    if (quotaErrorActive) {
      renderMapFallback(
        this.container,
        this.options.fallbackTitle,
        this.options.initialPosition || this.options.defaultCenter,
      );
      return;
    }

    try {
      const { Map, AdvancedMarkerElement, PinElement, ColorScheme } =
        await loadMapsLibraries();
      if (this.destroyed) return;

      this.AdvancedMarkerElement = AdvancedMarkerElement;
      this.PinElement = PinElement;

      const startPos = this.options.initialPosition || this.options.defaultCenter;
      this.container.innerHTML = '';

      this.map = new Map(this.container, {
        center: startPos,
        zoom: this.options.initialPosition ? 17 : 15,
        mapId: DEMO_MAP_ID,
        mapTypeId: resolveMapTypeId(this.options.viewMode),
        colorScheme: this.options.isDark ? ColorScheme.DARK : ColorScheme.LIGHT,
        gestureHandling: 'greedy',
        streetViewControl: false,
        fullscreenControl: false,
        mapTypeControl: false,
        internalUsageAttributionIds: USAGE_ATTRIBUTION_IDS,
      });

      if (this.options.initialPosition) {
        this.setPin(this.options.initialPosition, false);
      }

      this.map.addListener('click', (event) => {
        if (!event.latLng) return;
        const pos = {
          lat: Number(event.latLng.lat().toFixed(6)),
          lng: Number(event.latLng.lng().toFixed(6)),
        };
        this.setPin(pos, false);
        this.options.onSelect(pos);
      });
    } catch (err) {
      const msg = String(err?.message || err || '');
      if (msg.toLowerCase().includes('quota')) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      renderMapFallback(
        this.container,
        this.options.fallbackTitle,
        this.options.initialPosition || this.options.defaultCenter,
      );
    }
  }

  setPin(pos, panToPos = true) {
    if (!this.map || !this.AdvancedMarkerElement || !this.PinElement) return;

    if (!pos) {
      if (this.marker) {
        this.marker.map = null;
        this.marker = null;
      }
      return;
    }

    if (!this.marker) {
      const pin = new this.PinElement({
        background: '#2563eb',
        borderColor: '#1d4ed8',
        glyphColor: '#ffffff',
        scale: 1.15,
      });

      this.marker = new this.AdvancedMarkerElement({
        map: this.map,
        position: pos,
        gmpDraggable: true,
        title: 'Selected exact GPS pin',
      });
      this.marker.append(pin);

      this.marker.addEventListener('gmp-dragend', () => {
        const dropped = this.marker?.position;
        if (!dropped) return;
        const lat = typeof dropped.lat === 'function' ? dropped.lat() : dropped.lat;
        const lng = typeof dropped.lng === 'function' ? dropped.lng() : dropped.lng;
        this.options.onSelect({
          lat: Number(Number(lat).toFixed(6)),
          lng: Number(Number(lng).toFixed(6)),
        });
      });
    } else {
      this.marker.position = pos;
      this.marker.map = this.map;
    }

    if (panToPos) {
      this.map.panTo(pos);
      if ((this.map.getZoom() || 0) < 16) {
        this.map.setZoom(17);
      }
    }
  }

  setViewMode(viewMode) {
    if (this.map) {
      this.map.setMapTypeId(resolveMapTypeId(viewMode));
    }
  }

  destroy() {
    this.destroyed = true;
    if (this.marker) {
      this.marker.map = null;
      this.marker = null;
    }
    this.map = null;
  }
}

class BoardExplorerMapController {
  constructor(container, options) {
    this.container = container;
    this.options = options;
    this.map = null;
    this.infoWindow = null;
    this.markers = [];
    this.AdvancedMarkerElement = null;
    this.PinElement = null;
    this.LatLngBounds = null;
    this.destroyed = false;
    this.lastThemeDark = options.isDark;
  }

  async sync(items, opts) {
    this.options.labels = opts.labels;
    const pinned = items.filter(
      (it) => it.gps && Number.isFinite(it.gps.lat) && Number.isFinite(it.gps.lng),
    );

    if (quotaErrorActive) {
      renderMapFallback(
        this.container,
        opts.labels.fallbackTitle,
        pinned[0]?.gps || this.options.defaultCenter,
      );
      return;
    }

    try {
      const libs = await loadMapsLibraries();
      if (this.destroyed) return;

      this.AdvancedMarkerElement = libs.AdvancedMarkerElement;
      this.PinElement = libs.PinElement;
      this.LatLngBounds = libs.LatLngBounds;

      if (!this.map || this.lastThemeDark !== opts.isDark) {
        this.lastThemeDark = opts.isDark;
        this.clearMarkers();
        this.container.innerHTML = '';
        this.map = new libs.Map(this.container, {
          center: pinned[0]?.gps || this.options.defaultCenter,
          zoom: 15,
          mapId: DEMO_MAP_ID,
          mapTypeId: resolveMapTypeId(opts.viewMode),
          colorScheme: opts.isDark ? libs.ColorScheme.DARK : libs.ColorScheme.LIGHT,
          gestureHandling: 'cooperative',
          mapTypeControl: false,
          streetViewControl: false,
          internalUsageAttributionIds: USAGE_ATTRIBUTION_IDS,
        });
        this.infoWindow = new libs.InfoWindow();
      } else {
        this.map.setMapTypeId(resolveMapTypeId(opts.viewMode));
      }

      this.renderMarkers(pinned);
    } catch (err) {
      const msg = String(err?.message || err || '');
      if (msg.toLowerCase().includes('quota')) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      renderMapFallback(
        this.container,
        opts.labels.fallbackTitle,
        pinned[0]?.gps || this.options.defaultCenter,
      );
    }
  }

  clearMarkers() {
    for (const m of this.markers) {
      m.map = null;
    }
    this.markers = [];
  }

  renderMarkers(pinnedItems) {
    if (!this.map || !this.AdvancedMarkerElement || !this.PinElement) return;
    this.clearMarkers();

    if (pinnedItems.length === 0) {
      this.map.setCenter(this.options.defaultCenter);
      this.map.setZoom(14);
      return;
    }

    const bounds = new this.LatLngBounds();

    pinnedItems.forEach((item) => {
      const isLost = item.type === 'lost';
      const isReturned = item.status === 'returned';
      const bg = isReturned ? '#475569' : isLost ? '#e11d48' : '#059669';
      const border = isReturned ? '#334155' : isLost ? '#9f1239' : '#047857';
      const glyph = isReturned ? 'R' : isLost ? 'L' : 'F';

      const pin = new this.PinElement({
        background: bg,
        borderColor: border,
        glyphText: glyph,
        glyphColor: '#ffffff',
        scale: 1.15,
      });

      const marker = new this.AdvancedMarkerElement({
        map: this.map,
        position: item.gps,
        title: `${item.name} (${item.location})`,
        gmpClickable: true,
      });
      marker.append(pin);

      marker.addEventListener('gmp-click', () => {
        if (!this.infoWindow) return;
        this.infoWindow.close();

        const card = document.createElement('div');
        card.className = 'gm-info-card';

        const status = document.createElement('div');
        status.className = 'gm-info-status';
        status.textContent = isReturned
          ? this.options.labels.returned
          : isLost
            ? this.options.labels.lost
            : this.options.labels.found;
        card.appendChild(status);

        const title = document.createElement('div');
        title.className = 'gm-info-title';
        title.textContent = item.name;
        card.appendChild(title);

        const loc = document.createElement('div');
        loc.className = 'gm-info-loc';
        loc.textContent = item.location;
        card.appendChild(loc);

        if (!isReturned) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'gm-info-btn';
          btn.textContent = isLost
            ? this.options.labels.connectFound
            : this.options.labels.connectMine;
          btn.addEventListener('click', () => {
            this.options.onConnectItem(item.id);
          });
          card.appendChild(btn);
        }

        this.infoWindow.setContent(card);
        this.infoWindow.open({ anchor: marker, map: this.map });
      });

      this.markers.push(marker);
      bounds.extend(item.gps);
    });

    if (pinnedItems.length === 1) {
      this.map.setCenter(pinnedItems[0].gps);
      this.map.setZoom(17);
    } else {
      this.map.fitBounds(bounds, 48);
    }
  }

  setViewMode(viewMode) {
    if (this.map) {
      this.map.setMapTypeId(resolveMapTypeId(viewMode));
    }
  }

  destroy() {
    this.destroyed = true;
    this.clearMarkers();
    this.map = null;
  }
}

class ItemInspectorMapController {
  constructor(container, options) {
    this.container = container;
    this.options = options;
    this.map = null;
    this.marker = null;
    this.destroyed = false;
  }

  async mount() {
    const pos = this.options.item?.gps;
    if (!pos) return;

    if (quotaErrorActive) {
      renderMapFallback(this.container, this.options.fallbackTitle, pos);
      return;
    }

    try {
      const { Map, AdvancedMarkerElement, PinElement, ColorScheme } =
        await loadMapsLibraries();
      if (this.destroyed) return;

      const isLost = this.options.item.type === 'lost';
      const pin = new PinElement({
        background: isLost ? '#e11d48' : '#059669',
        borderColor: isLost ? '#9f1239' : '#047857',
        glyphText: isLost ? 'L' : 'F',
        glyphColor: '#ffffff',
        scale: 1.25,
      });

      this.container.innerHTML = '';
      this.map = new Map(this.container, {
        center: pos,
        zoom: 17,
        mapId: DEMO_MAP_ID,
        mapTypeId: resolveMapTypeId(this.options.viewMode),
        colorScheme: this.options.isDark ? ColorScheme.DARK : ColorScheme.LIGHT,
        gestureHandling: 'greedy',
        mapTypeControl: false,
        streetViewControl: false,
        internalUsageAttributionIds: USAGE_ATTRIBUTION_IDS,
      });

      this.marker = new AdvancedMarkerElement({
        map: this.map,
        position: pos,
        title: `${this.options.item.name} — ${this.options.item.location}`,
      });
      this.marker.append(pin);
    } catch {
      renderMapFallback(this.container, this.options.fallbackTitle, pos);
    }
  }

  setViewMode(viewMode) {
    if (this.map) {
      this.map.setMapTypeId(resolveMapTypeId(viewMode));
    }
  }

  destroy() {
    this.destroyed = true;
    if (this.marker) {
      this.marker.map = null;
      this.marker = null;
    }
    this.map = null;
  }
}

/* --------------------------------------------------------------------------
   4. UI Application Controller (Browser Only)
   -------------------------------------------------------------------------- */

const state = {
  items: [],
  view: 'active', // 'active' | 'map' | 'resolved'
  statusFilter: 'all', // 'all' | 'lost' | 'found'
  originFilter: 'all', // 'all' | 'user' | 'sample'
  categoryFilter: 'all',
  searchQuery: '',
  lang: 'en',
  theme: 'light',
  explorerMapView: 'road',
  pickerMapView: 'road',
  inspectorMapView: 'road',
  postType: 'lost',
  postPhotoDataUrl: '',
  postGps: null,
  activeConnectItemId: null,
  activePinItemId: null,
  activeMapItemId: null,
  smartBannerMatches: [],
  smartBannerSourceName: '',
};

let explorerController = null;
let pickerController = null;
let inspectorController = null;
let toastTimer = null;

function el(id) {
  return document.getElementById(id);
}

function showQuotaBanner() {
  const banner = el('quotaBanner');
  if (!banner) return;
  el('quotaBannerPrefix').textContent = t(state.lang, 'quotaBannerTitle');
  el('quotaBannerLink').textContent = t(state.lang, 'quotaBannerLink');
  el('quotaBannerSuffix').textContent = t(state.lang, 'quotaBannerEnd');
  banner.classList.remove('hidden');
}

function showToast(message) {
  const toast = el('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3200);
}

function detectInitialTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function detectInitialLang() {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.some((l) => l.code === saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function applyTheme(theme) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, state.theme);
  } catch {
    // ignore
  }

  const moon = el('themeIconMoon');
  const sun = el('themeIconSun');
  const btn = el('themeToggleBtn');
  if (moon && sun) {
    moon.classList.toggle('hidden', state.theme === 'dark');
    sun.classList.toggle('hidden', state.theme === 'light');
  }
  if (btn) {
    const label =
      state.theme === 'dark' ? t(state.lang, 'themeLight') : t(state.lang, 'themeDark');
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }

  if (state.view === 'map') {
    syncExplorerMap();
  }
}

function applyTranslations() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (key) node.textContent = t(state.lang, key);
  });

  el('searchInput').placeholder = t(state.lang, 'searchPlaceholder');
  el('postLocationInput').placeholder = t(state.lang, 'placeholderWhere');
  el('postDescriptionInput').placeholder = t(state.lang, 'placeholderDescription');
  el('postMarksInput').placeholder = t(state.lang, 'placeholderMarks');
  el('postContactInput').placeholder = t(state.lang, 'placeholderContact');
  el('connectNameInput').placeholder = t(state.lang, 'placeholderYourName');
  el('connectContactInput').placeholder = t(state.lang, 'placeholderYourContact');
  el('connectMessageInput').placeholder = t(state.lang, 'placeholderYourMessage');
  el('pinVerifyInput').placeholder = t(state.lang, 'pinPlaceholder');

  updatePostTypeLabels();
  updateGpsStatusLabel();
  if (quotaErrorActive) {
    showQuotaBanner();
  }
}

function applyLanguage(lang) {
  state.lang = SUPPORTED_LANGUAGES.some((l) => l.code === lang) ? lang : 'en';
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, state.lang);
  } catch {
    // ignore
  }
  el('langSelect').value = state.lang;
  applyTranslations();
  renderAll();
}

function persistItems() {
  saveItemsToStorage(state.items);
}

function renderStatsAndCounts() {
  const stats = computeBoardStats(state.items);

  el('statLost').textContent = String(stats.lostActive);
  el('statFound').textContent = String(stats.foundActive);
  el('statPinned').textContent = String(stats.pinnedTotal);
  el('statReturned').textContent = String(stats.resolvedTotal);

  el('navActiveCount').textContent = String(stats.activeTotal);
  el('navPinnedCount').textContent = String(stats.pinnedTotal);
  el('navResolvedCount').textContent = String(stats.resolvedTotal);

  el('userPostsCount').textContent = String(stats.userPostsTotal);
  el('samplePostsCount').textContent = String(stats.samplePostsTotal);

  const demoBtn = el('demoToggleBtn');
  if (stats.samplePostsTotal > 0) {
    demoBtn.textContent = t(state.lang, 'clearDemo');
    demoBtn.dataset.action = 'clear';
  } else {
    demoBtn.textContent = t(state.lang, 'restoreDemo');
    demoBtn.dataset.action = 'restore';
  }
}

function renderSmartBanner() {
  const banner = el('smartMatchBanner');
  const list = el('smartMatchList');
  const title = el('smartMatchTitle');

  if (!state.smartBannerMatches.length) {
    banner.classList.add('hidden');
    list.innerHTML = '';
    return;
  }

  title.textContent = `${t(state.lang, 'smartBannerMatchFound')} "${state.smartBannerSourceName}"`;
  list.innerHTML = '';

  state.smartBannerMatches.forEach((match) => {
    const item = match.item;
    const card = document.createElement('div');
    card.className = 'smart-match-card';

    const left = document.createElement('div');

    const meta = document.createElement('div');
    meta.className = 'smart-match-meta';
    const typeLabel =
      item.type === 'lost' ? t(state.lang, 'statusLost') : t(state.lang, 'statusFound');
    meta.textContent = `${typeLabel} · ${translateCategory(state.lang, item.category)}`;
    left.appendChild(meta);

    const name = document.createElement('p');
    name.className = 'smart-match-name';
    name.textContent = item.name;
    left.appendChild(name);

    const kw = document.createElement('div');
    kw.className = 'smart-match-keywords';
    kw.textContent =
      match.matchedKeywords.length > 0 ? match.matchedKeywords.join(' · ') : item.location;
    left.appendChild(kw);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-secondary btn-sm';
    btn.textContent = t(state.lang, 'smartBannerView');
    btn.addEventListener('click', () => openConnectModal(item.id));

    card.appendChild(left);
    card.appendChild(btn);
    list.appendChild(card);
  });

  banner.classList.remove('hidden');
}

function renderSmartRecommendations() {
  const section = el('smartRecsSection');
  const grid = el('smartRecsGrid');
  const query = state.searchQuery.trim();

  if (query.length < 2 || state.view === 'resolved') {
    section.classList.add('hidden');
    grid.innerHTML = '';
    return;
  }

  const recs = recommendSimilarItems(query, state.items, {
    category: state.categoryFilter,
    limit: 3,
  });

  if (recs.length === 0) {
    section.classList.add('hidden');
    grid.innerHTML = '';
    return;
  }

  grid.innerHTML = '';
  recs.forEach((rec) => {
    const item = rec.item;
    const card = document.createElement('article');
    card.className = 'rec-card';

    const top = document.createElement('div');
    const meta = document.createElement('div');
    meta.className = 'rec-meta';
    const typeLabel =
      item.type === 'lost' ? t(state.lang, 'statusLost') : t(state.lang, 'statusFound');
    meta.textContent = `${typeLabel} · ${translateCategory(state.lang, item.category)} · ${item.location}`;
    top.appendChild(meta);

    const name = document.createElement('h3');
    name.className = 'rec-name';
    name.textContent = item.name;
    top.appendChild(name);

    const desc = document.createElement('p');
    desc.className = 'rec-desc';
    desc.textContent = item.description;
    top.appendChild(desc);

    const foot = document.createElement('div');
    foot.className = 'rec-foot';

    const matchedSpan = document.createElement('span');
    matchedSpan.textContent = rec.matchedKeywords.length
      ? `# ${rec.matchedKeywords.slice(0, 3).join(', ')}`
      : translateCategory(state.lang, item.category);
    foot.appendChild(matchedSpan);

    const actBtn = document.createElement('button');
    actBtn.type = 'button';
    actBtn.className = 'btn btn-secondary btn-sm';
    actBtn.textContent =
      item.type === 'lost' ? t(state.lang, 'connectFound') : t(state.lang, 'connectMine');
    actBtn.addEventListener('click', () => openConnectModal(item.id));
    foot.appendChild(actBtn);

    card.appendChild(top);
    card.appendChild(foot);
    grid.appendChild(card);
  });

  section.classList.remove('hidden');
}

function createItemCardElement(item, index) {
  const locale = getLocaleForLang(state.lang);
  const card = document.createElement('article');
  card.className = 'item-card';
  card.style.animationDelay = `${Math.min(index, 6) * 28}ms`;

  const top = document.createElement('div');
  top.className = 'item-card-top';

  const metaLine = document.createElement('div');
  metaLine.className = 'item-meta-line';

  const statusSpan = document.createElement('span');
  const isReturned = item.status === 'returned';
  statusSpan.className = `item-status-text ${isReturned ? 'returned' : item.type}`;
  statusSpan.textContent = isReturned
    ? t(state.lang, 'statusReturned')
    : item.type === 'lost'
      ? t(state.lang, 'statusLost')
      : t(state.lang, 'statusFound');

  const rightMeta = document.createElement('span');
  const originText = isSampleItem(item)
    ? t(state.lang, 'demoBadge')
    : t(state.lang, 'myPostsBadge');
  rightMeta.textContent = `${translateCategory(state.lang, item.category)} · ${originText}`;

  metaLine.appendChild(statusSpan);
  metaLine.appendChild(rightMeta);
  top.appendChild(metaLine);

  const title = document.createElement('h3');
  title.className = 'item-title';
  title.textContent = item.name;
  top.appendChild(title);

  if (item.photo) {
    const img = document.createElement('img');
    img.src = item.photo;
    img.alt = item.name;
    img.className = 'item-photo';
    top.appendChild(img);
  }

  const desc = document.createElement('p');
  desc.className = 'item-desc';
  desc.textContent = item.description;
  top.appendChild(desc);

  const details = document.createElement('div');
  details.className = 'item-details';

  const whereRow = document.createElement('div');
  whereRow.className = 'item-detail-row';
  const whereLbl = document.createElement('span');
  whereLbl.className = 'item-detail-label';
  whereLbl.textContent = `${t(state.lang, 'whereLabel')}:`;
  const whereVal = document.createElement('span');
  whereVal.textContent = item.location;
  whereRow.appendChild(whereLbl);
  whereRow.appendChild(whereVal);
  details.appendChild(whereRow);

  const whenRow = document.createElement('div');
  whenRow.className = 'item-detail-row';
  const whenLbl = document.createElement('span');
  whenLbl.className = 'item-detail-label';
  whenLbl.textContent = `${t(state.lang, 'whenLabel')}:`;
  const whenVal = document.createElement('span');
  whenVal.textContent = formatDateTime(item.dateTime, locale);
  whenRow.appendChild(whenLbl);
  whenRow.appendChild(whenVal);
  details.appendChild(whenRow);

  if (item.identifyingMarks) {
    const marksRow = document.createElement('div');
    marksRow.className = 'item-detail-row';
    const marksLbl = document.createElement('span');
    marksLbl.className = 'item-detail-label';
    marksLbl.textContent = `${t(state.lang, 'marksLabel')}:`;
    const marksVal = document.createElement('span');
    marksVal.textContent = item.identifyingMarks;
    marksRow.appendChild(marksLbl);
    marksRow.appendChild(marksVal);
    details.appendChild(marksRow);
  }

  if (item.gps && Number.isFinite(item.gps.lat) && Number.isFinite(item.gps.lng)) {
    const gpsRow = document.createElement('div');
    gpsRow.className = 'item-gps-row';

    const coordsSpan = document.createElement('span');
    coordsSpan.className = 'item-gps-coords';
    coordsSpan.textContent = `${t(state.lang, 'gpsPinnedLabel')}: ${item.gps.lat.toFixed(4)}, ${item.gps.lng.toFixed(4)}`;

    const mapBtn = document.createElement('button');
    mapBtn.type = 'button';
    mapBtn.className = 'btn btn-ghost btn-sm';
    mapBtn.textContent = t(state.lang, 'locateOnMap');
    mapBtn.addEventListener('click', () => openItemMapModal(item.id));

    gpsRow.appendChild(coordsSpan);
    gpsRow.appendChild(mapBtn);
    details.appendChild(gpsRow);
  }

  top.appendChild(details);
  card.appendChild(top);

  const actions = document.createElement('div');
  actions.className = 'item-card-actions';

  if (!isReturned) {
    const connectBtn = document.createElement('button');
    connectBtn.type = 'button';
    connectBtn.className =
      item.type === 'lost' ? 'btn btn-found btn-sm' : 'btn btn-primary btn-sm';
    connectBtn.textContent =
      item.type === 'lost' ? t(state.lang, 'connectFound') : t(state.lang, 'connectMine');
    connectBtn.addEventListener('click', () => openConnectModal(item.id));
    actions.appendChild(connectBtn);
  } else {
    const resolvedInfo = document.createElement('span');
    resolvedInfo.className = 'item-msg-indicator';
    resolvedInfo.textContent = item.returnedAt
      ? `${t(state.lang, 'statusReturned')} · ${formatDateTime(item.returnedAt, locale)}`
      : t(state.lang, 'statusReturned');
    actions.appendChild(resolvedInfo);
  }

  const rightGroup = document.createElement('div');
  rightGroup.style.display = 'inline-flex';
  rightGroup.style.alignItems = 'center';
  rightGroup.style.gap = '8px';

  const msgCount = Array.isArray(item.messages) ? item.messages.length : 0;
  if (msgCount > 0) {
    const msgBadge = document.createElement('span');
    msgBadge.className = 'item-msg-indicator tabular-nums';
    msgBadge.textContent = `${msgCount} ${
      msgCount === 1
        ? t(state.lang, 'messageCountSingle')
        : t(state.lang, 'messageCountPlural')
    }`;
    rightGroup.appendChild(msgBadge);
  }

  const manageBtn = document.createElement('button');
  manageBtn.type = 'button';
  manageBtn.className = 'btn btn-ghost btn-sm';
  manageBtn.textContent = t(state.lang, 'managePin');
  manageBtn.addEventListener('click', () => openPinModal(item.id));
  rightGroup.appendChild(manageBtn);

  actions.appendChild(rightGroup);
  card.appendChild(actions);

  return card;
}

function getCurrentFilteredItems() {
  return filterItems(state.items, {
    board: state.view === 'resolved' ? 'resolved' : 'active',
    status: state.statusFilter,
    category: state.categoryFilter,
    origin: state.originFilter,
    searchQuery: state.searchQuery,
  });
}

function syncExplorerMap() {
  const container = el('explorerMapContainer');
  if (!container) return;

  if (!explorerController) {
    explorerController = new BoardExplorerMapController(container, {
      defaultCenter: DEFAULT_MAP_CENTER,
      viewMode: state.explorerMapView,
      isDark: state.theme === 'dark',
      onConnectItem: (id) => openConnectModal(id),
      onLocateItem: (id) => openItemMapModal(id),
      labels: {
        lost: t(state.lang, 'statusLost'),
        found: t(state.lang, 'statusFound'),
        returned: t(state.lang, 'statusReturned'),
        connectMine: t(state.lang, 'connectMine'),
        connectFound: t(state.lang, 'connectFound'),
        fallbackTitle: t(state.lang, 'quotaFallbackTitle'),
      },
    });
  }

  const filtered = getCurrentFilteredItems();
  explorerController.sync(filtered, {
    isDark: state.theme === 'dark',
    viewMode: state.explorerMapView,
    labels: {
      lost: t(state.lang, 'statusLost'),
      found: t(state.lang, 'statusFound'),
      returned: t(state.lang, 'statusReturned'),
      connectMine: t(state.lang, 'connectMine'),
      connectFound: t(state.lang, 'connectFound'),
      fallbackTitle: t(state.lang, 'quotaFallbackTitle'),
    },
  });
}

function renderItemsGrid() {
  const grid = el('itemsGrid');
  const empty = el('emptyState');
  const emptyTitle = el('emptyStateTitle');

  const filtered = getCurrentFilteredItems();
  grid.innerHTML = '';

  if (filtered.length === 0) {
    emptyTitle.textContent =
      state.view === 'resolved'
        ? t(state.lang, 'emptyResolvedTitle')
        : t(state.lang, 'emptyActiveTitle');
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  filtered.forEach((item, idx) => {
    grid.appendChild(createItemCardElement(item, idx));
  });
}

function renderViewVisibility() {
  const isMap = state.view === 'map';
  const isResolved = state.view === 'resolved';

  el('mapExplorerSection').classList.toggle('hidden', !isMap);
  el('statusFilterGroup').classList.toggle('hidden', isResolved);

  document.querySelectorAll('.nav-tab').forEach((tab) => {
    const active = tab.getAttribute('data-view') === state.view;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  if (isMap) {
    syncExplorerMap();
  }
}

function renderAll() {
  renderStatsAndCounts();
  renderSmartBanner();
  renderSmartRecommendations();
  renderViewVisibility();
  renderItemsGrid();
}

function closeModal(modalId) {
  const modal = el(modalId);
  if (!modal) return;
  modal.classList.add('hidden');

  if (modalId === 'postModal' && pickerController) {
    pickerController.destroy();
    pickerController = null;
  }
  if (modalId === 'mapModal' && inspectorController) {
    inspectorController.destroy();
    inspectorController = null;
  }
}

function updatePostTypeLabels() {
  const isLost = state.postType === 'lost';
  el('postTypeLostBtn').classList.toggle('active', isLost);
  el('postTypeFoundBtn').classList.toggle('active', !isLost);
  el('postNameLabel').textContent = isLost
    ? t(state.lang, 'fieldNameLost')
    : t(state.lang, 'fieldNameFound');
  el('postNameInput').placeholder = isLost
    ? t(state.lang, 'placeholderNameLost')
    : t(state.lang, 'placeholderNameFound');
  el('postDateTimeLabel').textContent = isLost
    ? t(state.lang, 'fieldWhenLost')
    : t(state.lang, 'fieldWhenFound');
}

function updateGpsStatusLabel() {
  const label = el('gpsStatusLabel');
  const latInput = el('gpsLatInput');
  const lngInput = el('gpsLngInput');
  if (state.postGps) {
    label.textContent = `${t(state.lang, 'gpsSelected')}: ${state.postGps.lat.toFixed(5)}, ${state.postGps.lng.toFixed(5)}`;
    latInput.value = String(state.postGps.lat);
    lngInput.value = String(state.postGps.lng);
  } else {
    label.textContent = t(state.lang, 'gpsNone');
    latInput.value = '';
    lngInput.value = '';
  }
}

function updateLiveSimilarPreview() {
  const box = el('modalSimilarBox');
  const list = el('modalSimilarList');
  const nameVal = el('postNameInput').value.trim();
  const descVal = el('postDescriptionInput').value.trim();
  const combined = `${nameVal} ${descVal}`.trim();

  if (combined.length < 3) {
    box.classList.add('hidden');
    list.innerHTML = '';
    return;
  }

  const oppositeType = state.postType === 'lost' ? 'found' : 'lost';
  const recs = recommendSimilarItems(combined, state.items, {
    category: el('postCategorySelect').value,
    preferredOppositeType: oppositeType,
    limit: 3,
  });

  if (recs.length === 0) {
    box.classList.add('hidden');
    list.innerHTML = '';
    return;
  }

  list.innerHTML = '';
  recs.forEach((rec) => {
    const row = document.createElement('div');
    row.className = 'modal-similar-row';

    const info = document.createElement('div');
    const typeLbl =
      rec.item.type === 'lost' ? t(state.lang, 'statusLost') : t(state.lang, 'statusFound');
    const titleEl = document.createElement('strong');
    titleEl.textContent = `${typeLbl}: ${rec.item.name}`;
    const locEl = document.createElement('div');
    locEl.style.fontSize = '0.76rem';
    locEl.style.color = 'var(--text-muted)';
    locEl.textContent = rec.item.location;
    info.appendChild(titleEl);
    info.appendChild(locEl);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-secondary btn-sm';
    btn.textContent = t(state.lang, 'smartBannerView');
    btn.addEventListener('click', () => {
      closeModal('postModal');
      openConnectModal(rec.item.id);
    });

    row.appendChild(info);
    row.appendChild(btn);
    list.appendChild(row);
  });

  box.classList.remove('hidden');
}

function openPostModal(defaultType = 'lost') {
  state.postType = defaultType;
  state.postPhotoDataUrl = '';
  state.postGps = null;

  el('postForm').reset();
  el('postErrorBox').classList.add('hidden');
  el('postPhotoPreviewWrap').classList.add('hidden');
  el('modalSimilarBox').classList.add('hidden');
  el('postDateTimeInput').value = toLocalInputValue(new Date());

  updatePostTypeLabels();
  updateGpsStatusLabel();
  el('postModal').classList.remove('hidden');

  if (pickerController) {
    pickerController.destroy();
  }
  pickerController = new GpsPickerController(el('pickerMapContainer'), {
    initialPosition: null,
    defaultCenter: DEFAULT_MAP_CENTER,
    viewMode: state.pickerMapView,
    isDark: state.theme === 'dark',
    fallbackTitle: t(state.lang, 'quotaFallbackTitle'),
    onSelect: (pos) => {
      state.postGps = pos;
      updateGpsStatusLabel();
    },
  });
  pickerController.mount();
}

function openConnectModal(itemId) {
  const item = state.items.find((it) => it.id === itemId);
  if (!item) return;
  state.activeConnectItemId = itemId;

  el('connectForm').reset();
  el('connectErrorBox').classList.add('hidden');
  el('connectModalTitle').textContent =
    item.type === 'lost' ? t(state.lang, 'connectTitleFound') : t(state.lang, 'connectTitleMine');

  const summary = el('connectItemSummary');
  summary.innerHTML = '';
  const strong = document.createElement('strong');
  strong.textContent = item.name;
  const sub = document.createElement('div');
  sub.style.fontSize = '0.8rem';
  sub.style.color = 'var(--text-muted)';
  sub.textContent = `${translateCategory(state.lang, item.category)} · ${item.location}`;
  summary.appendChild(strong);
  summary.appendChild(sub);

  el('connectModal').classList.remove('hidden');
}

function openPinModal(itemId) {
  const item = state.items.find((it) => it.id === itemId);
  if (!item) return;
  state.activePinItemId = itemId;

  el('pinUnlockForm').reset();
  el('pinErrorBox').classList.add('hidden');
  el('pinUnlockForm').classList.remove('hidden');
  el('pinUnlockedArea').classList.add('hidden');

  const summary = el('pinItemSummary');
  summary.innerHTML = '';
  const strong = document.createElement('strong');
  strong.textContent = item.name;
  const sub = document.createElement('div');
  sub.style.fontSize = '0.8rem';
  sub.style.color = 'var(--text-muted)';
  sub.textContent = `${item.location}`;
  summary.appendChild(strong);
  summary.appendChild(sub);

  el('pinModal').classList.remove('hidden');
}

function openItemMapModal(itemId) {
  const item = state.items.find((it) => it.id === itemId);
  if (!item || !item.gps) return;
  state.activeMapItemId = itemId;

  el('mapModalItemName').textContent = item.name;
  el('mapModalItemLoc').textContent = item.location;
  el('mapModalCoords').textContent = `${t(state.lang, 'gpsSelected')}: ${item.gps.lat.toFixed(5)}, ${item.gps.lng.toFixed(5)}`;
  el('mapModal').classList.remove('hidden');

  if (inspectorController) {
    inspectorController.destroy();
  }
  inspectorController = new ItemInspectorMapController(el('inspectorMapContainer'), {
    item,
    viewMode: state.inspectorMapView,
    isDark: state.theme === 'dark',
    fallbackTitle: t(state.lang, 'quotaFallbackTitle'),
  });
  inspectorController.mount();
}

function compressImageToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 640;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function bindEvents() {
  document.querySelectorAll('.nav-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.view = tab.getAttribute('data-view') || 'active';
      renderViewVisibility();
      renderItemsGrid();
    });
  });

  el('langSelect').addEventListener('change', (e) => {
    applyLanguage(e.target.value);
  });

  el('themeToggleBtn').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  el('headerPostBtn').addEventListener('click', () => openPostModal('lost'));
  el('reportLostBtn').addEventListener('click', () => openPostModal('lost'));
  el('addFoundBtn').addEventListener('click', () => openPostModal('found'));

  el('dismissSmartBannerBtn').addEventListener('click', () => {
    state.smartBannerMatches = [];
    renderSmartBanner();
  });

  el('searchInput').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderSmartRecommendations();
    renderItemsGrid();
    if (state.view === 'map') syncExplorerMap();
  });

  el('categoryFilter').addEventListener('change', (e) => {
    state.categoryFilter = e.target.value;
    renderSmartRecommendations();
    renderItemsGrid();
    if (state.view === 'map') syncExplorerMap();
  });

  el('statusFilterGroup').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-status]');
    if (!btn) return;
    state.statusFilter = btn.getAttribute('data-status');
    el('statusFilterGroup')
      .querySelectorAll('.seg-btn')
      .forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
    renderItemsGrid();
    if (state.view === 'map') syncExplorerMap();
  });

  el('originFilterGroup').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-origin]');
    if (!btn) return;
    state.originFilter = btn.getAttribute('data-origin');
    el('originFilterGroup')
      .querySelectorAll('.seg-btn')
      .forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
    renderItemsGrid();
    if (state.view === 'map') syncExplorerMap();
  });

  el('demoToggleBtn').addEventListener('click', () => {
    const action = el('demoToggleBtn').dataset.action;
    if (action === 'clear') {
      state.items = clearSampleItems(state.items);
      showToast(t(state.lang, 'toastDemoCleared'));
    } else {
      state.items = restoreSampleItems(state.items);
      showToast(t(state.lang, 'toastDemoRestored'));
    }
    persistItems();
    renderAll();
  });

  el('explorerViewModeGroup').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-map-view]');
    if (!btn) return;
    state.explorerMapView = btn.getAttribute('data-map-view');
    el('explorerViewModeGroup')
      .querySelectorAll('.seg-btn')
      .forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
    if (explorerController) {
      explorerController.setViewMode(state.explorerMapView);
    }
  });

  el('postTypeLostBtn').addEventListener('click', () => {
    state.postType = 'lost';
    updatePostTypeLabels();
    updateLiveSimilarPreview();
  });
  el('postTypeFoundBtn').addEventListener('click', () => {
    state.postType = 'found';
    updatePostTypeLabels();
    updateLiveSimilarPreview();
  });

  el('postNameInput').addEventListener('input', updateLiveSimilarPreview);
  el('postDescriptionInput').addEventListener('input', updateLiveSimilarPreview);
  el('postCategorySelect').addEventListener('change', updateLiveSimilarPreview);

  el('pickerViewModeGroup').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-picker-view]');
    if (!btn) return;
    state.pickerMapView = btn.getAttribute('data-picker-view');
    el('pickerViewModeGroup')
      .querySelectorAll('.seg-btn')
      .forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
    if (pickerController) {
      pickerController.setViewMode(state.pickerMapView);
    }
  });

  el('useMyGpsBtn').addEventListener('click', async () => {
    try {
      const pos = await requestBrowserGeolocation();
      state.postGps = pos;
      updateGpsStatusLabel();
      if (pickerController) pickerController.setPin(pos, true);
      showToast(t(state.lang, 'toastGpsUpdated'));
    } catch {
      const fallback = { ...DEFAULT_MAP_CENTER };
      state.postGps = fallback;
      updateGpsStatusLabel();
      if (pickerController) pickerController.setPin(fallback, true);
      showToast(t(state.lang, 'toastGpsError'));
    }
  });

  el('clearGpsBtn').addEventListener('click', () => {
    state.postGps = null;
    updateGpsStatusLabel();
    if (pickerController) pickerController.setPin(null, false);
  });

  const handleManualCoords = () => {
    const lat = parseFloat(el('gpsLatInput').value);
    const lng = parseFloat(el('gpsLngInput').value);
    if (
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      Math.abs(lat) <= 90 &&
      Math.abs(lng) <= 180
    ) {
      state.postGps = { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)) };
      el('gpsStatusLabel').textContent = `${t(state.lang, 'gpsSelected')}: ${state.postGps.lat.toFixed(5)}, ${state.postGps.lng.toFixed(5)}`;
      if (pickerController) pickerController.setPin(state.postGps, true);
    }
  };
  el('gpsLatInput').addEventListener('change', handleManualCoords);
  el('gpsLngInput').addEventListener('change', handleManualCoords);

  el('postPhotoInput').addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file);
      state.postPhotoDataUrl = dataUrl;
      el('postPhotoPreview').src = dataUrl;
      el('postPhotoPreviewWrap').classList.remove('hidden');
    } catch {
      state.postPhotoDataUrl = '';
    }
  });

  el('removePhotoBtn').addEventListener('click', () => {
    state.postPhotoDataUrl = '';
    el('postPhotoInput').value = '';
    el('postPhotoPreviewWrap').classList.add('hidden');
  });

  el('postForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = {
      type: state.postType,
      name: el('postNameInput').value,
      category: el('postCategorySelect').value,
      location: el('postLocationInput').value,
      gps: state.postGps,
      dateTime: el('postDateTimeInput').value,
      description: el('postDescriptionInput').value,
      identifyingMarks: el('postMarksInput').value,
      photo: state.postPhotoDataUrl,
      contactSecret: el('postContactInput').value,
      pin: el('postPinInput').value,
    };

    const check = validatePostInput(payload);
    const errorBox = el('postErrorBox');
    if (!check.valid) {
      errorBox.textContent = t(state.lang, check.errorKey);
      errorBox.classList.remove('hidden');
      return;
    }

    errorBox.classList.add('hidden');
    const created = createLostFoundItem(payload);
    const matches = findSmartMatches(created, state.items);

    state.items = [created, ...state.items];
    persistItems();
    closeModal('postModal');

    state.smartBannerMatches = matches;
    state.smartBannerSourceName = created.name;
    if (state.view === 'resolved') {
      state.view = 'active';
    }
    renderAll();
    showToast(t(state.lang, 'toastPosted'));
  });

  el('connectForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const senderName = el('connectNameInput').value.trim();
    const senderContact = el('connectContactInput').value.trim();
    const message = el('connectMessageInput').value.trim();
    const errBox = el('connectErrorBox');

    if (!senderName || !senderContact || !message) {
      errBox.textContent = t(state.lang, 'errConnectInvalid');
      errBox.classList.remove('hidden');
      return;
    }

    errBox.classList.add('hidden');
    state.items = state.items.map((it) => {
      if (it.id !== state.activeConnectItemId) return it;
      const nextMsgs = [
        ...(it.messages || []),
        {
          id: `msg-${Date.now()}`,
          senderName,
          senderContact,
          message,
          sentAt: new Date().toISOString(),
        },
      ];
      return { ...it, messages: nextMsgs };
    });

    persistItems();
    closeModal('connectModal');
    renderAll();
    showToast(t(state.lang, 'toastMessageSent'));
  });

  el('pinUnlockForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const item = state.items.find((it) => it.id === state.activePinItemId);
    if (!item) return;

    const entered = el('pinVerifyInput').value.trim();
    const errBox = el('pinErrorBox');

    if (hashPin(entered) !== item.pinHash) {
      errBox.textContent = t(state.lang, 'toastPinWrong');
      errBox.classList.remove('hidden');
      return;
    }

    errBox.classList.add('hidden');
    el('pinUnlockForm').classList.add('hidden');
    el('pinUnlockedArea').classList.remove('hidden');
    el('unlockedContactValue').textContent = item.contactSecret;

    const msgList = el('unlockedMessagesList');
    msgList.innerHTML = '';
    const msgs = item.messages || [];
    if (msgs.length === 0) {
      const p = document.createElement('p');
      p.className = 'field-hint';
      p.textContent = t(state.lang, 'noMessagesYet');
      msgList.appendChild(p);
    } else {
      const locale = getLocaleForLang(state.lang);
      msgs.forEach((m) => {
        const box = document.createElement('div');
        box.className = 'inbox-msg';

        const head = document.createElement('div');
        head.className = 'inbox-msg-head';
        const sName = document.createElement('strong');
        sName.textContent = m.senderName;
        const sTime = document.createElement('span');
        sTime.className = 'field-hint';
        sTime.textContent = formatDateTime(m.sentAt, locale);
        head.appendChild(sName);
        head.appendChild(sTime);

        const contact = document.createElement('div');
        contact.className = 'inbox-msg-contact';
        contact.textContent = m.senderContact;

        const body = document.createElement('div');
        body.textContent = m.message;

        box.appendChild(head);
        box.appendChild(contact);
        box.appendChild(body);
        msgList.appendChild(box);
      });
    }

    el('markReturnedBtn').classList.toggle('hidden', item.status === 'returned');
  });

  el('markReturnedBtn').addEventListener('click', () => {
    state.items = state.items.map((it) =>
      it.id === state.activePinItemId
        ? { ...it, status: 'returned', returnedAt: new Date().toISOString() }
        : it,
    );
    persistItems();
    closeModal('pinModal');
    renderAll();
    showToast(t(state.lang, 'toastReturned'));
  });

  el('deleteListingBtn').addEventListener('click', () => {
    state.items = state.items.filter((it) => it.id !== state.activePinItemId);
    persistItems();
    closeModal('pinModal');
    renderAll();
    showToast(t(state.lang, 'toastDeleted'));
  });

  el('inspectorViewModeGroup').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-inspector-view]');
    if (!btn) return;
    state.inspectorMapView = btn.getAttribute('data-inspector-view');
    el('inspectorViewModeGroup')
      .querySelectorAll('.seg-btn')
      .forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
    if (inspectorController) {
      inspectorController.setViewMode(state.inspectorMapView);
    }
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeModal(btn.getAttribute('data-close-modal'));
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop.id);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      ['postModal', 'connectModal', 'pinModal', 'mapModal'].forEach((id) => {
        if (!el(id).classList.contains('hidden')) {
          closeModal(id);
        }
      });
    }
  });
}

function init() {
  installMapsQuotaListeners(showQuotaBanner);
  state.items = loadItemsFromStorage();
  state.theme = detectInitialTheme();
  state.lang = detectInitialLang();

  el('langSelect').value = state.lang;
  applyTheme(state.theme);
  applyTranslations();
  bindEvents();
  renderAll();
}

if (typeof document !== 'undefined') {
  init();
}
