// Admiraliteitstraat 43–57 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170535",
  origin: [123477.84,486856.2],
  groundHeight: 45.866,
  groundSamplePoints: [[-5.349,5.384],[-7.859,2.891],[-2.839,7.877],[-6.089,6.129]],
  groundNapM: 2.876,
  parts: [
  {
    vertices: [
      [-9.016,-0.97,-0.55],
      [1.222,8.803,-0.55],
      [9.422,0.546,-0.55],
      [3.581,-5.249,-0.55],
      [3.519,-5.184,-0.55],
      [1.84,-6.867,-0.55],
      [1.905,-6.924,-0.55],
      [-0.614,-9.428,-0.55],
      [-0.614,-9.428,11.108],
      [1.905,-6.924,11.105],
      [3.519,-5.184,11.103],
      [3.581,-5.249,11.103],
      [1.84,-6.867,11.105],
      [9.422,0.546,11.095],
      [1.222,8.803,11.101],
      [-9.016,-0.97,11.114],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [1,4,0],
      [5,7,0],
      [0,4,5],
      [9,7,6],
      [7,9,8],
      [10,4,3],
      [3,11,10],
      [5,12,9],
      [9,6,5],
      [1,14,13],
      [13,2,1],
      [8,0,7],
      [0,8,15],
      [4,10,5],
      [12,5,10],
      [13,3,2],
      [3,13,11],
      [0,15,14],
      [14,1,0],
      [11,13,10],
      [8,9,12],
      [14,15,10],
      [14,10,13],
      [8,12,15],
      [12,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.611,-9.427],[9.426,0.548]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.58,0.646],[3.77,5.31,0.646],[6.32,7.87,0.646],[8.88,10.42,0.646]],
    depth: 0.41,
    arch: 0,
    crown: 11.06,
    sill: false,
    ledge: 3.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiraliteitstraat-4357-amsterdam",
  name: "Admiraliteitstraat 43–57 (Amsterdam)",
  description: "Admiraliteitstraat 43–57 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01355/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001546?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
