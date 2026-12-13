// Pand 12255080 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012255080",
  origin: [122483.56,486310.75],
  groundHeight: 44.115,
  groundSamplePoints: [[0.647,-2.153],[1.364,-1.936],[-0.07,-2.369],[0.951,-3.158]],
  groundNapM: 1.125,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [1.6444,-0.4163,2.2695],
      [1.1431,1.304,2.2682],
      [-1.7309,0.4549,2.2649],
      [-1.7309,0.4549,-0.55],
      [1.1431,1.304,-0.55],
      [1.6444,-0.4163,-0.55],
      [-1.2194,-1.286,2.266],
      [-1.2194,-1.286,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12255080-amsterdam", "Pand 12255080 (Amsterdam)", "Pand 12255080 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", []);
