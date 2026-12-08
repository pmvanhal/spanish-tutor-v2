// Grammar reference + practice, A1-C2. Format: g(level, id, title, explanationHTML, ["spanish|english", ...], ["question|correct|wrong1|wrong2", ...]). Keep ids stable (progress is saved by id).
const GRAMMAR = [];
const g = (lv, id, title, sum, ex, pr) => GRAMMAR.push({ id, lv, title, sum, ex: ex.map(e => e.split("|")), pr: pr.map(p => { const a = p.split("|"); return { q: a[0], a: a[1], w: a.slice(2) }; }) });
const GLEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

// ======================= A1 =======================
g("A1", "g-nouns", "Nouns: gender & plural",
 "Every noun is masculine or feminine. Most nouns ending in <b>-o</b> are masculine and most ending in <b>-a</b> feminine, but learn the article with the word. Exceptions: <b>el día, el mapa, la mano, el problema</b>. Plural: add <b>-s</b> after a vowel (<b>casa → casas</b>), <b>-es</b> after a consonant (<b>ciudad → ciudades</b>); <b>-z → -ces</b> (<b>lápiz → lápices</b>). Words ending in <b>-ción/-sión/-dad</b> are feminine.",
 ["el libro, los libros|the book, the books", "la ciudad, las ciudades|the city, the cities", "el problema es difícil|the problem is difficult"],
 ["___ mano (hand)|la|el|los", "Plural of 'lápiz'|lápices|lápizes|lápizs", "Which is feminine?|la canción|el canción|un canción"]);
g("A1", "g-articles", "Articles: el, la, un, una",
 "Definite: <b>el, la, los, las</b> (the). Indefinite: <b>un, una, unos, unas</b> (a, some). Use the definite article for general ideas and days: <b>Me gusta el café. El lunes trabajo.</b> Feminine nouns starting with stressed <b>a-</b> take <b>el</b> in the singular: <b>el agua fría</b>. <b>a + el = al</b>, <b>de + el = del</b>.",
 ["Voy al cine|I'm going to the cinema", "Es una casa grande|It's a big house", "Me gusta el agua fría|I like cold water"],
 ["Vamos ___ mercado.|al|a el|a la", "Tengo ___ hermana.|una|un|el", "Quiero ___ agua.|el|la|un"]);
g("A1", "g-pronouns", "Subject pronouns & tú/usted",
 "<b>yo, tú, él/ella/usted, nosotros/as, vosotros/as, ellos/ellas/ustedes</b>. Pronouns are usually dropped because the verb ending shows the person: <b>Hablo español</b>. Use <b>tú</b> with friends, <b>usted</b> with strangers or to show respect. In Latin America <b>ustedes</b> replaces <b>vosotros</b>. Use the pronoun only for emphasis or contrast: <b>Yo trabajo, tú descansas.</b>",
 ["¿Cómo está usted?|How are you? (formal)", "Nosotros vivimos en Madrid|We live in Madrid", "Hablo inglés y un poco de español|I speak English and a little Spanish"],
 ["Talking to your boss, you say '¿___ quiere café?'|usted|tú|vosotros", "Which means 'you all' in Latin America?|ustedes|vosotros|ellos", "Is the pronoun needed in 'Hablo español'?|No, the ending shows 'yo'|Yes, always|Only in questions"]);
g("A1", "g-present", "Present tense: regular verbs",
 "Drop <b>-ar/-er/-ir</b> and add endings. <b>-ar (hablar):</b> hablo, hablas, habla, hablamos, habláis, hablan. <b>-er (comer):</b> como, comes, come, comemos, coméis, comen. <b>-ir (vivir):</b> vivo, vives, vive, vivimos, vivís, viven. The present also covers habits and near-future plans.",
 ["Hablo con mi madre cada día|I talk to my mother every day", "¿Qué comes?|What are you eating?", "Vivimos en Barcelona|We live in Barcelona"],
 ["Ellos ___ (trabajar) mucho.|trabajan|trabajamos|trabaja", "Yo ___ (comer) pan.|como|comes|come", "Nosotros ___ (vivir) aquí.|vivimos|vivemos|viven"]);
g("A1", "g-ser", "Ser (to be)",
 "<b>soy, eres, es, somos, sois, son.</b> Use <b>ser</b> for identity, origin, profession, nationality, time, material and permanent traits (DOCTOR): <b>Soy profesor. Es de México. Son las tres. La mesa es de madera.</b>",
 ["Soy de Inglaterra|I'm from England", "Ella es médica|She is a doctor", "Son las cinco|It's five o'clock"],
 ["Mi hermano ___ alto.|es|está|son", "Nosotros ___ de Colombia.|somos|estamos|son", "Hoy ___ lunes.|es|está|son"]);
g("A1", "g-estar", "Estar (to be)",
 "<b>estoy, estás, está, estamos, estáis, están.</b> Use <b>estar</b> for location and temporary states or feelings (PLACE): <b>Estoy cansado. Madrid está en España. La sopa está caliente.</b> Also for the progressive: <b>estoy comiendo</b>.",
 ["Estoy en casa|I'm at home", "Ellos están contentos|They are happy", "¿Dónde está el baño?|Where is the bathroom?"],
 ["¿Dónde ___ tu móvil?|está|es|hay", "Hoy ___ muy cansada.|estoy|soy|tengo", "Los niños ___ en el parque.|están|son|hay"]);
g("A1", "g-sever", "Ser vs estar",
 "<b>Ser</b> = what something IS (identity, origin, profession, time). <b>Estar</b> = how/where something IS (location, mood, condition). Some adjectives change meaning: <b>ser aburrido</b> (boring) vs <b>estar aburrido</b> (bored); <b>ser listo</b> (clever) vs <b>estar listo</b> (ready).",
 ["Es simpático, pero hoy está triste|He's nice, but today he's sad", "La fiesta es en mi casa|The party is at my house (event)", "Estoy aburrido|I'm bored"],
 ["Ella ___ enferma hoy.|está|es|son", "Mi padre ___ ingeniero.|es|está|hay", "La reunión ___ a las 10.|es|está|son"]);
g("A1", "g-tener", "Tener & expressions with tener",
 "<b>tengo, tienes, tiene, tenemos, tenéis, tienen.</b> Spanish uses <b>tener</b> where English uses 'to be': <b>tener años</b> (age), <b>tener hambre/sed/frío/calor/sueño/miedo/prisa</b>. <b>Tener que + infinitive</b> = have to: <b>Tengo que estudiar.</b>",
 ["Tengo veinte años|I'm twenty years old", "Tenemos hambre|We're hungry", "Tienes que descansar|You have to rest"],
 ["Mi hermana ___ 12 años.|tiene|es|está", "Tengo ___ de ir.|que|a|para", "Hace frío: yo ___ frío.|tengo|estoy|soy"]);
