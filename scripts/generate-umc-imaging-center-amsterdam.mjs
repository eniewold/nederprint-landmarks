// Van der Boechorststraat, Imaging Center · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Amsterdam UMC Imaging Center",
  origin: [119141.19, 482997.89],
  degrees: -0.03,
  nap: -0.43,
  geoid: 43.049,
  samples: [[29.53, 49.88], [-31.46, 42.34], [-31.92, -34.66], [29.58, -34.12]],
  ids: ["0363100012243111"],
  references: ["https://www.adore.amsterdamumc.nl/het-gebouw-en-de-faciliteiten/"],
  parts: [
    {"name": "Behandelvleugel", "top": 22.43, "rings": [[[-25.0, -8.85], [-24.59, -8.85], [-24.64, 16.58], [-25.0, 16.58], [-25.0, 34.43], [-24.05, 34.43], [-24.03, 27.95], [-19.73, 27.96], [-19.74, 31.36], [8.66, 31.43], [8.66, 33.78], [28.14, 34.0], [28.3, -8.92], [29.5, -8.72], [29.5, -10.0], [-25.0, -10.0]]], "rim": true},
    {"name": "Verbindingsgalerij", "top": 8.43, "rings": [[[-24.64, 16.58], [-27.87, 16.57], [-27.87, 21.74], [-28.83, 21.9], [-27.87, 25.0], [-27.95, 42.47], [-24.07, 41.51], [-24.03, 27.95], [-23.0, 27.95], [-23.0, 15.0], [-24.64, 15.0]]]},
    {"name": "Aansluiting op de oostvleugel", "top": 35.43, "rings": [[[28.09, 48.54], [28.16, 30.14], [17.0, 31.0], [18.34, 34.84], [19.32, 34.6], [21.85, 44.86], [23.53, 49.67]]]},
    {"name": "Installatieopbouw", "top": 24.43, "rings": [[[3.0, 15.0], [3.0, 24.0], [19.0, 24.0], [19.0, 15.0]]], "blind": true},
    {"name": "Entree aan het atrium", "top": 12.43, "rings": [[[28.3, -8.92], [29.5, -8.72], [29.56, -33.32], [27.74, -33.32], [27.74, -32.73], [27.29, -32.29], [-19.3, -32.39], [-19.7, -33.44], [-35.89, -33.48], [-35.97, -8.88], [-24.59, -8.85], [-24.59, -8.0], [28.3, -8.0]]]},
    {"name": "Glazen atrium naar ADORE", "top": 20.43, "rings": [[[-19.3, -32.39], [-19.7, -33.44], [-23.0, -33.45], [-23.0, -8.0], [26.0, -8.0], [26.0, -32.29]]], "rim": true},
    {"name": "Dakrib", "top": 21.53, "rings": [[[-20.0, -32.39], [-20.0, -10.0], [-18.7, -10.0], [-18.7, -32.38]]], "blind": true},
    {"name": "Dakrib", "top": 21.53, "rings": [[[-15.0, -32.38], [-15.0, -10.0], [-13.7, -10.0], [-13.7, -32.37]]], "blind": true},
    {"name": "Dakrib", "top": 21.53, "rings": [[[-10.0, -32.37], [-10.0, -10.0], [-8.7, -10.0], [-8.7, -32.36]]], "blind": true},
    {"name": "Dakrib", "top": 21.53, "rings": [[[-5.0, -32.36], [-5.0, -10.0], [-3.7, -10.0], [-3.7, -32.35]]], "blind": true},
    {"name": "Dakrib", "top": 21.53, "rings": [[[0.0, -32.35], [0.0, -10.0], [1.3, -10.0], [1.3, -32.34]]], "blind": true},
    {"name": "Dakrib", "top": 21.53, "rings": [[[5.0, -32.34], [5.0, -10.0], [6.3, -10.0], [6.3, -32.33]]], "blind": true},
    {"name": "Dakrib", "top": 21.53, "rings": [[[10.0, -32.33], [10.0, -10.0], [11.3, -10.0], [11.3, -32.32]]], "blind": true},
    {"name": "Dakrib", "top": 21.53, "rings": [[[15.0, -32.32], [15.0, -10.0], [16.3, -10.0], [16.3, -32.31]]], "blind": true},
    {"name": "Dakrib", "top": 21.53, "rings": [[[20.0, -32.31], [20.0, -10.0], [21.3, -10.0], [21.3, -32.3]]], "blind": true},
  ],
  facade: {"bay": 5.4, "pitch": 4.45, "sill": 0.58, "rhythm": 2, "start": 0},
  slug: "umc-imaging-center-amsterdam",
  description: "Amsterdam UMC Imaging Center in Amsterdam. Het model omvat behandelvleugel, verbindingsgalerij, aansluiting op de oostvleugel, installatieopbouw, entree aan het atrium, glazen atrium naar adore, dakrib. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
