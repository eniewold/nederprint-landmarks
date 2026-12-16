// Gustav Mahlerlaan 3000–3004 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "ACTA – Academisch Centrum Tandheelkunde Amsterdam",
  origin: [119124.61, 483256.18],
  degrees: -0.22,
  nap: -0.72,
  geoid: 43.045,
  samples: [[39.93, 53.72], [-60.1, 61.84], [-33.09, -70.56], [39.91, -71.28]],
  ids: ["0363100012240514"],
  references: ["https://vu.nl/nl/over-de-vu/meer-over/openingstijden-vu-gebouwen"],
  parts: [
    {"name": "Onderwijsgebouw", "top": 27.72, "rings": [[[-18.67, -6.02], [-18.72, 24.13], [-20.0, 24.13], [-20.0, 34.56], [-18.74, 34.57], [-18.77, 50.07], [40.07, 50.14], [40.09, -8.0], [-20.0, -8.0], [-20.0, -6.03]]], "rim": true},
    {"name": "Hoge noordvleugel", "top": 56.72, "rings": [[[-18.74, 34.57], [-18.77, 50.07], [25.0, 50.12], [25.0, 28.0], [-20.0, 28.0], [-20.0, 34.56]]], "rim": true},
    {"name": "Glazen tussenhal", "top": 23.72, "rings": [[[-19.0, 24.13], [-19.0, 30.0], [40.0, 30.0], [40.0, 18.0], [-18.71, 18.0], [-18.72, 24.13]]]},
    {"name": "Installatieopbouw", "top": 58.72, "rings": [[[-13.0, 36.0], [-13.0, 46.0], [14.0, 46.0], [14.0, 36.0]]], "blind": true},
    {"name": "Daklicht", "top": 29.02, "rings": [[[-10.0, 2.0], [-10.0, 17.0], [-6.0, 17.0], [-6.0, 2.0]]], "blind": true},
    {"name": "Daklicht", "top": 29.02, "rings": [[[2.0, 2.0], [2.0, 17.0], [6.0, 17.0], [6.0, 2.0]]], "blind": true},
    {"name": "Daklicht", "top": 29.02, "rings": [[[14.0, 2.0], [14.0, 17.0], [18.0, 17.0], [18.0, 2.0]]], "blind": true},
  ],
  facade: {"bay": 3.48, "pitch": 4.09, "sill": 0.55, "rhythm": 4, "start": 0},
  slug: "acta-academisch-centrum-tandheelkunde-amsterdam",
  description: "ACTA – Academisch Centrum Tandheelkunde Amsterdam in Amsterdam. Het model omvat onderwijsgebouw, hoge noordvleugel, glazen tussenhal, installatieopbouw, daklicht. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
