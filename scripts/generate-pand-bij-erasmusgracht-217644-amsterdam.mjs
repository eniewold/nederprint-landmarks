// Pand bij Erasmusgracht (217644) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012217644",
  origin: [118188.44,487685.26],
  groundHeight: 44.263,
  groundSamplePoints: [[1.899,-5.912],[2.845,-5.606],[0.952,-6.218],[2.221,-6.911]],
  groundNapM: 1.273,
  parts: [
  {
    vertices: [
      [-3.263,3.901,-0.55],
      [-3.308,4.037,-0.55],
      [0.423,5.243,-0.55],
      [3.375,-4.007,-0.55],
      [-0.41,-5.229,-0.55],
      [-3.335,3.893,-0.55],
      [3.191,-3.428,-0.55],
      [0.011,5.109,-0.55],
      [-0.41,-5.229,4.308],
      [3.375,-4.007,3.524],
      [0.011,5.109,3.586],
      [-3.308,4.037,4.274],
      [-3.335,3.893,4.288],
      [-3.263,3.901,4.274],
      [0.423,5.243,21.132],
      [0.011,5.109,21.143],
      [3.191,-3.428,3.523],
      [3.191,-3.428,21.159],
    ],
    faces: [
      [6,3,4],
      [4,5,0],
      [0,1,7],
      [7,2,6],
      [6,4,0],
      [0,7,6],
      [9,4,3],
      [4,9,8],
      [1,11,10],
      [10,7,1],
      [12,5,4],
      [4,8,12],
      [11,1,0],
      [0,13,11],
      [5,12,13],
      [13,0,5],
      [10,15,14],
      [2,7,10],
      [10,14,2],
      [17,10,16],
      [10,17,15],
      [2,14,16],
      [16,6,2],
      [17,16,14],
      [6,16,3],
      [9,3,16],
      [14,15,17],
      [12,8,13],
      [10,11,13],
      [9,16,8],
      [13,8,16],
      [10,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.409,-5.239],[3.376,-4.016]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.02,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.66,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-erasmusgracht-217644-amsterdam",
  name: "Pand bij Erasmusgracht (217644)",
  description: "De gevel aan de waterzijde is circa 3,98 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_08_03_55_00040/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
