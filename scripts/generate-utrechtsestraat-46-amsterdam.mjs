// Utrechtsestraat 46 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178975",
  origin: [121683.6,486357.38],
  groundHeight: 44.544,
  groundSamplePoints: [[4.014,0.984],[4.317,-0.208],[3.711,2.176],[5.032,1.243]],
  groundNapM: 1.554,
  parts: [
  {
    vertices: [
      [3.313,-1.732,-0.55],
      [-2.075,-3.089,-0.55],
      [-3.29,1.802,-0.55],
      [2.102,3.036,-0.55],
      [-2.075,-3.089,13.088],
      [3.313,-1.732,13.009],
      [2.102,3.036,12.778],
      [-3.29,1.802,12.852],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.312,-1.733],[2.1,3.036]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.46,0.535],[4.54,6.48,0.535],[7.38,9.32,0.535],[10.22,12.15,0.535]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.79,
    sill: true,
    ledge: 3.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsestraat-46-amsterdam",
  name: "Utrechtsestraat 46 (Amsterdam)",
  description: "Utrechtsestraat 46 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01007/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005179?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