g("A1", "g-adj", "Adjectives: agreement & position",
 "Adjectives agree in gender and number with the noun and usually go AFTER it: <b>una casa blanca, unos libros interesantes</b>. Adjectives ending in <b>-o</b> change (<b>alto, alta</b>); those ending in <b>-e</b> or a consonant stay the same (<b>grande, fácil</b>). Short <b>bueno/malo/grande</b> before a noun: <b>un buen libro, un gran amigo</b>.",
 ["Tengo una casa grande|I have a big house", "Son unos chicos simpáticos|They are nice guys", "Es un buen restaurante|It's a good restaurant"],
 ["Una camisa ___ (blanco).|blanca|blanco|blancas", "Mis amigos son ___ (alto).|altos|alto|altas", "Un ___ día (bueno).|buen|bueno|buena"]);
g("A1", "g-gustar", "Gustar & similar verbs",
 "<b>Gustar</b> works backwards: the thing liked is the subject. <b>Me gusta el café</b> (singular / infinitive), <b>Me gustan los gatos</b> (plural). Pronouns: <b>me, te, le, nos, os, les</b>. Add <b>a mí, a ti, a él…</b> to emphasise: <b>A mí me gusta, a ti no.</b> Same pattern: <b>encantar, interesar, doler, molestar</b>.",
 ["Me gusta bailar|I like dancing", "No nos gustan las arañas|We don't like spiders", "A ella le encanta el chocolate|She loves chocolate"],
 ["Me ___ los libros.|gustan|gusta|gusto", "A él ___ gusta nadar.|le|lo|se", "A nosotros ___ encanta la playa.|nos|nosotros|les"]);
g("A1", "g-hay", "Hay vs estar",
 "<b>Hay</b> = there is/are, for something NEW or non-specific (with a/an, some, numbers, no article): <b>Hay un banco cerca.</b> <b>Estar</b> = the location of something SPECIFIC and known (with el/la/mi/este): <b>El banco está en la calle Mayor.</b> Never say 'hay el'.",
 ["Hay dos camas en la habitación|There are two beds in the room", "Mi casa está cerca del centro|My house is near the centre", "¿Hay un supermercado por aquí?|Is there a supermarket around here?"],
 ["___ muchos coches.|Hay|Están|Es", "El museo ___ en el centro.|está|hay|es", "¿___ una farmacia cerca?|Hay|Está|Es"]);
g("A1", "g-questions", "Questions & negation",
 "Questions have ¿…? and the voice rises: <b>¿Hablas inglés?</b> Question words: <b>qué, quién, dónde, cuándo, cómo, cuánto, por qué, cuál</b> (all have accents). To negate put <b>no</b> before the verb: <b>No hablo francés.</b> Double negatives are normal: <b>No quiero nada. No viene nadie.</b>",
 ["¿Dónde vives?|Where do you live?", "No tengo hermanos|I don't have siblings", "No veo a nadie|I don't see anybody"],
 ["¿___ cuesta esto?|Cuánto|Cuándo|Quién", "No tengo ___ dinero.|nada de|algo de|no", "'Why?' in a question is|¿Por qué?|¿Porque?|¿Por qué"]);
g("A1", "g-poss", "Possessives",
 "<b>mi(s), tu(s), su(s), nuestro/a(s), vuestro/a(s), su(s)</b>. They agree with the thing owned, not the owner: <b>mi casa, mis casas, nuestra casa</b>. <b>Su</b> = his/her/your (formal)/their; clarify with <b>de él, de ella, de usted</b>. Another way: <b>el libro es mío</b> (mío/tuyo/suyo).",
 ["Es mi hermano|He is my brother", "Nuestras amigas están aquí|Our (female) friends are here", "Su coche es rojo|His/her/their car is red"],
 ["Aquí están ___ llaves (my).|mis|mi|mío", "Es ___ casa (our).|nuestra|nuestro|nuestras", "¿Es ___ libro? (yours, informal)|tu|tú|tus"]);
g("A1", "g-ira", "Ir a + infinitive (near future)",
 "<b>Ir</b> is irregular: <b>voy, vas, va, vamos, vais, van</b>. <b>Ir a + infinitive</b> = going to do something: <b>Voy a estudiar. Vamos a comer.</b> <b>Vamos a + infinitive</b> also means 'Let's…'. Direction uses <b>ir a + place</b>: <b>Voy a la playa</b>.",
 ["Voy a viajar en verano|I'm going to travel in summer", "¿Qué vas a hacer?|What are you going to do?", "Vamos a cenar|Let's have dinner"],
 ["Mañana ___ a trabajar.|voy|estoy|soy", "Ellos ___ a llegar tarde.|van|ir|vas", "'Let's dance'|Vamos a bailar|Voy a bailar|Va a bailar"]);

// ======================= A2 =======================
g("A2", "g-stem", "Stem-changing verbs (e→ie, o→ue, e→i)",
 "In the present, the stem vowel changes in all forms except <b>nosotros/vosotros</b> (boot verbs): <b>querer: quiero, quieres, quiere, queremos, queréis, quieren</b>. Patterns: <b>e→ie</b> (pensar, empezar, preferir), <b>o→ue</b> (poder, dormir, volver), <b>e→i</b> (pedir, servir, repetir).",
 ["Quiero un café|I want a coffee", "¿Puedes ayudarme?|Can you help me?", "Pedimos una pizza|We order a pizza"],
 ["Ellos ___ (poder) venir.|pueden|podéis|podan", "Yo ___ (pensar) en ti.|pienso|penso|piensa", "Nosotros ___ (querer) agua.|queremos|quieremos|quiremos"]);
g("A2", "g-yo", "Irregular 'yo' forms",
 "Many verbs are regular except in <b>yo</b>: <b>hacer → hago, poner → pongo, salir → salgo, traer → traigo, decir → digo, venir → vengo, tener → tengo, oír → oigo</b>. Verbs ending in <b>-cer/-cir</b> after a vowel: <b>conocer → conozco</b>. Also: <b>saber → sé, dar → doy, ver → veo, estar → estoy</b>.",
 ["Hago deporte todos los días|I exercise every day", "Salgo de casa a las ocho|I leave home at eight", "No conozco a tu hermano|I don't know your brother"],
 ["Yo ___ (hacer) la cena.|hago|hazo|hace", "Yo no ___ (saber) la respuesta.|sé|sabo|sabe", "Yo ___ (conocer) a María.|conozco|conoco|conozo"]);
g("A2", "g-reflexive", "Reflexive verbs",
 "Reflexive verbs use <b>me, te, se, nos, os, se</b> when the action returns to the subject: <b>levantarse, ducharse, llamarse, acostarse</b>. <b>Me levanto a las 7. Se ducha por la noche.</b> With infinitives the pronoun can attach: <b>Voy a ducharme</b> / <b>Me voy a duchar</b>.",
 ["Me llamo Peter|My name is Peter", "Nos acostamos tarde|We go to bed late", "Voy a ducharme|I'm going to take a shower"],
 ["Ella ___ levanta temprano.|se|me|le", "Yo ___ llamo Ana.|me|se|te", "Quiero ___ (acostarse) ya.|acostarme|acostar|acostarse me"]);
