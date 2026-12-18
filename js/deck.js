"use strict";
/* Le jeu de cartes : « classique » (les 40 cartes d'origine) ou « nouveau ».
   Le deck nouveau garde 33 cartes et en remplace 7 (pas de chien ni de cochon,
   pas de fée, pas de policier, de cow-boy ni de coiffe à plumes) :
     bleu 2 Galop le cheval, bleu 4 Éclair le faucon, bleu 5 Dune le chameau,
     jaune 1 Astrolabe l'astronome, jaune 2 Pixel l'informaticienne,
     jaune 3 Calame le calligraphe, jaune 4 Tableau la maîtresse.
   Les règles et les cartes (couleur, valeur) ne changent pas : seuls les images,
   les prénoms, les textes et les bruits de ces 7 personnages changent.
   Le choix est gardé dans localStorage (kiboo.deck) ; en changer recharge la page.
   Chargé après lang/*.js et js/images.js, avant js/sound.js. */
window.KIBOO_DECK = (() => {
  const KEY = "kiboo.deck";
  let deck = "classique";
  try { if (localStorage.getItem(KEY) === "nouveau") deck = "nouveau"; } catch (e) { /* stockage bloqué : deck classique */ }

  const NEW = ["blue-2", "blue-4", "blue-5", "yellow-1", "yellow-2", "yellow-3", "yellow-4"];

  const NAMES = {
    fr: { "blue-2": "Galop", "blue-4": "Éclair", "blue-5": "Dune", "yellow-1": "Astrolabe", "yellow-2": "Pixel", "yellow-3": "Calame", "yellow-4": "Tableau" },
    en: { "blue-2": "Gallop", "blue-4": "Flash", "blue-5": "Dune", "yellow-1": "Astrolabe", "yellow-2": "Pixel", "yellow-3": "Reed", "yellow-4": "Chalky" },
    it: { "blue-2": "Galoppo", "blue-4": "Lampo", "blue-5": "Duna", "yellow-1": "Astrolabio", "yellow-2": "Pixel", "yellow-3": "Calamo", "yellow-4": "Lavagna" },
  };
  const GENDER = { "blue-2": "m", "blue-4": "m", "blue-5": "m", "yellow-1": "m", "yellow-2": "f", "yellow-3": "m", "yellow-4": "f" };

  // Présentations (« Les personnages se présentent »).
  const CHARACTERS = {
    fr: {
      "blue-2": "Hiii ! Je suis Galop, le cheval. Je suis le 2 des animaux et je cours plus vite que le vent.",
      "blue-4": "Kiii ! Je suis Éclair, le faucon. Je suis le 4 des animaux et je plonge du ciel plus vite qu'une flèche.",
      "blue-5": "Je suis Dune, le chameau. Je suis le 5 des animaux et je traverse le désert sans jamais avoir soif.",
      "yellow-1": "Je suis Astrolabe, l'astronome. Je suis le 1 des métiers et, avec ma lunette, je regarde les étoiles toute la nuit.",
      "yellow-2": "Je suis Pixel, l'informaticienne. Je suis le 2 des métiers et je fabrique des jeux sur mon ordinateur.",
      "yellow-3": "Je suis Calame, le calligraphe. Je suis le 3 des métiers et j'écris de très belles lettres avec mon calame et mon encre.",
      "yellow-4": "Je suis Tableau, la maîtresse. Je suis le 4 des métiers et j'apprends aux enfants à lire, à compter… et à bien jouer aux cartes.",
    },
    en: {
      "blue-2": "Neigh! I'm Gallop, the horse. I'm the 2 of the animals and I run faster than the wind.",
      "blue-4": "Kee-ee! I'm Flash, the falcon. I'm the 4 of the animals and I dive from the sky faster than an arrow.",
      "blue-5": "I'm Dune, the camel. I'm the 5 of the animals and I cross the desert without ever getting thirsty.",
      "yellow-1": "I'm Astrolabe, the astronomer. I'm the 1 of the jobs and, with my telescope, I watch the stars all night long.",
      "yellow-2": "I'm Pixel, the computer scientist. I'm the 2 of the jobs and I make games on my computer.",
      "yellow-3": "I'm Reed, the calligrapher. I'm the 3 of the jobs and I write beautiful letters with my reed pen and ink.",
      "yellow-4": "I'm Chalky, the teacher. I'm the 4 of the jobs and I teach children to read, to count… and to play cards well.",
    },
    it: {
      "blue-2": "Iiih! Sono Galoppo, il cavallo. Sono il 2 degli animali e corro più veloce del vento.",
      "blue-4": "Kiii! Sono Lampo, il falco. Sono il 4 degli animali e mi tuffo dal cielo più veloce di una freccia.",
      "blue-5": "Sono Duna, il cammello. Sono il 5 degli animali e attraverso il deserto senza avere mai sete.",
      "yellow-1": "Sono Astrolabio, l'astronomo. Sono l'1 dei mestieri e, con il mio cannocchiale, guardo le stelle tutta la notte.",
      "yellow-2": "Sono Pixel, l'informatica. Sono il 2 dei mestieri e creo giochi sul mio computer.",
      "yellow-3": "Sono Calamo, il calligrafo. Sono il 3 dei mestieri e scrivo lettere bellissime con il mio calamo e l'inchiostro.",
      "yellow-4": "Sono Lavagna, la maestra. Sono il 4 dei mestieri e insegno ai bambini a leggere, a contare… e a giocare bene a carte.",
    },
  };

  // Parade, mode gentil : deux phrases par personnage.
  const PARADE = {
    fr: {
      "blue-2": ["Je suis Galop ! Tagada, tagada, j'arrive au grand galop !", "Je suis Galop ! Mon fer à cheval me porte bonheur… et à toi aussi."],
      "blue-4": ["Je suis Éclair ! Je tourne tout là-haut, au-dessus des nuages.", "Je suis Éclair ! Pouce levé : bien joué !"],
      "blue-5": ["Je suis Dune ! Deux bosses, c'est deux fois plus de réserves.", "Je suis Dune ! Le sable chaud ne me fait pas peur."],
      "yellow-1": ["Je suis Astrolabe ! Regarde là-haut : cette étoile, c'est la tienne.", "Je suis Astrolabe ! Avec mon astrolabe, je retrouve toujours mon chemin."],
      "yellow-2": ["Je suis Pixel ! Clic, clac, tap : j'ai programmé une carte magique pour toi.", "Je suis Pixel ! Un bug ? Pas de panique, je le répare."],
      "yellow-3": ["Je suis Calame ! Une goutte d'encre, et hop, une belle lettre.", "Je suis Calame ! J'écris ton prénom en lettres toutes dorées."],
      "yellow-4": ["Je suis Tableau ! Un, deux, trois… tout le monde sait compter jusqu'à dix ?", "Je suis Tableau ! Bravo, tu mérites une bonne note !"],
    },
    en: {
      "blue-2": ["I'm Gallop! Clippety-clop, here I come at full gallop!", "I'm Gallop! My horseshoe brings me luck… and you too."],
      "blue-4": ["I'm Flash! I circle way up high, above the clouds.", "I'm Flash! Thumbs up: well played!"],
      "blue-5": ["I'm Dune! Two humps means twice the supplies.", "I'm Dune! Hot sand doesn't scare me."],
      "yellow-1": ["I'm Astrolabe! Look up there: that star is yours.", "I'm Astrolabe! With my astrolabe, I always find my way."],
      "yellow-2": ["I'm Pixel! Click, clack, tap: I coded a magic card for you.", "I'm Pixel! A bug? Don't panic, I'll fix it."],
      "yellow-3": ["I'm Reed! One drop of ink, and there you go, a beautiful letter.", "I'm Reed! I'll write your name in golden letters."],
      "yellow-4": ["I'm Chalky! One, two, three… can everybody count to ten?", "I'm Chalky! Well done, you get a gold star!"],
    },
    it: {
      "blue-2": ["Sono Galoppo! Patatà, patatà, arrivo al galoppo!", "Sono Galoppo! Il mio ferro di cavallo mi porta fortuna… e anche a te."],
      "blue-4": ["Sono Lampo! Volo in cerchio lassù, sopra le nuvole.", "Sono Lampo! Pollice in su: ben giocato!"],
      "blue-5": ["Sono Duna! Due gobbe, il doppio delle provviste.", "Sono Duna! La sabbia calda non mi fa paura."],
      "yellow-1": ["Sono Astrolabio! Guarda lassù: quella stella è la tua.", "Sono Astrolabio! Con il mio astrolabio ritrovo sempre la strada."],
      "yellow-2": ["Sono Pixel! Clic, clac, tap: ho programmato una carta magica per te.", "Sono Pixel! Un bug? Niente panico, lo aggiusto io."],
      "yellow-3": ["Sono Calamo! Una goccia d'inchiostro, ed ecco una bella lettera.", "Sono Calamo! Scrivo il tuo nome in lettere tutte dorate."],
      "yellow-4": ["Sono Lavagna! Uno, due, tre… tutti sanno contare fino a dieci?", "Sono Lavagna! Brava, bravo, ti meriti un bel voto!"],
    },
  };

  // Parade, modes bébé, drôle et méchant : 3 noms (n) et 3 phrases (p) ; {n} = le nom tiré.
  const MODES = {
    fr: {
      bebe: {
        "blue-2": { n: ["Galopin", "Petit Poulain", "Dadou"], p: [
          "Hiii ! Moi c'est {n}, moi fais tagada tagada !",
          "{n} a perdu son fer… il est où ? Ah, dans ma main !",
          "Moi {n}, moi veux une pomme… et un câlin !"] },
        "blue-4": { n: ["Petit Éclair", "Fauconnet", "Kiki"], p: [
          "Kiii ! Moi c'est {n}, moi vole… un tout petit peu !",
          "{n} a fait boum contre un nuage… ouille !",
          "Moi {n}, moi fais pouce en l'air !"] },
        "blue-5": { n: ["Petit Dune", "Chamelou", "Bosselou"], p: [
          "Moi c'est {n} ! Moi a deux pitites bosses !",
          "{n} fait un château de sable… oh, tout tombé !",
          "Moi {n}, moi fais dodo dans le sable tout chaud."] },
        "yellow-1": { n: ["Petit Astro", "Astrou", "Étoilou"], p: [
          "Moi c'est {n} ! Oh, une étoile ! Et une autre ! Et…",
          "{n} regarde dans la lunette… y a rien ! Ah, fallait enlever le bouchon.",
          "Moi {n}, moi fais dodo sous les étoiles."] },
        "yellow-2": { n: ["Pixelette", "Petite Pixel", "Pixou"], p: [
          "Moi c'est {n} ! Tap tap tap sur le clavier !",
          "{n} a appuyé sur tous les boutons… oups !",
          "Moi {n}, moi fais un dessin sur l'ordi pour toi !"] },
        "yellow-3": { n: ["Petit Calame", "Calamou", "Gribouillou"], p: [
          "Moi c'est {n} ! Moi fais gribouillis… c'est joli ?",
          "{n} a de l'encre sur le nez… hihi !",
          "Moi {n}, moi écris ton nom… presque !"] },
        "yellow-4": { n: ["Maîtressounette", "Petite Craie", "Tatabou"], p: [
          "Moi c'est {n} ! Un, deux… euh… trois !",
          "{n} a dessiné sur le tableau… un gros soleil !",
          "Moi {n}, moi donne une étoile à toi !"] },
      },
      drole: {
        "blue-2": { n: ["Galop Tornade", "Galop Patapouf", "Capitaine Sabot"], p: [
          "Je suis {n} ! J'ai gagné la course… contre une tortue. De justesse.",
          "Je suis {n} ! J'ai mis mon fer à cheval à l'envers. Maintenant, je recule.",
          "Je suis {n} ! Je fais du trot, du galop… et parfois une sieste debout."] },
        "blue-4": { n: ["Éclair Turbo", "Éclair Plumeau", "Commandant Éclair"], p: [
          "Je suis {n} ! Je vole si vite que j'arrive avant d'être parti.",
          "Je suis {n} ! J'ai des yeux perçants. Mais je cherche encore mes lunettes de soleil.",
          "Je suis {n} ! J'ai fait la course avec un avion. Il a demandé une revanche."] },
        "blue-5": { n: ["Dune Bosse-Bosse", "Dune Ensablé", "Capitaine Mirage"], p: [
          "Je suis {n} ! On me demande si mes bosses sont des sacs à dos. Presque !",
          "Je suis {n} ! J'ai vu une oasis au loin. C'était une flaque.",
          "Je suis {n} ! J'ai du sable partout. Même dans les oreilles."] },
        "yellow-1": { n: ["Astrolabe Tête-en-l'Air", "Astro Rigolo", "Professeur Lune"], p: [
          "Je suis {n} ! J'ai compté les étoiles toute la nuit. J'en suis à trois mille… et quatre.",
          "Je suis {n} ! J'ai découvert une nouvelle étoile. C'était une miette sur ma lunette.",
          "Je suis {n} ! Je regarde tellement le ciel que je rentre dans les poteaux."] },
        "yellow-2": { n: ["Pixel Bug-Bug", "Pixel Clic-Clac", "Pixel Wi-Fi"], p: [
          "Je suis {n} ! Mon ordinateur a éternué. Il a attrapé un virus.",
          "Je suis {n} ! J'ai essayé d'éteindre et de rallumer mon chat. Ça ne marche pas.",
          "Je suis {n} ! J'ai voulu ranger ma chambre avec un copier-coller. Maintenant j'ai deux fois plus de bazar."] },
        "yellow-3": { n: ["Calame Pâté-d'Encre", "Calame Plume-Folle", "Maître Gribouille"], p: [
          "Je suis {n} ! J'ai renversé mon encre. Ça a fait une tache en forme de chat.",
          "Je suis {n} ! J'écris si bien que même ma liste de courses est au musée.",
          "Je suis {n} ! J'ai trempé mon calame dans mon chocolat chaud. L'encre est délicieuse."] },
        "yellow-4": { n: ["Tableau Craie-Craie", "Tableau Récré", "Madame Bonne-Note"], p: [
          "Je suis {n} ! J'ai donné des devoirs à mon chat. Il a tout dormi.",
          "Je suis {n} ! Ma craie fait crrriii sur le tableau. Bouchez-vous les oreilles !",
          "Je suis {n} ! La récré, c'est mon cours préféré."] },
      },
      mechant: {
        "blue-2": { n: ["Galop le Fonceur", "Galop le Ruadeur", "Galop Tonnerre"], p: [
          "Je suis {n} ! Je galope si vite que tes cartes vont s'envoler !",
          "Je suis {n} ! Hiii ! J'ai mangé toutes les pommes du verger. Toutes.",
          "Je suis {n} ! Gare à toi, je fais des ruades !"] },
        "blue-4": { n: ["Éclair le Rapace", "Éclair le Chipeur", "Éclair le Foudroyant"], p: [
          "Je suis {n} ! Je fonce sur tes cartes comme l'éclair. Zioup !",
          "Je suis {n} ! Ton goûter ? Je l'ai emporté là-haut, dans mon nid.",
          "Je suis {n} ! De là-haut, je vois toutes tes erreurs. Toutes !"] },
        "blue-5": { n: ["Dune le Grognon", "Dune le Cracheur", "Dune Tempête-de-Sable"], p: [
          "Je suis {n} ! Pfff… attention, je crache quand je suis fâché !",
          "Je suis {n} ! J'ai bu toute l'eau de l'oasis. Il n'en reste pas une goutte.",
          "Je suis {n} ! Je souffle une tempête de sable sur tes cartes !"] },
        "yellow-1": { n: ["Astrolabe le Ronchon", "Astrolabe le Nuageux", "Astrolabe Nuit-Noire"], p: [
          "Je suis {n} ! J'ai éteint toutes les étoiles. Bonne chance pour trouver ton chemin !",
          "Je suis {n} ! Ma lunette, personne n'y touche. Même pas toi !",
          "Je suis {n} ! Grrr… un nuage cache mes étoiles. Tout le monde est puni !"] },
        "yellow-2": { n: ["Pixel la Pirate", "Pixel la Bugueuse", "Pixel Écran-Noir"], p: [
          "Je suis {n} ! J'ai mis un bug dans tes cartes. Hi hi !",
          "Je suis {n} ! J'ai changé le mot de passe du goûter. Tu ne le trouveras jamais !",
          "Je suis {n} ! Un clic, et ton écran devient tout noir. Bouh !"] },
        "yellow-3": { n: ["Calame le Râleur", "Calame Tache-Noire", "Calame le Pointilleux"], p: [
          "Je suis {n} ! Une faute ? J'ai tout vu. Je la souligne trois fois !",
          "Je suis {n} ! Je vais faire une grosse tache d'encre sur ta carte. Splatch !",
          "Je suis {n} ! Mon encre, personne n'y touche. Sinon… des taches partout !"] },
        "yellow-4": { n: ["Tableau la Sévère", "Tableau la Grondeuse", "Tableau la Punisseuse"], p: [
          "Je suis {n} ! Silence ! Celui qui parle copie cent fois : « Je joue bien aux cartes. »",
          "Je suis {n} ! Interro surprise ! Combien font 7 plus 3 ?",
          "Je suis {n} ! Pas de récré aujourd'hui. Ha ha !"] },
      },
    },
    en: {
      bebe: {
        "blue-2": { n: ["Gallopy", "Little Foal", "Horsey"], p: [
          "Neigh! Me {n}, me go clip-clop clip-clop!",
          "{n} lost his shoe… where is it? Oh, in my hand!",
          "Me {n}, me want an apple… and a cuddle!"] },
        "blue-4": { n: ["Little Flash", "Falcy", "Kiki"], p: [
          "Kee-ee! Me {n}, me fly… just a teeny bit!",
          "{n} bumped into a cloud… ouchie!",
          "Me {n}, me do thumbs up!"] },
        "blue-5": { n: ["Little Dune", "Cammy", "Humpy"], p: [
          "Me {n}! Me got two teeny humps!",
          "{n} made a sandcastle… oh, all fall down!",
          "Me {n}, me sleepy in the warm sand."] },
        "yellow-1": { n: ["Little Astro", "Astro-Wastro", "Starry"], p: [
          "Me {n}! Oh, a star! And another! And…",
          "{n} looks in the telescope… nothing! Oh, the cap is on.",
          "Me {n}, me go night-night under the stars."] },
        "yellow-2": { n: ["Pixie-Pixel", "Little Pixel", "Pixy"], p: [
          "Me {n}! Tap tap tap on the keyboard!",
          "{n} pressed all the buttons… oopsie!",
          "Me {n}, me draw a picture on the 'puter for you!"] },
        "yellow-3": { n: ["Little Reed", "Reedy", "Scribbly"], p: [
          "Me {n}! Me make scribbles… pretty?",
          "{n} got ink on his nose… hee hee!",
          "Me {n}, me write your name… almost!"] },
        "yellow-4": { n: ["Teachy", "Little Chalk", "Chalky-Walky"], p: [
          "Me {n}! One, two… um… three!",
          "{n} drew on the board… a big sun!",
          "Me {n}, me give you a star!"] },
      },
      drole: {
        "blue-2": { n: ["Gallop Tornado", "Gallop Chubbychops", "Captain Hoof"], p: [
          "I'm {n}! I won the race… against a tortoise. Just barely.",
          "I'm {n}! I put my horseshoe on backwards. Now I only go in reverse.",
          "I'm {n}! I trot, I gallop… and sometimes I nap standing up."] },
        "blue-4": { n: ["Flash Turbo", "Flash Feather-Duster", "Commander Flash"], p: [
          "I'm {n}! I fly so fast I arrive before I've left.",
          "I'm {n}! I have super sharp eyes. But I still can't find my sunglasses.",
          "I'm {n}! I raced an airplane. It asked for a rematch."] },
        "blue-5": { n: ["Dune Bumpy-Hump", "Dune Sandy-Pants", "Captain Mirage"], p: [
          "I'm {n}! People ask if my humps are backpacks. Almost!",
          "I'm {n}! I saw an oasis far away. It was a puddle.",
          "I'm {n}! I've got sand everywhere. Even in my ears."] },
        "yellow-1": { n: ["Astrolabe Head-in-the-Clouds", "Astro Giggles", "Professor Moon"], p: [
          "I'm {n}! I counted the stars all night. I'm up to three thousand… and four.",
          "I'm {n}! I discovered a new star. It was a crumb on my telescope.",
          "I'm {n}! I look at the sky so much that I keep bumping into lampposts."] },
        "yellow-2": { n: ["Pixel Buggy", "Pixel Click-Clack", "Pixel Wi-Fi"], p: [
          "I'm {n}! My computer sneezed. It caught a virus.",
          "I'm {n}! I tried turning my cat off and on again. It doesn't work.",
          "I'm {n}! I tried to tidy my room with copy-paste. Now it's twice as messy."] },
        "yellow-3": { n: ["Reed Inky-Blot", "Reed Wiggle-Pen", "Master Scribble"], p: [
          "I'm {n}! I spilled my ink. It made a blot shaped like a cat.",
          "I'm {n}! My handwriting is so nice, even my shopping list is in a museum.",
          "I'm {n}! I dipped my pen in my hot chocolate. The ink is delicious."] },
        "yellow-4": { n: ["Chalky Squeak", "Chalky Playtime", "Miss Gold-Star"], p: [
          "I'm {n}! I gave my cat homework. He slept through all of it.",
          "I'm {n}! My chalk goes screeeech on the board. Cover your ears!",
          "I'm {n}! Playtime is my favourite lesson."] },
      },
      mechant: {
        "blue-2": { n: ["Gallop the Charger", "Gallop the Kicker", "Gallop Thunder"], p: [
          "I'm {n}! I gallop so fast your cards will blow away!",
          "I'm {n}! Neigh! I ate every apple in the orchard. Every single one.",
          "I'm {n}! Watch out, I kick!"] },
        "blue-4": { n: ["Flash the Raptor", "Flash the Snatcher", "Flash the Lightning"], p: [
          "I'm {n}! I swoop down on your cards like lightning. Zoom!",
          "I'm {n}! Your snack? I took it way up to my nest.",
          "I'm {n}! From up here, I can see all your mistakes. All of them!"] },
        "blue-5": { n: ["Dune the Grump", "Dune the Spitter", "Dune Sandstorm"], p: [
          "I'm {n}! Pfft… careful, I spit when I'm cross!",
          "I'm {n}! I drank all the water in the oasis. Not a drop left.",
          "I'm {n}! I'm blowing a sandstorm onto your cards!"] },
        "yellow-1": { n: ["Astrolabe the Grouch", "Astrolabe the Cloudy", "Astrolabe Pitch-Dark"], p: [
          "I'm {n}! I switched off all the stars. Good luck finding your way!",
          "I'm {n}! Nobody touches my telescope. Not even you!",
          "I'm {n}! Grrr… a cloud is hiding my stars. Everybody's in trouble!"] },
        "yellow-2": { n: ["Pixel the Pirate", "Pixel the Glitch", "Pixel Black-Screen"], p: [
          "I'm {n}! I put a bug in your cards. Tee-hee!",
          "I'm {n}! I changed the snack password. You'll never guess it!",
          "I'm {n}! One click, and your screen goes all black. Boo!"] },
        "yellow-3": { n: ["Reed the Grumbler", "Reed Black-Blot", "Reed the Fussy"], p: [
          "I'm {n}! A mistake? I saw it. I'm underlining it three times!",
          "I'm {n}! I'm going to drop a big blot of ink on your card. Splat!",
          "I'm {n}! Nobody touches my ink. Or else… blots everywhere!"] },
        "yellow-4": { n: ["Chalky the Strict", "Chalky the Scolder", "Chalky Detention"], p: [
          "I'm {n}! Silence! Whoever talks writes a hundred lines: \"I play cards well.\"",
          "I'm {n}! Pop quiz! What's 7 plus 3?",
          "I'm {n}! No playtime today. Ha ha!"] },
      },
    },
    it: {
      bebe: {
        "blue-2": { n: ["Galoppino", "Puledrino", "Cavallino"], p: [
          "Iiih! Io {n}, io faccio patatà patatà!",
          "{n} ha perso il ferro… dov'è? Ah, in mano mia!",
          "Io {n}, io voglio una mela… e una coccola!"] },
        "blue-4": { n: ["Lampino", "Falchetto", "Kiki"], p: [
          "Kiii! Io {n}, io volo… un pochino pochino!",
          "{n} ha fatto bum contro una nuvola… ahia!",
          "Io {n}, io faccio pollice in su!"] },
        "blue-5": { n: ["Dunetta", "Cammellino", "Gobbetto"], p: [
          "Io {n}! Io ho due gobbette piccine!",
          "{n} fa un castello di sabbia… oh, tutto caduto!",
          "Io {n}, io faccio la nanna nella sabbia calda."] },
        "yellow-1": { n: ["Astrino", "Piccolo Astro", "Stellino"], p: [
          "Io {n}! Oh, una stella! E un'altra! E…",
          "{n} guarda nel cannocchiale… niente! Ah, c'era il tappo.",
          "Io {n}, io faccio la nanna sotto le stelle."] },
        "yellow-2": { n: ["Pixelina", "Piccola Pixel", "Pixi"], p: [
          "Io {n}! Tap tap tap sulla tastiera!",
          "{n} ha premuto tutti i bottoni… ops!",
          "Io {n}, io faccio un disegno sul computer per te!"] },
        "yellow-3": { n: ["Calamino", "Piccolo Calamo", "Scarabocchino"], p: [
          "Io {n}! Io faccio scarabocchi… bello?",
          "{n} ha l'inchiostro sul naso… ih ih!",
          "Io {n}, io scrivo il tuo nome… quasi!"] },
        "yellow-4": { n: ["Maestrina", "Gessetto", "Lavagnina"], p: [
          "Io {n}! Uno, due… ehm… tre!",
          "{n} ha disegnato sulla lavagna… un sole grande grande!",
          "Io {n}, io do una stellina a te!"] },
      },
      drole: {
        "blue-2": { n: ["Galoppo Tornado", "Galoppo Ciccione", "Capitan Zoccolo"], p: [
          "Sono {n}! Ho vinto la corsa… contro una tartaruga. Per un pelo.",
          "Sono {n}! Ho messo il ferro di cavallo al contrario. Adesso vado solo all'indietro.",
          "Sono {n}! Faccio il trotto, il galoppo… e a volte un pisolino in piedi."] },
        "blue-4": { n: ["Lampo Turbo", "Lampo Piumino", "Comandante Lampo"], p: [
          "Sono {n}! Volo così veloce che arrivo prima di partire.",
          "Sono {n}! Ho una vista acutissima. Però non trovo i miei occhiali da sole.",
          "Sono {n}! Ho fatto una gara con un aereo. Ha chiesto la rivincita."] },
        "blue-5": { n: ["Duna Gobba-Gobba", "Duna Insabbiato", "Capitan Miraggio"], p: [
          "Sono {n}! Mi chiedono se le mie gobbe sono zaini. Quasi!",
          "Sono {n}! Ho visto un'oasi in lontananza. Era una pozzanghera.",
          "Sono {n}! Ho sabbia dappertutto. Anche nelle orecchie."] },
        "yellow-1": { n: ["Astrolabio Testa-fra-le-Nuvole", "Astro Ridarello", "Professor Luna"], p: [
          "Sono {n}! Ho contato le stelle tutta la notte. Sono a tremila… e quattro.",
          "Sono {n}! Ho scoperto una nuova stella. Era una briciola sul cannocchiale.",
          "Sono {n}! Guardo così tanto il cielo che sbatto contro i lampioni."] },
        "yellow-2": { n: ["Pixel Bug-Bug", "Pixel Clic-Clac", "Pixel Wi-Fi"], p: [
          "Sono {n}! Il mio computer ha starnutito. Ha preso un virus.",
          "Sono {n}! Ho provato a spegnere e riaccendere il mio gatto. Non funziona.",
          "Sono {n}! Ho messo in ordine la camera con un copia-incolla. Ora c'è il doppio del disordine."] },
        "yellow-3": { n: ["Calamo Macchia-d'Inchiostro", "Calamo Penna-Matta", "Mastro Scarabocchio"], p: [
          "Sono {n}! Ho rovesciato l'inchiostro. È venuta una macchia a forma di gatto.",
          "Sono {n}! Scrivo così bene che anche la lista della spesa è in un museo.",
          "Sono {n}! Ho intinto il calamo nella cioccolata calda. L'inchiostro è buonissimo."] },
        "yellow-4": { n: ["Lavagna Gesso-Gesso", "Lavagna Ricreazione", "Signora Bel-Voto"], p: [
          "Sono {n}! Ho dato i compiti al mio gatto. Ha dormito tutto il tempo.",
          "Sono {n}! Il mio gesso fa criiic sulla lavagna. Tappatevi le orecchie!",
          "Sono {n}! La ricreazione è la mia materia preferita."] },
      },
      mechant: {
        "blue-2": { n: ["Galoppo lo Sfrecciante", "Galoppo lo Scalciante", "Galoppo Tuono"], p: [
          "Sono {n}! Galoppo così veloce che le tue carte voleranno via!",
          "Sono {n}! Iiih! Ho mangiato tutte le mele del frutteto. Tutte.",
          "Sono {n}! Attento, io scalcio!"] },
        "blue-4": { n: ["Lampo il Rapace", "Lampo il Ladruncolo", "Lampo il Fulminante"], p: [
          "Sono {n}! Piombo sulle tue carte come un lampo. Ziuuu!",
          "Sono {n}! La tua merenda? L'ho portata lassù, nel mio nido.",
          "Sono {n}! Da quassù vedo tutti i tuoi errori. Tutti!"] },
        "blue-5": { n: ["Duna il Brontolone", "Duna lo Sputacchione", "Duna Tempesta-di-Sabbia"], p: [
          "Sono {n}! Pfff… attento, quando mi arrabbio sputo!",
          "Sono {n}! Ho bevuto tutta l'acqua dell'oasi. Non ne è rimasta una goccia.",
          "Sono {n}! Soffio una tempesta di sabbia sulle tue carte!"] },
        "yellow-1": { n: ["Astrolabio il Musone", "Astrolabio il Nuvoloso", "Astrolabio Notte-Nera"], p: [
          "Sono {n}! Ho spento tutte le stelle. Buona fortuna a trovare la strada!",
          "Sono {n}! Il mio cannocchiale non lo tocca nessuno. Nemmeno tu!",
          "Sono {n}! Grrr… una nuvola nasconde le mie stelle. Tutti in punizione!"] },
        "yellow-2": { n: ["Pixel la Pirata", "Pixel la Buggata", "Pixel Schermo-Nero"], p: [
          "Sono {n}! Ho messo un bug nelle tue carte. Ih ih!",
          "Sono {n}! Ho cambiato la password della merenda. Non la indovinerai mai!",
          "Sono {n}! Un clic, e il tuo schermo diventa tutto nero. Buh!"] },
        "yellow-3": { n: ["Calamo il Brontolone", "Calamo Macchia-Nera", "Calamo il Pignolo"], p: [
          "Sono {n}! Un errore? Ho visto tutto. Lo sottolineo tre volte!",
          "Sono {n}! Faccio una grossa macchia d'inchiostro sulla tua carta. Splash!",
          "Sono {n}! Il mio inchiostro non lo tocca nessuno. Sennò… macchie dappertutto!"] },
        "yellow-4": { n: ["Lavagna la Severa", "Lavagna la Brontolona", "Lavagna la Punitrice"], p: [
          "Sono {n}! Silenzio! Chi parla copia cento volte: «Gioco bene a carte».",
          "Sono {n}! Interrogazione a sorpresa! Quanto fa 7 più 3?",
          "Sono {n}! Oggi niente ricreazione. Ah ah!"] },
      },
    },
  };

  // Texte d'accueil de la famille des métiers.
  const INTRO_JOBS = {
    fr: "Voici la famille des métiers, en jaune ! Dix métiers, du 1 au 10 : astronome, informaticienne, calligraphe, maîtresse, footballeur, pompière, astronaute… Le 10, la scientifique, est la plus forte.",
    en: "Here is the jobs family, in yellow! Ten jobs, from 1 to 10: astronomer, computer scientist, calligrapher, teacher, footballer, firefighter, astronaut… The 10, the scientist, is the strongest.",
    it: "Ecco la famiglia dei mestieri, in giallo! Dieci mestieri, dall'1 al 10: astronomo, informatica, calligrafo, maestra, calciatore, pompiera, astronauta… Il 10, la scienziata, è la più forte.",
  };

  // Bruits des personnages (js/sound.js) et bruits tirés au hasard dans les musiques de famille.
  const SOUNDS = {
    character: { "blue-2": ["hooves"], "blue-4": ["falcon"], "blue-5": ["camel"],
      "yellow-1": ["twinkle"], "yellow-2": ["keys"], "yellow-3": ["scratch"], "yellow-4": ["chalk"] },
    sprinkle: { fam0: ["meow", "hooves", "falcon", "camel", "squeak", "boing"], fam3: ["twinkle", "keys", "refwhistle"] },
  };

  // Les données d'origine (deck classique) des 7 cartes, gardées pour pouvoir revenir en arrière.
  const P = window.KIBOO_PARADE || {}, C = window.KIBOO_CHARACTERS || {}, M = window.PARADE_MODES || {}, L = window.KIBOO_LANGS || {};
  const LANGS = ["fr", "en", "it"], MODE_NAMES = ["bebe", "drole", "mechant"];
  const pickKeys = obj => Object.fromEntries(NEW.filter(k => obj && k in obj).map(k => [k, obj[k]]));
  const CLASSIC = {
    images: pickKeys(IMAGES),
    gender: pickKeys(P.gender),
    names: Object.fromEntries(LANGS.map(l => [l, pickKeys(P.names && P.names[l])])),
    parade: Object.fromEntries(LANGS.map(l => [l, pickKeys(P[l])])),
    characters: Object.fromEntries(LANGS.map(l => [l, pickKeys(C[l])])),
    modes: Object.fromEntries(LANGS.map(l => [l, Object.fromEntries(MODE_NAMES.map(m => [m, pickKeys(M[l] && M[l][m])]))])),
    introJobs: Object.fromEntries(LANGS.map(l => [l, L[l] && L[l]["intro.fam.3"]])),
  };
  const NOUVEAU = {
    images: Object.fromEntries(NEW.map(k => [k, `assets/cards-nouveau/${k}.webp`])),
    gender: GENDER, names: NAMES, parade: PARADE, characters: CHARACTERS,
    modes: MODES, introJobs: INTRO_JOBS,
  };

  // Met en place les images, textes et bruits d'un deck, sans recharger la page.
  function apply(d) {
    const D = d === "nouveau" ? NOUVEAU : CLASSIC;
    Object.assign(IMAGES, D.images);
    if (P.gender) Object.assign(P.gender, D.gender);
    for (const l of LANGS) {
      if (P.names && P.names[l]) Object.assign(P.names[l], D.names[l]);
      if (P[l]) Object.assign(P[l], D.parade[l]);
      if (C[l]) Object.assign(C[l], D.characters[l]);
      for (const m of MODE_NAMES) if (M[l] && M[l][m]) Object.assign(M[l][m], D.modes[l][m]);
      if (L[l] && D.introJobs[l]) L[l]["intro.fam.3"] = D.introJobs[l];
    }
  }
  if (deck === "nouveau") apply(deck);

  const api = {
    get current() { return deck; },
    sounds: SOUNDS,
    // Change de deck tout de suite : images, textes et bruits ; le choix est gardé dans le navigateur.
    set(v) {
      if (v !== "nouveau") v = "classique";
      if (v === deck) return;
      deck = v;
      try { localStorage.setItem(KEY, v); } catch (e) { /* tant pis : le choix ne sera pas gardé */ }
      apply(v);
      if (window.Sound && Sound.deck) Sound.deck(v);
      const sel = document.getElementById("cfg-deck");
      if (sel) sel.value = v;
      if (typeof render === "function" && typeof game !== "undefined" && game) { try { render(); } catch (e) { /* table pas encore prête */ } }
      document.dispatchEvent(new CustomEvent("kiboo:deck", { detail: v }));
    },
  };

  // Le menu « Jeu de cartes » (groupe Ambiance des réglages).
  const sel = document.getElementById("cfg-deck");
  if (sel) {
    sel.value = deck;
    sel.addEventListener("change", () => api.set(sel.value));
  }

  return api;
})();
