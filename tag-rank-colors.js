/**
 * Standalone parity adapter for ViewTube's getTagRankColor().
 * Source: ViewtubeConor/Viewtube/src/components/metadata/TagRankTag.tsx
 * ViewTube remains authoritative and should pass its resolved rankColor at integration time.
 */
(() => {
"use strict";
const getTagRankColor=(rank)=>{
 if(!Number.isInteger(rank)||rank<1||rank>100)return null;
 if(rank<=10)return "#36E0F6";
 if(rank<=20)return "#3FEE56";
 if(rank<=30)return "#FFDA47";
 if(rank<=40)return "#FFA85C";
 return "#FA618A";
};
globalThis.StudioTagRankColors=Object.freeze({getTagRankColor});
})();