g("A2", "g-preterite", "Pretérito indefinido: regular",
 "Completed past actions. <b>-ar:</b> hablé, hablaste, habló, hablamos, hablasteis, hablaron. <b>-er/-ir:</b> comí, comiste, comió, comimos, comisteis, comieron. Note accents on <b>yo</b> and <b>él</b>. Time markers: <b>ayer, anoche, el año pasado, hace dos días, el lunes</b>.",
 ["Ayer trabajé diez horas|Yesterday I worked ten hours", "Comimos paella|We ate paella", "¿Dónde viviste de niño?|Where did you live as a child?"],
 ["Ayer yo ___ (hablar) con ella.|hablé|hablo|hablaba", "Ellos ___ (comer) mucho.|comieron|comen|comían", "Anoche tú ___ (salir) tarde.|saliste|salías|sales"]);
g("A2", "g-preterite-irr", "Pretérito indefinido: irregular",
 "<b>Ser/ir:</b> fui, fuiste, fue, fuimos, fuisteis, fueron (same forms!). <b>Dar:</b> di, diste, dio. <b>Hacer:</b> hice, hiciste, hizo. <b>Tener:</b> tuve; <b>estar:</b> estuve; <b>poder:</b> pude; <b>poner:</b> puse; <b>venir:</b> vine; <b>decir:</b> dije, dijeron; <b>ver:</b> vi. Stem changes in -ir verbs for él/ellos: <b>pedir → pidió, durmió</b>.",
 ["Fui a Madrid el año pasado|I went to Madrid last year", "Ella hizo la tarea|She did the homework", "Tuvimos una reunión|We had a meeting"],
 ["Ayer yo ___ al cine (ir).|fui|iba|voy", "Él ___ (decir) la verdad.|dijo|dició|decía", "Nosotros ___ (estar) allí.|estuvimos|estamos|estábamos"]);
g("A2", "g-imperfect", "Imperfecto",
 "Descriptions, habits and background in the past. <b>-ar:</b> hablaba, hablabas, hablaba, hablábamos, hablabais, hablaban. <b>-er/-ir:</b> comía, comías, comía, comíamos, comíais, comían. Only three irregulars: <b>ser: era, eras…; ir: iba, ibas…; ver: veía, veías…</b>. Markers: <b>antes, siempre, todos los días, de niño, mientras</b>.",
 ["De niño jugaba al fútbol|As a child I used to play football", "Era un día soleado|It was a sunny day", "Íbamos a la playa cada verano|We used to go to the beach every summer"],
 ["Cuando era niño, ___ (vivir) en Sevilla.|vivía|viví|vivo", "Ellos siempre ___ (ir) al parque.|iban|fueron|van", "Mientras ella ___ (leer), él cocinaba.|leía|leyó|lee"]);
g("A2", "g-pretimp", "Indefinido vs imperfecto",
 "<b>Indefinido</b> = a finished event or a sequence of events (what happened). <b>Imperfecto</b> = background, description, habits, ongoing action (what it was like). Often together: <b>Llovía (background) cuando salí (event).</b> Time words help: <b>ayer, de repente, una vez</b> → indefinido; <b>siempre, a menudo, mientras</b> → imperfecto.",
 ["Estaba cansado y me acosté|I was tired and I went to bed", "Mientras cenábamos, sonó el teléfono|While we were having dinner, the phone rang", "Siempre iba al cine, pero ayer fui al teatro|I always went to the cinema, but yesterday I went to the theatre"],
 ["Ayer ___ (llegar) a las diez.|llegué|llegaba|llego", "De niña, ___ (jugar) en la calle.|jugaba|jugué|juega", "Hacía sol cuando ___ (salir).|salí|salía|salgo"]);
g("A2", "g-dop", "Direct object pronouns",
 "Replace the object: <b>me, te, lo, la, nos, os, los, las</b>. They go BEFORE a conjugated verb: <b>Lo veo.</b> With infinitives/gerunds they can attach: <b>Quiero verlo / Lo quiero ver.</b> People take the personal <b>a</b>: <b>Veo a María → La veo.</b> In Spain, <b>le</b> is often used for male people (<b>leísmo</b>).",
 ["¿El libro? Lo leo ahora|The book? I'm reading it now", "No las conozco|I don't know them (f.)", "Voy a comprarlo|I'm going to buy it"],
 ["¿Ves la película? Sí, ___ veo.|la|lo|le", "Quiero ___ (comprar + it, el coche).|comprarlo|comprarle|lo comprar", "Conozco a Pedro y ___ quiero.|lo|la|los"]);
g("A2", "g-iop", "Indirect object pronouns",
 "Who receives or benefits: <b>me, te, le, nos, os, les</b>. <b>Le doy un regalo a mi madre → Le doy un regalo.</b> Often doubled with <b>a + noun</b>: <b>Le escribo a Ana.</b> Common with <b>dar, decir, escribir, regalar, preguntar, pedir, mostrar</b>.",
 ["Te escribo mañana|I'll write to you tomorrow", "Les digo la verdad|I tell them the truth", "Le regalé un libro a Marta|I gave Marta a book"],
 ["___ doy un regalo a ti.|Te|Lo|Se", "A ellos ___ gusta el cine.|les|los|se", "Ana ___ pregunta algo a su jefe.|le|la|lo"]);
g("A2", "g-compare", "Comparatives & superlatives",
 "<b>más/menos + adj + que</b>: <b>Ella es más alta que yo.</b> <b>tan + adj + como</b> (equal): <b>Soy tan rápido como tú.</b> <b>tanto/a/os/as + noun + como</b>. Irregular: <b>mejor, peor, mayor, menor</b>. Superlative: <b>el/la más + adj (de)</b>: <b>Es el más caro de la tienda.</b>",
 ["Madrid es más grande que Sevilla|Madrid is bigger than Seville", "Tengo tantos libros como tú|I have as many books as you", "Es la mejor pizza de la ciudad|It's the best pizza in the city"],
 ["Mi casa es ___ grande que la tuya.|más|mas|tan", "Este es ___ (good) que ese.|mejor|más bueno|más mejor", "Tengo ___ amigos como tú.|tantos|tan|tanto"]);
g("A2", "g-prepplace", "Prepositions of place & time",
 "<b>en</b> (in/at/on), <b>a</b> (to: movement), <b>de</b> (of/from), <b>desde</b> (from/since), <b>hasta</b> (until), <b>entre</b>, <b>sobre</b>, <b>debajo de</b>, <b>encima de</b>, <b>al lado de</b>, <b>enfrente de</b>, <b>cerca de</b>, <b>lejos de</b>. Static vs movement: <b>Estoy en casa / Voy a casa.</b> Time: <b>a las tres, en enero, por la mañana, desde las dos hasta las cinco</b>.",
 ["El gato está debajo de la mesa|The cat is under the table", "La farmacia está al lado del banco|The pharmacy is next to the bank", "Trabajo desde las nueve hasta las cinco|I work from nine until five"],
 ["Voy ___ la playa.|a|en|de", "El libro está ___ la mesa.|encima de|encima|sobre de", "Nací ___ 1990.|en|a|de"]);
