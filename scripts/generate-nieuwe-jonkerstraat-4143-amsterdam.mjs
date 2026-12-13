// Nieuwe Jonkerstraat 41–43 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571665",
  origin: [121995.47,487400.12],
  groundHeight: 44.684,
  groundSamplePoints: [[-3.301,-3.674],[-2.426,-4.491],[-4.176,-2.857],[-4.018,-4.441]],
  groundNapM: 1.694,
  parts: [
  {
    vertices: [
      [4.196,0.889,-0.55],
      [-0.631,-4.318,-0.55],
      [-4.131,-1.05,-0.55],
      [0.441,4.37,-0.55],
      [-4.006,-0.902,-0.55],
      [-3.186,0.071,-0.55],
      [4.196,0.889,5.927],
      [0.441,4.37,6.014],
      [-3.186,0.071,6.016],
      [-2.98,-0.438,10.897],
      [-2.98,-0.438,6.008],
      [-3.186,0.071,11.978],
      [-4.131,-1.05,6.016],
      [-0.631,-4.318,5.935],
      [-4.006,-0.902,6.016],
      [-4.006,-0.902,11.952],
    ],
    faces: [
      [0,5,3],
      [5,0,1],
      [1,2,4],
      [5,1,4],
      [3,7,6],
      [6,0,3],
      [7,3,5],
      [5,8,7],
      [8,11,9],
      [9,10,8],
      [13,2,1],
      [2,13,12],
      [0,6,1],
      [13,1,6],
      [14,4,2],
      [2,12,14],
      [9,14,10],
      [14,9,15],
      [8,5,4],
      [8,15,11],
      [14,8,4],
      [15,8,14],
      [7,8,10],
      [13,6,10],
      [14,12,10],
      [7,10,6],
      [13,10,12],
      [15,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.13,-1.053],[-0.63,-4.321]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.68,0.519],[3.87,5.27,0.519]],
    depth: 0.41,
    arch: 0,
    crown: 5.91,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-jonkerstraat-4143-amsterdam",
  name: "Nieuwe Jonkerstraat 41–43 (Amsterdam)",
  description: "Nieuwe Jonkerstraat 41–43 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/15/TMX7316010203-002863/pano_0001_000008/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003909?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
