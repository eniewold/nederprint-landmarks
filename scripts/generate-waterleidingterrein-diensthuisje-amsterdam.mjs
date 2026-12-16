// Waterleidingterrein, diensthuisje · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Waterleidingterrein, diensthuisje",
  origin: [118846.77, 483147.75],
  degrees: -0.12,
  nap: 0.48,
  geoid: 43.047,
  samples: [[2.97, 3.51], [-3.03, 3.49], [-3.51, -3.01], [2.99, -3.49]],
  ids: ["0363100012216928"],
  references: [],
  parts: [
    {"name": "Diensthuisje", "top": 3.17, "rings": [[[2.44, 3.0], [2.5, -3.0], [-2.5, -3.0], [-2.5, 3.0]]]},
  ],
  facade: {"bay": 3, "pitch": 3, "sill": 0.6, "rhythm": 0, "start": 0},
  slug: "waterleidingterrein-diensthuisje-amsterdam",
  description: "Waterleidingterrein, diensthuisje in Amsterdam. Het model omvat diensthuisje. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