g("A2", "g-perfect", "Pretérito perfecto (haber + participio)",
 "<b>he, has, ha, hemos, habéis, han + participle</b> (-ado, -ido): <b>he hablado, hemos comido</b>. Irregular participles: <b>hecho, dicho, visto, puesto, escrito, abierto, vuelto, roto</b>. Used for recent past or experiences linked to now (especially in Spain): <b>Hoy he trabajado mucho. ¿Has estado en Perú?</b> Markers: <b>hoy, esta semana, ya, todavía no, alguna vez</b>.",
 ["Hoy he comido paella|Today I've eaten paella", "¿Has visto esa película?|Have you seen that film?", "Todavía no hemos llegado|We haven't arrived yet"],
 ["Esta mañana yo ___ café.|he tomado|tomé|tomaba", "Ella ya ___ la cena.|ha hecho|ha hacido|hizo", "¿Alguna vez ___ (ver) un tiburón?|has visto|has visado|viste"]);
g("A2", "g-gerund", "Estar + gerundio (progressive)",
 "Actions in progress right now: <b>estar + gerundio</b>. Gerund: <b>-ar → -ando, -er/-ir → -iendo</b>: <b>hablando, comiendo, viviendo</b>. Irregular: <b>leyendo, durmiendo, pidiendo, diciendo, yendo</b>. Also <b>seguir/continuar + gerundio</b>. Pronouns go before <b>estar</b> or attach: <b>Me estoy duchando / Estoy duchándome.</b>",
 ["Estoy estudiando español|I'm studying Spanish", "Ella está durmiendo|She is sleeping", "¿Qué estás haciendo?|What are you doing?"],
 ["Ellos están ___ (comer).|comiendo|comendo|comen", "Estoy ___ (leer) un libro.|leyendo|leiendo|leendo", "Ahora ___ lloviendo.|está|es|hay"]);

// ======================= B1 =======================
g("B1", "g-imperative", "Imperative (commands)",
 "<b>Tú affirmative</b> = él form of the present: <b>habla, come, escribe</b>. Irregular: <b>di, haz, ve, ten, pon, sal, sé, ven</b>. <b>Negative and usted</b> use the subjunctive: <b>no hables, no comas; hable, coma</b>. Pronouns attach to affirmatives (<b>dímelo, siéntate</b>) but go before negatives (<b>no me lo digas</b>).",
 ["Habla más despacio, por favor|Speak more slowly, please", "No abras la puerta|Don't open the door", "Dímelo ahora|Tell me it now"],
 ["___ (hacer, tú) los deberes.|Haz|Hace|Hagas", "No ___ (comer, tú) eso.|comas|come|comes", "___ (sentarse, tú).|Siéntate|Sientate|Te sienta"]);
g("B1", "g-future", "Future simple",
 "Add endings <b>-é, -ás, -á, -emos, -éis, -án</b> to the whole infinitive: <b>hablaré, comeré, viviré</b>. Irregular stems: <b>tendr-, podr-, sabr-, querr-, habr-, pondr-, saldr-, vendr-, dir-, har-</b>. Also expresses probability about the present: <b>Serán las tres. ¿Dónde estará Juan?</b>",
 ["Mañana lloverá|Tomorrow it will rain", "Tendré que trabajar|I will have to work", "Estará en casa, supongo|He's probably at home, I suppose"],
 ["El año que viene yo ___ (viajar).|viajaré|viajo|viajaría", "Ellos ___ (venir) mañana.|vendrán|vendirán|venirán", "¿Qué hora ___ (ser)? (guess)|será|es|sería"]);
g("B1", "g-conditional", "Conditional simple",
 "Same stems as the future + <b>-ía, -ías, -ía, -íamos, -íais, -ían</b>: <b>hablaría, tendría, podría, diría</b>. Uses: polite requests (<b>¿Podrías ayudarme?</b>), advice (<b>Deberías descansar</b>), hypotheticals (<b>Me gustaría viajar</b>), future-in-the-past (<b>Dijo que vendría</b>).",
 ["Me gustaría un café|I would like a coffee", "¿Podrías abrir la ventana?|Could you open the window?", "Yo en tu lugar, hablaría con él|In your place, I'd talk to him"],
 ["___ (querer) pedir una cosa.|Querría|Quiero|Querré", "Deberías ___ más.|dormir|dormirías|duermes", "Dijo que ___ (llegar) tarde.|llegaría|llegará|llegue"]);
g("B1", "g-pluperfect", "Pluscuamperfecto",
 "<b>había, habías, había, habíamos, habíais, habían + participle</b>: an action BEFORE another past action. <b>Cuando llegué, ya se habían ido.</b> Also with <b>nunca, ya, todavía no</b>: <b>Nunca había visto el mar.</b>",
 ["Ya había cenado cuando llamaste|I had already had dinner when you called", "Nunca había estado en Perú|I had never been to Peru", "No habían llegado todavía|They hadn't arrived yet"],
 ["Cuando llegué, el tren ya ___.|se había ido|se fue|se iba", "Nunca ___ (comer) sushi antes.|había comido|comía|he comido", "Ella ___ (escribir) la carta antes.|había escrito|había escribido|escribió"]);
g("B1", "g-subj-form", "Present subjunctive: formation",
 "Take the <b>yo</b> present form, drop <b>-o</b>, and use the OPPOSITE vowel: <b>-ar → -e</b> (hable, hables, hable, hablemos, habléis, hablen); <b>-er/-ir → -a</b> (coma, comas, coma, comamos, comáis, coman). Irregular: <b>ser: sea; estar: esté; ir: vaya; saber: sepa; haber: haya; dar: dé</b>. Spelling: <b>buscar → busque, llegar → llegue</b>.",
 ["Quiero que hables conmigo|I want you to speak with me", "Espero que vengas|I hope you come", "Es importante que estudies|It's important that you study"],
 ["Quiero que tú ___ (comer) algo.|comas|comes|comerás", "Espero que ella ___ (ser) feliz.|sea|es|esté", "Es mejor que ellos ___ (ir).|vayan|van|vayen"]);
g("B1", "g-subj-use", "Subjunctive: wishes, emotions, doubt",
 "Use the subjunctive after a trigger when the subject CHANGES: <b>Quiero que vengas.</b> Triggers: wishes/influence (<b>querer, pedir, aconsejar, prohibir</b>), emotions (<b>alegrarse de, tener miedo de, me gusta que</b>), doubt/denial (<b>dudar, no creer que, no pensar que</b>), impersonals (<b>es importante/necesario/posible que</b>). Same subject → infinitive: <b>Quiero venir.</b>",
 ["Quiero que me ayudes|I want you to help me", "Dudo que sea verdad|I doubt that it's true", "Me alegro de que estés aquí|I'm glad you're here"],
 ["Quiero ___ (yo, venir).|venir|que venga|que vengo", "Espero que ___ buen tiempo.|haga|hace|hará", "No creo que ___ (ser) fácil.|sea|es|será"]);
