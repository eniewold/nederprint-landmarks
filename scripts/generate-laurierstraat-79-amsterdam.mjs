// Laurierstraat 79 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169953",
  origin: [120465.31,487231.46],
  groundHeight: 44.017,
  groundSamplePoints: [[3.189,-7.736],[1.89,-8.27],[4.488,-7.202],[3.588,-8.707]],
  groundNapM: 1.027,
  parts: [
  {
    vertices: [
      [0.078,-7.569,-0.55],
      [-5.27,5.358,-0.55],
      [-0.056,7.526,-0.55],
      [5.275,-5.432,-0.55],
      [-5.27,5.358,11.365],
      [0.078,-7.569,12.025],
      [5.275,-5.432,12.05],
      [-0.056,7.526,11.39],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [5,0,3],
      [3,6,5],
      [1,4,2],
      [7,2,4],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.057,7.539],[-5.27,5.372]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.14,0.605],[5.22,7.52,0.58],[8.42,10.71,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.35,
    sill: true,
    ledge: 4.66,
  },
  {
    line: [[0.077,-7.555],[5.274,-5.419]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.35,0.603],[5.43,7.93,0.58],[8.83,11.34,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laurierstraat-79-amsterdam",
  name: "Laurierstraat 79 (Amsterdam)",
  description: "Laurierstraat 79 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01522/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004137?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
