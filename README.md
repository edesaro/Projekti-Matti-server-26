Tämän README‑tiedoston laatimisessa on hyödynnetty tekoälyä tekstin jäsentelyyn ja selkeyttämiseen.


# Health Diary – Päiväkirjasovellus

Tämä projekti on henkilökohtainen hyvinvointipäiväkirja, jossa käyttäjä voi kirjata:
- painon
- nukutut tunnit
- olotilan
- kommentin
- BMI lasketaan automaattisesti

Sovellus koostuu **Node.js + Express** ‑backendistä ja **HTML/CSS/JS** ‑frontendistä.  
Tietokantana toimii **MariaDB**.

---
## Kuvat frontendistä

![Health Diary application interface showing user dashboard with entry form fields for weight, sleep hours, mood selection, and notes section, displayed on a responsive layout with navigation menu and data table showing previous entries](polku/kuvaan.png)


##  Projektin tarkoitus

Projektin tavoitteena oli toteuttaa toimiva full stack ‑sovellus, jossa käyttäjä voi:
- rekisteröityä ja kirjautua sisään
- lisätä päiväkirjamerkintöjä
- nähdä kaikki omat merkintänsä
- laskea BMI:n automaattisesti
- tallentaa tiedot tietokantaan

---
## Tietokanta
 Tietokanta (MariaDB / MySQL)
Sovellus käyttää MariaDB‑tietokantaa nimeltä healthdiary.
Tietokanta sisältää useita tauluja, mutta varsinainen sovellus käyttää aktiivisesti kahta:

## users ja entries ##


Taulujen kuvaus
1. users
Tämä taulu tallentaa sovelluksen käyttäjät.
Sitä käytetään rekisteröitymiseen ja kirjautumiseen.

Rakenne:
Sarake	Tyyppi	Kuvaus
user_id	INT, PK, AUTO_INCREMENT	Käyttäjän yksilöllinen ID
username	VARCHAR	Käyttäjänimi
password	VARCHAR	Salattu salasana (bcrypt)
Tallennettava tieto:
käyttäjänimi

salattu salasana

käyttäjän ID, jota käytetään viittauksena entries‑tauluun

2. entries
Tämä on sovelluksen tärkein taulu.
Kaikki päiväkirjamerkinnät tallennetaan tänne.

Rakenne:
Sarake	Tyyppi	Kuvaus
entry_id	INT, PK, AUTO_INCREMENT	Merkinnän ID
user_id	INT, FK	Viittaus users‑tauluun
entry_date	DATE	Merkinnän päivämäärä
mood	VARCHAR	Olotila (esim. hyvä, huono, neutraali)
weight	INT	Paino kilogrammoina
sleep_hours	INT	Nukutut tunnit
notes	TEXT	Vapaa kommentti
Tallennettava tieto:
päivämäärä (entry_date)

olotila (mood)

paino (weight)

nukutut tunnit (sleep_hours)

kommentti (notes)

käyttäjän ID (user_id), jotta merkintä kuuluu oikealle käyttäjälle


##  Käytetyt teknologiat

### Backend
- Node.js
- Express
- MariaDB
- JWT‑autentikointi
- bcrypt (salasanat)
- CORS
- REST API

### Frontend
- HTML5
- CSS3 (responsiivinen layout)
- Vanilla JavaScript
- Fetch API

---

##  Projektin rakenne

src/
├── controllers/
│    ├── entry-controller.js
│    ├── user-controller.js
│    └── item-controller.js
├── routes/
│    ├── entry-router.js
│    ├── user-router.js
│    └── item-router.js
├── models/
│    ├── entry-model.js
│    ├── user-model.js
│    └── item-model.js
├── middlewares/
│    ├── auth-middleware.js
│    └── logger.js
├── utils/
│    └── database.js
├── index.js
public/
└── (frontend-tiedostot)



---

##  Tekoälyn käyttö projektissa

Tekoälyä (Microsoft Copilot) käytettiin projektissa suunnittelun, ideoinnin ja ongelmanratkaisun tukena.  
Tekoäly auttoi erityisesti:

- API‑rajapinnan määrittelyssä  
- CSS‑tyylien ja layoutin ideoimisessa  
- virheiden etsimisessä ja debuggaamisessa  
- epäselvien kohtien selittämisessä  
- koodin siistimisessä ja optimoinnissa  

Kaikki lopullinen koodi on kuitenkin itse kirjoitettua, ja tekoälyä käytettiin vain apuna, ei automaattisena koodigeneraattorina.

---


Daniil Pavliuk  
Turku, 2026  
HYTE‑kurssi  WEB SOVELLUKSEN KEHITYS