g("B1", "g-se", "Impersonal 'se' & pasiva refleja",
 "<b>Se</b> + 3rd person is used when who does it doesn't matter: <b>Se habla español aquí</b> (singular), <b>Se venden pisos</b> (the verb agrees with the thing: plural). Impersonal with people: <b>Se vive bien aquí.</b> Common in signs and instructions: <b>Se prohíbe fumar. Se alquila habitación.</b>",
 ["Se habla inglés|English is spoken", "Se venden coches usados|Used cars are sold", "En España se cena tarde|In Spain people have dinner late"],
 ["___ habla español en México.|Se|Le|Lo", "Se ___ (vender) casas.|venden|vende|vendan", "Aquí ___ come muy bien.|se|lo|le"]);
g("B1", "g-pronouns2", "Object pronouns: combinations",
 "Order: <b>indirect + direct</b> (RID: Reflexive, Indirect, Direct). <b>Me lo das. Te la doy.</b> When two 3rd-person pronouns meet, <b>le/les → se</b>: <b>Se lo doy</b> (not 'le lo'). With infinitives they attach: <b>Voy a dárselo.</b> With imperatives: <b>Dímelo, dáselo.</b>",
 ["¿El libro? Te lo doy mañana|The book? I'll give it to you tomorrow", "Se lo dije ayer|I told him/her it yesterday", "Voy a enviártelo|I'm going to send it to you"],
 ["Le doy el libro → ___ doy.|Se lo|Le lo|Lo le", "Quiero ___ (dar + te + lo).|dártelo|darlote|darte lo", "Give it to him now (imperative):|Dáselo|Dale lo|Le lo da"]);
g("B1", "g-porpara", "Por vs para",
 "<b>Para</b> = purpose/goal, destination, deadline, recipient, opinion: <b>Estudio para aprender. Salgo para Madrid. Es para ti. Para mí, es fácil.</b> <b>Por</b> = cause, exchange, duration, movement through, means, agent: <b>Gracias por todo. Pagué diez euros por el libro. Viajé por España. Hablamos por teléfono. Fue escrito por Cervantes.</b>",
 ["Este regalo es para ti|This gift is for you", "Gracias por tu ayuda|Thanks for your help", "Camino por el parque|I walk through the park"],
 ["Trabajo ___ ganar dinero.|para|por|a", "Lo hago ___ ti (for your sake).|por|para|a", "Salimos ___ Barcelona mañana.|para|por|de"]);
g("B1", "g-relative", "Relative pronouns",
 "<b>que</b> (who/which/that, most common): <b>El libro que leo es bueno.</b> <b>quien/quienes</b> (people, after prepositions): <b>La chica con quien hablé.</b> <b>lo que</b> (what/the thing that): <b>Lo que dices es verdad.</b> <b>donde</b> (where), <b>cuyo/a</b> (whose): <b>El autor cuyo libro leí.</b> With prepositions: <b>el que, la que, el cual</b>: <b>la casa en la que vivo</b>.",
 ["La casa que compré es grande|The house that I bought is big", "Lo que necesito es descansar|What I need is to rest", "El amigo con quien viajo es muy divertido|The friend I travel with is very funny"],
 ["La mujer ___ vive aquí es médica.|que|lo que|donde", "No entiendo ___ dices.|lo que|que|quien", "El restaurante ___ cenamos era caro.|donde|quien|cuyo"]);

// ======================= B2 =======================
g("B2", "g-subj-conj", "Subjunctive with conjunctions",
 "Always subjunctive: <b>para que, a menos que, con tal de que, antes de que, sin que, en caso de que</b>. Time words (<b>cuando, en cuanto, hasta que, después de que, mientras</b>) take subjunctive for the FUTURE or unfulfilled: <b>Cuando llegues, llámame.</b> but indicative for habits/past: <b>Cuando llego, saludo.</b> <b>Aunque</b>: indicative = known fact; subjunctive = hypothetical or irrelevant.",
 ["Te lo explico para que lo entiendas|I'll explain it so you understand", "Cuando termines, avísame|When you finish, let me know", "Aunque llueva, saldremos|Even if it rains, we'll go out"],
 ["Llámame cuando ___ (llegar).|llegues|llegas|llegarás", "Lo hago para que tú ___ (aprender).|aprendas|aprendes|aprenderás", "Voy a salir antes de que ___ (llover).|llueva|llueve|lloverá"]);
g("B2", "g-imp-subj", "Imperfect subjunctive",
 "Take the <b>ellos</b> preterite form, drop <b>-ron</b>, add <b>-ra, -ras, -ra, -ramos, -rais, -ran</b>: <b>hablaron → hablara; comieron → comiera; fueron → fuera; tuvieron → tuviera</b>. Used after past triggers: <b>Quería que vinieras</b>; for polite wishes: <b>Quisiera un café</b>; and in unreal si-clauses.",
 ["Quería que vinieras|I wanted you to come", "Me pidió que le ayudara|He asked me to help him", "Quisiera reservar una mesa|I'd like to book a table"],
 ["Quería que tú ___ (hablar).|hablaras|hables|hablarás", "No creía que ___ (ser) posible.|fuera|era|sea", "Me dijo que ___ (venir, yo).|viniera|vine|venga"]);
g("B2", "g-si", "Si-clauses (real & unreal)",
 "<b>Real/likely:</b> si + present, future/present/imperative: <b>Si llueve, me quedo/me quedaré en casa.</b> <b>Unlikely/unreal present:</b> si + imperfect subjunctive, conditional: <b>Si tuviera dinero, viajaría.</b> <b>Never</b> use the conditional or present subjunctive after <b>si</b>. Polite: <b>Si pudieras ayudarme…</b>",
 ["Si tengo tiempo, te llamo|If I have time, I'll call you", "Si fuera rico, compraría una isla|If I were rich, I'd buy an island", "Si supieras la verdad, no dirías eso|If you knew the truth, you wouldn't say that"],
 ["Si ___ dinero, viajaría.|tuviera|tendría|tengo", "Si ___ (llover), nos quedamos.|llueve|lloviera|lloverá", "Yo ___ si pudiera.|iría|fuera|voy"]);
