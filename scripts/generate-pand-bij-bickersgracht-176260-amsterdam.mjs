// Pand bij Bickersgracht (176260) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176260",
  origin: [121059.61,488786.51],
  groundHeight: 42.904,
  groundSamplePoints: [[-4.062,0.363],[-4.199,-1.247],[-3.924,1.973],[-5.108,0.452]],
  groundNapM: -0.086,
  parts: [
  {
    vertices: [
      [3.026,2.96,-0.55],
      [2.421,-3.478,-0.55],
      [-2.992,-2.969,-0.55],
      [-2.442,3.471,-0.55],
      [3.026,2.96,4.914],
      [-2.442,3.471,4.565],
      [-2.992,-2.969,4.612],
      [2.421,-3.478,4.957],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [5,3,2],
      [2,6,5],
      [6,2,1],
      [1,7,6],
      [0,4,1],
      [7,1,4],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.442,3.468],[-2.991,-2.972]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.93,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: 4.57,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-bickersgracht-176260-amsterdam",
  name: "Pand bij Bickersgracht (176260)",
  description: "De gevel aan de waterzijde is circa 6,46 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000194/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
