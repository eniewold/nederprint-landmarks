// Sint Nicolaasstraat 78–90 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100093076",
  origin: [121290.09,487558.77],
  groundHeight: 43.784,
  groundSamplePoints: [[1.238,-5.093],[0.088,-5.373],[2.388,-4.813],[1.487,-6.113]],
  groundNapM: 0.794,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-0.6154,3.8399,13.7236],
      [-1.4288,-4.3317,9.982],
      [0.8961,-3.7189,13.6607],
      [0.8961,-3.7189,-0.55],
      [-1.4288,-4.3317,-0.55],
      [-0.6154,3.8399,-0.55],
      [3.0428,-3.1591,10.2173],
      [3.0428,-3.1591,-0.55],
      [-3.2497,3.1995,9.5755],
      [-3.2497,3.1995,-0.55],
      [3.1747,-3.2068,10.0356],
      [1.3514,4.3142,10.5759],
      [1.3514,4.3142,-0.55],
      [3.1747,-3.2068,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,1,0],
      [5,4,9],
      [10,11,0],
      [5,12,13],
      [6,10,0],
      [5,13,7],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [5,9,0],
      [0,9,8],
      [9,4,8],
      [8,4,1],
      [13,12,10],
      [10,12,11],
      [12,5,11],
      [11,5,0],
      [7,13,6],
      [6,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.381,-4.341],[3.219,-3.221]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.38,0.512],[4.57,6.86,0.512],[7.87,10.15,0.512]],
    depth: 0.41,
    arch: 0,
    crown: 10.79,
    sill: false,
    ledge: 3.9,
    top: {"center":2.37,"width":3.65,"peak":13.64,"eave":10.64,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-nicolaasstraat-7890-amsterdam",
  name: "Sint Nicolaasstraat 78–90 (Amsterdam)",
  description: "Sint Nicolaasstraat 78–90 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005017?volgnummer=2"],
});