g("B2", "g-perf-subj", "Perfect subjunctive",
 "<b>haya, hayas, haya, hayamos, hayáis, hayan + participle</b>. After a present trigger when the action is complete: <b>Espero que hayas llegado bien. No creo que lo haya hecho.</b> After <b>cuando</b> for a future finished action: <b>Cuando hayas terminado, vente.</b>",
 ["Espero que hayas dormido bien|I hope you slept well", "No creo que haya llegado|I don't think he has arrived", "Cuando hayas terminado, avísame|When you've finished, tell me"],
 ["Me alegro de que ___ venido.|hayas|has|habías", "Dudo que ella lo ___ (hacer).|haya hecho|ha hecho|hizo", "Cuando ___ (terminar, tú), llámame.|hayas terminado|has terminado|terminarás"]);
g("B2", "g-passive", "Passive voice (ser + participio)",
 "<b>ser + participle (agrees with subject) + por + agent</b>: <b>La novela fue escrita por Cervantes. Los libros fueron vendidos.</b> Used mostly in writing and news. In speech Spanish prefers <b>se</b> (<b>se vendieron</b>) or active voice. <b>Estar + participle</b> = resulting state: <b>La puerta está cerrada.</b>",
 ["El puente fue construido en 1950|The bridge was built in 1950", "Las cartas fueron enviadas ayer|The letters were sent yesterday", "La tienda está cerrada|The shop is closed"],
 ["La casa fue ___ (construir).|construida|construido|construidas", "Los ladrones ___ detenidos por la policía.|fueron|estaban|hay", "La ventana ya ___ abierta.|está|es|fue"]);
g("B2", "g-reported", "Reported speech",
 "With a past reporting verb, tenses shift back: present → imperfect, preterite → pluscuamperfecto, future → conditional. <b>Dijo: «Estoy cansado» → Dijo que estaba cansado.</b> <b>«Iré mañana» → Dijo que iría al día siguiente.</b> Questions: <b>Preguntó si tenía hora.</b> Commands: <b>Me dijo que me callara.</b> Time words change: <b>hoy → ese día, mañana → al día siguiente, aquí → allí</b>.",
 ["Dijo que estaba cansada|She said she was tired", "Me preguntó dónde vivía|He asked me where I lived", "Nos dijo que viniéramos pronto|He told us to come soon"],
 ["«Voy a salir» → Dijo que ___ a salir.|iba|va|irá", "«¿Tienes hambre?» → Preguntó si yo ___ hambre.|tenía|tengo|tuviera", "«Llegaré tarde» → Dijo que ___ tarde.|llegaría|llegará|llegó"]);
g("B2", "g-periph", "Verbal periphrases",
 "Auxiliary + infinitive/gerund/participle gives nuance: <b>acabar de + inf</b> (just did), <b>volver a + inf</b> (do again), <b>empezar a</b>, <b>dejar de</b> (stop), <b>soler</b> (usually), <b>llevar + gerund</b> (for a time), <b>seguir + gerund</b> (keep doing), <b>tener que / hay que / deber</b> (obligation), <b>ir a</b>, <b>estar a punto de</b> (about to).",
 ["Acabo de llegar|I've just arrived", "Llevo dos años viviendo aquí|I've been living here for two years", "Dejó de fumar|He stopped smoking"],
 ["___ de comer. (I just ate)|Acabo|Vuelvo|Dejo", "Ella ___ a llamar mañana. (again)|vuelve|suele|deja", "Llevo tres meses ___ (estudiar).|estudiando|estudiar|estudiado"]);
g("B2", "g-nonfinite", "Infinitive, gerund & participle uses",
 "<b>Infinitive</b> as a noun and after prepositions: <b>Fumar es malo. Antes de salir…</b> (use infinitive, not gerund, after prepositions). <b>Gerund</b> = manner/simultaneity: <b>Aprendí español viendo series.</b> Never as an adjective ('a boiling water' → <b>agua hirviendo</b> only for actions). <b>Participle</b> as adjective: <b>una puerta abierta</b>; absolute: <b>Terminado el trabajo, se fue.</b>",
 ["Después de comer, descansamos|After eating, we rest", "Se fue cantando|He left singing", "Una vez terminada la reunión, salí|Once the meeting was over, I left"],
 ["Antes de ___ (salir), apaga la luz.|salir|saliendo|salido", "Aprendo ___ (escuchar) música.|escuchando|escuchar|escuchado", "El libro ___ (escribir) por él es largo.|escrito|escribiendo|escribir"]);
g("B2", "g-lo", "Neuter 'lo' & lo + adjective",
 "<b>lo + adjective</b> = the ... thing/part: <b>lo bueno, lo difícil, lo importante</b>. <b>lo que</b> = what: <b>Lo que me gusta es leer.</b> <b>lo + adj/adv + que</b> = how: <b>No sabes lo difícil que es.</b> <b>todo lo que</b>, <b>lo de</b> (the matter of): <b>Lo de ayer fue un error.</b>",
 ["Lo mejor es esperar|The best thing is to wait", "No sabes lo cansado que estoy|You don't know how tired I am", "Lo de ayer fue increíble|What happened yesterday was incredible"],
 ["___ importante es descansar.|Lo|El|La", "No imaginas ___ difícil que fue.|lo|el|cuán", "Esto es ___ que quería.|lo|el|que"]);
g("B2", "g-indsub", "Indicative vs subjunctive: opinion & certainty",
 "Certainty → indicative; doubt/denial → subjunctive. <b>Creo que viene</b> / <b>No creo que venga</b>. <b>Es verdad/obvio/evidente que + indicative</b>; <b>No es verdad que + subjunctive</b>. <b>Quizás/tal vez/ojalá</b> take subjunctive (quizás + indicative when more sure). Relatives: <b>Busco un hombre que sepa inglés</b> (unknown) vs <b>Conozco a un hombre que sabe inglés</b> (known).",
 ["Creo que tiene razón|I think he's right", "No creo que tenga razón|I don't think he's right", "Busco un piso que tenga terraza|I'm looking for a flat with a terrace"],
 ["Es evidente que ___ (tener) razón.|tiene|tenga|tuviera", "Quizás ___ (venir) mañana.|venga|viene|vendrá", "Conozco a alguien que ___ (hablar) ruso.|habla|hable|hablara"]);

// ======================= C1 =======================
g("C1", "g-hubiera", "Pluperfect subjunctive & third conditional",
 "<b>hubiera/hubiese + participle</b> expresses impossible past situations. <b>Si hubiera sabido, habría venido.</b> (If I had known, I would have come.) Pattern: <b>si + hubiera + participle → habría/hubiera + participle</b>. Also regrets: <b>Ojalá hubiera estudiado más.</b> And after past triggers with past meaning: <b>Me alegré de que hubieras venido.</b> Mixed: <b>Si hubiera estudiado, ahora tendría un buen trabajo.</b>",
 ["Si hubiera sabido, habría venido|If I had known, I would have come", "Ojalá hubiera estudiado más|I wish I had studied more", "Si no hubieras llegado tarde, habríamos visto el principio|If you hadn't arrived late, we'd have seen the start"],
 ["Si ___ (saber), te lo habría dicho.|hubiera sabido|habría sabido|sabía", "Ojalá ___ (venir, tú) antes.|hubieras venido|habrías venido|vinieras", "Si hubiera tenido tiempo, ___ (ir).|habría ido|hubiera ido a|iría"]);
