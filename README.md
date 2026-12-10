# Ravintola web-sivu (full-stack)

https://github.com/MiroVart/Webproject-BE/tree/main

https://github.com/MiroVart/Webproject-FE/tree/main

## Aihe ja kohderyhmä

- Sivusto, jonka käyttäjät voivat selata ravintolan menua ja tehdä tilauksia
- Sivusto, jonka ylläpitäjät voivat hallita menu valikoimaa sekä käyttäjien tilauksia
- Kohderyhmänä mobiililaitteen käyttäjät, jotka haluavat tehdä tilauksia tai selata menua

## Toiminnallisuudet

### Etusivu

- pääsivu, sisältää mm. näyttökoon mukaan vaihtuvan kuvan ja yhteystiedot
- kaikille käyttäjille
- kirjautuneelle käyttäjälle säähän perustuva tervetulo toivotus, kuten aurinkoista päivää "käyttäjänimi"

### Menu sivu

- ruokalista, sisältää mm. nimen, hinnan, kuvan ja ravintoarvoja
- kaikille käyttäjille
- ylläpitäjälle myös hallintapainikkeet eli annosten muokkaus ja poistamispainikkeet

### Profiili sivu

- kirjautuneelle käyttäjälle
- sisältää mm. käyttäjänimen, sähköpostin sekä käyttäjän roolin

### Annosten lisäys sivu

- vain ylläpitäjälle
- annoksen tiedot täytetään lomakkeen kenttiin sekä annosta vastaava kuva

### Tilausten hallinta sivu

- vain ylläpitäjälle
- tilaus/tilaukset merkitään noudetuiksi

### Kirjautumis-/rekisteröitymissivu

- käyttäjä kirjautuu sivulle joko omilla tunnuksilla tai rekisteröityy, jos käyttäjä ei ole kirjautunut sivulle aiemmin
- kenttiin täytetään käyttäjätunnus ja salasana, rekisteröityessä täytetään myös sähköpostikenttä

### Ulkoinen rajapinta

- sää API, joka näyttää tämän hetkisen sään, lämpötilan celsiusasteina sekä säätyypin, ravintolan sijainnissa
- kaikille käyttäjille
- navigointipalkin viimeinen elementti, ei klikattava

## Testaaminen

- Lataa zip-filet githubista ja pura ne omiin kansioihinsa
- aja npm install komento molemmissa kansioissa
- aja database-skripti Mariadb:ssä
- aja npm run dev komento molemmissa kansioissa
- avaa selain osoitteessa localhost:5173

### Testikäyttäjät:

Ylläpitäjä  
Nimi: admin, salasana: retkijakkara  
  
Rekisteröitymätön käyttäjä  
Nimi: unregistered, salasana: potkukelkka  
  
Käyttäjä  
Nimi: john, salasana: doedoedoe  

### Miten käyttäjä voi tehdä tilauksen?

Navigoi Dishes-sivulle ja valitse sieltä tuote, jonka haluat tilata. Paina "Add to cart". Kun olet valmis, avaa ostoskori. Sieltä löytyy valitsemasi tuote/tuotteet. Painettuasi tilausnappia tilaustiedot ilmestyvät Profiili-sivulle (kirjautunut käyttäjä).

### Miten ylläpitäjä voi lisätä annoksia?

Kirjaudu sisään ylläpitäjän tunniksilla. Navigoi Add dish -sivulle ja täytä lomake, vähintään tähdellä merkityt kohdat (day kohtaan mon-sun, type of course kohtaan starter, main tai dessert), ja paina "Add". Navigoi Dishes-sivulle, josta löytyy uuden annoksen tiedot.

### Miten ylläpitäjä voi hallita annoksia?

Kirjaudu sisään ylläpitäjän tunniksilla. Navigoi Dishes-sivulle, josta löytyy painikkeet annoksen muokkaamiselle sekä poistamiselle. Jos painat muokkauspainiketta, päädyt lomakkeeseen, johon teet muutokset. Kun tallennat muutokset, ne näkyvät Dishes-sivulla. Jos painat poista painiketta ja vahvistat poistamisen, annos poistuu valikoimasta.

### Miten ylläpitäjä voi hallita tilauksia?

Kirjaudu sisään ylläpitäjän tunniksilla. Navigoi "Manage orders" -sivulle, josta löytyvät kaikkien käyttäjien tilaukset. Painamalla "Noudettu" painiketta tilauksen kohdalla, tilauksen status on noudettu, jonka tilauksen tehnyt käyttäjä näkee Profiili-sivulla.

## Wireframe-kuvat

https://trello.com/c/3ZabRY7E/32-img20261106150521jpg
