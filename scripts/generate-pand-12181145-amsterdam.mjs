// Pand 12181145 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012181145",
  origin: [122690.5,486918.93],
  groundHeight: 43.685,
  groundSamplePoints: [[2.033,-1.165],[2.257,-0.775],[1.809,-1.556],[2.944,-1.687]],
  groundNapM: 0.695,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122686,486914,122695,486924&WIDTH=18&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-1.315,-0.285,9.953],
      [0.415,-1.275,9.953],
      [1.31,0.285,9.953],
      [1.31,0.285,-0.55],
      [0.415,-1.275,-0.55],
      [-1.315,-0.285,-0.55],
      [-0.42,1.28,9.953],
      [-0.42,1.28,-0.55],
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
await building.save("pand-12181145-amsterdam", "Pand 12181145 (Amsterdam)", "Pand 12181145 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
