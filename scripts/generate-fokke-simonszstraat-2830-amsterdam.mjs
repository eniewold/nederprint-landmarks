// Fokke Simonszstraat 28–30 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179745",
  origin: [121315.69,485936.7],
  groundHeight: 43.401,
  groundSamplePoints: [[0.793,6.639],[-0.725,6.882],[2.311,6.395],[0.959,7.675]],
  groundNapM: 0.411,
  parts: [
  {
    vertices: [
      [-2.456,5.806,-0.55],
      [3.615,4.833,-0.55],
      [2.49,-5.701,-0.55],
      [-2.021,-5.108,-0.55],
      [-3.603,-4.929,-0.55],
      [-0.496,-5.308,-0.55],
      [0.721,5.296,-0.55],
      [-2.021,-5.108,10.703],
      [-0.496,-5.308,11.95],
      [-2.456,5.806,9.147],
      [-3.603,-4.929,9.413],
      [3.615,4.833,9.397],
      [0.721,5.296,11.755],
      [2.49,-5.701,9.524],
    ],
    faces: [
      [3,4,0],
      [5,1,2],
      [6,3,0],
      [1,5,6],
      [3,6,5],
      [7,3,5],
      [5,8,7],
      [9,0,4],
      [4,10,9],
      [10,4,3],
      [3,7,10],
      [6,12,11],
      [11,1,6],
      [1,11,2],
      [13,2,11],
      [13,5,2],
      [5,13,8],
      [0,9,6],
      [12,6,9],
      [11,12,8],
      [8,13,11],
      [7,8,12],
      [9,10,7],
      [7,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.615,4.819],[-2.456,5.792]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.57,3.55,0.643],[4.31,6.15,0.58],[7.05,8.88,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.8,
    sill: true,
    ledge: 4.03,
  },
  {
    line: [[-3.603,-4.942],[2.489,-5.714]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.55,0.643],[4.63,6.49,0.58],[7.39,9.25,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "fokke-simonszstraat-2830-amsterdam",
  name: "Fokke Simonszstraat 28–30 (Amsterdam)",
  description: "Fokke Simonszstraat 28–30 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00836/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002892?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
