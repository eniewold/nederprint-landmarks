// Bethaniëndwarsstraat 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178529",
  origin: [121670.94,487169.05],
  groundHeight: 44.129,
  groundSamplePoints: [[3.314,-1.638],[2.85,-2.525],[3.779,-0.752],[4.245,-2.125]],
  groundNapM: 1.139,
  parts: [
  {
    vertices: [
      [-1.244,2.798,-0.55],
      [3.048,0.76,-0.55],
      [1.19,-2.785,-0.55],
      [-3.011,-0.792,-0.55],
      [3.048,0.76,11.907],
      [-1.244,2.798,12.372],
      [1.19,-2.785,11.979],
      [-3.011,-0.792,12.434],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.19,-2.785],[3.047,0.761]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.33,0.72],[5.41,7.9,0.58],[8.8,11.29,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.93,
    sill: true,
    ledge: 4.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "bethaniendwarsstraat-20-amsterdam",
  name: "Bethaniëndwarsstraat 20 (Amsterdam)",
  description: "Bethaniëndwarsstraat 20 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002918?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
