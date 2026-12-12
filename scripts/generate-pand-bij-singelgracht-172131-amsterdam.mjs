// Pand bij Singelgracht (172131) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172131",
  origin: [120753.5,486119.99],
  groundHeight: 43.063,
  groundSamplePoints: [[-2.655,-3.428],[-3.314,-2.918],[-1.997,-3.937],[-3.956,-3.749]],
  groundNapM: 0.073,
  parts: [
  {
    vertices: [
      [-0.511,-3.383,-0.55],
      [-3.146,-1.346,-0.55],
      [0.507,3.376,-0.55],
      [3.142,1.339,-0.55],
      [1.878,2.316,-0.55],
      [-1.752,-2.424,-0.55],
      [1.878,2.316,5.417],
      [0.507,3.376,3.15],
      [3.142,1.339,3.262],
      [-3.146,-1.346,3.109],
      [-1.752,-2.424,5.415],
      [-0.511,-3.383,3.3],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,0],
      [11,0,8],
      [9,2,1],
      [2,9,7],
      [11,5,0],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.146,-1.341],[-0.512,-3.379]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.32,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.96,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-singelgracht-172131-amsterdam",
  name: "Pand bij Singelgracht (172131)",
  description: "De gevel aan de waterzijde is circa 3,33 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000676/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
