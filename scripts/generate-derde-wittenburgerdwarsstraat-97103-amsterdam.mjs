// Derde Wittenburgerdwarsstraat 97–103 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180793",
  origin: [123459.39,487371.83],
  groundHeight: 44.099,
  groundSamplePoints: [[-3.46,-3.416],[-1.348,-5.543],[-5.571,-1.288],[-4.205,-4.155]],
  groundNapM: 1.109,
  parts: [
  {
    vertices: [
      [6.71,-1.75,-0.55],
      [1.722,-6.71,-0.55],
      [-6.723,1.8,-0.55],
      [-1.688,6.713,-0.55],
      [6.71,-1.75,14.391],
      [1.722,-6.71,14.366],
      [-1.688,6.713,14.408],
      [-6.723,1.8,14.382],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [0,4,5],
      [3,6,4],
      [4,0,3],
      [5,2,1],
      [2,5,7],
      [2,7,3],
      [6,3,7],
      [5,4,6],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.724,1.79],[1.721,-6.72]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.25,2.42,0.662],[4.15,5.85,0.65],[6.87,8.57,0.65],[9.58,11.27,0.65],[12.28,13.97,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 14.33,
    sill: false,
    ledge: 3.22,
  },
  {
    line: [[1.721,-6.72],[6.71,-1.761]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.7,0.695],[3.89,5.58,0.65],[6.59,8.29,0.65],[9.3,10.99,0.65],[12.0,13.69,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "derde-wittenburgerdwarsstraat-97103-amsterdam",
  name: "Derde Wittenburgerdwarsstraat 97–103 (Amsterdam)",
  description: "Derde Wittenburgerdwarsstraat 97–103 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01026/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002615?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
