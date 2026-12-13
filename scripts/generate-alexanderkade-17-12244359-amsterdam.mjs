// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012244359",
  origin: [123248.7,486325.62],
  groundHeight: 43.36,
  groundSamplePoints: [[0.727,-4.922],[-1.149,-4.712],[2.602,-5.131],[0.61,-5.965]],
  groundNapM: 0.37,
  parts: [
  {
    vertices: [
      [-1.441,4.842,-0.55],
      [3.347,2.11,-0.55],
      [5.083,0.105,-0.55],
      [4.625,-4.0,-0.55],
      [-2.878,-3.162,-0.55],
      [-5.737,1.122,-0.55],
      [3.347,2.11,3.276],
      [-1.441,4.842,3.325],
      [-5.737,1.122,3.433],
      [-2.878,-3.162,3.43],
      [4.625,-4.0,3.317],
      [5.083,0.105,3.268],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,6],
      [6,1,0],
      [5,8,7],
      [7,0,5],
      [9,5,4],
      [5,9,8],
      [10,4,3],
      [4,10,9],
      [1,6,11],
      [11,2,1],
      [2,11,3],
      [10,3,11],
      [8,9,7],
      [6,7,9],
      [10,11,6],
      [10,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.878,-3.162],[4.625,-4.0]],
    bays: 2,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.81,2.97,0.74,2,0]],
    depth: 0.41,
    bands: [3.47],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-5.737,1.122],[-2.878,-3.162]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.07,0.74,2,0]],
    depth: 0.41,
    bands: [3.57],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[5.083,0.105],[3.347,2.11]],
    bays: 1,
    margin: 0.4,
    entrance: -1,
    storeys: [[0.81,2.97,0.74,1,0]],
    depth: 0.29,
    bands: [3.47],
    sill: false,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "alexanderkade-17-12244359-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 3 uitgewerkte gevelvlakken.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
