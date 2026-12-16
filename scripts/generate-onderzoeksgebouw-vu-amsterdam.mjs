// De Boelelaan 1100 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Onderzoeksgebouw VU",
  origin: [119296.17, 483210.33],
  degrees: -0.17,
  nap: -1.14,
  geoid: 43.045,
  samples: [[28.0, 25.5], [-28.5, 25.34], [-28.35, -25.16], [28.16, -25.5]],
  ids: ["0363100012253546"],
  references: ["https://zuidas.nl/construction-project/onderzoeksgebouw-vu/"],
  parts: [
    {"name": "Laboratoriumvleugel", "top": 27.0, "rings": [[[-27.92, 24.57], [-27.45, 24.96], [27.53, 24.85], [27.65, 2.24], [26.54, 1.92], [26.54, -0.56], [27.67, -0.83], [27.51, -25.18], [-0.43, -25.21], [-0.45, -24.1], [-3.08, -24.14], [-4.68, -25.13], [-6.32, -24.2], [-17.66, -24.23], [-17.66, -25.33], [-27.58, -25.16], [-27.72, -0.78], [-26.44, -0.5], [-26.46, 1.96], [-27.73, 1.95]]], "rim": true},
    {"name": "Hoogbouw", "top": 55.0, "rings": [[[26.54, -0.56], [27.67, -0.83], [27.51, -25.18], [-0.43, -25.21], [-0.45, -24.1], [-3.08, -24.14], [-4.68, -25.13], [-6.32, -24.2], [-17.66, -24.23], [-17.66, -25.33], [-27.58, -25.16], [-27.72, -0.78], [-26.44, -0.5], [-26.44, 0.3], [26.54, 0.3]]], "rim": true},
    {"name": "Technische verdieping", "top": 57.0, "rings": [[[-21.0, -21.0], [-21.0, -4.0], [23.0, -4.0], [23.0, -21.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 29.0, "rings": [[[-19.0, 7.0], [-19.0, 14.0], [17.0, 14.0], [17.0, 7.0]]], "blind": true},
  ],
  facade: {"bay": 3.45, "pitch": 4.35, "sill": 0.78, "rhythm": 3, "start": 0},
  slug: "onderzoeksgebouw-vu-amsterdam",
  description: "Onderzoeksgebouw VU op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — laboratoriumvleugel, hoogbouw, technische verdieping, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
