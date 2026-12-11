# K-Rauta Porin ulkomyymälän kartta

Työskentelen K-Rauta Porin ulkomyymälässä, jossa asiakkaat kysyvät usein, mistä jokin tuote löytyy. Siitä sain idean karttaan, josta asiakas voisi katsoa tuotteen sijainnin jo ennen kauppaan tuloa.

Tein ideasta omana projektinani prototyypin Reactilla ja Leafletillä. Kartan tuote- ja saldotiedot ovat kuvitteellisia. Prototyyppi on erillään kaupan järjestelmistä, ja projekti on julkaistu kauppiaan luvalla.

<!-- Lisää tähän kuvakaappaus kartasta, kun yhden tuotteen tiedot ovat auki. -->

## Kartan käyttö

Karttamerkkiä painamalla näkee kyseisen paikan tuotteet ja varastosaldon. Ylläpitonäkymässä voi myös muuttaa tuotteen saldoa.

## Toteutus

Tässä repossa on sovelluksen käyttöliittymä. Toteutin kartan Leafletillä ja tuotetietojen näyttämisen Reactilla. Käyttöliittymä hakee tiedot REST-rajapinnasta ja lähettää saldomuutokset samaan rajapintaan tallennettaviksi.

[Projektin backend GitHubissa](https://github.com/AaroKivimaki/K-rauta-Pori-ulkomyymalan-kartta-backend)
