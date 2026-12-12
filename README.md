# K-Rauta Porin ulkomyymälän kartta

Työskentelen K-Rauta Porin ulkomyymälässä, jossa asiakkaat kysyvät usein, mistä jokin tuote löytyy. Siitä sain idean karttaan, josta asiakas voisi katsoa tuotteen sijainnin jo ennen kauppaan tuloa.

Tein ideasta omana projektinani prototyypin Reactilla ja Leafletillä. Kartan tuote- ja saldotiedot ovat kuvitteellisia. Prototyyppi on erillään kaupan järjestelmistä, ja projekti on julkaistu kauppiaan luvalla.

<img width="1090" height="684" alt="image" src="https://github.com/user-attachments/assets/bf84a82c-c830-44ca-9eeb-edf05b6561f4" />

## Kartan käyttö

Karttamerkkiä painamalla näkee kyseisen paikan tuotteet ja varastosaldon. Ylläpitonäkymässä voi myös muuttaa tuotteen saldoa.

<img width="1084" height="561" alt="image" src="https://github.com/user-attachments/assets/f314fb3f-3595-4435-8861-782b9ab9b8ef" />

## Toteutus

Tässä repossa on sovelluksen käyttöliittymä. Toteutin kartan Leafletillä ja tuotetietojen näyttämisen Reactilla. Käyttöliittymä hakee tiedot REST-rajapinnasta ja lähettää saldomuutokset samaan rajapintaan tallennettaviksi.

[Projektin backend GitHubissa](https://github.com/AaroKivimaki/K-rauta-Pori-ulkomyymalan-kartta-backend)