g("C1", "g-concessive", "Concessive & causal nuance",
 "<b>Aunque / a pesar de que / si bien</b>: indicative for facts, subjunctive for hypothetical/irrelevant: <b>Aunque es caro, lo compro</b> vs <b>Aunque sea caro, lo compraré.</b> <b>Por mucho que / por más que + subjunctive</b>: <b>Por mucho que estudies…</b> Cause: <b>puesto que, dado que, ya que, como</b> (+ indicative) vs <b>no porque + subjunctive</b>: <b>No lo hago porque me obliguen.</b>",
 ["Por más que lo intente, no puedo|However hard I try, I can't", "Dado que no vino, empezamos sin él|Given that he didn't come, we started without him", "No lo digo porque esté enfadado|I'm not saying it because I'm angry"],
 ["Por mucho que ___ (comer), no engorda.|coma|come|comerá", "___ que llegaste tarde, no entraste. (since)|Puesto|Aunque|Para", "Aunque ___ (ser) difícil, lo intentaré.|sea|es|fuera"]);
g("C1", "g-sese", "Accidental 'se' (se me cayó)",
 "For unplanned events, Spanish removes the blame: <b>se + indirect pronoun + verb agreeing with the thing</b>. <b>Se me cayó el vaso. Se me olvidaron las llaves. Se nos acabó la leche. Se le rompió el móvil.</b> The person is the indirect object (<b>me/te/le/nos/les</b>); the verb agrees with the object (singular/plural).",
 ["Se me olvidó el paraguas|I forgot my umbrella", "Se nos acabaron las ideas|We ran out of ideas", "Se le rompieron las gafas|His glasses broke"],
 ["Se ___ cayó el teléfono. (to me)|me|yo|mi", "Se me ___ las llaves. (forgot, plural)|olvidaron|olvidó|olvidé", "Se ___ rompió el coche. (to them)|les|los|se"]);
g("C1", "g-adjshift", "Adjectives that change meaning",
 "Position changes meaning: <b>un gran hombre</b> (great) vs <b>un hombre grande</b> (big); <b>un viejo amigo</b> (long-time) vs <b>un amigo viejo</b> (old in age); <b>pobre</b> (unfortunate/poor), <b>nuevo, antiguo, cierto, mismo</b>. With ser/estar: <b>ser rico</b> (wealthy) vs <b>estar rico</b> (tasty); <b>ser malo</b> (bad) vs <b>estar malo</b> (ill); <b>ser listo/estar listo</b>; <b>ser verde/estar verde</b> (unripe); <b>ser abierto</b> (open-minded) vs <b>estar abierto</b> (open).",
 ["Es un pobre hombre|He's a poor (unfortunate) man", "Es un hombre pobre|He is a man without money", "La sopa está muy rica|The soup is delicious"],
 ["Es ___ (a great) escritor.|un gran|un grande|una grande", "La fruta está ___ (not ripe).|verde|es verde|verda", "Mi ___ amigo (old friend) me visitó.|viejo|antiguo viejo|vieja"]);
g("C1", "g-discourse", "Discourse markers & formal connectors",
 "Contrast: <b>sin embargo, no obstante, ahora bien, en cambio</b>. Addition: <b>además, asimismo, incluso</b>. Consequence: <b>por (lo) tanto, por consiguiente, de ahí que + subjunctive</b>. Concession: <b>si bien, a pesar de</b>. Order: <b>en primer lugar, por otra parte, en definitiva, en resumen</b>. Hedging: <b>cabe señalar que, parece ser que, al parecer</b>.",
 ["No obstante, merece la pena|However, it's worth it", "De ahí que haya tanta demanda|Hence there is so much demand", "En definitiva, el plan funciona|In short, the plan works"],
 ["___ (However), no estoy de acuerdo.|Sin embargo|Por lo tanto|Además", "Hay poco tiempo; ___ (therefore) debemos decidir.|por lo tanto|aunque|en cambio", "De ahí ___ la situación sea difícil.|que|porque|donde"]);
g("C1", "g-register", "Register: tú, usted, vos, vosotros",
 "<b>Tú</b> = informal; <b>usted</b> = formal/respectful (also with older people in Latin America); <b>vos</b> in Argentina/Uruguay/Central America (<b>vos tenés, vos sos</b>); <b>vosotros</b> only in Spain; <b>ustedes</b> elsewhere. Softeners: <b>quisiera, ¿sería tan amable de…?, ¿le importaría…?</b>. Formal letters: <b>Estimado señor: / Le saluda atentamente</b>.",
 ["¿Le importaría esperar un momento?|Would you mind waiting a moment?", "Vos sabés mucho de esto|You (Arg.) know a lot about this", "Quisiera hacer una reclamación|I'd like to make a complaint"],
 ["In Argentina, 'you have' (informal)|vos tenés|tú tienes|usted tienes", "Formal: '¿___ importaría esperar?'|Le|Te|Os", "Which is Spain-only?|vosotros|ustedes|vos"]);
g("C1", "g-cleft", "Emphasis: cleft sentences",
 "Put the focus first: <b>Fue Ana quien llamó.</b> <b>Lo que quiero es descansar.</b> <b>Es en Madrid donde nací.</b> <b>Fue ayer cuando lo vi.</b> Also fronting: <b>A mí me gusta</b> and inversion for emphasis: <b>Nunca he visto nada igual.</b> Use <b>quien/donde/cuando/como</b> after ser: <b>Así es como se hace.</b>",
 ["Fue Marta quien lo dijo|It was Marta who said it", "Lo que necesito es tiempo|What I need is time", "Así es como se hace|That's how it's done"],
 ["Fue María ___ me ayudó.|quien|que|lo que", "___ quiero es silencio.|Lo que|Que|Quien", "Es aquí ___ nos conocimos.|donde|dónde|que"]);
g("C1", "g-dimin", "Diminutives & augmentatives",
 "<b>-ito/-ita, -illo/-illa</b> (small, cute, or softening): <b>casita, ratito, un cafecito</b>. In Latin America used more broadly (<b>ahorita, cerquita</b>). <b>-ón/-ona, -azo</b> (big or intense): <b>un problemón, un golpazo</b>. <b>-ucho/-aco</b> can be pejorative (<b>casucha</b>). Spelling: <b>pájaro → pajarito, amigo → amiguito, café → cafecito</b>.",
 ["Espera un ratito|Wait a little while", "Vive en una casita preciosa|He lives in a lovely little house", "¡Menudo problemón!|What a huge problem!"],
 ["'small dog' (cute) = ___|perrito|perrón|perruco", "Softer 'a coffee':|un cafecito|un cafetón|un cafetazo", "Big problem = un ___|problemón|problemito|problemillo"]);

