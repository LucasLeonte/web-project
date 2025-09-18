
1. Projectbeschrijving en functionaliteiten

Voor deze opdracht heb ik een website gemaakt waarin er informatie te vinden is over films. Hiervoor heb ik een aantal API's gebruikt van The Movie Database (TMDB).

Een aantal functionaliteiten zijn:
- Films zoeken op titel
- Films sorteren en filteren op categorie, genre, rating en jaar van uitgave
- Lijst met favorieten
- Dark/light theme

------------------------------------------------------

2. Gebruikte API's

- TMDB:
    - Getting started: https://developer.themoviedb.org/reference/intro/getting-started
    - Discover: https://developer.themoviedb.org/reference/discover-movie
    - Now playing: https://developer.themoviedb.org/reference/movie-now-playing-list
    - Popular: https://developer.themoviedb.org/reference/movie-popular-list
    - Top rated: https://developer.themoviedb.org/reference/movie-top-rated-list
    - Upcoming: https://developer.themoviedb.org/reference/movie-upcoming-list
    - Find by ID: https://developer.themoviedb.org/reference/find-by-id

------------------------------------------------------

3. Implementatie van elke technisch vereiste (slechts enkele voorbeelden vermeld)

- DOM manipulatie:
    1. Elementen selecteren
        - favorites.js: lines 18, 19
        - home.js: lines 70, 125

    2. Elementen manipuleren
        - home.js: lines 6-34, 43, 150-155

    3. Events aan elementen koppelen
        - home.js: lines 71, 89, 126

- Modern JavaScript:
    1. Gebruik van constanten
        - home.js: lines 80, 81, 96, 106, 150

    2. Template literals
        - home.js: lines 8-34, 60-65, 152-155
    
    3. Iteratie over arrays
        - home.js: lines 70-75, 125-130

    4. Array methodes
        - moviePage.js: lines 56, 60, 90
        - movies.js: line 177

    5. Arrow functions
        - home.js: lines 83-86, 95-131

    6. Conditional (ternary) operator
        - fetchMovies.js: lines 14-16

    7. Callback functions
        - home.js: lines 71-74, 89-91

    8. Promises
        - favorites.js: lines 27-29 → Promise.all is used for efficiency (fetching all movies in parallel is faster than fetching them sequentially)
        - home.js: lines 37-41

    9. Async & Await
        - home.js: lines 5, 37, 49-50, 95-96
        - fetchMovies.js: lines 2, 19, 28

    10. Observer API
        - movies.js: lines 132-146 → lazyLoadImages
        

- Data & API:
    1. Fetch om data op te halen
        - fetchMovies.js: lines 18-32

    2. JSON manipuleren en weergeven
        - moviePage.js: lines 52, 63, 78-105


- Opslag & validatie:
    1. Formulier validatie
        - movies.js lines 159-170

    2. Gebruik van LocalStorage
        - moviePage.js: lines 43, 52, 63
        - favorites.js: lines 14

- Styling & layout:
    1. Basis HTML layout → (./src/style.css) → lines 205-212 277-283
    2. Basis CSS → (./src/style.css)
    3. Gebruiksvriendelijke elementen → lines 51-62, 326-339, 354-370


------------------------------------------------------

4. Installatiehandleiding

- Clone de repository:
    - 'git clone https://github.com/LucasLeonte/web-project.git'
    - 'cd web-project'

- Installeer dependencies: 'npm install'

- Start de server: 'npm run dev'


------------------------------------------------------

5. Screenshots → zie (./screenshots)

------------------------------------------------------

6. Gebruikte bronnen

- De officiële website van TMDB werd als inspiratiebron gebruikt voor stijl: https://developer.themoviedb.org/reference/intro/getting-started

- Afbeeldingen (./public/img)
    - Home background: https://www.webstaurantstore.com/56087/movie-theater-supplies.html
    - Empty heart (black outline): https://www.svgrepo.com/svg/391884/heart-empty
    - Empty heart (white outline): gemaakt door Copilot, zie chat history
    - Filled red heart: https://www.svgrepo.com/svg/303487/heart-logo
    - Vite logo: https://en.m.wikipedia.org/wiki/File:Vitejs-logo.svg


- ChatGPT (in het begin gebruikt voor folderstructuur)

- Copilot (in VS Code)
    - Werd uitvoerig gebruikt voor het genereren van code doorheen het project op volgende manier:
        - Eerst dacht ik zelfstandig na over de vereisten en mogelijke implementaties.
        - Alle voor de hand liggende code schreef ik zelf.
        - Code die veel tijd (trial and error) in beslag neemt om zelf te schrijven, liet ik door Copilot gegenereerd worden.
        - De gegenereerde code werd nagelezen, vaak aangepast en geïmplementeerd op voorwaarde dat het correct werkte en dat ik het zelf verstond.
    
    - Het werd dus *niet* gebruikt op volgende wijze:
        - Alle code van het volledige project laten genereren zonder mijn tussenkomst (from the ground up).
        - Gegenereerde code zomaar plakken in het project.

    - Bijna alle CSS (./src/style.css) werd systematisch gegenereerd door Copilot.
    - Het gebruik van Copilot leidde tot een enorme tijdbesparing.

    - Waarom staan er in de sourcecode geen comments met bronvermelding?
        - Buiten Copilot werden geen andere bronnen gebruikt voor de code.
        - Voor vrijwel alle pagina's en functionaliteiten werd Copilot gebruikt om tijd te winnen. Zoals eerder vermeld zijn de concepten origineel, maar is een groot deel van de uiteindelijke code tot stand gekomen met behulp van AI. Het heeft dus weinig zin om bij elk stuk code te vermelden dat het gegenereerd werd door Copilot. Voor vrijwel alle code werd eerst grondig nagedacht en vervolgens gericht geprompt om het gewenste resultaat te verkrijgen, met enkele manuele aanpassingen waar nodig.
        - Aan het einde van het project werd volgende prompt gebruikt: "Refactor my code, make it cleaner, remove redundancy, do not change functionality. Also add useful comments (not too many, they are for my professor) and remove useless comments (about obvious things for a programmer)" Hierdoor is het onmogelijk om in de sourcecode te vermelden voor welke specifieke lijnen Copilot gebruikt werd omdat alle code uiteindelijk gerefactored is door Copilot.

    - Disclaimer: bij de start van het project werd Copilot gebruikt voor basis-CSS, moviePage en de fetch-functionaliteit. Ik veronderstelde foutief dat er een chat history is zoals bij ChatGPT, waardoor die chatlog helaas niet bewaard is gebleven.

------------------------------------------------------
