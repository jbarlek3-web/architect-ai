import{p as e}from"./data-BAkgYs5_.js";import{i as t,s as n}from"./react-vendor-Cn4oaFs-.js";import{Dt as r,Et as i,Y as a,_ as o,a as s,i as c,kt as l,lt as u,o as d,r as f,yt as p}from"./OrbitControls-Dyr7BoFs.js";import{c as m,d as h,f as g,l as _,o as v,u as y}from"./HavenBuildings-BLt1u811.js";function b(e,t,n,o){var s;return s=class extends p{constructor(a){super({vertexShader:t,fragmentShader:n,...a});for(let t in e)this.uniforms[t]=new i(e[t]),Object.defineProperty(this,t,{get(){return this.uniforms[t].value},set(e){this.uniforms[t].value=e}});this.uniforms=r.clone(this.uniforms),o?.(this)}},s.key=a.generateUUID(),s}var x=parseInt(`185`.replace(/\D+/g,``)),S=e(n()),C=b({cellSize:.5,sectionSize:1,fadeDistance:100,fadeStrength:1,fadeFrom:1,cellThickness:.5,sectionThickness:1,cellColor:new o,sectionColor:new o,infiniteGrid:!1,followCamera:!1,worldCamProjPosition:new l,worldPlanePosition:new l},`
    varying vec3 localPosition;
    varying vec4 worldPosition;

    uniform vec3 worldCamProjPosition;
    uniform vec3 worldPlanePosition;
    uniform float fadeDistance;
    uniform bool infiniteGrid;
    uniform bool followCamera;

    void main() {
      localPosition = position.xzy;
      if (infiniteGrid) localPosition *= 1.0 + fadeDistance;
      
      worldPosition = modelMatrix * vec4(localPosition, 1.0);
      if (followCamera) {
        worldPosition.xyz += (worldCamProjPosition - worldPlanePosition);
        localPosition = (inverse(modelMatrix) * worldPosition).xyz;
      }

      gl_Position = projectionMatrix * viewMatrix * worldPosition;
    }
  `,`
    varying vec3 localPosition;
    varying vec4 worldPosition;

    uniform vec3 worldCamProjPosition;
    uniform float cellSize;
    uniform float sectionSize;
    uniform vec3 cellColor;
    uniform vec3 sectionColor;
    uniform float fadeDistance;
    uniform float fadeStrength;
    uniform float fadeFrom;
    uniform float cellThickness;
    uniform float sectionThickness;

    float getGrid(float size, float thickness) {
      vec2 r = localPosition.xz / size;
      vec2 grid = abs(fract(r - 0.5) - 0.5) / fwidth(r);
      float line = min(grid.x, grid.y) + 1.0 - thickness;
      return 1.0 - min(line, 1.0);
    }

    void main() {
      float g1 = getGrid(cellSize, cellThickness);
      float g2 = getGrid(sectionSize, sectionThickness);

      vec3 from = worldCamProjPosition*vec3(fadeFrom);
      float dist = distance(from, worldPosition.xyz);
      float d = 1.0 - min(dist / fadeDistance, 1.0);
      vec3 color = mix(cellColor, sectionColor, min(1.0, sectionThickness * g2));

      gl_FragColor = vec4(color, (g1 + g2) * pow(d, fadeStrength));
      gl_FragColor.a = mix(0.75 * gl_FragColor.a, gl_FragColor.a, g2);
      if (gl_FragColor.a <= 0.0) discard;

      #include <tonemapping_fragment>
      #include <${x>=154?`colorspace_fragment`:`encodings_fragment`}>
    }
  `),w=S.forwardRef(({args:e,cellColor:t=`#000000`,sectionColor:n=`#2080ff`,cellSize:r=.5,sectionSize:i=1,followCamera:a=!1,infiniteGrid:o=!1,fadeDistance:c=100,fadeStrength:p=1,fadeFrom:m=1,cellThickness:h=.5,sectionThickness:g=1,side:_=1,...v},y)=>{s({GridMaterial:C});let b=S.useRef(null);S.useImperativeHandle(y,()=>b.current,[]);let x=new u,w=new l(0,1,0),T=new l(0,0,0);d(e=>{x.setFromNormalAndCoplanarPoint(w,T).applyMatrix4(b.current.matrixWorld);let t=b.current.material,n=t.uniforms.worldCamProjPosition,r=t.uniforms.worldPlanePosition;x.projectPoint(e.camera.position,n.value),r.value.set(0,0,0).applyMatrix4(b.current.matrixWorld)});let E={cellSize:r,sectionSize:i,cellColor:t,sectionColor:n,cellThickness:h,sectionThickness:g},D={fadeDistance:c,fadeStrength:p,fadeFrom:m,infiniteGrid:o,followCamera:a};return S.createElement(`mesh`,f({ref:b,frustumCulled:!1},v),S.createElement(`gridMaterial`,f({transparent:!0,"extensions-derivatives":!0,side:_},E,D)),S.createElement(`planeGeometry`,{args:e}))}),T=t();function E(e){let t=Math.min(e.tweaks.units,e.acres>10?48:e.acres>1?28:8),n=Math.max(2,Math.round(Math.sqrt(t*1.15))),r=e.scheme.product===`SFR`?3.1:2.05,i=e.scheme.product===`SFR`?2.2:e.scheme.product===`MF`?3.6:1.7,a=e.scheme.product===`SFR`?2.6:2,o=e.scheme.stories*1.35,s=[];for(let e=0;e<t;e+=1){let c=e%n,l=Math.floor(e/n);s.push({x:(c-n/2)*r,z:(l-t/n/2)*(r+.4),h:o,w:i,d:a})}return s}function D(e){return e===`a`?`#c8e6cf`:e===`b`?`#c5ceea`:`#c9c4bc`}function O({pack:e}){let t=(0,S.useMemo)(()=>E(e),[e]),n=D(e.scheme.id),r=e.slope.avgPct/100*.9,i=h(`grass`,[8,8]),a=h(`brick`,[1,1]),o=h(`concrete`,[1,1]),s=h(`roof`,[1,1]),c=e.scheme.product===`MF`?o:a;return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`color`,{attach:`background`,args:[`#0c0f10`]}),(0,T.jsx)(m,{}),(0,T.jsx)(`ambientLight`,{intensity:.5}),(0,T.jsx)(`directionalLight`,{position:[12,18,8],intensity:1.45,castShadow:!0,children:(0,T.jsx)(`orthographicCamera`,{attach:`shadow-camera`,args:[-20,20,20,-20,1,60]})}),(0,T.jsx)(`hemisphereLight`,{args:[`#b7c4ff`,`#191c1d`,.28]}),(0,T.jsxs)(`group`,{rotation:[-r,0,0],children:[(0,T.jsxs)(`mesh`,{rotation:[-Math.PI/2,0,0],position:[0,-.02,0],receiveShadow:!0,children:[(0,T.jsx)(`planeGeometry`,{args:[80,80]}),(0,T.jsx)(_,{maps:i,color:`#c5d4b0`})]}),t.map((e,t)=>(0,T.jsxs)(`group`,{position:[e.x,0,e.z],children:[(0,T.jsx)(y,{args:[e.w,e.h,e.d],maps:c,position:[0,e.h/2,0],color:n,texel:1}),(0,T.jsx)(y,{args:[e.w+.12,.12,e.d+.12],maps:s,position:[0,e.h+.06,0],texel:1.4,castShadow:!1})]},t)),(0,T.jsx)(S.Suspense,{fallback:null,children:(0,T.jsx)(v,{product:e.scheme.product})})]}),(0,T.jsx)(w,{infiniteGrid:!0,fadeDistance:48,sectionColor:`#323536`,cellColor:`#282a2b`,cellSize:1,sectionSize:6,position:[0,0,0]})]})}function k({pack:e}){return(0,T.jsxs)(c,{camera:{position:[14,11,16],fov:40},dpr:[1,1.75],shadows:!0,gl:{antialias:!0,alpha:!0},children:[(0,T.jsx)(S.Suspense,{fallback:null,children:(0,T.jsx)(O,{pack:e})}),(0,T.jsx)(g,{enablePan:!1,minDistance:8,maxDistance:42,maxPolarAngle:Math.PI/2.15})]})}export{k as Massing};