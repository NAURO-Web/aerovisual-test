# AeroVisual – izmene (decembar 2026)

Sajt je i dalje statični HTML/CSS/JS, bez build koraka i bez novih biblioteka.
Za pokretanje lokalno: otvorite `index.html` ili pokrenite bilo koji statični server
(npr. `python3 -m http.server`). Za deployment se ceo folder postavlja na hosting kao i ranije.

## Izmenjeni fajlovi
- `index.html` – nova glavna stranica po vizuelnoj referenci (hero „Snimanje gradilišta i nekretnina iz vazduha“,
  traka „Za građevinske firme“, „Šta radimo“, „Izdvojeni projekti“ sa filterima, „O nama“ sa novim tekstom,
  „Zašto AeroVisual“, cenovnik, tamna kontakt sekcija), SEO meta podaci i strukturirani podaci.
- `style.css` – novi stilovi po referenci (Inter font, navy/plava paleta iz logotipa), responsive za desktop/tablet/mobilni.
- `script.js` – hamburger meni, kontakt forme (mailto, kao ranije), filter radova, YouTube učitavanje na klik,
  odloženo učitavanje hero videa i Instagram skripte, video modal.

## Novi fajlovi
- `gradjevinske-firme.html` – stranica za građevinske firme i investitore.
- `assets/hero-video-web.mp4` – optimizovan hero video (10,6 MB umesto 63 MB, bez zvuka).
- `assets/hero-poster.jpg` – poster kadar za hero video i og:image.
- `assets/work-1-800.jpg|webp`, `assets/work-1-1600.jpg|webp` – optimizovana slika za „O nama“.
- `assets/logo-header.png|webp` – manja verzija logotipa za header.
- `IZMENE.md` – ovaj fajl.

Originalni fajlovi u `assets/` su zadržani (`hero-video.mp4` se pušta u modalu „Pogledajte ceo snimak“ sa zvukom).

## Ispravljene greške
- Nedostajali su `<body>` i `<main>` tagovi.
- Slika „O nama“ se pozivala kao `work-1.jpg`, a fajl je `work-1.JPG` (nije se prikazivala na Linux hostingu).
- Video modal nije imao stilove i na dnu stranice se video prazan video plejer.

## Za potvrdu pre objave
- Cene paketa 180 / 300 / 400 € mesečno, ugovor od 6 meseci, doplata van Beograda.
  Natpis „[Cene potvrditi pre objave.]“ u `gradjevinske-firme.html` obrisati posle potvrde.
- Fotografije za „Isti kadar, različiti meseci“: dodati
  `assets/poredjenje-tacka1-septembar.jpg` i `assets/poredjenje-tacka1-novembar.jpg` (isti kadar, ~1600×800 px).
