// De Boelelaan 1118 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Amsterdam UMC – polikliniek en luchtbruggen",
  origin: [119020.46, 483237.69],
  degrees: -0.25,
  nap: -0.82,
  geoid: 43.046,
  samples: [[42.45, 78.25], [-44.9, 43.36], [-23.26, -103.54], [21.25, -105.35]],
  ids: ["0363100012135478"],
  references: ["https://www.amsterdamumc.nl/nl/locatie-vumc/adres"],
  parts: [
    {"name": "Entree en poliklinieken", "top": 14.82, "rings": [[[-4.27, -52.0], [-48.34, -51.98], [-48.34, -50.41], [-49.94, -50.41], [-49.94, -52.0], [-53.04, -52.0], [-53.04, -50.41], [-54.64, -50.41], [-54.64, -51.98], [-62.72, -51.99], [-62.71, -0.72], [-61.14, -0.72], [-61.14, 0.88], [-63.89, 0.88], [-64.78, 1.18], [-65.31, 1.95], [-65.31, 2.89], [-64.78, 3.67], [-63.89, 3.98], [-61.14, 3.98], [-61.14, 5.58], [-62.71, 5.58], [-62.71, 13.65], [-41.13, 13.69], [-41.11, 49.68], [-39.54, 49.68], [-39.54, 51.28], [-42.29, 51.28], [-43.18, 51.59], [-43.71, 52.36], [-43.71, 53.3], [-43.18, 54.07], [-42.29, 54.38], [-39.54, 54.38], [-39.54, 55.98], [-41.11, 55.98], [-41.11, 71.0], [10.18, 71.0], [10.18, 69.67], [11.78, 69.67], [11.78, 71.0], [14.88, 71.0], [14.88, 69.67], [16.48, 69.67], [16.48, 71.0], [38.93, 71.0], [38.95, 35.26], [53.34, 35.25], [53.34, 33.41], [54.94, 33.41], [54.94, 36.4], [55.24, 37.29], [56.02, 37.82], [56.96, 37.82], [57.73, 37.29], [58.04, 36.4], [58.04, 33.41], [59.64, 33.41], [59.64, 35.25], [67.72, 35.25], [67.72, -16.0], [66.15, -16.0], [66.15, -17.6], [69.04, -17.6], [69.76, -17.91], [70.3, -18.68], [70.3, -19.62], [69.76, -20.39], [68.87, -20.7], [66.15, -20.7], [66.15, -22.32], [67.72, -22.32], [67.72, -30.39], [17.29, -30.4], [17.3, -52.0], [2.03, -52.0], [2.03, -50.39], [0.43, -50.39], [0.43, -52.0], [-2.67, -52.0], [-2.67, -50.4], [-4.27, -50.4]]], "rim": true},
    {"name": "Noordelijke kop", "top": 17.82, "rings": [[[10.18, 78.44], [10.18, 69.67], [11.78, 69.67], [11.78, 72.41], [12.08, 73.3], [12.85, 73.84], [13.79, 73.84], [14.57, 73.3], [14.88, 72.42], [14.88, 69.67], [16.48, 69.67], [16.47, 78.44], [24.0, 78.44], [24.0, 45.0], [-41.0, 45.0], [-41.0, 49.68], [-39.54, 49.68], [-39.54, 51.28], [-41.0, 51.28], [-41.0, 54.38], [-39.54, 54.38], [-39.54, 55.98], [-41.0, 55.98], [-41.0, 78.45]]], "rim": true},
    {"name": "Westvleugel noord", "top": 27.82, "rings": [[[-39.54, 54.38], [-39.54, 55.98], [-41.11, 55.98], [-41.1, 72.0], [-26.0, 72.0], [-26.0, 57.0], [-20.0, 57.0], [-20.0, 35.0], [-26.0, 35.0], [-26.0, 20.0], [-41.13, 20.0], [-41.11, 49.68], [-39.54, 49.68], [-39.54, 51.28], [-42.0, 51.28], [-42.0, 54.38]]], "rim": true},
    {"name": "Westvleugel zuid", "top": 27.82, "rings": [[[-56.0, -50.0], [-56.0, -8.0], [-41.0, -8.0], [-41.0, -14.0], [-32.0, -14.0], [-32.0, -22.0], [-41.0, -22.0], [-41.0, -50.0]]], "rim": true},
    {"name": "Lange middentravee", "top": 28.82, "rings": [[[-41.13, 13.69], [-41.13, 14.0], [18.0, 14.0], [18.0, -1.0], [-57.0, -1.0], [-57.0, 13.66]]], "rim": true},
    {"name": "Zuidelijke travee", "top": 27.82, "rings": [[[-6.0, -30.0], [-6.0, -16.0], [62.0, -16.0], [62.0, -30.0]]], "rim": true},
    {"name": "Verhoogde hal", "top": 22.82, "rings": [[[1.0, -19.0], [1.0, 9.0], [10.0, 9.0], [10.0, -19.0]]]},
    {"name": "Noordwestelijke dakvleugel", "top": 20.82, "rings": [[[-27.0, 50.0], [-27.0, 64.0], [5.0, 64.0], [5.0, 50.0]]]},
    {"name": "Zuidwestelijke dakvleugel", "top": 18.82, "rings": [[[-43.0, -45.0], [-43.0, -30.0], [-11.0, -30.0], [-11.0, -45.0]]]},
    {"name": "Binnenhof met lichtkap", "top": 17.82, "rings": [[[-24.0, 21.0], [-24.0, 45.0], [0.0, 45.0], [0.0, 21.0]]]},
    {"name": "Glasrib", "top": 19.32, "rings": [[[-23.0, 24.0], [-23.0, 25.6], [-3.0, 25.6], [-3.0, 24.0]]], "blind": true},
    {"name": "Glasrib", "top": 19.32, "rings": [[[-23.0, 29.0], [-23.0, 30.6], [-3.0, 30.6], [-3.0, 29.0]]], "blind": true},
    {"name": "Glasrib", "top": 19.32, "rings": [[[-23.0, 34.0], [-23.0, 35.6], [-3.0, 35.6], [-3.0, 34.0]]], "blind": true},
    {"name": "Glasrib", "top": 19.32, "rings": [[[-23.0, 39.0], [-23.0, 40.6], [-3.0, 40.6], [-3.0, 39.0]]], "blind": true},
    {"name": "Twee luchtbruggen", "blind": true, "top": 12.72, "rings": [[[-4.27, -50.0], [-4.26, -78.27], [2.04, -78.27], [2.03, -50.0], [17.29, -50.0], [17.31, -105.13], [2.04, -105.12], [2.05, -86.18], [-4.25, -86.17], [-4.26, -105.11], [-19.51, -105.11], [-19.52, -51.97], [-21.0, -51.97], [-21.0, -50.0]], [[0.43, -50.0], [0.43, -53.14], [0.12, -54.03], [-0.65, -54.57], [-1.59, -54.57], [-2.36, -54.03], [-2.67, -53.14], [-2.67, -50.0]]]},
    {"name": "Ronde langsliggers", "top": 15.82, "rings": [[[-19.51, -105.11], [-19.52, -51.97], [-20.1, -51.97], [-20.1, -51.0], [-17.9, -51.0], [-17.9, -105.11]]], "blind": true},
    {"name": "Ronde langsliggers", "top": 15.82, "rings": [[[-13.1, -105.11], [-13.1, -51.0], [-10.9, -51.0], [-10.9, -105.11]]], "blind": true},
    {"name": "Ronde langsliggers", "top": 15.82, "rings": [[[-4.25, -86.17], [-4.26, -105.11], [-6.1, -105.11], [-6.1, -51.0], [-4.27, -51.0], [-4.26, -78.27], [-3.9, -78.27], [-3.9, -86.17]]], "blind": true},
    {"name": "Ronde langsliggers", "top": 15.82, "rings": [[[2.04, -105.12], [2.03, -51.0], [4.1, -51.0], [4.1, -105.12]]], "blind": true},
    {"name": "Ronde langsliggers", "top": 15.82, "rings": [[[8.9, -105.12], [8.9, -51.0], [11.1, -51.0], [11.1, -105.12]]], "blind": true},
    {"name": "Ronde langsliggers", "top": 15.82, "rings": [[[14.9, -105.12], [14.9, -51.0], [17.1, -51.0], [17.1, -105.13]]], "blind": true},
    {"name": "Dwarsrib", "top": 14.22, "rings": [[[2.05, -89.2], [17.3, -89.2], [17.31, -91.0], [2.05, -91.0]], [[-19.52, -89.2], [-4.25, -89.2], [-4.25, -91.0], [-19.51, -91.0]]], "blind": true},
    {"name": "Dwarsrib", "top": 14.22, "rings": [[[17.3, -66.0], [2.03, -66.0], [2.03, -64.2], [17.3, -64.2]], [[-19.52, -64.2], [-4.27, -64.2], [-4.27, -66.0], [-19.52, -66.0]]], "blind": true},
  ],
  facade: {"bay": 4.7, "pitch": 3.81, "sill": 0.6, "rhythm": 3, "start": 0},
  slug: "umc-polikliniek-en-luchtbruggen-amsterdam",
  description: "Amsterdam UMC – polikliniek en luchtbruggen in Amsterdam. Het model omvat entree en poliklinieken, noordelijke kop, westvleugel noord, westvleugel zuid, lange middentravee, zuidelijke travee, verhoogde hal, noordwestelijke dakvleugel, zuidwestelijke dakvleugel, binnenhof met lichtkap, glasrib, twee luchtbruggen, ronde langsliggers, dwarsrib. De luchtbruggen hebben alleen boven de bogen een rij ramen. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
}, ({ base, CrossSection, Manifold, recess }) => {
  // Ruimte voor de rijbanen onder de luchtbruggen. De tunnelprofielen
  // sluiten naar boven met een helling van 1,13 m per horizontale meter.
  const passages = [-97.4, -85.1, -72.8, -60.5].map(y => {
    const opening = new CrossSection([[[-5.35, base - 1], [5.35, base - 1],
      [5.35, 4.65], [0, 10.7], [-5.35, 4.65]]]);
    return Manifold.extrude(opening, 43).transform([
      0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, -23, y, 0, 1,
    ]);
  });

  // De draagconstructie blijft blind. Alleen de buitenste langsliggers
  // krijgen glas, met een onderbreking ter hoogte van beide dwarsribben.
  const glazing = [];
  for (const [from, to, count] of [[-104, -91.6, 3], [-88.6, -66.6, 5], [-63.6, -53, 2]]) {
    const pitch = (to - from) / count;
    const width = pitch - 1;
    for (let i = 0; i < count; i++) {
      const y = from + pitch * i + 0.5;
      glazing.push(
        recess(-19.52, y + width, 0, -1, 12.92, width, 1.98, 0.4),
        recess(17.1, y, 0, 1, 12.92, width, 1.98, 0.4),
      );
    }
  }
  return [...passages, ...glazing];
});