// ======================= C2 =======================
g("C2", "g-anterior", "Pretérito anterior & literary tenses",
 "<b>hube, hubiste, hubo, hubimos, hubisteis, hubieron + participle</b>. Only in formal/literary style, after <b>apenas, en cuanto, cuando, después que</b>: <b>Apenas hubo salido el sol, se fueron.</b> In speech replace with the preterite: <b>Cuando salió el sol, se fueron.</b> Also literary: <b>pretérito imperfecto de subjuntivo en -se</b> (<b>hablase, comiese</b>) = same as <b>-ra</b>.",
 ["Apenas hubo llegado, empezó a llover|No sooner had he arrived than it began to rain", "En cuanto hubieron terminado, salieron|As soon as they had finished, they left", "Si lo supiese, te lo diría|If I knew it, I would tell you"],
 ["Apenas ___ (salir) el sol, nos fuimos.|hubo salido|había salido|salía", "-se form of 'hablara':|hablase|hablese|hablaste", "Pretérito anterior is mostly in ___ style.|literary|everyday speech|slang"]);
g("C2", "g-futsubj", "Future subjunctive (fixed phrases)",
 "Today only in legal text, proverbs and set phrases: <b>Si no cumpliere…, el que quisiere…, sea lo que fuere, adonde fueres, haz lo que vieres, venga lo que viniere.</b> Formed from the 3rd plural preterite: <b>hablaren → hablare</b>. Recognise it; you won't produce it unless you write legal Spanish.",
 ["A donde fueres, haz lo que vieres|When in Rome, do as the Romans do", "Sea lo que fuere|Be that as it may", "Quien no cumpliere la ley será sancionado|Whoever fails to comply with the law will be penalised"],
 ["'Sea lo que fuere' means|be that as it may|it is what it is today|I would be", "Future subjunctive is used mainly in ___.|legal texts and proverbs|daily speech|questions", "Formed from the ___ preterite stem.|ellos|yo|nosotros"]);
g("C2", "g-subtle", "Subtle subjunctive: como si, cualquiera que, por más que",
 "<b>Como si + imperfect/pluperfect subjunctive</b>: <b>Habla como si lo supiera todo.</b> <b>cualquiera que / quienquiera que / dondequiera que / comoquiera que + subjunctive</b>: <b>Cualquiera que sea el motivo…</b> <b>Sea como sea, pase lo que pase</b> (repeated-verb structures). <b>Lo que sea, donde sea, cuando sea.</b> <b>Por si acaso</b> takes indicative; <b>por si + imperfect subj.</b> for remote cases.",
 ["Habla como si lo supiera todo|He talks as if he knew everything", "Pase lo que pase, te apoyaré|Whatever happens, I'll support you", "Dondequiera que vayas, te encontraré|Wherever you go, I'll find you"],
 ["Se comporta como si ___ el dueño.|fuera|es|sea", "___ lo que pase, estaré allí.|Pase|Pasa|Pasó", "Cualquiera ___ sea el motivo, es inaceptable.|que|quien|cual"]);
g("C2", "g-leismo", "Leísmo, laísmo, loísmo",
 "Direct object <b>lo/la</b> vs indirect <b>le</b>. In Spain, <b>le</b> for male people as direct object is accepted (<b>Le vi ayer</b>). <b>Laísmo</b> (<b>La di un libro</b>) and <b>loísmo</b> (<b>Lo dije</b> for to-him) are NOT accepted in standard Spanish. Rule of thumb: <b>Lo/la = what you see/like; le = who receives</b>. <b>Le di un libro (a ella)</b>.",
 ["Le vi ayer (Spain, male person)|I saw him yesterday", "Le di un libro a María|I gave María a book", "La vi en la calle|I saw her in the street"],
 ["'I gave her a book' (standard)|Le di un libro|La di un libro|Lo di un libro", "Direct object, female, standard:|La vi|Le vi|Lo vi", "Laísmo is ___ in standard Spanish.|not accepted|required|optional"]);
g("C2", "g-formal", "Formal & academic style",
 "Nominalisation, passive reflexive and impersonal structures: <b>Se procedió a la votación; cabe destacar; resulta evidente que; en lo que respecta a; con respecto a; a tenor de; en virtud de; por ende; así pues</b>. Hedging: <b>parece desprenderse que, todo apunta a que, cabría pensar</b>. Prefer the noun to the verb: <b>La construcción del puente supuso…</b> instead of 'Construyeron el puente y…'.",
 ["Cabe destacar que el resultado es positivo|It should be noted that the result is positive", "En virtud de lo expuesto, se concluye que…|By virtue of the above, it is concluded that…", "Todo apunta a que habrá cambios|Everything points to there being changes"],
 ["Formal for 'regarding':|con respecto a|sobre de|acerca a", "'Por ende' means|therefore|however|besides", "'Cabe destacar' = ___|it should be noted|it fits in|it can be put away"]);
g("C2", "g-clitic", "Clitic doubling & word order",
 "Spanish word order is flexible for emphasis. <b>A Juan lo vi ayer</b> (doubling with <b>lo</b>), <b>A mí me gusta</b>, <b>Le di el libro a María</b>. Doubling is OBLIGATORY for pronoun objects (<b>A ellos los conozco</b>), and with preposed objects (<b>El libro lo compré ayer</b>). Subject placement: <b>Llegó Pedro</b> (new info) vs <b>Pedro llegó</b>. Questions: <b>¿Dónde vive tu hermano?</b> (subject after verb).",
 ["El libro lo compré ayer|I bought the book yesterday", "A ellos los conozco bien|I know them well", "¿Qué hizo Ana?|What did Ana do?"],
 ["A Marta ___ vi ayer.|la|le|lo", "La película, ya ___ vimos.|la|le|lo", "¿Dónde ___ tu hermano?|vive|tu hermano vive|vive el tu hermano"]);
g("C2", "g-calques", "English calques & false friends",
 "Avoid word-for-word English: <b>Estoy de acuerdo</b> (not 'estoy agree'), <b>Tengo hambre</b>, <b>Hace frío</b>, <b>Echo de menos</b> (I miss), <b>Me gusta cocinar</b>. Gerund as noun is wrong: <b>Nadar es sano</b> (not 'Nadando es sano'). False friends: <b>embarazada</b> (pregnant ≠ embarrassed → <b>avergonzada</b>), <b>actual</b> (current), <b>constipado</b> (has a cold), <b>realizar</b> (to carry out), <b>asistir</b> (attend), <b>sensible</b> (sensitive).",
 ["Estoy de acuerdo contigo|I agree with you", "Nadar es bueno para la salud|Swimming is good for your health", "Estoy muy avergonzada|I'm very embarrassed"],
 ["'I am embarrassed' (female)|Estoy avergonzada|Estoy embarazada|Estoy embarasada", "Swimming is healthy:|Nadar es sano|Nadando es sano|El nadando es sano", "'actual' means|current|real|actual (same as English)"]);
