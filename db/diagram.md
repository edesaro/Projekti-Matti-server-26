```mermaid
erDiagram
    Users ||--o{ DiaryEntries : has
    Users ||--o{ Medications : takes
    Users ||--o{ Exercises : performs




---

# Muistinpanot tehty COpilotin avulla!

Kopioi tämä:

```md
# HealthDiary – Database Notes

## Users
Sisältää sovelluksen käyttäjät. Jokaisella käyttäjällä on uniikki käyttäjänimi ja sähköposti.

## DiaryEntries
Käyttäjän päivittäiset hyvinvointimerkinnät: mieliala, paino, uni ja muistiinpanot.

## Medications
Käyttäjän lääkitykset: nimi, annostus, aloitus- ja lopetuspäivä.

## Exercises
Käyttäjän liikuntasuoritukset: tyyppi, kesto, intensiteetti ja päivämäärä.

## Suhteet
- Yhdellä käyttäjällä voi olla monta päiväkirjamerkintää.
- Yhdellä käyttäjällä voi olla monta lääkitystä.
- Yhdellä käyttäjällä voi olla monta liikuntasuoritusta.
