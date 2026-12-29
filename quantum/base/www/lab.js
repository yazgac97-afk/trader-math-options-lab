/* Quantum Lab. Contains three.js, MIT licence, copyright three.js authors */
(()=>{var vy=Object.defineProperty;var by=(s,e)=>{for(var t in e)vy(s,t,{get:e[t],enumerable:!0})};var Le={};by(Le,{ACESFilmicToneMapping:()=>Su,AddEquation:()=>vs,AddOperation:()=>Lf,AdditiveAnimationBlendMode:()=>Pu,AdditiveBlending:()=>Sa,AgXToneMapping:()=>Tu,AlphaFormat:()=>Lu,AlwaysCompare:()=>Fu,AlwaysDepth:()=>ho,AlwaysStencilFunc:()=>Bf,AmbientLight:()=>ll,AnimationAction:()=>yl,AnimationClip:()=>gs,AnimationLoader:()=>Lh,AnimationMixer:()=>Xh,AnimationObjectGroup:()=>Wh,AnimationUtils:()=>kh,ArcCurve:()=>Lo,ArrayCamera:()=>fl,ArrowHelper:()=>hu,AttachedBindMode:()=>dh,Audio:()=>ml,AudioAnalyser:()=>Vh,AudioContext:()=>_a,AudioListener:()=>Gh,AudioLoader:()=>Bh,AxesHelper:()=>uu,BackSide:()=>gn,BasicDepthPacking:()=>Ff,BasicShadowMap:()=>og,BatchedMesh:()=>To,BezierInterpolant:()=>sl,Bone:()=>jr,BooleanKeyframeTrack:()=>Si,Box2:()=>_l,Box3:()=>Dt,Box3Helper:()=>lu,BoxGeometry:()=>bi,BoxHelper:()=>ou,BufferAttribute:()=>yt,BufferGeometry:()=>je,BufferGeometryLoader:()=>dl,ByteType:()=>Ru,Cache:()=>ai,Camera:()=>rr,CameraHelper:()=>au,CanvasTexture:()=>Js,CapsuleGeometry:()=>Ro,CatmullRomCurve3:()=>Do,CineonToneMapping:()=>Mu,CircleGeometry:()=>Co,ClampToEdgeWrapping:()=>Mn,Clock:()=>Jh,Color:()=>Re,ColorKeyframeTrack:()=>fa,ColorManagement:()=>ut,Compatibility:()=>Kg,CompressedArrayTexture:()=>Ah,CompressedCubeTexture:()=>Rh,CompressedTexture:()=>Ks,CompressedTextureLoader:()=>Dh,ConeGeometry:()=>ds,ConstantAlphaFactor:()=>Cf,ConstantColorFactor:()=>Af,Controls:()=>ba,CubeCamera:()=>lr,CubeDepthTexture:()=>ea,CubeReflectionMapping:()=>Kn,CubeRefractionMapping:()=>Ei,CubeTexture:()=>us,CubeTextureLoader:()=>Ph,CubicBezierCurve:()=>na,CubicBezierCurve3:()=>Po,CubicInterpolant:()=>nl,CullFaceBack:()=>mu,CullFaceFront:()=>uf,CullFaceFrontBack:()=>ag,CullFaceNone:()=>hf,Curve:()=>In,CurvePath:()=>Uo,CustomBlending:()=>ff,CustomToneMapping:()=>wu,CylinderGeometry:()=>Vi,Cylindrical:()=>$h,Data3DTexture:()=>Hs,DataArrayTexture:()=>Gs,DataTexture:()=>Sn,DataTextureLoader:()=>Nh,DataUtils:()=>fu,DecrementStencilOp:()=>Eg,DecrementWrapStencilOp:()=>Rg,DefaultLoadingManager:()=>$f,DepthFormat:()=>oi,DepthStencilFormat:()=>ui,DepthTexture:()=>vi,DetachedBindMode:()=>Df,DirectionalLight:()=>_s,DirectionalLightHelper:()=>ru,DiscreteInterpolant:()=>il,DodecahedronGeometry:()=>Io,DoubleSide:()=>zn,DstAlphaFactor:()=>Mf,DstColorFactor:()=>wf,DynamicCopyUsage:()=>Vg,DynamicDrawUsage:()=>Fg,DynamicReadUsage:()=>zg,EdgesGeometry:()=>ko,EllipseCurve:()=>$s,EqualCompare:()=>Hf,EqualDepth:()=>fo,EqualStencilFunc:()=>Lg,EquirectangularReflectionMapping:()=>hr,EquirectangularRefractionMapping:()=>ur,Euler:()=>qn,EventDispatcher:()=>Cn,ExternalTexture:()=>ta,ExtrudeGeometry:()=>zo,FileLoader:()=>Zn,Float16BufferAttribute:()=>Mh,Float32BufferAttribute:()=>Ce,FloatType:()=>sn,Fog:()=>vo,FogExp2:()=>xo,FramebufferTexture:()=>Eh,FrontSide:()=>hi,Frustum:()=>xi,FrustumArray:()=>Qr,GLBufferAttribute:()=>Kh,GLSL1:()=>Xg,GLSL3:()=>Ou,GreaterCompare:()=>Vf,GreaterDepth:()=>mo,GreaterEqualCompare:()=>Uu,GreaterEqualDepth:()=>po,GreaterEqualStencilFunc:()=>Ug,GreaterStencilFunc:()=>Pg,GridHelper:()=>iu,Group:()=>Fn,HTMLTexture:()=>Ch,HalfFloatType:()=>Jn,HemisphereLight:()=>ir,HemisphereLightHelper:()=>nu,IcosahedronGeometry:()=>Go,ImageBitmapLoader:()=>Oh,ImageLoader:()=>ys,ImageUtils:()=>_o,IncrementStencilOp:()=>Tg,IncrementWrapStencilOp:()=>Ag,InstancedBufferAttribute:()=>Hi,InstancedBufferGeometry:()=>or,InstancedInterleavedBuffer:()=>Ti,InstancedMesh:()=>wo,Int16BufferAttribute:()=>vh,Int32BufferAttribute:()=>bh,Int8BufferAttribute:()=>yh,IntType:()=>bl,InterleavedBuffer:()=>qs,InterleavedBufferAttribute:()=>mn,Interpolant:()=>qi,InterpolateBezier:()=>fh,InterpolateDiscrete:()=>Vr,InterpolateLinear:()=>yo,InterpolateSmooth:()=>so,InterpolationSamplingMode:()=>Zg,InterpolationSamplingType:()=>Yg,InvertStencilOp:()=>Cg,KeepStencilOp:()=>ro,KeyframeTrack:()=>Tn,LOD:()=>bo,LatheGeometry:()=>Ho,Layers:()=>Vs,LessCompare:()=>Gf,LessDepth:()=>uo,LessEqualCompare:()=>Nu,LessEqualDepth:()=>Bs,LessEqualStencilFunc:()=>Dg,LessStencilFunc:()=>kg,Light:()=>ci,LightProbe:()=>hl,LightShadow:()=>sr,Line:()=>On,Line3:()=>va,LineBasicMaterial:()=>Kt,LineCurve:()=>ia,LineCurve3:()=>No,LineDashedMaterial:()=>tl,LineLoop:()=>Eo,LineSegments:()=>Bn,LinearFilter:()=>Lt,LinearInterpolant:()=>da,LinearMipMapLinearFilter:()=>dg,LinearMipMapNearestFilter:()=>ug,LinearMipmapLinearFilter:()=>Ai,LinearMipmapNearestFilter:()=>Au,LinearSRGBColorSpace:()=>Xr,LinearToneMapping:()=>vu,LinearTransfer:()=>qr,Loader:()=>rn,LoaderUtils:()=>ya,LoadingManager:()=>ma,LoopOnce:()=>Pf,LoopPingPong:()=>Uf,LoopRepeat:()=>Nf,MOUSE:()=>Zi,Material:()=>Zt,MaterialBlending:()=>lg,MaterialLoader:()=>ul,MathUtils:()=>Da,Matrix2:()=>jh,Matrix3:()=>$e,Matrix4:()=>Ze,MaxEquation:()=>yf,Mesh:()=>Tt,MeshBasicMaterial:()=>Yn,MeshDepthMaterial:()=>ha,MeshDistanceMaterial:()=>ua,MeshLambertMaterial:()=>Qo,MeshMatcapMaterial:()=>el,MeshNormalMaterial:()=>jo,MeshPhongMaterial:()=>Jo,MeshPhysicalMaterial:()=>Ko,MeshStandardMaterial:()=>ms,MeshToonMaterial:()=>$o,MinEquation:()=>gf,MirroredRepeatWrapping:()=>Hr,MixOperation:()=>kf,MultiplyBlending:()=>yu,MultiplyOperation:()=>wa,NearestFilter:()=>At,NearestMipMapLinearFilter:()=>hg,NearestMipMapNearestFilter:()=>cg,NearestMipmapLinearFilter:()=>vl,NearestMipmapNearestFilter:()=>Ta,NeutralToneMapping:()=>Eu,NeverCompare:()=>zf,NeverDepth:()=>co,NeverStencilFunc:()=>Ig,NoBlending:()=>xs,NoColorSpace:()=>Ci,NoNormalPacking:()=>vg,NoToneMapping:()=>Gn,NormalAnimationBlendMode:()=>ic,NormalBlending:()=>Ji,NormalGAPacking:()=>Mg,NormalRGPacking:()=>bg,NotEqualCompare:()=>Wf,NotEqualDepth:()=>go,NotEqualStencilFunc:()=>Ng,NumberKeyframeTrack:()=>tr,Object3D:()=>Mt,ObjectLoader:()=>Fh,ObjectSpaceNormalMap:()=>Of,OctahedronGeometry:()=>la,OneFactor:()=>xf,OneMinusConstantAlphaFactor:()=>If,OneMinusConstantColorFactor:()=>Rf,OneMinusDstAlphaFactor:()=>Sf,OneMinusDstColorFactor:()=>Tf,OneMinusSrcAlphaFactor:()=>xu,OneMinusSrcColorFactor:()=>bf,OrthographicCamera:()=>ar,PCFShadowMap:()=>Ma,PCFSoftShadowMap:()=>df,PMREMGenerator:()=>lc,Path:()=>fs,PerspectiveCamera:()=>Vt,Plane:()=>tn,PlaneGeometry:()=>Mi,PlaneHelper:()=>cu,PointLight:()=>ol,PointLightHelper:()=>tu,Points:()=>Zs,PointsMaterial:()=>hs,PolarGridHelper:()=>su,PolyhedronGeometry:()=>Wi,PositionalAudio:()=>Hh,PropertyBinding:()=>bt,PropertyMixer:()=>gl,QuadraticBezierCurve:()=>sa,QuadraticBezierCurve3:()=>ra,Quaternion:()=>Wt,QuaternionKeyframeTrack:()=>nr,QuaternionLinearInterpolant:()=>rl,R11_EAC_Format:()=>Pl,RED_GREEN_RGTC2_Format:()=>La,RED_RGTC1_Format:()=>ec,REVISION:()=>cf,RG11_EAC_Format:()=>ka,RGBADepthPacking:()=>yg,RGBAFormat:()=>wn,RGBAIntegerFormat:()=>El,RGBA_ASTC_10x10_Format:()=>Zl,RGBA_ASTC_10x5_Format:()=>Xl,RGBA_ASTC_10x6_Format:()=>ql,RGBA_ASTC_10x8_Format:()=>Yl,RGBA_ASTC_12x10_Format:()=>Kl,RGBA_ASTC_12x12_Format:()=>Jl,RGBA_ASTC_4x4_Format:()=>Fl,RGBA_ASTC_5x4_Format:()=>Ol,RGBA_ASTC_5x5_Format:()=>Bl,RGBA_ASTC_6x5_Format:()=>zl,RGBA_ASTC_6x6_Format:()=>Gl,RGBA_ASTC_8x5_Format:()=>Hl,RGBA_ASTC_8x6_Format:()=>Vl,RGBA_ASTC_8x8_Format:()=>Wl,RGBA_BPTC_Format:()=>$l,RGBA_ETC2_EAC_Format:()=>Dl,RGBA_PVRTC_2BPPV1_Format:()=>Il,RGBA_PVRTC_4BPPV1_Format:()=>Cl,RGBA_S3TC_DXT1_Format:()=>Ra,RGBA_S3TC_DXT3_Format:()=>Ca,RGBA_S3TC_DXT5_Format:()=>Ia,RGBDepthPacking:()=>_g,RGBFormat:()=>Du,RGBIntegerFormat:()=>fg,RGB_BPTC_SIGNED_Format:()=>jl,RGB_BPTC_UNSIGNED_Format:()=>Ql,RGB_ETC1_Format:()=>kl,RGB_ETC2_Format:()=>Ll,RGB_PVRTC_2BPPV1_Format:()=>Rl,RGB_PVRTC_4BPPV1_Format:()=>Al,RGB_S3TC_DXT1_Format:()=>Aa,RGDepthPacking:()=>xg,RGFormat:()=>$i,RGIntegerFormat:()=>Tl,RawShaderMaterial:()=>ca,Ray:()=>li,Raycaster:()=>xa,RectAreaLight:()=>cl,RedFormat:()=>wl,RedIntegerFormat:()=>Ea,ReinhardToneMapping:()=>bu,RenderObjectRefreshType:()=>Jg,RenderTarget:()=>Kr,RenderTarget3D:()=>qh,RepeatWrapping:()=>Gr,ReplaceStencilOp:()=>wg,ReverseSubtractEquation:()=>mf,RingGeometry:()=>Vo,SIGNED_R11_EAC_Format:()=>Nl,SIGNED_RED_GREEN_RGTC2_Format:()=>nc,SIGNED_RED_RGTC1_Format:()=>tc,SIGNED_RG11_EAC_Format:()=>Ul,SRGBColorSpace:()=>bn,SRGBTransfer:()=>xt,Scene:()=>Xs,ShaderChunk:()=>st,ShaderLib:()=>_n,ShaderMaterial:()=>kn,ShadowMaterial:()=>Zo,Shape:()=>ps,ShapeGeometry:()=>Wo,ShapePath:()=>du,ShapeUtils:()=>Xn,ShortType:()=>Cu,Skeleton:()=>So,SkeletonHelper:()=>eu,SkinnedMesh:()=>Mo,Source:()=>ph,Sphere:()=>Pt,SphereGeometry:()=>Xi,Spherical:()=>Yi,SphericalHarmonics3:()=>ga,SplineCurve:()=>aa,SpotLight:()=>al,SpotLightHelper:()=>Qh,Sprite:()=>Ys,SpriteMaterial:()=>cs,SrcAlphaFactor:()=>_u,SrcAlphaSaturateFactor:()=>Ef,SrcColorFactor:()=>vf,StaticCopyUsage:()=>Hg,StaticDrawUsage:()=>sc,StaticReadUsage:()=>Bg,StereoCamera:()=>zh,StreamCopyUsage:()=>Wg,StreamDrawUsage:()=>Og,StreamReadUsage:()=>Gg,StringKeyframeTrack:()=>wi,SubtractEquation:()=>pf,SubtractiveBlending:()=>gu,TOUCH:()=>Ki,TangentSpaceNormalMap:()=>Ri,TetrahedronGeometry:()=>Xo,Texture:()=>zt,TextureLoader:()=>Uh,TextureSource:()=>Un,TextureUtils:()=>pu,Timer:()=>pl,TimestampQuery:()=>qg,TorusGeometry:()=>Qs,TorusKnotGeometry:()=>qo,Triangle:()=>ls,TriangleFanDrawMode:()=>gg,TriangleStripDrawMode:()=>mg,TrianglesDrawMode:()=>pg,TubeGeometry:()=>Yo,UVMapping:()=>xl,Uint16BufferAttribute:()=>Jr,Uint32BufferAttribute:()=>$r,Uint8BufferAttribute:()=>_h,Uint8ClampedBufferAttribute:()=>xh,Uniform:()=>Yh,UniformsGroup:()=>Zh,UniformsLib:()=>ve,UniformsUtils:()=>Pa,UnsignedByteType:()=>En,UnsignedInt101111Type:()=>ku,UnsignedInt248Type:()=>bs,UnsignedInt5999Type:()=>Iu,UnsignedIntType:()=>Hn,UnsignedShort4444Type:()=>Ml,UnsignedShort5551Type:()=>Sl,UnsignedShortType:()=>dr,VSMShadowMap:()=>cr,Vector2:()=>ee,Vector3:()=>k,Vector4:()=>lt,VectorKeyframeTrack:()=>pa,VideoFrameTexture:()=>Th,VideoTexture:()=>Ao,WebGL3DRenderTarget:()=>gh,WebGLArrayRenderTarget:()=>mh,WebGLCoordinateSystem:()=>Rn,WebGLCubeRenderTarget:()=>Ua,WebGLRenderTarget:()=>pn,WebGLRenderer:()=>cc,WebGLUtils:()=>X0,WebGPUCoordinateSystem:()=>as,WebXRController:()=>Ws,WireframeGeometry:()=>er,WrapAroundEnding:()=>Wr,ZeroCurvatureEnding:()=>ss,ZeroFactor:()=>_f,ZeroSlopeEnding:()=>rs,ZeroStencilOp:()=>Sg,createCanvasElement:()=>Xf,error:()=>Ue,getConsoleFunction:()=>e0,log:()=>Zr,setConsoleFunction:()=>Qg,warn:()=>Se,warnOnce:()=>nn});var cf="188",Zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hf=0,mu=1,uf=2,ag=3,og=0,Ma=1,df=2,cr=3,hi=0,gn=1,zn=2,xs=0,Ji=1,Sa=2,gu=3,yu=4,ff=5,lg=6,vs=100,pf=101,mf=102,gf=103,yf=104,_f=200,xf=201,vf=202,bf=203,_u=204,xu=205,Mf=206,Sf=207,wf=208,Tf=209,Ef=210,Af=211,Rf=212,Cf=213,If=214,co=0,ho=1,uo=2,Bs=3,fo=4,po=5,mo=6,go=7,wa=0,kf=1,Lf=2,Gn=0,vu=1,bu=2,Mu=3,Su=4,wu=5,Tu=6,Eu=7,dh="attached",Df="detached",xl=300,Kn=301,Ei=302,hr=303,ur=304,Gr=1e3,Mn=1001,Hr=1002,At=1003,Ta=1004,cg=1004,vl=1005,hg=1005,Lt=1006,Au=1007,ug=1007,Ai=1008,dg=1008,En=1009,Ru=1010,Cu=1011,dr=1012,bl=1013,Hn=1014,sn=1015,Jn=1016,Ml=1017,Sl=1018,bs=1020,Iu=35902,ku=35899,Lu=1021,Du=1022,wn=1023,oi=1026,ui=1027,wl=1028,Ea=1029,$i=1030,Tl=1031,fg=1032,El=1033,Aa=33776,Ra=33777,Ca=33778,Ia=33779,Al=35840,Rl=35841,Cl=35842,Il=35843,kl=36196,Ll=37492,Dl=37496,Pl=37488,Nl=37489,ka=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,zl=37811,Gl=37812,Hl=37813,Vl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,Zl=37819,Kl=37820,Jl=37821,$l=36492,jl=36494,Ql=36495,ec=36283,tc=36284,La=36285,nc=36286,Pf=2200,Nf=2201,Uf=2202,Vr=2300,yo=2301,so=2302,fh=2303,ss=2400,rs=2401,Wr=2402,ic=2500,Pu=2501,pg=0,mg=1,gg=2,Ff=3200,yg=3201,_g=3202,xg=3203,Ri=0,Of=1,Ci="",bn="srgb",Xr="srgb-linear",qr="linear",xt="srgb",vg="",bg="rg",Mg="ga",Sg=0,ro=7680,wg=7681,Tg=7682,Eg=7683,Ag=34055,Rg=34056,Cg=5386,Ig=512,kg=513,Lg=514,Dg=515,Pg=516,Ng=517,Ug=518,Bf=519,zf=512,Gf=513,Hf=514,Nu=515,Vf=516,Wf=517,Uu=518,Fu=519,sc=35044,Fg=35048,Og=35040,Bg=35045,zg=35049,Gg=35041,Hg=35046,Vg=35050,Wg=35042,Xg="100",Ou="300 es",Rn=2e3,as=2001,qg={COMPUTE:"compute",RENDER:"render"},Yg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Zg={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Kg={TEXTURE_COMPARE:"depthTextureCompare"},Jg={NONE:0,SHARED:1,FULL:2};function My(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Gp(s,e){let t=s.length;for(s.push(e);t>0;){let n=t-1>>1;if(s[n]<=e)break;s[t]=s[n],t=n}s[t]=e}function Hp(s){let e=s[0],t=s.pop(),n=s.length;if(n===0)return e;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=t));)s[i]=s[r],i=r;return s[i]=t,e}var $g={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($g.Float16Array=Float16Array);function Or(s,e){return new $g[s](e)}function jg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xf(){let s=Yr("canvas");return s.style.display="block",s}var Vp={},os=null;function Qg(s){os=s}function e0(){return os}function Zr(...s){let e="THREE."+s.shift();os?os("log",e,...s):console.log(e,...s)}function t0(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Se(...s){s=t0(s);let e="THREE."+s.shift();if(os)os("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ue(...s){s=t0(s);let e="THREE."+s.shift();if(os)os("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function nn(...s){let e=s.join(" ");e in Vp||(Vp[e]=!0,Se(...s))}function n0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var i0={[co]:co,[uo]:mo,[fo]:fo,[Bs]:po,[ho]:ho,[mo]:uo,[go]:go,[po]:Bs},Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wp=1234567,Os=Math.PI/180,zs=180/Math.PI;function $n(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[s&255]+un[s>>8&255]+un[s>>16&255]+un[s>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function qe(s,e,t){return Math.max(e,Math.min(t,s))}function qf(s,e){return(s%e+e)%e}function Sy(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function wy(s,e,t){return s!==e?(t-s)/(e-s):0}function ao(s,e,t){return(1-t)*s+t*e}function Ty(s,e,t,n){return ao(s,e,1-Math.exp(-t*n))}function Ey(s,e=1){return e-Math.abs(qf(s,e*2)-e)}function Ay(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ry(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Cy(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Iy(s,e){return s+Math.random()*(e-s)}function ky(s){return s*(.5-Math.random())}function Ly(s){s!==void 0&&(Wp=s);let e=Wp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dy(s){return s*Os}function Py(s){return s*zs}function Ny(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Uy(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function rc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Fy(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),h=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*d,l*h,l*u,o*c);break;case"YZY":s.set(l*u,o*d,l*h,o*c);break;case"ZXZ":s.set(l*h,l*u,o*d,o*c);break;case"XZX":s.set(o*d,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*d,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*d,o*c);break;default:Se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Bu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Bu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Zf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Bu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Da={DEG2RAD:Os,RAD2DEG:zs,generateUUID:$n,clamp:qe,euclideanModulo:qf,mapLinear:Sy,inverseLerp:wy,lerp:ao,damp:Ty,pingpong:Ey,smoothstep:Ay,smootherstep:Ry,randInt:Cy,randFloat:Iy,randFloatSpread:ky,seededRandom:Ly,degToRad:Dy,radToDeg:Py,isPowerOfTwo:Ny,ceilPowerOfTwo:Uy,floorPowerOfTwo:rc,setQuaternionFromProperEuler:Fy,normalize:Zf,denormalize:Yf},ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3],u=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(h!==y||l!==u||c!==f||d!==p){let g=l*u+c*f+d*p+h*y;g<0&&(u=-u,f=-f,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);m=Math.sin(m*_)/b,o=Math.sin(o*_)/b,l=l*m+u*o,c=c*m+f*o,d=d*m+p*o,h=h*m+y*o}else{l=l*m+u*o,c=c*m+f*o,d=d*m+p*o,h=h*m+y*o;let _=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=_,c*=_,d*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+d*h+l*f-c*u,e[t+1]=l*p+d*u+c*h-o*f,e[t+2]=c*p+d*f+o*u-l*h,e[t+3]=d*p-o*h-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(i/2),h=o(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*d*h+c*f*p,this._y=c*f*h-u*d*p,this._z=c*d*p+u*f*h,this._w=c*d*h-u*f*p;break;case"YXZ":this._x=u*d*h+c*f*p,this._y=c*f*h-u*d*p,this._z=c*d*p-u*f*h,this._w=c*d*h+u*f*p;break;case"ZXY":this._x=u*d*h-c*f*p,this._y=c*f*h+u*d*p,this._z=c*d*p+u*f*h,this._w=c*d*h-u*f*p;break;case"ZYX":this._x=u*d*h-c*f*p,this._y=c*f*h+u*d*p,this._z=c*d*p-u*f*h,this._w=c*d*h+u*f*p;break;case"YZX":this._x=u*d*h+c*f*p,this._y=c*f*h+u*d*p,this._z=c*d*p-u*f*h,this._w=c*d*h-u*f*p;break;case"XZY":this._x=u*d*h-c*f*p,this._y=c*f*h-u*d*p,this._z=c*d*p+u*f*h,this._w=c*d*h+u*f*p;break;default:Se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+i*c-r*l,this._y=i*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-i*o,this._w=a*d-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),d=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*d,this.y=n+l*d+o*c-r*h,this.z=i+l*h+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dd.copy(this).projectOnVector(e),this.sub(dd)}reflect(e){return this.sub(dd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dd=new k,Xp=new Wt,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],p=n[8],y=i[0],g=i[3],m=i[6],_=i[1],b=i[4],v=i[7],M=i[2],S=i[5],x=i[8];return r[0]=a*y+o*_+l*M,r[3]=a*g+o*b+l*S,r[6]=a*m+o*v+l*x,r[1]=c*y+d*_+h*M,r[4]=c*g+d*b+h*S,r[7]=c*m+d*v+h*x,r[2]=u*y+f*_+p*M,r[5]=u*g+f*b+p*S,r[8]=u*m+f*v+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*a-o*c,u=o*l-d*r,f=c*r-a*l,p=t*h+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=h*y,e[1]=(i*c-d*n)*y,e[2]=(o*n-i*a)*y,e[3]=u*y,e[4]=(d*t-i*l)*y,e[5]=(i*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fd.makeScale(e,t)),this}rotate(e){return nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fd.makeRotation(-e)),this}translate(e,t){return nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fd=new $e,qp=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yp=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Oy(){let s={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(i.r=zr(i.r),i.g=zr(i.g),i.b=zr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ci?qr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Xr]:{primaries:e,whitePoint:n,transfer:qr,toXYZ:qp,fromXYZ:Yp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:qp,fromXYZ:Yp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),s}var ut=Oy();function Gi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var _r,_o=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_r===void 0&&(_r=Yr("canvas")),_r.width=e.width,_r.height=e.height;let i=_r.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=_r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return Se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},By=0,Un=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:By++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(pd(i[a].image)):r.push(pd(i[a]))}else r=pd(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function pd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_o.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Se("Texture: Unable to serialize Texture."),{})}var ph=class extends Un{constructor(e=null){nn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},zy=0,md=new k,zt=class s extends Cn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Mn,i=Mn,r=Lt,a=Ai,o=wn,l=En,c=s.DEFAULT_ANISOTROPY,d=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=$n(),this.name="",this.source=new Un(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(md).x}get height(){return this.source.getSize(md).y}get depth(){return this.source.getSize(md).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Se(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Se(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gr:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case Hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gr:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case Hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=xl;zt.DEFAULT_ANISOTROPY=1;var lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=qe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(f+1)/2,M=(m+1)/2,S=(d+u)/4,x=(h+y)/4,w=(p+g)/4;return b>v&&b>M?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=S/n,r=x/n):v>M?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=S/i,r=w/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=x/r,i=w/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-y)*(h-y)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-y)/_,this.z=(u-d)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kr=class extends Cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Un(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Kr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gs=class extends zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mh=class extends pn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Gs(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Hs=class extends zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gh=class extends pn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Hs(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Ze=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,d,h,u,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,d,h,u,f,p,y,g)}set(e,t,n,i,r,a,o,l,c,d,h,u,f,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),a=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*d,f=a*h,p=o*d,y=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*d,f=l*h,p=c*d,y=c*h;t[0]=u+y*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=f*o-p,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*d,f=l*h,p=c*d,y=c*h;t[0]=u-y*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*d,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*d,f=a*h,p=o*d,y=o*h;t[0]=l*d,t[4]=p*c-f,t[8]=u*c+y,t[1]=l*h,t[5]=y*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*d,t[4]=y-u*h,t[8]=p*h+f,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*h+p,t[10]=u-y*h}else if(e.order==="XZY"){let u=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+y,t[5]=a*d,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*d,t[10]=y*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gy,e,Hy)}lookAt(e,t,n){let i=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Qi.crossVectors(n,Pn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Qi.crossVectors(n,Pn)),Qi.normalize(),_c.crossVectors(Pn,Qi),i[0]=Qi.x,i[4]=_c.x,i[8]=Pn.x,i[1]=Qi.y,i[5]=_c.y,i[9]=Pn.y,i[2]=Qi.z,i[6]=_c.z,i[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],p=n[2],y=n[6],g=n[10],m=n[14],_=n[3],b=n[7],v=n[11],M=n[15],S=i[0],x=i[4],w=i[8],R=i[12],E=i[1],I=i[5],D=i[9],L=i[13],B=i[2],G=i[6],V=i[10],H=i[14],Y=i[3],q=i[7],te=i[11],le=i[15];return r[0]=a*S+o*E+l*B+c*Y,r[4]=a*x+o*I+l*G+c*q,r[8]=a*w+o*D+l*V+c*te,r[12]=a*R+o*L+l*H+c*le,r[1]=d*S+h*E+u*B+f*Y,r[5]=d*x+h*I+u*G+f*q,r[9]=d*w+h*D+u*V+f*te,r[13]=d*R+h*L+u*H+f*le,r[2]=p*S+y*E+g*B+m*Y,r[6]=p*x+y*I+g*G+m*q,r[10]=p*w+y*D+g*V+m*te,r[14]=p*R+y*L+g*H+m*le,r[3]=_*S+b*E+v*B+M*Y,r[7]=_*x+b*I+v*G+M*q,r[11]=_*w+b*D+v*V+M*te,r[15]=_*R+b*L+v*H+M*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],f=e[14],p=e[3],y=e[7],g=e[11],m=e[15],_=l*f-c*u,b=o*f-c*h,v=o*u-l*h,M=a*f-c*d,S=a*u-l*d,x=a*h-o*d;return t*(y*_-g*b+m*v)-n*(p*_-g*M+m*S)+i*(p*b-y*M+m*x)-r*(p*v-y*S+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],f=e[11],p=e[12],y=e[13],g=e[14],m=e[15],_=t*o-n*a,b=t*l-i*a,v=t*c-r*a,M=n*l-i*o,S=n*c-r*o,x=i*c-r*l,w=d*y-h*p,R=d*g-u*p,E=d*m-f*p,I=h*g-u*y,D=h*m-f*y,L=u*m-f*g,B=_*L-b*D+v*I+M*E-S*R+x*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/B;return e[0]=(o*L-l*D+c*I)*G,e[1]=(i*D-n*L-r*I)*G,e[2]=(y*x-g*S+m*M)*G,e[3]=(u*S-h*x-f*M)*G,e[4]=(l*E-a*L-c*R)*G,e[5]=(t*L-i*E+r*R)*G,e[6]=(g*v-p*x-m*b)*G,e[7]=(d*x-u*v+f*b)*G,e[8]=(a*D-o*E+c*w)*G,e[9]=(n*E-t*D-r*w)*G,e[10]=(p*S-y*v+m*_)*G,e[11]=(h*v-d*S-f*_)*G,e[12]=(o*R-a*I-l*w)*G,e[13]=(t*I-n*R+i*w)*G,e[14]=(y*b-p*M-g*_)*G,e[15]=(d*M-h*b+u*_)*G,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+n,d*l-i*a,0,c*l-i*o,d*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,h=o+o,u=r*c,f=r*d,p=r*h,y=a*d,g=a*h,m=o*h,_=l*c,b=l*d,v=l*h,M=n.x,S=n.y,x=n.z;return i[0]=(1-(y+m))*M,i[1]=(f+v)*M,i[2]=(p-b)*M,i[3]=0,i[4]=(f-v)*S,i[5]=(1-(u+m))*S,i[6]=(g+_)*S,i[7]=0,i[8]=(p+b)*x,i[9]=(g-_)*x,i[10]=(1-(u+y))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=xr.set(i[0],i[1],i[2]).length(),o=xr.set(i[4],i[5],i[6]).length(),l=xr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ti.copy(this);let c=1/a,d=1/o,h=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=d,ti.elements[5]*=d,ti.elements[6]*=d,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,t.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Rn,l=!1){let c=this.elements,d=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===Rn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===as)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Rn,l=!1){let c=this.elements,d=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===Rn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===as)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new k,ti=new Ze,Gy=new k(0,0,0),Hy=new k(1,1,1),Qi=new k,_c=new k,Pn=new k,Zp=new Ze,Kp=new Wt,qn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],d=i[9],h=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Se("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kp.setFromEuler(this),this.setFromQuaternion(Kp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vy=0,Jp=new k,vr=new Wt,Pi=new Ze,xc=new k,Xa=new k,Wy=new k,Xy=new Wt,$p=new k(1,0,0),jp=new k(0,1,0),Qp=new k(0,0,1),em={type:"added"},qy={type:"removed"},br={type:"childadded",child:null},gd={type:"childremoved",child:null},yd=!0,_d=!0,Mt=class s extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vy++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new k,t=new qn,n=new Wt,i=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ze},normalMatrix:{value:new $e}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=yd,this.matrixWorldAutoUpdate=_d,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis($p,e)}rotateY(e){return this.rotateOnAxis(jp,e)}rotateZ(e){return this.rotateOnAxis(Qp,e)}translateOnAxis(e,t){return Jp.copy(e).applyQuaternion(this.quaternion),this.position.add(Jp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($p,e)}translateY(e){return this.translateOnAxis(jp,e)}translateZ(e){return this.translateOnAxis(Qp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xc.copy(e):xc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Xa,xc,this.up):Pi.lookAt(xc,Xa,this.up),this.quaternion.setFromRotationMatrix(Pi),i&&(Pi.extractRotation(i.matrixWorld),vr.setFromRotationMatrix(Pi),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(em),br.child=e,this.dispatchEvent(br),br.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qy),gd.child=e,this.dispatchEvent(gd),gd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(em),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,e,Wy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,Xy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_d}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_d=e}};Mt.DEFAULT_UP=new k(0,1,0);var Fn=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yy={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yy)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},s0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},As={h:0,s:0,l:0};function xd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=qf(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=xd(a,r,e+1/3),this.g=xd(a,r,e),this.b=xd(a,r,e-1/3)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,t=bn){function n(r){r!==void 0&&parseFloat(r)<1&&Se("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Se("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Se("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let n=s0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Se("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return ut.workingToColorSpace(dn.copy(this),e),Math.round(qe(dn.r*255,0,255))*65536+Math.round(qe(dn.g*255,0,255))*256+Math.round(qe(dn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(dn.copy(this),t);let n=dn.r,i=dn.g,r=dn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=bn){ut.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,i=dn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(As),ni.s===0&&(ni.h=As.h),As.s===0&&(As.h=ni.h);let n=ao(ni.h,As.h,t),i=ao(ni.s,As.s,t),r=ao(ni.l,As.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Re;Re.NAMES=s0;var xo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},vo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xs=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new k,Ni=new k,vd=new k,Ui=new k,Mr=new k,Sr=new k,tm=new k,bd=new k,Md=new k,Sd=new k,wd=new lt,Td=new lt,Ed=new lt,ls=class s{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ii.subVectors(e,t),i.cross(ii);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ii.subVectors(i,t),Ni.subVectors(n,t),vd.subVectors(e,t);let a=ii.dot(ii),o=ii.dot(Ni),l=ii.dot(vd),c=Ni.dot(Ni),d=Ni.dot(vd),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(c*l-o*d)*u,p=(a*d-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return wd.setScalar(0),Td.setScalar(0),Ed.setScalar(0),wd.fromBufferAttribute(e,t),Td.fromBufferAttribute(e,n),Ed.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(wd,r.x),a.addScaledVector(Td,r.y),a.addScaledVector(Ed,r.z),a}static isFrontFacing(e,t,n,i){return ii.subVectors(n,t),Ni.subVectors(e,t),ii.cross(Ni).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ii.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Mr.subVectors(i,n),Sr.subVectors(r,n),bd.subVectors(e,n);let l=Mr.dot(bd),c=Sr.dot(bd);if(l<=0&&c<=0)return t.copy(n);Md.subVectors(e,i);let d=Mr.dot(Md),h=Sr.dot(Md);if(d>=0&&h<=d)return t.copy(i);let u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(Mr,a);Sd.subVectors(e,r);let f=Mr.dot(Sd),p=Sr.dot(Sd);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Sr,o);let g=d*p-f*h;if(g<=0&&h-d>=0&&f-p>=0)return tm.subVectors(r,i),o=(h-d)/(h-d+(f-p)),t.copy(i).addScaledVector(tm,o);let m=1/(g+y+u);return a=y*m,o=u*m,t.copy(n).addScaledVector(Mr,a).addScaledVector(Sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dt=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vc.copy(n.boundingBox)),vc.applyMatrix4(e.matrixWorld),this.union(vc)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qa),bc.subVectors(this.max,qa),wr.subVectors(e.a,qa),Tr.subVectors(e.b,qa),Er.subVectors(e.c,qa),!Ad(Zy,wr,Tr,Er,bc)))return!1;es.subVectors(Tr,wr),ts.subVectors(Er,Tr),Rs.subVectors(wr,Er);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Rs.z,Rs.y,es.z,0,-es.x,ts.z,0,-ts.x,Rs.z,0,-Rs.x,-es.y,es.x,0,-ts.y,ts.x,0,-Rs.y,Rs.x,0];return Ad(t,wr,Tr,Er,bc)?(Mc.crossVectors(es,ts),t=[Mc.x,Mc.y,Mc.z],Ad(t,wr,Tr,Er,bc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new k,new k,new k,new k,new k,new k,new k,new k],si=new k,vc=new Dt,wr=new k,Tr=new k,Er=new k,es=new k,ts=new k,Rs=new k,qa=new k,bc=new k,Mc=new k,Cs=new k,Zy=[1,0,0,0,1,0,0,0,1];function Ad(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Cs.fromArray(s,r);let o=i.x*Math.abs(Cs.x)+i.y*Math.abs(Cs.y)+i.z*Math.abs(Cs.z),l=e.dot(Cs),c=t.dot(Cs),d=n.dot(Cs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Yt=new k,Sc=new ee,Ky=0,yt=class extends Cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ky++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sc,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=e!==void 0?Bu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sc.fromBufferAttribute(this,t),Sc.applyMatrix3(e),this.setXY(t,Sc.x,Sc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zf(e,this.array)}},yh=class extends yt{constructor(e,t,n){super(new Int8Array(e),t,n)}},_h=class extends yt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},xh=class extends yt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},vh=class extends yt{constructor(e,t,n){super(new Int16Array(e),t,n)}},Jr=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},bh=class extends yt{constructor(e,t,n){super(new Int32Array(e),t,n)}},$r=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Mh=class extends yt{constructor(e,t,n){typeof Float16Array<"u"?super(new Float16Array(e),t,n):(nn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},Ce=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jy=new Dt,Ya=new k,Rd=new k,Pt=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jy.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);let t=Ya.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ya,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(Rd)),this.expandByPoint(Ya.copy(e.center).sub(Rd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$y=0,Wn=new Ze,Cd=new Mt,Ar=new k,Nn=new Dt,Za=new Dt,mi=new k,wc=new k,Tc=new k,je=class s extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(My(e)?$r:Jr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return Cd.lookAt(e),Cd.updateMatrix(),this.applyMatrix4(Cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(wc.addVectors(this.boundingBox.min,Nn.min),Tc.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(wc),this.boundingBox.expandByPoint(Tc)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Za.setFromBufferAttribute(o),this.morphTargetsRelative?(wc.addVectors(Nn.min,Za.min),Tc.addVectors(Nn.max,Za.max),Nn.expandByPoint(wc),Nn.expandByPoint(Tc)):(Nn.expandByPoint(Za.min),Nn.expandByPoint(Za.max))}Nn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)mi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(mi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)mi.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(e,c),mi.add(Ar)),i=Math.max(i,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new k,l[R]=new k;let d=new k,h=new k,u=new k,f=new ee,p=new ee,y=new ee,g=new k,m=new k;function _(R,E,I){c[R]=c[E]=c[I]=1,d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,E),y.fromBufferAttribute(r,I),h.sub(d),u.sub(d),p.sub(f),y.sub(f);let D=1/(p.x*y.y-y.x*p.y);isFinite(D)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-y.x).multiplyScalar(D),o[R].add(g),o[E].add(g),o[I].add(g),l[R].add(m),l[E].add(m),l[I].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,E=b.length;R<E;++R){let I=b[R],D=I.start,L=I.count;for(let B=D,G=Math.min(e.count,D+L);B<G;B+=3)_(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let v=new k,M=new k,S=new k,x=new k;function w(R){S.fromBufferAttribute(i,R),x.copy(S);let E=o[R];v.copy(E),v.sub(S.multiplyScalar(S.dot(E))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),M.crossVectors(x,E);let D=M.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,D)}for(let R=0,E=n.count;R<E;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new k,r=new k,a=new k,o=new k,l=new k,c=new k,d=new k,h=new k;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),d.subVectors(a,r),h.subVectors(i,r),d.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(i,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mi.fromBufferAttribute(e,t),mi.normalize(),e.setXYZ(t,mi.x,mi.y,mi.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d),f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*d;for(let m=0;m<d;m++)u[p++]=c[f++]}return new yt(u,d,h)}if(this.index===null)return Se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,h=c.length;d<h;d++){let u=c[d],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){let f=c[h];d.push(f.toJSON(e.data))}d.length>0&&(i[l]=d,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let d=i[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],h=r[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function nm(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=$n()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var vn=new k,mn=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Bu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zf(e,this.data.array)}},Id=new k,jy=new k,Qy=new $e,tn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Id.subVectors(n,t).cross(jy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Id),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qy.getNormalMatrix(e),i=this.coplanarPoint(Id).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},e_=0,Zt=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=Ji,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=xu,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ro,this.stencilZFail=ro,this.stencilZPass=ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Se(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Se(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},cs=class extends Zt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rr,Ka=new k,Cr=new k,Ir=new k,kr=new ee,Ja=new ee,r0=new Ze,Ec=new k,$a=new k,Ac=new k,im=new ee,kd=new ee,sm=new ee,Ys=class extends Mt{constructor(e=new cs){if(super(),this.isSprite=!0,this.type="Sprite",Rr===void 0){Rr=new je;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qs(t,5);Rr.setIndex([0,1,2,0,2,3]),Rr.setAttribute("position",new mn(n,3,0,!1)),Rr.setAttribute("uv",new mn(n,2,3,!1))}this.geometry=Rr,this.material=e,this.center=new ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cr.setFromMatrixScale(this.matrixWorld),r0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cr.multiplyScalar(-Ir.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Rc(Ec.set(-.5,-.5,0),Ir,a,Cr,i,r),Rc($a.set(.5,-.5,0),Ir,a,Cr,i,r),Rc(Ac.set(.5,.5,0),Ir,a,Cr,i,r),im.set(0,0),kd.set(1,0),sm.set(1,1);let o=e.ray.intersectTriangle(Ec,$a,Ac,!1,Ka);if(o===null&&(Rc($a.set(-.5,.5,0),Ir,a,Cr,i,r),kd.set(0,1),o=e.ray.intersectTriangle(Ec,Ac,$a,!1,Ka),o===null))return;let l=e.ray.origin.distanceTo(Ka);l<e.near||l>e.far||t.push({distance:l,point:Ka.clone(),uv:ls.getInterpolation(Ka,Ec,$a,Ac,im,kd,sm,new ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Rc(s,e,t,n,i,r){kr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ja.x=r*kr.x-i*kr.y,Ja.y=i*kr.x+r*kr.y):Ja.copy(kr),s.copy(e),s.x+=Ja.x,s.y+=Ja.y,s.applyMatrix4(r0)}var Cc=new k,rm=new k,bo=class extends Mt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Cc.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Cc);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Cc.setFromMatrixPosition(e.matrixWorld),rm.setFromMatrixPosition(this.matrixWorld);let n=Cc.distanceTo(rm)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&this.transition===!1&&(a-=a*t[i].hysteresis),n>=a)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&t[i].hysteresis>0){let a=t[i].distance,o=a*(1-Math.min(t[i].hysteresis,1));n>o&&(t[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},Oi=new k,Ld=new k,Ic=new k,kc=new k,li=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ld.copy(e).add(t).multiplyScalar(.5),Ic.copy(t).sub(e).normalize(),kc.copy(this.origin).sub(Ld);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ic),o=kc.dot(this.direction),l=-kc.dot(Ic),c=kc.lengthSq(),d=Math.abs(1-a*a),h,u,f,p;if(d>0)if(h=a*l-o,u=a*o-l,p=r*d,h>=0)if(u>=-p)if(u<=p){let y=1/d;h*=y,u*=y,f=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-p?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ld).addScaledVector(Ic,u),f}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),i=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,y=t.y-a.y,g=t.z-a.z,m=n.x-a.x,_=n.y-a.y,b=n.z-a.z,v=Math.abs(l),M=Math.abs(c),S=Math.abs(d),x,w,R,E,I,D,L,B,G,V,H,Y;if(v>=M&&v>=S?(R=l,D=h,G=p,Y=m,l>=0?(x=c,w=d,E=u,I=f,L=y,B=g,V=_,H=b):(x=d,w=c,E=f,I=u,L=g,B=y,V=b,H=_)):M>=S?(R=c,D=u,G=y,Y=_,c>=0?(x=d,w=l,E=f,I=h,L=g,B=p,V=b,H=m):(x=l,w=d,E=h,I=f,L=p,B=g,V=m,H=b)):(R=d,D=f,G=g,Y=b,d>=0?(x=l,w=c,E=h,I=u,L=p,B=y,V=m,H=_):(x=c,w=l,E=u,I=h,L=y,B=p,V=_,H=m)),R===0)return null;let q=x/R,te=w/R,le=1/R,we=E-q*D,We=I-te*D,$=L-q*G,pe=B-te*G,Te=V-q*Y,ze=H-te*Y,me=Te*pe-ze*$,Ge=we*ze-We*Te,wt=$*We-pe*we;if(i){if(me<0||Ge<0||wt<0)return null}else if((me<0||Ge<0||wt<0)&&(me>0||Ge>0||wt>0))return null;let He=me+Ge+wt;if(He===0)return null;let tt=le*(me*D+Ge*G+wt*Y);return(He>0?tt<0:tt>0)?null:this.at(tt/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends Zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},am=new Ze,Is=new li,Lc=new Pt,om=new k,Dc=new k,Pc=new k,Nc=new k,lm=new k,cm=new k,hm=new k,Uc=new ee,Fc=new ee,Oc=new ee,Dd=new lt,Bc=new lt,um=new k,zc=new k,Tt=class extends Mt{constructor(e=new je,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Bc.setScalar(0);for(let c=0,d=a.length;c<d;c++){let h=l[c];h!==0&&(Dd.fromBufferAttribute(a[c],t),o?Bc.addScaledVector(Dd,h):Bc.addScaledVector(Dd.sub(n),h))}n.add(Bc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lc.copy(n.boundingSphere),Lc.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(Lc.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Lc,om)===null||Is.origin.distanceToSquared(om)>(e.far-e.near)**2))&&(am.copy(r).invert(),Is.copy(e.ray).applyMatrix4(am),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,M=b;v<M;v+=3){let S=o.getX(v),x=o.getX(v+1),w=o.getX(v+2);i=Gc(this,m,e,n,c,d,h,S,x,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let _=o.getX(g),b=o.getX(g+1),v=o.getX(g+2);i=Gc(this,a,e,n,c,d,h,_,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,M=b;v<M;v+=3){let S=v,x=v+1,w=v+2;i=Gc(this,m,e,n,c,d,h,S,x,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let _=g,b=g+1,v=g+2;i=Gc(this,a,e,n,c,d,h,_,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function t_(s,e,t,n,i,r,a,o){let l;if(e.side===gn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===hi,o),l===null)return null;zc.copy(o),zc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(zc);return c<t.near||c>t.far?null:{distance:c,point:zc.clone(),object:s}}function Gc(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Dc),s.getVertexAttribute("position",l,Pc),s.getVertexAttribute("position",c,Nc);let d=t_(s,e,t,n,Dc,Pc,Nc,um);if(d){let h=new k;ls.getBarycoord(um,Dc,Pc,Nc,h),i&&(s.getVertexAttribute("uv",o,Uc),s.getVertexAttribute("uv",l,Fc),s.getVertexAttribute("uv",c,Oc),d.uv=new ee().addScaledVector(Uc,h.x).addScaledVector(Fc,h.y).addScaledVector(Oc,h.z)),r&&(s.getVertexAttribute("uv1",o,Uc),s.getVertexAttribute("uv1",l,Fc),s.getVertexAttribute("uv1",c,Oc),d.uv1=new ee().addScaledVector(Uc,h.x).addScaledVector(Fc,h.y).addScaledVector(Oc,h.z)),a&&(s.getVertexAttribute("normal",o,lm),s.getVertexAttribute("normal",l,cm),s.getVertexAttribute("normal",c,hm),d.normal=new k().addScaledVector(lm,h.x).addScaledVector(cm,h.y).addScaledVector(hm,h.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};ls.getNormal(Dc,Pc,Nc,u.normal),d.face=u,d.barycoord=h}return d}var ja=new lt,dm=new lt,fm=new lt,pm=new lt,Qa=new lt,Hc=new k,Pd=new Pt,mm=new Ze,Nd=new li,Mo=class extends Tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hc),this.boundingBox.expandByPoint(Hc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hc),this.boundingSphere.expandByPoint(Hc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pd.copy(this.boundingSphere),Pd.applyMatrix4(i),e.ray.intersectsSphere(Pd)!==!1&&(mm.copy(i).invert(),Nd.copy(e.ray).applyMatrix4(mm),!(this.boundingBox!==null&&Nd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Nd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Qa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Qa),n.x=Qa.x,n.y=Qa.y,n.z=Qa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Df?this.bindMatrixInverse.copy(this.bindMatrix).invert():Se("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;dm.fromBufferAttribute(i.attributes.skinIndex,e),fm.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(ja.copy(t),t.set(0,0,0,0)):(ja.set(t.x,t.y,t.z,1),t.set(0,0,0)),ja.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=fm.getComponent(r);if(a!==0){let o=dm.getComponent(r);pm.copy(ja).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(pm,a)}}return t.isVector4&&(t.w=ja.w),t.applyMatrix4(this.bindMatrixInverse)}},jr=class extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Sn=class extends zt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=At,d=At,h,u){super(null,a,o,l,c,d,i,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gm=new Ze,n_=new Ze,So=class s{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Se("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:n_;gm.multiplyMatrices(o,t[r]),gm.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Sn(t,e,e,wn,sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Se("Skeleton: No bone found with UUID:",r),a=new jr),this.bones.push(a),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Hi=class extends yt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lr=new Ze,ym=new Ze,Vc=[],_m=new Dt,i_=new Ze,eo=new Tt,to=new Pt,wo=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,i_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),_m.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(_m)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),to.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),e.ray.intersectsSphere(to)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Lr),ym.multiplyMatrices(n,Lr),eo.matrixWorld=ym,eo.raycast(e,Vc);for(let a=0,o=Vc.length;a<o;a++){let l=Vc[a];l.instanceId=r,l.object=this,t.push(l)}Vc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sn(new Float32Array(i*this.count),i,this.count,wl,sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ks=new Pt,s_=new ee(.5,.5),Wc=new k,xi=class{constructor(e=new tn,t=new tn,n=new tn,i=new tn,r=new tn,a=new tn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],h=r[5],u=r[6],f=r[7],p=r[8],y=r[9],g=r[10],m=r[11],_=r[12],b=r[13],v=r[14],M=r[15];if(i[0].setComponents(c-a,f-d,m-p,M-_).normalize(),i[1].setComponents(c+a,f+d,m+p,M+_).normalize(),i[2].setComponents(c+o,f+h,m+y,M+b).normalize(),i[3].setComponents(c-o,f-h,m-y,M-b).normalize(),n)i[4].setComponents(l,u,g,v).normalize(),i[5].setComponents(c-l,f-u,m-g,M-v).normalize();else if(i[4].setComponents(c-l,f-u,m-g,M-v).normalize(),t===Rn)i[5].setComponents(c+l,f+u,m+g,M+v).normalize();else if(t===as)i[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=s_.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Wc.x=i.normal.x>0?e.max.x:e.min.x,Wc.y=i.normal.y>0?e.max.y:e.min.y,Wc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Wc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xm=new Ze,Qr=class s{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];xm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new xi),n[i].setFromProjectionMatrix(xm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new xi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};function r_(s,e){return s-e}function a_(s,e){return s.z-e.z}function o_(s,e){return e.z-s.z}var Jd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},An=new Ze,l_=new Re(1,1,1),c_=new xi,h_=new Qr,Xc=new Dt,gi=new Pt,Ud=new k,vm=new k,bm=new k,u_=new k,Fd=new Jd,fn=new Tt,qc=[];function d_(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,s.getComponent(r,a))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function yi(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var To=class extends Tt{constructor(e,t,n=t*2,i){super(new je,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new Sn(t,e,e,Ea,Hn)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Sn(t,e,e,wn,sn);this._matricesTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Sn(t,e,e,wn,sn);n.colorSpace=ut.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,d=new o.constructor(n*l),h=new yt(d,l,c);t.setAttribute(r,h)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new yt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,An),this.getBoundingBoxAt(r,Xc).applyMatrix4(An),e.union(Xc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,An),this.getBoundingSphereAt(r,gi).applyMatrix4(An),e.union(gi)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(i=Hp(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;An.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(l_.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Hp(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let d in n.attributes){let h=t.getAttribute(d),u=n.getAttribute(d);d_(h,u,l);let f=h.itemSize;for(let p=h.count,y=c;p<y;p++){let g=l+p;for(let m=0;m<f;m++)u.setComponent(g,m,0)}u.needsUpdate=!0,u.addUpdateRange(l*f,c*f)}if(i){let d=o.indexStart,h=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let u=0;u<a.count;u++)r.setX(d+u,l+a.getX(u));for(let u=a.count,f=h;u<f;u++)r.setX(d+u,l);r.needsUpdate=!0,r.addUpdateRange(d,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,Gp(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,Gp(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:d,vertexStart:h,reservedIndexCount:u}=c,f=r.index,p=f.array,y=e-h;for(let g=d;g<d+u;g++)p[g]=p[g]+y;f.array.copyWithin(t,d,d+u),f.addUpdateRange(t,u),f.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:d,reservedVertexCount:h}=c,u=r.attributes;for(let f in u){let p=u[f],{array:y,itemSize:g}=p;y.copyWithin(e*g,d*g,(d+h)*g),p.addUpdateRange(e*g,h*g),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new Dt,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let d=l;a&&(d=a.getX(d)),r.expandByPoint(Ud.fromBufferAttribute(o,d))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Pt;this.getBoundingBoxAt(e,Xc),Xc.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,d=i.start+i.count;c<d;c++){let h=c;a&&(h=a.getX(h)),Ud.fromBufferAttribute(o,h),l=Math.max(l,r.center.distanceToSquared(Ud))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(r_);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);yi(this._multiDrawCounts,i),yi(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);yi(this._mergedDrawCounts,a),yi(this._mergedDrawStarts,o),yi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,d=this._matricesTexture,h=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),yi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),d.dispose(),this._initMatricesTexture(),yi(d.image.data,this._matricesTexture.image.data),h&&(h.dispose(),this._initColorsTexture(),yi(h.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new je,this._initializeGeometry(r));let a=this.geometry;r.index&&yi(r.index.array,a.index.array);for(let o in r.attributes)yi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),gi.copy(this.boundingSphere),gi.applyMatrix4(r),e.ray.intersectsSphere(gi)!==!1){fn.material=this.material,fn.geometry.index=a.index,fn.geometry.attributes=a.attributes,fn.geometry.boundingBox===null&&(fn.geometry.boundingBox=new Dt),fn.geometry.boundingSphere===null&&(fn.geometry.boundingSphere=new Pt);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,d=i[c];fn.geometry.setDrawRange(d.start,d.count),this.getMatrixAt(o,fn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,fn.geometry.boundingBox),this.getBoundingSphereAt(c,fn.geometry.boundingSphere),fn.raycast(e,qc);for(let h=0,u=qc.length;h<u;h++){let f=qc[h];f.object=this,f.batchId=o,t.push(f)}qc.length=0}fn.material=null,fn.geometry.index=null,fn.geometry.attributes={},fn.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(n=>({...n})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,d=this._multiDrawStarts,h=this._multiDrawCounts,u=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,y=this._geometryInfo,g=this.perObjectFrustumCulled,m=r.image.data,_=e.isArrayCamera?h_:c_;g&&(e.isArrayCamera?_.setFromArrayCamera(e):(An.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(An,e.coordinateSystem,e.reversedDepth)));let b=0,v=0;if(this.sortObjects){An.copy(this.matrixWorld).invert(),vm.setFromMatrixPosition(e.matrixWorld).applyMatrix4(An),bm.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(An);for(let x=0,w=c.length;x<w;x++)if(c[x].visible&&c[x].active){let R=c[x].geometryIndex;this.getMatrixAt(x,An),this.getBoundingSphereAt(R,gi).applyMatrix4(An);let E=!1;if(g&&(E=!_.intersectsSphere(gi)),!E){let I=y[R],D=u_.subVectors(gi.center,vm).dot(bm);Fd.push(I.start,I.count,D,x)}}let M=Fd.list,S=this.customSort;S===null?M.sort(n.transparent?o_:a_):S.call(this,M,e);for(let x=0,w=M.length;x<w;x++){let R=M[x],E=R.start*o*l,I=R.count*l;i==="merged"?v>0&&u[v-1]===E&&f[v-1]===I?p[v-1]++:(u[v]=E,f[v]=I,p[v]=1,v++):(d[b]=E,h[b]=I),m[b]=R.index,b++}Fd.reset()}else for(let M=0,S=c.length;M<S;M++)if(c[M].visible&&c[M].active){let x=c[M].geometryIndex,w=!1;if(g&&(this.getMatrixAt(M,An),this.getBoundingSphereAt(x,gi).applyMatrix4(An),w=!_.intersectsSphere(gi)),!w){let R=y[x],E=R.start*o*l,I=R.count*l;i==="merged"?v>0&&u[v-1]===E&&f[v-1]===I?p[v-1]++:(u[v]=E,f[v]=I,p[v]=1,v++):(d[b]=E,h[b]=I),m[b]=M,b++}}r.needsUpdate=!0,this._multiDrawCount=b,this._mergedDrawCount=v,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,i,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(e,t,n,i,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},Kt=class extends Zt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sh=new k,wh=new k,Mm=new Ze,no=new li,Yc=new Pt,Od=new k,Sm=new k,On=class extends Mt{constructor(e=new je,t=new Kt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Sh.fromBufferAttribute(t,i-1),wh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Sh.distanceTo(wh);e.setAttribute("lineDistance",new Ce(n,1))}else Se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(i),Yc.radius+=r,e.ray.intersectsSphere(Yc)===!1)return;Mm.copy(i).invert(),no.copy(e.ray).applyMatrix4(Mm);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){let m=d.getX(y),_=d.getX(y+1),b=Zc(this,e,no,l,m,_,y);b&&t.push(b)}if(this.isLineLoop){let y=d.getX(p-1),g=d.getX(f),m=Zc(this,e,no,l,y,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){let m=Zc(this,e,no,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=Zc(this,e,no,l,p-1,f,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zc(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Sh.fromBufferAttribute(o,i),wh.fromBufferAttribute(o,r),t.distanceSqToSegment(Sh,wh,Od,Sm)>n)return;Od.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Od);if(!(c<e.near||c>e.far))return{distance:c,point:Sm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var wm=new k,Tm=new k,Bn=class extends On{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)wm.fromBufferAttribute(t,i),Tm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+wm.distanceTo(Tm);e.setAttribute("lineDistance",new Ce(n,1))}else Se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Eo=class extends On{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},hs=class extends Zt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Em=new Ze,$d=new li,Kc=new Pt,Jc=new k,Zs=class extends Mt{constructor(e=new je,t=new hs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kc.copy(n.boundingSphere),Kc.applyMatrix4(i),Kc.radius+=r,e.ray.intersectsSphere(Kc)===!1)return;Em.copy(i).invert(),$d.copy(e.ray).applyMatrix4(Em);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,y=f;p<y;p++){let g=c.getX(p);Jc.fromBufferAttribute(h,g),Am(Jc,g,l,i,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=u,y=f;p<y;p++)Jc.fromBufferAttribute(h,p),Am(Jc,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Am(s,e,t,n,i,r,a){let o=$d.distanceSqToPoint(s);if(o<t){let l=new k;$d.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ao=class extends zt{constructor(e,t,n,i,r=Lt,a=Lt,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let d=this;function h(){d.needsUpdate=!0,d._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Th=class extends Ao{constructor(e,t,n,i,r,a,o,l){super({},e,t,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Eh=class extends zt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=At,this.minFilter=At,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Un(Object.assign({},e.image)),this}},Ks=class extends zt{constructor(e=[],t,n,i,r,a,o,l,c,d,h,u){super(null,a,o,l,c,d,i,r,h,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Ah=class extends Ks{constructor(e,t,n,i,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Mn,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Rh=class extends Ks{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Kn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},us=class extends zt{constructor(e=[],t=Kn,n,i,r,a,o,l,c,d){super(e,t,n,i,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Js=class extends zt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ch=class extends zt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let d=e?e.parentNode:null;d!==null&&"requestPaint"in d&&(d.onpaint=()=>{this.needsUpdate=!0},d.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},vi=class extends zt{constructor(e,t,n=Hn,i,r,a,o=At,l=At,c,d=oi,h=1){if(d!==oi&&d!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Un(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ea=class extends vi{constructor(e,t=Hn,n=Kn,i,r,a=At,o=At,l,c=oi){let d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,i,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ta=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bi=class s extends je{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],h=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(h,2));function p(y,g,m,_,b,v,M,S,x,w,R){let E=v/x,I=M/w,D=v/2,L=M/2,B=S/2,G=x+1,V=w+1,H=0,Y=0,q=new k;for(let te=0;te<V;te++){let le=te*I-L;for(let we=0;we<G;we++){let We=we*E-D;q[y]=We*_,q[g]=le*b,q[m]=B,c.push(q.x,q.y,q.z),q[y]=0,q[g]=0,q[m]=S>0?1:-1,d.push(q.x,q.y,q.z),h.push(we/x),h.push(1-te/w),H+=1}}for(let te=0;te<w;te++)for(let le=0;le<x;le++){let we=u+le+G*te,We=u+le+G*(te+1),$=u+(le+1)+G*(te+1),pe=u+(le+1)+G*te;l.push(we,We,pe),l.push(We,$,pe),Y+=6}o.addGroup(f,Y,R),f+=Y,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ro=class s extends je{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],d=t/2,h=Math.PI/2*e,u=t,f=2*h+u,p=n*2+r,y=i+1,g=new k,m=new k;for(let _=0;_<=p;_++){let b=0,v=0,M=0,S=0;if(_<=n){let R=_/n,E=R*Math.PI/2;v=-d-e*Math.cos(E),M=e*Math.sin(E),S=-e*Math.cos(E),b=R*h}else if(_<=n+r){let R=(_-n)/r;v=-d+R*t,M=e,S=0,b=h+R*u}else{let R=(_-n-r)/n,E=R*Math.PI/2;v=d+e*Math.sin(E),M=e*Math.cos(E),S=e*Math.sin(E),b=h+u+R*h}let x=Math.max(0,Math.min(1,b/f)),w=0;_===0?w=-.5/i:_===p&&(w=.5/i);for(let R=0;R<=i;R++){let E=R/i,I=E*Math.PI*2,D=Math.sin(I),L=Math.cos(I);m.x=-M*L,m.y=v,m.z=M*D,o.push(m.x,m.y,m.z),g.set(-M*L,S,M*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(E+w,x)}if(_>0){let R=(_-1)*y;for(let E=0;E<i;E++){let I=R+E,D=R+E+1,L=_*y+E,B=_*y+E+1;a.push(I,D,L),a.push(D,B,L)}}}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Co=class s extends je{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new k,d=new ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){let f=n+h/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[u]/e+1)/2,d.y=(a[u+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vi=class s extends je{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let d=[],h=[],u=[],f=[],p=0,y=[],g=n/2,m=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new Ce(h,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(f,2));function _(){let v=new k,M=new k,S=0,x=(t-e)/n;for(let w=0;w<=r;w++){let R=[],E=w/r,I=E*(t-e)+e;for(let D=0;D<=i;D++){let L=D/i,B=L*l+o,G=Math.sin(B),V=Math.cos(B);M.x=I*G,M.y=-E*n+g,M.z=I*V,h.push(M.x,M.y,M.z),v.set(G,x,V).normalize(),u.push(v.x,v.y,v.z),f.push(L,1-E),R.push(p++)}y.push(R)}for(let w=0;w<i;w++)for(let R=0;R<r;R++){let E=y[R][w],I=y[R+1][w],D=y[R+1][w+1],L=y[R][w+1];(e>0||R!==0)&&(d.push(E,I,L),S+=3),(t>0||R!==r-1)&&(d.push(I,D,L),S+=3)}c.addGroup(m,S,0),m+=S}function b(v){let M=p,S=new ee,x=new k,w=0,R=v===!0?e:t,E=v===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,g*E,0),u.push(0,E,0),f.push(.5,.5),p++;let I=p;for(let D=0;D<=i;D++){let B=D/i*l+o,G=Math.cos(B),V=Math.sin(B);x.x=R*V,x.y=g*E,x.z=R*G,h.push(x.x,x.y,x.z),u.push(0,E,0),S.x=G*.5+.5,S.y=V*.5*E+.5,f.push(S.x,S.y),p++}for(let D=0;D<i;D++){let L=M+D,B=I+D;v===!0?d.push(B,B+1,L):d.push(B+1,B,L),w+=3}c.addGroup(m,w,v===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ds=class s extends Vi{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wi=class s extends je{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),d(),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(r.slice(),3)),this.setAttribute("uv",new Ce(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new k,v=new k,M=new k;for(let S=0;S<t.length;S+=3)f(t[S+0],b),f(t[S+1],v),f(t[S+2],M),l(b,v,M,_)}function l(_,b,v,M){let S=M+1,x=[];for(let w=0;w<=S;w++){x[w]=[];let R=_.clone().lerp(v,w/S),E=b.clone().lerp(v,w/S),I=S-w;for(let D=0;D<=I;D++)D===0&&w===S?x[w][D]=R:x[w][D]=R.clone().lerp(E,D/I)}for(let w=0;w<S;w++)for(let R=0;R<2*(S-w)-1;R++){let E=Math.floor(R/2);R%2===0?(u(x[w][E+1]),u(x[w+1][E]),u(x[w][E])):(u(x[w][E+1]),u(x[w+1][E+1]),u(x[w+1][E]))}}function c(_){let b=new k;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(_),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function d(){let _=new k;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let v=g(_)/2/Math.PI+.5,M=m(_)/Math.PI+.5;a.push(v,1-M)}p(),h()}function h(){for(let _=0;_<a.length;_+=6){let b=a[_+0],v=a[_+2],M=a[_+4],S=Math.max(b,v,M),x=Math.min(b,v,M);S>.9&&x<.1&&(b<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),M<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,b){let v=_*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function p(){let _=new k,b=new k,v=new k,M=new k,S=new ee,x=new ee,w=new ee;for(let R=0,E=0;R<r.length;R+=9,E+=6){_.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),S.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),w.set(a[E+4],a[E+5]),M.copy(_).add(b).add(v).divideScalar(3);let I=g(M);y(S,E+0,_,I),y(x,E+2,b,I),y(w,E+4,v,I)}}function y(_,b,v,M){M<0&&_.x===1&&(a[b]=_.x-1),v.x===0&&v.z===0&&(a[b]=M/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},Io=class s extends Wi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},$c=new k,jc=new k,Bd=new k,Qc=new ls,ko=class extends je{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Os*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],d=["a","b","c"],h=new Array(3),u=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:y,b:g,c:m}=Qc;if(y.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Qc.getNormal(Bd),h[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let _=0;_<3;_++){let b=(_+1)%3,v=h[_],M=h[b],S=Qc[d[_]],x=Qc[d[b]],w=`${v}_${M}`,R=`${M}_${v}`,E=u.get(R);E?(Bd.dot(E.normal)<=r&&(f.push(S.x,S.y,S.z),f.push(x.x,x.y,x.z)),u.set(R,null)):u.has(w)||u.set(w,{index0:c[_],index1:c[b],normal:Bd.clone()})}}for(let p of u.values())if(p){let{index0:y,index1:g}=p;$c.fromBufferAttribute(o,y),jc.fromBufferAttribute(o,g),f.push($c.x,$c.y,$c.z),f.push(jc.x,jc.y,jc.z)}this.setAttribute("position",new Ce(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Se("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let d=n[i],u=n[i+1]-d,f=(a-d)/u;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ee:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,i=[],r=[],a=[],o=new k,l=new Ze;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,d=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(qe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(qe(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},$s=class extends In{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lo=class extends $s{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kf(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,h){let u=(a-r)/c-(o-r)/(c+d)+(o-a)/d,f=(o-a)/d-(l-a)/(d+h)+(l-o)/h;u*=d,f*=d,i(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Rm=new k,Cm=new k,zd=new Kf,Gd=new Kf,Hd=new Kf,Do=class extends In{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new k){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=i[(o-1)%r]:(Cm.subVectors(i[0],i[1]).add(i[0]),c=Cm);let h=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?d=i[(o+2)%r]:(Rm.subVectors(i[r-1],i[r-2]).add(i[r-1]),d=Rm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),zd.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,p,y,g),Gd.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,p,y,g),Hd.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,p,y,g)}else this.curveType==="catmullrom"&&(zd.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),Gd.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),Hd.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(zd.calc(l),Gd.calc(l),Hd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Im(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function f_(s,e){let t=1-s;return t*t*e}function p_(s,e){return 2*(1-s)*s*e}function m_(s,e){return s*s*e}function oo(s,e,t,n){return f_(s,e)+p_(s,t)+m_(s,n)}function g_(s,e){let t=1-s;return t*t*t*e}function y_(s,e){let t=1-s;return 3*t*t*s*e}function __(s,e){return 3*(1-s)*s*s*e}function x_(s,e){return s*s*s*e}function lo(s,e,t,n,i){return g_(s,e)+y_(s,t)+__(s,n)+x_(s,i)}var na=class extends In{constructor(e=new ee,t=new ee,n=new ee,i=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ee){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(lo(e,i.x,r.x,a.x,o.x),lo(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Po=class extends In{constructor(e=new k,t=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(lo(e,i.x,r.x,a.x,o.x),lo(e,i.y,r.y,a.y,o.y),lo(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ia=class extends In{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends In{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends In{constructor(e=new ee,t=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ee){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(oo(e,i.x,r.x,a.x),oo(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends In{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(oo(e,i.x,r.x,a.x),oo(e,i.y,r.y,a.y),oo(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],d=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(Im(o,l.x,c.x,d.x,h.x),Im(o,l.y,c.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ee().fromArray(i))}return this}},Ih=Object.freeze({__proto__:null,ArcCurve:Lo,CatmullRomCurve3:Do,CubicBezierCurve:na,CubicBezierCurve3:Po,EllipseCurve:$s,LineCurve:ia,LineCurve3:No,QuadraticBezierCurve:sa,QuadraticBezierCurve3:ra,SplineCurve:aa}),Uo=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ih[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ih[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},fs=class extends Uo{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ia(this.currentPoint.clone(),new ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new sa(this.currentPoint.clone(),new ee(e,t),new ee(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new na(this.currentPoint.clone(),new ee(e,t),new ee(n,i),new ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new aa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new $s(e,t,n,i,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ps=class extends fs{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new fs().fromJSON(i))}return this}};function v_(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=a0(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=T_(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let d=o,h=l;for(let u=t;u<i;u+=t){let f=s[u],p=s[u+1];f<o&&(o=f),p<l&&(l=p),f>d&&(d=f),p>h&&(h=p)}c=Math.max(d-o,h-l),c=c!==0?32767/c:0}return Fo(r,a,t,o,l,c,0),a}function a0(s,e,t,n,i){let r;if(i===U_(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=km(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=km(a/n|0,s[a],s[a+1],r);return r&&oa(r,r.next)&&(Bo(r),r=r.next),r}function js(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(oa(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Bo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fo(s,e,t,n,i,r,a){if(!s)return;!a&&r&&I_(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?M_(s,n,i,r):b_(s)){e.push(l.i,s.i,c.i),Bo(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=S_(js(s),e),Fo(s,e,t,n,i,r,2)):a===2&&w_(s,e,t,n,i,r):Fo(js(s),e,t,n,i,r,1);break}}}function b_(s){let e=s.prev,t=s,n=s.next;if(Nt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(i,r,a),h=Math.min(o,l,c),u=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=d&&p.x<=u&&p.y>=h&&p.y<=f&&io(i,o,r,l,a,c,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function M_(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Nt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,d=i.y,h=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(d,h,u),y=Math.max(o,l,c),g=Math.max(d,h,u),m=jd(f,p,e,t,n),_=jd(y,g,e,t,n),b=s.prevZ,v=s.nextZ;for(;b&&b.z>=m&&v&&v.z<=_;){if(b.x>=f&&b.x<=y&&b.y>=p&&b.y<=g&&b!==i&&b!==a&&io(o,d,l,h,c,u,b.x,b.y)&&Nt(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=y&&v.y>=p&&v.y<=g&&v!==i&&v!==a&&io(o,d,l,h,c,u,v.x,v.y)&&Nt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=y&&b.y>=p&&b.y<=g&&b!==i&&b!==a&&io(o,d,l,h,c,u,b.x,b.y)&&Nt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=y&&v.y>=p&&v.y<=g&&v!==i&&v!==a&&io(o,d,l,h,c,u,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function S_(s,e){let t=s;do{let n=t.prev,i=t.next.next;!oa(n,i)&&l0(n,t,t.next,i)&&Oo(n,i)&&Oo(i,n)&&(e.push(n.i,t.i,i.i),Bo(t),Bo(t.next),t=s=i),t=t.next}while(t!==s);return js(t)}function w_(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&D_(a,o)){let l=c0(a,o);a=js(a,a.next),l=js(l,l.next),Fo(a,e,t,n,i,r,0),Fo(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function T_(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=a0(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(L_(c))}i.sort(E_);for(let r=0;r<i.length;r++)t=A_(i[r],t);return t}function E_(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function A_(s,e){let t=R_(s,e);if(!t)return e;let n=c0(t,s);return js(n,n.next),js(t,t.next)}function R_(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(oa(s,t))return t;do{if(oa(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&o0(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);Oo(t,s)&&(h<d||h===d&&(t.x>a.x||t.x===a.x&&C_(a,t)))&&(a=t,d=h)}t=t.next}while(t!==o);return a}function C_(s,e){return Nt(s.prev,s,e.prev)<0&&Nt(e.next,s,s.next)<0}function I_(s,e,t,n){let i=s;do i.z===0&&(i.z=jd(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,k_(i)}function k_(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function jd(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function L_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function o0(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function io(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&o0(s,e,t,n,i,r,a,o)}function D_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!P_(s,e)&&(Oo(s,e)&&Oo(e,s)&&N_(s,e)&&(Nt(s.prev,s,e.prev)||Nt(s,e.prev,e))||oa(s,e)&&Nt(s.prev,s,s.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function oa(s,e){return s.x===e.x&&s.y===e.y}function l0(s,e,t,n){let i=th(Nt(s,e,t)),r=th(Nt(s,e,n)),a=th(Nt(t,n,s)),o=th(Nt(t,n,e));return!!(i!==r&&a!==o||i===0&&eh(s,t,e)||r===0&&eh(s,n,e)||a===0&&eh(t,s,n)||o===0&&eh(t,e,n))}function eh(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function th(s){return s>0?1:s<0?-1:0}function P_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&l0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Oo(s,e){return Nt(s.prev,s,s.next)<0?Nt(s,e,s.next)>=0&&Nt(s,s.prev,e)>=0:Nt(s,e,s.prev)<0||Nt(s,s.next,e)<0}function N_(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function c0(s,e){let t=Qd(s.i,s.x,s.y),n=Qd(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function km(s,e,t,n){let i=Qd(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Bo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Qd(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function U_(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var ef=class{static triangulate(e,t,n=2){return v_(e,t,n)}},Xn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Lm(e),Dm(n,e);let a=e.length;t.forEach(Lm);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Dm(n,t[l]);let o=ef.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Lm(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Dm(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var zo=class s extends je{constructor(e=new ps([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ce(i,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:F_,b,v=!1,M,S,x,w;if(m){b=m.getSpacedPoints(d),v=!0,u=!1;let se=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(d,se),S=new k,x=new k,w=new k}u||(g=0,f=0,p=0,y=0);let R=o.extractPoints(c),E=R.shape,I=R.holes;!Xn.isClockWise(E)&&(E=E.reverse());for(let se=0,de=I.length;se<de;se++){let he=I[se];Xn.isClockWise(he)&&(I[se]=he.reverse())}function L(se){let he=10000000000000001e-36,ke=se[0];for(let ge=1;ge<=se.length;ge++){let Ke=ge%se.length,Oe=se[Ke],Qe=Oe.x-ke.x,ot=Oe.y-ke.y,pt=Qe*Qe+ot*ot,U=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(ke.x),Math.abs(ke.y)),Ct=he*U*U;if(pt<=Ct){se.splice(Ke,1),ge--;continue}ke=Oe}}L(E),I.forEach(L);let B=I.length,G=E;for(let se=0;se<B;se++){let de=I[se];E=E.concat(de)}function V(se,de,he){return de||Ue("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(de,he)}let H=E.length;function Y(se,de,he){let ke,ge,Ke,Oe=se.x-de.x,Qe=se.y-de.y,ot=he.x-se.x,pt=he.y-se.y,U=Oe*Oe+Qe*Qe,Ct=Oe*pt-Qe*ot;if(Math.abs(Ct)>Number.EPSILON){let rt=Math.sqrt(U),ct=Math.sqrt(ot*ot+pt*pt),fe=de.x-Qe/rt,kt=de.y+Oe/rt,z=he.x-pt/ct,ie=he.y+ot/ct,C=((z-fe)*pt-(ie-kt)*ot)/(Oe*pt-Qe*ot);ke=fe+Oe*C-se.x,ge=kt+Qe*C-se.y;let T=ke*ke+ge*ge;if(T<=2)return new ee(ke,ge);Ke=Math.sqrt(T/2)}else{let rt=!1;Oe>Number.EPSILON?ot>Number.EPSILON&&(rt=!0):Oe<-Number.EPSILON?ot<-Number.EPSILON&&(rt=!0):Math.sign(Qe)===Math.sign(pt)&&(rt=!0),rt?(ke=-Qe,ge=Oe,Ke=Math.sqrt(U)):(ke=Oe,ge=Qe,Ke=Math.sqrt(U/2))}return new ee(ke/Ke,ge/Ke)}let q=[];for(let se=0,de=G.length,he=de-1,ke=se+1;se<de;se++,he++,ke++)he===de&&(he=0),ke===de&&(ke=0),q[se]=Y(G[se],G[he],G[ke]);let te=[],le,we=q.concat();for(let se=0,de=B;se<de;se++){let he=I[se];le=[];for(let ke=0,ge=he.length,Ke=ge-1,Oe=ke+1;ke<ge;ke++,Ke++,Oe++)Ke===ge&&(Ke=0),Oe===ge&&(Oe=0),le[ke]=Y(he[ke],he[Ke],he[Oe]);te.push(le),we=we.concat(le)}let We;if(g===0)We=Xn.triangulateShape(G,I);else{let se=[],de=[];for(let he=0;he<g;he++){let ke=he/g,ge=f*Math.cos(ke*Math.PI/2),Ke=p*Math.sin(ke*Math.PI/2)+y;for(let Oe=0,Qe=G.length;Oe<Qe;Oe++){let ot=V(G[Oe],q[Oe],Ke);Ge(ot.x,ot.y,-ge),ke===0&&se.push(ot)}for(let Oe=0,Qe=B;Oe<Qe;Oe++){let ot=I[Oe];le=te[Oe];let pt=[];for(let U=0,Ct=ot.length;U<Ct;U++){let rt=V(ot[U],le[U],Ke);Ge(rt.x,rt.y,-ge),ke===0&&pt.push(rt)}ke===0&&de.push(pt)}}We=Xn.triangulateShape(se,de)}let $=We.length,pe=p+y;for(let se=0;se<H;se++){let de=u?V(E[se],we[se],pe):E[se];v?(x.copy(M.normals[0]).multiplyScalar(de.x),S.copy(M.binormals[0]).multiplyScalar(de.y),w.copy(b[0]).add(x).add(S),Ge(w.x,w.y,w.z)):Ge(de.x,de.y,0)}for(let se=1;se<=d;se++)for(let de=0;de<H;de++){let he=u?V(E[de],we[de],pe):E[de];v?(x.copy(M.normals[se]).multiplyScalar(he.x),S.copy(M.binormals[se]).multiplyScalar(he.y),w.copy(b[se]).add(x).add(S),Ge(w.x,w.y,w.z)):Ge(he.x,he.y,h/d*se)}for(let se=g-1;se>=0;se--){let de=se/g,he=f*Math.cos(de*Math.PI/2),ke=p*Math.sin(de*Math.PI/2)+y;for(let ge=0,Ke=G.length;ge<Ke;ge++){let Oe=V(G[ge],q[ge],ke);Ge(Oe.x,Oe.y,h+he)}for(let ge=0,Ke=I.length;ge<Ke;ge++){let Oe=I[ge];le=te[ge];for(let Qe=0,ot=Oe.length;Qe<ot;Qe++){let pt=V(Oe[Qe],le[Qe],ke);v?Ge(pt.x,pt.y+b[d-1].y,b[d-1].x+he):Ge(pt.x,pt.y,h+he)}}}Te(),ze();function Te(){let se=i.length/3;if(u){let de=0,he=H*de;for(let ke=0;ke<$;ke++){let ge=We[ke];wt(ge[2]+he,ge[1]+he,ge[0]+he)}de=d+g*2,he=H*de;for(let ke=0;ke<$;ke++){let ge=We[ke];wt(ge[0]+he,ge[1]+he,ge[2]+he)}}else{for(let de=0;de<$;de++){let he=We[de];wt(he[2],he[1],he[0])}for(let de=0;de<$;de++){let he=We[de];wt(he[0]+H*d,he[1]+H*d,he[2]+H*d)}}n.addGroup(se,i.length/3-se,0)}function ze(){let se=i.length/3,de=0;me(G,de),de+=G.length;for(let he=0,ke=I.length;he<ke;he++){let ge=I[he];me(ge,de),de+=ge.length}n.addGroup(se,i.length/3-se,1)}function me(se,de){let he=se.length;for(;--he>=0;){let ke=he,ge=he-1;ge<0&&(ge=se.length-1);for(let Ke=0,Oe=d+g*2;Ke<Oe;Ke++){let Qe=H*Ke,ot=H*(Ke+1),pt=de+ke+Qe,U=de+ge+Qe,Ct=de+ge+ot,rt=de+ke+ot;He(pt,U,Ct,rt)}}}function Ge(se,de,he){l.push(se),l.push(de),l.push(he)}function wt(se,de,he){tt(se),tt(de),tt(he);let ke=i.length/3,ge=_.generateTopUV(n,i,ke-3,ke-2,ke-1);nt(ge[0]),nt(ge[1]),nt(ge[2])}function He(se,de,he,ke){tt(se),tt(de),tt(ke),tt(de),tt(he),tt(ke);let ge=i.length/3,Ke=_.generateSideWallUV(n,i,ge-6,ge-3,ge-2,ge-1);nt(Ke[0]),nt(Ke[1]),nt(Ke[3]),nt(Ke[1]),nt(Ke[2]),nt(Ke[3])}function tt(se){i.push(l[se*3+0]),i.push(l[se*3+1]),i.push(l[se*3+2])}function nt(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return O_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ih[i.type]().fromJSON(i)),new s(n,e.options)}},F_={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],d=e[i*3+1];return[new ee(r,a),new ee(o,l),new ee(c,d)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],h=e[n*3+2],u=e[i*3],f=e[i*3+1],p=e[i*3+2],y=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new ee(a,1-l),new ee(c,1-h),new ee(u,1-p),new ee(y,1-m)]:[new ee(o,1-l),new ee(d,1-h),new ee(f,1-p),new ee(g,1-m)]}};function O_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Go=class s extends Wi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ho=class s extends je{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=qe(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],d=1/t,h=new k,u=new ee,f=new k,p=new k,y=new k,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(p)}for(let _=0;_<=t;_++){let b=n+_*d*i,v=Math.sin(b),M=Math.cos(b);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*v,h.y=e[S].y,h.z=e[S].x*M,a.push(h.x,h.y,h.z),u.x=_/t,u.y=S/(e.length-1),o.push(u.x,u.y);let x=l[3*S+0]*v,w=l[3*S+1],R=l[3*S+0]*M;c.push(x,w,R)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let v=b+_*e.length,M=v,S=v+e.length,x=v+e.length+1,w=v+1;r.push(M,S,w),r.push(x,w,S)}this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(o,2)),this.setAttribute("normal",new Ce(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},la=class s extends Wi{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Mi=class s extends je{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,d=l+1,h=e/o,u=t/l,f=[],p=[],y=[],g=[];for(let m=0;m<d;m++){let _=m*u-a;for(let b=0;b<c;b++){let v=b*h-r;p.push(v,-_,0),y.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let b=_+c*m,v=_+c*(m+1),M=_+1+c*(m+1),S=_+1+c*m;f.push(b,v,S),f.push(v,M,S)}this.setIndex(f),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(y,3)),this.setAttribute("uv",new Ce(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Vo=class s extends je{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],d=[],h=e,u=(t-e)/i,f=new k,p=new ee;for(let y=0;y<=i;y++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,d.push(p.x,p.y)}h+=u}for(let y=0;y<i;y++){let g=y*(n+1);for(let m=0;m<n;m++){let _=m+g,b=_,v=_+n+1,M=_+n+2,S=_+1;o.push(b,v,S),o.push(v,M,S)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Wo=class s extends je{constructor(e=new ps([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let d=0;d<e.length;d++)c(e[d]),this.addGroup(o,l,d),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ce(i,3)),this.setAttribute("normal",new Ce(r,3)),this.setAttribute("uv",new Ce(a,2));function c(d){let h=i.length/3,u=d.extractPoints(t),f=u.shape,p=u.holes;Xn.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];Xn.isClockWise(_)===!0&&(p[g]=_.reverse())}let y=Xn.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){let _=f[g];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,m=y.length;g<m;g++){let _=y[g],b=_[0]+h,v=_[1]+h,M=_[2]+h;n.push(b,v,M),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return B_(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function B_(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Xi=class s extends je{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],h=new k,u=new k,f=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let _=[],b=m/n,v=a+b*o,M=e*Math.cos(v),S=Math.sqrt(e*e-M*M),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let R=w/t,E=i+R*r;h.x=-S*Math.cos(E),h.y=M,h.z=S*Math.sin(E),p.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),g.push(R+x,1-b),_.push(c++)}d.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let b=d[m][_+1],v=d[m][_],M=d[m+1][_],S=d[m+1][_+1];(m!==0||a>0)&&f.push(b,v,S),(m!==n-1||l<Math.PI)&&f.push(v,M,S)}this.setIndex(f),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(y,3)),this.setAttribute("uv",new Ce(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Xo=class s extends Wi{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Qs=class s extends je{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],d=[],h=[],u=new k,f=new k,p=new k;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let m=0;m<=i;m++){let _=m/i*r;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),p.subVectors(f,u).normalize(),d.push(p.x,p.y,p.z),h.push(m/i),h.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=i;g++){let m=(i+1)*y+g-1,_=(i+1)*(y-1)+g-1,b=(i+1)*(y-1)+g,v=(i+1)*y+g;l.push(m,_,v),l.push(_,b,v)}this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},qo=class s extends je{constructor(e=1,t=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],d=[],h=new k,u=new k,f=new k,p=new k,y=new k,g=new k,m=new k;for(let b=0;b<=n;++b){let v=b/n*r*Math.PI*2;_(v,r,a,e,f),_(v+.01,r,a,e,p),g.subVectors(p,f),m.addVectors(p,f),y.crossVectors(g,m),m.crossVectors(y,g),y.normalize(),m.normalize();for(let M=0;M<=i;++M){let S=M/i*Math.PI*2,x=-t*Math.cos(S),w=t*Math.sin(S);h.x=f.x+(x*m.x+w*y.x),h.y=f.y+(x*m.y+w*y.y),h.z=f.z+(x*m.z+w*y.z),l.push(h.x,h.y,h.z),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),d.push(b/n),d.push(M/i)}}for(let b=1;b<=n;b++)for(let v=1;v<=i;v++){let M=(i+1)*(b-1)+(v-1),S=(i+1)*b+(v-1),x=(i+1)*b+v,w=(i+1)*(b-1)+v;o.push(M,S,w),o.push(S,x,w)}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(d,2));function _(b,v,M,S,x){let w=Math.cos(b),R=Math.sin(b),E=M/v*b,I=Math.cos(E);x.x=S*(2+I)*.5*w,x.y=S*(2+I)*R*.5,x.z=S*Math.sin(E)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Yo=class s extends je{constructor(e=new ra(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new ee,d=new k,h=[],u=[],f=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Ce(h,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(f,2));function y(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),_(),m()}function g(b){d=e.getPointAt(b/t,d);let v=a.normals[b],M=a.binormals[b];for(let S=0;S<=i;S++){let x=S/i*Math.PI*2,w=Math.sin(x),R=-Math.cos(x);l.x=R*v.x+w*M.x,l.y=R*v.y+w*M.y,l.z=R*v.z+w*M.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=t;b++)for(let v=1;v<=i;v++){let M=(i+1)*(b-1)+(v-1),S=(i+1)*b+(v-1),x=(i+1)*b+v,w=(i+1)*(b-1)+v;p.push(M,S,w),p.push(S,x,w)}}function _(){for(let b=0;b<=t;b++)for(let v=0;v<=i;v++)c.x=b/t,c.y=v/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Ih[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},er=class extends je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new k,r=new k;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,d=l.length;c<d;++c){let h=l[c],u=h.start,f=h.count;for(let p=u,y=Math.min(o.count,u+f);p<y;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),_=o.getX(p+(g+1)%3);i.fromBufferAttribute(a,m),r.fromBufferAttribute(a,_),Pm(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let d=3*o+c,h=3*o+(c+1)%3;i.fromBufferAttribute(a,d),r.fromBufferAttribute(a,h),Pm(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Pm(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var Nm=Object.freeze({__proto__:null,BoxGeometry:bi,CapsuleGeometry:Ro,CircleGeometry:Co,ConeGeometry:ds,CylinderGeometry:Vi,DodecahedronGeometry:Io,EdgesGeometry:ko,ExtrudeGeometry:zo,IcosahedronGeometry:Go,LatheGeometry:Ho,OctahedronGeometry:la,PlaneGeometry:Mi,PolyhedronGeometry:Wi,RingGeometry:Vo,ShapeGeometry:Wo,SphereGeometry:Xi,TetrahedronGeometry:Xo,TorusGeometry:Qs,TorusKnotGeometry:qo,TubeGeometry:Yo,WireframeGeometry:er}),Zo=class extends Zt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Re(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function fr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Um(i))i.isRenderTargetTexture?(Se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Um(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function yn(s){let e={};for(let t=0;t<s.length;t++){let n=fr(s[t]);for(let i in n)e[i]=n[i]}return e}function Um(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function z_(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Jf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Pa={clone:fr,merge:yn},G_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends Zt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G_,this.fragmentShader=H_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=z_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Re().setHex(i.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new lt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ca=class extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ms=class extends Zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ri,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ko=class extends ms{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Jo=class extends Zt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Re(16777215),this.specular=new Re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ri,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$o=class extends Zt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Re(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ri,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jo=class extends Zt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ri,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Qo=class extends Zt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ri,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ha=class extends Zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ua=class extends Zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},el=class extends Zt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Re(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ri,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},tl=class extends Kt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function ri(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Br(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function h0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function tf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function u0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}function V_(s,e,t,n,i=30){let r=s.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],d=c.getValueSize(),h=[],u=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*i;if(!(p<t||p>=n)){h.push(c.times[f]);for(let y=0;y<d;++y)u.push(c.values[f*d+y])}}h.length!==0&&(c.times=ri(h,c.times.constructor),c.values=ri(u,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function W_(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(m){return m.name===o.name&&m.ValueTypeName===l});if(c===void 0)continue;let d=0,h=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=h/3);let u=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);let p=o.times.length-1,y;if(r<=o.times[0]){let m=d,_=h-d;y=o.values.slice(m,_)}else if(r>=o.times[p]){let m=p*h+d,_=m+h-d;y=o.values.slice(m,_)}else{let m=o.createInterpolant();m.evaluate(r),y=m.resultBuffer.slice()}l==="quaternion"&&new Wt().fromArray(y).normalize().conjugate().toArray(y);let g=c.times.length;for(let m=0;m<g;++m)if(l==="quaternion")for(let _=0;_<f;_+=4){let b=m*f+_;Wt.multiplyQuaternionsFlat(c.values,b,y,0,c.values,b)}else{let _=m*f+u,b=f-u*2;for(let v=0;v<b;++v)c.values[_+v]-=y[v]}}return s.blendMode=Pu,s}var kh=class{static convertArray(e,t){return ri(e,t)}static isTypedArray(e){return jg(e)}static hasTangents(e){return Br(e)}static getKeyframeOrder(e){return h0(e)}static sortedArray(e,t,n){return tf(e,t,n)}static flattenJSON(e,t,n,i){u0(e,t,n,i)}static subclip(e,t,n,i,r=30){return V_(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return W_(e,t,n,i)}},qi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends qi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ss,endingEnd:ss}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case rs:r=e,o=2*t-n;break;case Wr:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rs:a=e,l=2*n-t;break;case Wr:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),y=p*p,g=y*p,m=-u*g+2*u*y-u*p,_=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*p+1,b=(-1-f)*g+(1.5+f)*y+.5*p,v=f*g-f*y;for(let M=0;M!==o;++M)r[M]=m*a[d+M]+_*a[c+M]+b*a[l+M]+v*a[h+M];return r}},da=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(i-t),h=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*d;return r}},il=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},sl=class extends qi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let p=(n-t)/(i-t),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let u=o*2,f=e-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=f*u+p*2,_=h[m],b=h[m+1],v=e*u+p*2,M=d[v],S=d[v+1],x=q_(n,t,_,M,i);r[p]=d0(x,y,b,S,g)}return r}};function d0(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function X_(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function q_(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=d0(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=X_(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ri(t,this.TimeBufferType),this.values=ri(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ri(e.times,Array),values:ri(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Br(e.settings)&&(n.settings={inTangents:ri(e.settings.inTangents,Array),outTangents:ri(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case yo:t=this.InterpolantFactoryMethodLinear;break;case so:t=this.InterpolantFactoryMethodSmooth;break;case fh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Se("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return so;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Br(this.settings)&&(Fm(this.settings.inTangents,e),Fm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Br(this.settings)&&(Om(this.settings.inTangents,e),Om(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&jg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===so,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,f=h+n;for(let p=0;p!==n;++p){let y=t[h+p];if(y!==t[u+p]||y!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Br(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Fm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Om(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=yo;var Si=class extends Tn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Vr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}};fa.prototype.ValueTypeName="color";var tr=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}};tr.prototype.ValueTypeName="number";var rl=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let d=c+o;c!==d;c+=4)Wt.slerpFlat(r,0,a,c-o,a,c,l);return r}},nr=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends Tn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Vr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}};pa.prototype.ValueTypeName="vector";var gs=class{constructor(e="",t=-1,n=[],i=ic){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=$n(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Z_(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Tn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let d=h0(l);l=tf(l,1,d),c=tf(c,1,d),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new tr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],d=c.name.match(r);if(d&&d.length>1){let h=d[1],u=i[h];u||(i[h]=u=[]),u.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Y_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return tr;case"vector":case"vector2":case"vector3":case"vector4":return pa;case"color":return fa;case"quaternion":return nr;case"bool":case"boolean":return Si;case"string":return wi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Z_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Y_(s.type);if(s.times===void 0){let n=[],i=[];u0(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Br(s.settings)&&(t.settings={inTangents:ri(s.settings.inTangents,Float32Array),outTangents:ri(s.settings.outTangents,Float32Array)}),t}var ai={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Bm(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Bm(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Bm(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ma=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&i.onStart!==void 0&&i.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,i.onProgress!==void 0&&i.onProgress(d,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$f=new ma,rn=class{constructor(e){this.manager=e!==void 0?e:$f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bi={},nf=class extends Error{constructor(e,t){super(e),this.response=t}},Zn=class extends rn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ai.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:n,onError:i});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Se("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let d=Bi[e],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,y=0,g=new ReadableStream({start(m){_();function _(){h.read().then(({done:b,value:v})=>{if(b)m.close();else{y+=v.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:f});for(let S=0,x=d.length;S<x;S++){let w=d[S];w.onProgress&&w.onProgress(M)}m.enqueue(v),_()}},b=>{m.error(b)})}}});return new Response(g)}else throw new nf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ai.add(`file:${e}`,c);let d=Bi[e];delete Bi[e];for(let h=0,u=d.length;h<u;h++){let f=d[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let d=Bi[e];if(d===void 0)throw this.manager.itemError(e),c;delete Bi[e];for(let h=0,u=d.length;h<u;h++){let f=d[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Lh=class extends rn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Zn(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Ue(l),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=gs.parse(e[n]);t.push(i)}return t}},Dh=class extends rn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=[],o=new Ks,l=new Zn(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function d(h){l.load(e[h],function(u){let f=r.parse(u,!0);a[h]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(o.minFilter=Lt),o.image=a,o.format=f.format,o.needsUpdate=!0,t&&t(o))},n,i)}if(Array.isArray(e))for(let h=0,u=e.length;h<u;++h)d(h);else l.load(e,function(h){let u=r.parse(h,!0);if(u.isCubemap){let f=u.mipmaps.length/u.mipmapCount;for(let p=0;p<f;p++){a[p]={mipmaps:[]};for(let y=0;y<u.mipmapCount;y++)a[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+y]),a[p].format=u.format,a[p].width=u.width,a[p].height=u.height}o.image=a}else o.image.width=u.width,o.image.height=u.height,o.mipmaps=u.mipmaps;u.mipmapCount===1&&(o.minFilter=Lt),o.format=u.format,o.needsUpdate=!0,t&&t(o)},n,i);return o}},Dr=new WeakMap,ys=class extends rn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ai.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Dr.get(a);h===void 0&&(h=[],Dr.set(a,h)),h.push({onLoad:t,onError:i})}return a}let o=Yr("img");function l(){d(),t&&t(this);let h=Dr.get(this)||[];for(let u=0;u<h.length;u++){let f=h[u];f.onLoad&&f.onLoad(this)}Dr.delete(this),r.manager.itemEnd(e)}function c(h){d(),i&&i(h),ai.remove(`image:${e}`);let u=Dr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(h)}Dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ai.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Ph=class extends rn{constructor(e){super(e)}load(e,t,n,i){let r=new us;r.colorSpace=bn;let a=new ys(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(d){r.images[c]=d,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}},Nh=class extends rn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Sn,o=new Zn(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(d){i!==void 0?i(d):Ue(d);return}r._applyTexData(a,c),t&&t(a,c)},n,i),a}createDataTexture(e){let t=new Sn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Mn,e.wrapT=t.wrapT!==void 0?t.wrapT:Mn,e.magFilter=t.magFilter!==void 0?t.magFilter:Lt,e.minFilter=t.minFilter!==void 0?t.minFilter:Lt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Ai),t.mipmapCount===1&&(e.minFilter=Lt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Uh=class extends rn{constructor(e){super(e)}load(e,t,n,i){let r=new zt,a=new ys(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ci=class extends Mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ir=class extends ci{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vd=new Ze,zm=new k,Gm=new k,sr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zm.setFromMatrixPosition(e.matrixWorld),t.position.copy(zm),Gm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Vd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===as||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Vd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nh=new k,ih=new Wt,_i=new k,rr=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nh,ih,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nh,ih,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(nh,ih,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nh,ih,_i.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ns=new k,Hm=new ee,Vm=new ee,Vt=class extends rr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Hm,Vm),t.subVectors(Vm,Hm)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Os*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sf=class extends sr{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=zs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},al=class extends ci{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new sf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},rf=class extends sr{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},ol=class extends ci{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ar=class extends rr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},af=class extends sr{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_s=class extends ci{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new af}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ll=class extends ci{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},cl=class extends ci{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},ga=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new k)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*i)),t.addScaledVector(a[5],1.092548*(i*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*i),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*i),t.addScaledVector(a[5],2*.429043*i*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},hl=class extends ci{constructor(e=new ga,t=1){super(void 0,t),nn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Wm={},ul=class s extends rn{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,a=new Zn(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Ue(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:Zo,SpriteMaterial:cs,RawShaderMaterial:ca,ShaderMaterial:kn,PointsMaterial:hs,MeshPhysicalMaterial:Ko,MeshStandardMaterial:ms,MeshPhongMaterial:Jo,MeshToonMaterial:$o,MeshNormalMaterial:jo,MeshLambertMaterial:Qo,MeshDepthMaterial:ha,MeshDistanceMaterial:ua,MeshBasicMaterial:Yn,MeshMatcapMaterial:el,LineDashedMaterial:tl,LineBasicMaterial:Kt,Material:Zt,...Wm}[e],i;return n===void 0?(nn(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),i=new Zt):i=new n,i}static registerMaterial(e,t){Wm[e]=t}},ya=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},or=class extends je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ti=class extends qs{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},dl=class extends rn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Zn(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Ue(l),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(f,p){if(t[p]!==void 0)return t[p];let g=f.interleavedBuffers[p],m=r(f,g.buffer),_=Or(g.type,m),b;return g.isInstancedInterleavedBuffer?b=new Ti(_,g.stride,g.meshPerAttribute):b=new qs(_,g.stride),b.uuid=g.uuid,g.usage!==void 0&&b.setUsage(g.usage),t[p]=b,b}function r(f,p){if(n[p]!==void 0)return n[p];let g=f.arrayBuffers[p],m=new Uint32Array(g).buffer;return n[p]=m,m}let a=e.isInstancedBufferGeometry?new or:new je;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(a.instanceCount=e.instanceCount);let o=e.data.index;if(o!==void 0){let f=Or(o.type,o.array);a.setIndex(new yt(f,1))}let l=e.data.attributes;for(let f in l){let p=l[f],y;if(p.isInterleavedBufferAttribute){let g=i(e.data,p.data);y=new mn(g,p.itemSize,p.offset,p.normalized)}else{let g=Or(p.type,p.array);p.isInstancedBufferAttribute?y=new Hi(g,p.itemSize,p.normalized,p.meshPerAttribute):y=new yt(g,p.itemSize,p.normalized)}p.name!==void 0&&(y.name=p.name),p.usage!==void 0&&y.setUsage(p.usage),p.gpuType!==void 0&&(y.gpuType=p.gpuType),a.setAttribute(f,y)}let c=e.data.morphAttributes;if(c)for(let f in c){let p=c[f],y=[];for(let g=0,m=p.length;g<m;g++){let _=p[g],b;if(_.isInterleavedBufferAttribute){let v=i(e.data,_.data);b=new mn(v,_.itemSize,_.offset,_.normalized)}else{let v=Or(_.type,_.array);b=new yt(v,_.itemSize,_.normalized)}_.name!==void 0&&(b.name=_.name),_.usage!==void 0&&b.setUsage(_.usage),_.gpuType!==void 0&&(b.gpuType=_.gpuType),y.push(b)}a.morphAttributes[f]=y}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let h=e.data.groups||e.data.drawcalls||e.data.offsets;if(h!==void 0)for(let f=0,p=h.length;f!==p;++f){let y=h[f],g=y.count===null?1/0:y.count;a.addGroup(y.start,g,y.materialIndex)}let u=e.data.boundingSphere;return u!==void 0&&(a.boundingSphere=new Pt().fromJSON(u)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},Wd={},Fh=class extends rn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=this.path===""?ya.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new Zn(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(h){i!==void 0&&i(h),Ue("ObjectLoader: Can't parse "+e+".",h.message);return}let d=c.metadata;if(d===void 0||d.type===void 0||d.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),Ue("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?ya.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new Zn(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),d=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,d),this.bindLightTargets(c),t!==void 0){let h=!1;for(let u in a)if(a[u].data instanceof HTMLImageElement){h=!0;break}h===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,i,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){Wd[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new ps().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new So().fromJSON(e[r],i);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new dl;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in Nm?o=Nm[l.type].fromJSON(l,t):l.type in Wd?o=Wd[l.type].fromJSON(l,t):Se(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new ul;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=gs.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,d=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(d)}else return l.data?{data:Or(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new ma(t);r=new ys(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,d=e.length;c<d;c++){let h=e[c],u=h.url;if(Array.isArray(u)){let f=[];for(let p=0,y=u.length;p<y;p++){let g=u[p],m=o(g);m!==null&&(m instanceof HTMLImageElement?f.push(m):f.push(new Sn(m.data,m.width,m.height)))}i[h.uuid]=new Un(f)}else{let f=o(h.url);i[h.uuid]=new Un(f)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:Or(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){i=new ys(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let d=[];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=await r(f);p!==null&&(p instanceof HTMLImageElement?d.push(p):d.push(new Sn(p.data,p.width,p.height)))}n[l.uuid]=new Un(d)}else{let d=await r(l.url);n[l.uuid]=new Un(d)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(Se("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&Se('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&Se("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,d;Array.isArray(c)?(d=new us,c.length===6&&(d.needsUpdate=!0)):(c&&c.data?d=new Sn:d=new zt,c&&(d.needsUpdate=!0)),d.source=l,d.uuid=o.uuid,o.name!==void 0&&(d.name=o.name),o.mapping!==void 0&&(d.mapping=n(o.mapping,K_)),o.channel!==void 0&&(d.channel=o.channel),o.offset!==void 0&&d.offset.fromArray(o.offset),o.repeat!==void 0&&d.repeat.fromArray(o.repeat),o.center!==void 0&&d.center.fromArray(o.center),o.rotation!==void 0&&(d.rotation=o.rotation),o.wrap!==void 0&&(d.wrapS=n(o.wrap[0],Xm),d.wrapT=n(o.wrap[1],Xm)),o.format!==void 0&&(d.format=o.format),o.internalFormat!==void 0&&(d.internalFormat=o.internalFormat),o.type!==void 0&&(d.type=o.type),o.colorSpace!==void 0&&(d.colorSpace=o.colorSpace),o.minFilter!==void 0&&(d.minFilter=n(o.minFilter,qm)),o.magFilter!==void 0&&(d.magFilter=n(o.magFilter,qm)),o.anisotropy!==void 0&&(d.anisotropy=o.anisotropy),o.flipY!==void 0&&(d.flipY=o.flipY),o.generateMipmaps!==void 0&&(d.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(d.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(d.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(d.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(d.compareFunction=o.compareFunction),o.normalized!==void 0&&(d.normalized=o.normalized),o.userData!==void 0&&(d.userData=o.userData),i[o.uuid]=d}return i}parseObject(e,t,n,i,r){let a;function o(u){return t[u]===void 0&&Se("ObjectLoader: Undefined geometry",u),t[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let f=[];for(let p=0,y=u.length;p<y;p++){let g=u[p];n[g]===void 0&&Se("ObjectLoader: Undefined material",g),f.push(n[g])}return f}return n[u]===void 0&&Se("ObjectLoader: Undefined material",u),n[u]}}function c(u){return i[u]===void 0&&Se("ObjectLoader: Undefined texture",u),i[u]}let d,h;switch(e.type){case"Scene":a=new Xs,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new Re(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new vo(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new xo(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new Vt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new ar(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new ll(e.color,e.intensity);break;case"DirectionalLight":a=new _s(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new ol(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new cl(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new al(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=c(e.map));break;case"HemisphereLight":a=new ir(e.color,e.groundColor,e.intensity);break;case"LightProbe":let u=new ga().fromArray(e.sh);a=new hl(u,e.intensity);break;case"SkinnedMesh":d=o(e.geometry),h=l(e.material),a=new Mo(d,h),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":d=o(e.geometry),h=l(e.material),a=new Tt(d,h);break;case"InstancedMesh":d=o(e.geometry),h=l(e.material);let f=e.count,p=e.instanceMatrix,y=e.instanceColor;a=new wo(d,h,f),a.instanceMatrix=new Hi(new Float32Array(p.array),16),y!==void 0&&(a.instanceColor=new Hi(new Float32Array(y.array),y.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=c(e.morphTexture.uuid));break;case"BatchedMesh":d=o(e.geometry),h=l(e.material),a=new To(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,h),a.geometry=d,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(g=>{let m=null,_=null;return g.boundingBox!==void 0&&(m=new Dt().fromJSON(g.boundingBox)),g.boundingSphere!==void 0&&(_=new Pt().fromJSON(g.boundingSphere)),{...g,boundingBox:m,boundingSphere:_}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((g,m)=>g-m),a._availableGeometryIds=e.availableGeometryIds.slice().sort((g,m)=>g-m),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Pt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new Dt().fromJSON(e.boundingBox));break;case"LOD":a=new bo;break;case"Line":a=new On(o(e.geometry),l(e.material));break;case"LineLoop":a=new Eo(o(e.geometry),l(e.material));break;case"LineSegments":a=new Bn(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new Zs(o(e.geometry),l(e.material));break;case"Sprite":a=new Ys(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new Fn;break;case"Bone":a=new jr;break;default:a=new Mt}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new k().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let u=e.children;for(let f=0;f<u.length;f++)a.add(this.parseObject(u[f],t,n,i,r))}if(e.animations!==void 0){let u=e.animations;for(let f=0;f<u.length;f++){let p=u[f];a.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let u=e.levels;for(let f=0;f<u.length;f++){let p=u[f],y=a.getObjectByProperty("uuid",p.object);y!==void 0&&a.addLevel(y,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?Se("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new Mt}})}},K_={UVMapping:xl,CubeReflectionMapping:Kn,CubeRefractionMapping:Ei,EquirectangularReflectionMapping:hr,EquirectangularRefractionMapping:ur},Xm={RepeatWrapping:Gr,ClampToEdgeWrapping:Mn,MirroredRepeatWrapping:Hr},qm={NearestFilter:At,NearestMipmapNearestFilter:Ta,NearestMipmapLinearFilter:vl,LinearFilter:Lt,LinearMipmapNearestFilter:Au,LinearMipmapLinearFilter:Ai},Xd=new WeakMap,Oh=class extends rn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Se("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Se("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ai.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Xd.has(a)===!0?(i&&i(Xd.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ai.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Xd.set(l,c),ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ai.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},sh,_a=class{static getContext(){return sh===void 0&&(sh=new(window.AudioContext||window.webkitAudioContext)),sh}static setContext(e){sh=e}},Bh=class extends rn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Zn(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),d=_a.getContext(),h=e+"#decode";r.manager.itemStart(h),d.decodeAudioData(c,function(u){t(u),r.manager.itemEnd(h)}).catch(function(u){o(u),r.manager.itemEnd(h)})}catch(c){o(c)}},n,i);function o(l){i?i(l):Ue(l),r.manager.itemError(e)}}},Ym=new Ze,Zm=new Ze,Ls=new Ze,zh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Vt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Vt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Ls.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(Os*t.fov*.5)/t.zoom,o,l;Zm.elements[12]=-i,Ym.elements[12]=i,o=-a*t.aspect+r,l=a*t.aspect+r,Ls.elements[0]=2*t.near/(l-o),Ls.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Ls),o=-a*t.aspect-r,l=a*t.aspect-r,Ls.elements[0]=2*t.near/(l-o),Ls.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Ls)}this.cameraL.matrix.copy(e.matrixWorld).multiply(Zm),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(Ym),this.cameraR.matrixWorldNeedsUpdate=!0}},Pr=-90,Nr=1,lr=class extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Vt(Pr,Nr,e,t);i.layers=this.layers,this.add(i);let r=new Vt(Pr,Nr,e,t);r.layers=this.layers,this.add(r);let a=new Vt(Pr,Nr,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Pr,Nr,e,t);o.layers=this.layers,this.add(o);let l=new Vt(Pr,Nr,e,t);l.layers=this.layers,this.add(l);let c=new Vt(Pr,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===as)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fl=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},pl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=J_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function J_(){this._document.hidden===!1&&this.reset()}var Ds=new k,qd=new Wt,$_=new k,Ps=new k,Ns=new k,Gh=class extends Mt{constructor(){super(),this.type="AudioListener",this.context=_a.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new pl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Ds,qd,$_),Ps.set(0,0,-1).applyQuaternion(qd),Ns.set(0,1,0).applyQuaternion(qd),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Ds.x,n),t.positionY.linearRampToValueAtTime(Ds.y,n),t.positionZ.linearRampToValueAtTime(Ds.z,n),t.forwardX.linearRampToValueAtTime(Ps.x,n),t.forwardY.linearRampToValueAtTime(Ps.y,n),t.forwardZ.linearRampToValueAtTime(Ps.z,n),t.upX.linearRampToValueAtTime(Ns.x,n),t.upY.linearRampToValueAtTime(Ns.y,n),t.upZ.linearRampToValueAtTime(Ns.z,n)}else t.setPosition(Ds.x,Ds.y,Ds.z),t.setOrientation(Ps.x,Ps.y,Ps.z,Ns.x,Ns.y,Ns.z)}},ml=class extends Mt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){Se("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Se("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Se("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){Se("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){Se("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Se("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){Se("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(Se("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Us=new k,Km=new Wt,j_=new k,Fs=new k,Hh=class extends ml{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Us,Km,j_),Fs.set(0,0,1).applyQuaternion(Km);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Us.x,n),t.positionY.linearRampToValueAtTime(Us.y,n),t.positionZ.linearRampToValueAtTime(Us.z,n),t.orientationX.linearRampToValueAtTime(Fs.x,n),t.orientationY.linearRampToValueAtTime(Fs.y,n),t.orientationZ.linearRampToValueAtTime(Fs.z,n)}else t.setPosition(Us.x,Us.y,Us.z),t.setOrientation(Fs.x,Fs.y,Fs.z)}},Vh=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},gl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Wt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;Wt.multiplyQuaternionsFlat(e,a,e,t,e,n),Wt.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},jf="\\[\\]\\.:\\/",Q_=new RegExp("["+jf+"]","g"),Qf="[^"+jf+"]",ex="[^"+jf.replace("\\.","")+"]",tx=/((?:WC+[\/:])*)/.source.replace("WC",Qf),nx=/(WCOD+)?/.source.replace("WCOD",ex),ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qf),sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qf),rx=new RegExp("^"+tx+nx+ix+sx+"$"),ax=["material","materials","bones","map"],rh=["__proto__","constructor","prototype"],of=class{constructor(e,t,n){let i=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q_,"")}static parseTrackName(e){let t=rx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ax.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Se("PropertyBinding: No target node found for track: "+this.path+".");return}if(rh.includes(n)||rh.includes(t.objectIndex)||rh.includes(i)||rh.includes(r)){Ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=of;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=$n(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let d=0,h=arguments.length;d!==h;++d){let u=arguments[d],f=u.uuid,p=t[f];if(p===void 0){p=l++,t[f]=p,e.push(u);for(let y=0,g=a;y!==g;++y)r[y].push(new bt(u,n[y],i[y]))}else if(p<c){o=e[p];let y=--c,g=e[y];t[g.uuid]=p,e[p]=g,t[f]=y,e[y]=u;for(let m=0,_=a;m!==_;++m){let b=r[m],v=b[y],M=b[p];b[p]=v,M===void 0&&(M=new bt(u,n[m],i[m])),b[y]=M}}else e[p]!==o&&Ue("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,d=t[c];if(d!==void 0&&d>=r){let h=r++,u=e[h];t[u.uuid]=d,e[d]=u,t[c]=h,e[h]=l;for(let f=0,p=i;f!==p;++f){let y=n[f],g=y[h],m=y[d];y[d]=g,y[h]=m}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],d=c.uuid,h=t[d];if(h!==void 0)if(delete t[d],h<r){let u=--r,f=e[u],p=--a,y=e[p];h!==u&&(t[f.uuid]=h),e[h]=f,u!==p&&(t[y.uuid]=u),e[u]=y,e.pop();for(let g=0,m=i;g!==m;++g){let _=n[g],b=_[u],v=_[p];_[h]=b,_[u]=v,_.pop()}}else{let u=--a,f=e[u];h!==u&&(t[f.uuid]=h),e[h]=f,e.pop();for(let p=0,y=i;p!==y;++p){let g=n[p];g[h]=g[u],g.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,d=this.nCachedObjects_,h=new Array(c);i=r.length,n[e]=i,a.push(e),o.push(t),r.push(h);for(let u=d,f=l.length;u!==f;++u){let p=l[u];h[u]=new bt(p,e,t)}return h}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},yl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:ss,endingEnd:ss};for(let c=0;c!==a;++c){let d=r[c].createInterpolant(null);o[c]=d,d.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Nf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Pu:for(let d=0,h=l.length;d!==h;++d)l[d].evaluate(a),c[d].accumulateAdditive(o);break;case ic:default:for(let d=0,h=l.length;d!==h;++d)l[d].evaluate(a),c[d].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===Uf;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Pf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=rs,i.endingEnd=rs):(e?i.endingStart=this.zeroSlopeAtStart?rs:ss:i.endingStart=Wr,t?i.endingEnd=this.zeroSlopeAtEnd?rs:ss:i.endingEnd=Wr),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},ox=new Float32Array(1),Xh=class extends Cn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,d=c.get(l);d===void 0&&(d=new Map,c.set(l,d));for(let h=0;h!==r;++h){let u=i[h],f=u.name,p=d.get(f);if(p!==void 0)++p.referenceCount,a[h]=p;else{if(p=a[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let y=t&&t._propertyBindings[h].binding.parsedPath;p=new gl(bt.create(n,f,y),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[h]=p}o[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],d=e._byClipCacheIndex;c._byClipCacheIndex=d,l[d]=c,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,u=(e._localRoot||this._root).uuid;h.delete(u),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(t);a===void 0&&(a=new Map,i.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new da(new Float32Array(2),new Float32Array(2),1,ox),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?gs.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=ic),l!==void 0){let h=l.actionByRoot.get(r);if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let d=new yl(this,a,t,n);return this._bindAction(d,c),this._addInactiveAction(d,o,r),d}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?gs.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let d=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=d,t[d]=h,t.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},qh=class extends Kr{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Hs(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},Yh=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},lx=0,Zh=class extends Cn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:lx++}),this.name="",this.usage=sc,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=t[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Kh=class{constructor(e,t,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Jm=new Ze,xa=class{constructor(e,t,n=0,i=1/0){this.ray=new li(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jm),this}intersectObject(e,t=!0,n=[]){return lf(e,this,n,t),n.sort($m),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)lf(e[i],this,n,t);return n.sort($m),n}};function $m(s,e){return s.distance-e.distance}function lf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)lf(r[a],e,t,!0)}}var Jh=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Se("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Yi=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},$h=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},jh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},jm=new ee,_l=class{constructor(e=new ee(1/0,1/0),t=new ee(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Qm=new k,ah=new k,Ur=new k,Fr=new k,Yd=new k,cx=new k,hx=new k,va=class{constructor(e=new k,t=new k){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Qm.subVectors(e,this.start),ah.subVectors(this.end,this.start);let n=ah.dot(ah);if(n===0)return 0;let r=ah.dot(Qm)/n;return t&&(r=qe(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=cx,n=hx){let i=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,d=e.end;Ur.subVectors(c,o),Fr.subVectors(d,l),Yd.subVectors(o,l);let h=Ur.dot(Ur),u=Fr.dot(Fr),f=Fr.dot(Yd);if(h<=i&&u<=i)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(h<=i)r=0,a=f/u,a=qe(a,0,1);else{let p=Ur.dot(Yd);if(u<=i)a=0,r=qe(-p/h,0,1);else{let y=Ur.dot(Fr),g=h*u-y*y;g!==0?r=qe((y*f-p*u)/g,0,1):r=0,a=(y*r+f)/u,a<0?(a=0,r=qe(-p/h,0,1)):a>1&&(a=1,r=qe((y-p)/h,0,1))}}return t.copy(o).addScaledVector(Ur,r),n.copy(l).addScaledVector(Fr,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},eg=new k,Qh=class extends Mt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new je,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,d=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(d),Math.sin(d),1)}n.setAttribute("position",new Ce(i,3));let r=new Kt({fog:!1,toneMapped:!1});this.cone=new Bn(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),eg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(eg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},is=new k,oh=new Ze,Zd=new Ze,eu=class extends Bn{constructor(e){let t=f0(e),n=new je,i=[],r=[];for(let c=0;c<t.length;c++){let d=t[c];d.parent&&d.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Ce(i,3)),n.setAttribute("color",new Ce(r,3));let a=new Kt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new Re(255),l=new Re(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Zd.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(oh.multiplyMatrices(Zd,o.matrixWorld),is.setFromMatrixPosition(oh),i.setXYZ(a,is.x,is.y,is.z),oh.multiplyMatrices(Zd,o.parent.matrixWorld),is.setFromMatrixPosition(oh),i.setXYZ(a+1,is.x,is.y,is.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function f0(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...f0(s.children[t]));return e}var tu=class extends Tt{constructor(e,t,n){let i=new Xi(t,4,2),r=new Yn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},ux=new k,tg=new Re,ng=new Re,nu=class extends Mt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new la(t);i.rotateY(Math.PI*.5),this.material=new Yn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new yt(a,3)),this.add(new Tt(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");tg.copy(this.light.color),ng.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?tg:ng;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(ux.setFromMatrixPosition(this.light.matrixWorld).negate())}},iu=class extends Bn{constructor(e=10,t=10,n=4473924,i=8947848){n=new Re(n),i=new Re(i);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,f=0,p=-o;u<=t;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let y=u===r?n:i;y.toArray(c,f),f+=3,y.toArray(c,f),f+=3,y.toArray(c,f),f+=3,y.toArray(c,f),f+=3}let d=new je;d.setAttribute("position",new Ce(l,3)),d.setAttribute("color",new Ce(c,3));let h=new Kt({vertexColors:!0,toneMapped:!1});super(d,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},su=class extends Bn{constructor(e=10,t=16,n=8,i=64,r=4473924,a=8947848){r=new Re(r),a=new Re(a);let o=[],l=[];if(t>1)for(let h=0;h<t;h++){let u=h/t*(Math.PI*2),f=Math.sin(u)*e,p=Math.cos(u)*e;o.push(0,0,0),o.push(f,0,p);let y=h&1?r:a;l.push(y.r,y.g,y.b),l.push(y.r,y.g,y.b)}for(let h=0;h<n;h++){let u=h&1?r:a,f=e-e/n*h;for(let p=0;p<i;p++){let y=p/i*(Math.PI*2),g=Math.sin(y)*f,m=Math.cos(y)*f;o.push(g,0,m),l.push(u.r,u.g,u.b),y=(p+1)/i*(Math.PI*2),g=Math.sin(y)*f,m=Math.cos(y)*f,o.push(g,0,m),l.push(u.r,u.g,u.b)}}let c=new je;c.setAttribute("position",new Ce(o,3)),c.setAttribute("color",new Ce(l,3));let d=new Kt({vertexColors:!0,toneMapped:!1});super(c,d),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ig=new k,lh=new k,sg=new k,ru=class extends Mt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new je;i.setAttribute("position",new Ce([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new Kt({fog:!1,toneMapped:!1});this.lightPlane=new On(i,r),this.add(this.lightPlane),i=new je,i.setAttribute("position",new Ce([0,0,0,0,0,1],3)),this.targetLine=new On(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),ig.setFromMatrixPosition(this.light.matrixWorld),lh.setFromMatrixPosition(this.light.target.matrixWorld),sg.subVectors(lh,ig),this.lightPlane.lookAt(lh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(lh),this.targetLine.scale.z=sg.length()}},ch=new k,Bt=new rr,au=class extends Bn{constructor(e){let t=new je,n=new Kt({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,y){l(p),l(y)}function l(p){i.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}t.setAttribute("position",new Ce(i,3)),t.setAttribute("color",new Ce(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Re(16755200),d=new Re(16711680),h=new Re(43775),u=new Re(16777215),f=new Re(3355443);this.setColors(c,d,h,u,f)}setColors(e,t,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,a;if(Bt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Rn)r=-1,a=1;else if(this.camera.coordinateSystem===as)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Ht("c",t,e,Bt,0,0,r),Ht("t",t,e,Bt,0,0,a),Ht("n1",t,e,Bt,-n,-i,r),Ht("n2",t,e,Bt,n,-i,r),Ht("n3",t,e,Bt,-n,i,r),Ht("n4",t,e,Bt,n,i,r),Ht("f1",t,e,Bt,-n,-i,a),Ht("f2",t,e,Bt,n,-i,a),Ht("f3",t,e,Bt,-n,i,a),Ht("f4",t,e,Bt,n,i,a),Ht("u1",t,e,Bt,n*.7,i*1.1,r),Ht("u2",t,e,Bt,-n*.7,i*1.1,r),Ht("u3",t,e,Bt,0,i*2,r),Ht("cf1",t,e,Bt,-n,0,a),Ht("cf2",t,e,Bt,n,0,a),Ht("cf3",t,e,Bt,0,-i,a),Ht("cf4",t,e,Bt,0,i,a),Ht("cn1",t,e,Bt,-n,0,r),Ht("cn2",t,e,Bt,n,0,r),Ht("cn3",t,e,Bt,0,-i,r),Ht("cn4",t,e,Bt,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Ht(s,e,t,n,i,r,a){ch.set(i,r,a).unproject(n);let o=e[s];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,d=o.length;c<d;c++)l.setXYZ(o[c],ch.x,ch.y,ch.z)}}var hh=new Dt,ou=class extends Bn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new je;r.setIndex(new yt(n,1)),r.setAttribute("position",new yt(i,3)),super(r,new Kt({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&hh.setFromObject(this.object),hh.isEmpty())return;let e=hh.min,t=hh.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},lu=class extends Bn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new je;r.setIndex(new yt(n,1)),r.setAttribute("position",new Ce(i,3)),super(r,new Kt({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},cu=class extends On{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new je;a.setAttribute("position",new Ce(r,3)),a.computeBoundingSphere(),super(a,new Kt({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new je;l.setAttribute("position",new Ce(o,3)),l.computeBoundingSphere(),this.add(new Tt(l,new Yn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},rg=new k,uh,Kd,hu=class extends Mt{constructor(e=new k(0,0,1),t=new k(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",uh===void 0&&(uh=new je,uh.setAttribute("position",new Ce([0,0,0,0,1,0],3)),Kd=new ds(.5,1,5,1),Kd.translate(0,-.5,0)),this.position.copy(t),this.line=new On(uh,new Kt({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Tt(Kd,new Yn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{rg.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(rg,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},uu=class extends Bn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new je;i.setAttribute("position",new Ce(t,3)),i.setAttribute("color",new Ce(n,3));let r=new Kt({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new Re,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},du=class{constructor(){this.type="ShapePath",this.color=new Re,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new fs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let d=!1,h=c.length;for(let u=0,f=h-1;u<h;f=u++){let p=c[u],y=c[f];p.y>l.y!=y.y>l.y&&l.x<(y.x-p.x)*(l.y-p.y)/(y.y-p.y)+p.x&&(d=!d)}return d}function t(l,c){let d=c.getCenter(new ee);if(e(d,l))return d;let h=d.y,u=[],f=l.length;for(let p=0;p<f;p++){let y=l[p],g=l[(p+1)%f];if(y.y>h!=g.y>h){let m=y.x+(h-y.y)*(g.x-y.x)/(g.y-y.y);u.push(m)}}return u.length>1&&(u.sort((p,y)=>p-y),d.x=(u[0]+u[1])/2),d}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Se('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let d=Xn.area(c);if(d===0)continue;let h=new _l;for(let u=0;u<c.length;u++)h.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:h,interiorPoint:t(c,h),absArea:Math.abs(d),winding:d<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],d=0;for(let h=l-1;h>=0;h--){let u=r[h];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,d=u.winding,c.winding+=d;break}}i(c.winding)===i(d)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new ps;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let d=new fs;d.curves=l.subPath.curves,c.holes.push(d)}return a}},ba=class extends Cn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},zi=dx();function dx(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,d=0;for(;(c&8388608)===0;)c<<=1,d-=8388608;c&=-8388609,d+=947912704,r[l]=c|d}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function fx(s){Math.abs(s)>65504&&Se("DataUtils.toHalfFloat(): Value out of range."),s=qe(s,-65504,65504),zi.floatView[0]=s;let e=zi.uint32View[0],t=e>>23&511;return zi.baseTable[t]+((e&8388607)>>zi.shiftTable[t])}function px(s){let e=s>>10;return zi.uint32View[0]=zi.mantissaTable[zi.offsetTable[e]+(s&1023)]+zi.exponentTable[e],zi.floatView[0]}var fu=class{static toHalfFloat(e){return fx(e)}static fromHalfFloat(e){return px(e)}};function mx(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function gx(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function yx(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function zu(s,e,t,n){let i=_x(n);switch(t){case Lu:return s*e;case wl:return s*e/i.components*i.byteLength;case Ea:return s*e/i.components*i.byteLength;case $i:return s*e*2/i.components*i.byteLength;case Tl:return s*e*2/i.components*i.byteLength;case Du:return s*e*3/i.components*i.byteLength;case wn:return s*e*4/i.components*i.byteLength;case El:return s*e*4/i.components*i.byteLength;case Aa:case Ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Ia:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Il:return Math.max(s,16)*Math.max(e,8)/4;case Al:case Cl:return Math.max(s,8)*Math.max(e,8)/2;case kl:case Ll:case Pl:case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Dl:case ka:case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case $l:case jl:case Ql:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ec:case tc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case La:case nc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _x(s){switch(s){case En:case Ru:return{byteLength:1,components:1};case dr:case Cu:case Jn:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case Hn:case bl:case sn:return{byteLength:4,components:1};case Iu:case ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var pu=class{static contain(e,t){return mx(e,t)}static cover(e,t){return gx(e,t)}static fill(e){return yx(e)}static getByteLength(e,t,n,i){return zu(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function N0(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function xx(s){let e=new WeakMap;function t(l,c){let d=l.array,h=l.usage,u=d.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,d,h),l.onUploadCallback();let p;if(d instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)p=s.HALF_FLOAT;else if(d instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)p=s.SHORT;else if(d instanceof Uint32Array)p=s.UNSIGNED_INT;else if(d instanceof Int32Array)p=s.INT;else if(d instanceof Int8Array)p=s.BYTE;else if(d instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:p,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,d){let h=c.array,u=c.updateRanges;if(s.bindBuffer(d,l),u.length===0)s.bufferSubData(d,0,h);else{u.sort(i);let f=0;for(let p=1;p<u.length;p++){let y=u[f],g=u[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,y=u.length;p<y;p++){let g=u[p];s.bufferSubData(d,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ex=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Dx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Px=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Vx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Wx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$x=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,nv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,av=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ov=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,uv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,dv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,_v=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ev=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Cv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Uv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ov=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Kv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,nb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ib=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,sb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,rb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ab=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ob=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,cb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ub=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,db=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,fb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,pb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_b=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Eb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ab=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Rb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ib=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Db=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Pb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ub=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ob=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Gb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Wb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$b=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,st={alphahash_fragment:vx,alphahash_pars_fragment:bx,alphamap_fragment:Mx,alphamap_pars_fragment:Sx,alphatest_fragment:wx,alphatest_pars_fragment:Tx,aomap_fragment:Ex,aomap_pars_fragment:Ax,batching_pars_vertex:Rx,batching_vertex:Cx,begin_vertex:Ix,beginnormal_vertex:kx,bsdfs:Lx,iridescence_fragment:Dx,bumpmap_pars_fragment:Px,clipping_planes_fragment:Nx,clipping_planes_pars_fragment:Ux,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Ox,color_fragment:Bx,color_pars_fragment:zx,color_pars_vertex:Gx,color_vertex:Hx,common:Vx,defaultnormal_vertex:Wx,displacementmap_pars_vertex:Xx,displacementmap_vertex:qx,emissivemap_fragment:Yx,emissivemap_pars_fragment:Zx,colorspace_fragment:Kx,colorspace_pars_fragment:Jx,envmap_fragment:$x,envmap_common_pars_fragment:jx,envmap_pars_fragment:Qx,envmap_pars_vertex:ev,envmap_physical_pars_fragment:uv,envmap_vertex:tv,fog_vertex:nv,fog_pars_vertex:iv,fog_fragment:sv,fog_pars_fragment:rv,gradientmap_pars_fragment:av,lightmap_pars_fragment:ov,lights_lambert_fragment:lv,lights_lambert_pars_fragment:cv,lights_pars_begin:hv,lights_toon_fragment:dv,lights_toon_pars_fragment:fv,lights_phong_fragment:pv,lights_phong_pars_fragment:mv,lights_physical_fragment:gv,lights_physical_pars_fragment:yv,lights_fragment_begin:_v,lights_fragment_maps:xv,lights_fragment_end:vv,lightprobes_pars_fragment:bv,logdepthbuf_fragment:Mv,logdepthbuf_pars_fragment:Sv,logdepthbuf_pars_vertex:wv,logdepthbuf_vertex:Tv,map_fragment:Ev,map_pars_fragment:Av,map_particle_fragment:Rv,map_particle_pars_fragment:Cv,metalnessmap_fragment:Iv,metalnessmap_pars_fragment:kv,morphinstance_vertex:Lv,morphcolor_vertex:Dv,morphnormal_vertex:Pv,morphtarget_pars_vertex:Nv,morphtarget_vertex:Uv,normal_fragment_begin:Fv,normal_fragment_maps:Ov,normal_pars_fragment:Bv,normal_pars_vertex:zv,normal_vertex:Gv,normalmap_pars_fragment:Hv,clearcoat_normal_fragment_begin:Vv,clearcoat_normal_fragment_maps:Wv,clearcoat_pars_fragment:Xv,iridescence_pars_fragment:qv,opaque_fragment:Yv,packing:Zv,premultiplied_alpha_fragment:Kv,project_vertex:Jv,dithering_fragment:$v,dithering_pars_fragment:jv,roughnessmap_fragment:Qv,roughnessmap_pars_fragment:eb,shadowmap_pars_fragment:tb,shadowmap_pars_vertex:nb,shadowmap_vertex:ib,shadowmask_pars_fragment:sb,skinbase_vertex:rb,skinning_pars_vertex:ab,skinning_vertex:ob,skinnormal_vertex:lb,specularmap_fragment:cb,specularmap_pars_fragment:hb,tonemapping_fragment:ub,tonemapping_pars_fragment:db,transmission_fragment:fb,transmission_pars_fragment:pb,uv_pars_fragment:mb,uv_pars_vertex:gb,uv_vertex:yb,worldpos_vertex:_b,background_vert:xb,background_frag:vb,backgroundCube_vert:bb,backgroundCube_frag:Mb,cube_vert:Sb,cube_frag:wb,depth_vert:Tb,depth_frag:Eb,distance_vert:Ab,distance_frag:Rb,equirect_vert:Cb,equirect_frag:Ib,linedashed_vert:kb,linedashed_frag:Lb,meshbasic_vert:Db,meshbasic_frag:Pb,meshlambert_vert:Nb,meshlambert_frag:Ub,meshmatcap_vert:Fb,meshmatcap_frag:Ob,meshnormal_vert:Bb,meshnormal_frag:zb,meshphong_vert:Gb,meshphong_frag:Hb,meshphysical_vert:Vb,meshphysical_frag:Wb,meshtoon_vert:Xb,meshtoon_frag:qb,points_vert:Yb,points_frag:Zb,shadow_vert:Kb,shadow_frag:Jb,sprite_vert:$b,sprite_frag:jb},Ua=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new us(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new bi(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:xs});r.uniforms.tEquirect.value=t;let a=new Tt(i,r),o=t.minFilter;return t.minFilter===Ai&&(t.minFilter=Lt),new lr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Vu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new lr(1,10,null),this._boxMesh=new Tt(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Kn||e.mapping===Ei?(this._cubemapMaterial===null&&(this._cubemapMaterial=m0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=p0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wu(s,e,t){return new Ua(s,{minFilter:Ai,generateMipmaps:e,type:Jn,colorSpace:Xr,depthBuffer:t})}function Fa(s,e,t){return new kn({name:s,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:gn,blending:xs,depthTest:!1,depthWrite:!1})}function p0(s){return Fa(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function m0(s){return Fa(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qb=256,g0=256,eM=512,np=class{constructor(e){this._cubeMapGenerator=new Vu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(rc(6/r),16),Qb),o=Math.min(2*a,g0),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wu(a,!1,!1),n.texture.minFilter=Lt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=tM());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Kn||e.mapping===Ei?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(rc(i),g0),eM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function tM(){return Fa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ve={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},_n={basic:{uniforms:yn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:yn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:yn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:yn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:yn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Re(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:yn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:yn([ve.points,ve.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:yn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:yn([ve.common,ve.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:yn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:yn([ve.sprite,ve.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:yn([ve.common,ve.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:yn([ve.lights,ve.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};_n.physical={uniforms:yn([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Gu={r:0,b:0,g:0},nM=new Ze,U0=new $e;U0.set(-1,0,0,0,1,0,0,0,1);function iM(s,e,t,n,i,r){let a=new Re(0),o=i===!0?0:1,l,c,d=null,h=0,u=null,f=new WeakMap,p=null;function y(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Kn||x===Ei||x===hr||x===ur)&&M.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(M):S=e.get(S)}return S}function g(M){let S=M.background,x=f.get(M);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(M,x));let w=M.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==w){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new np(s)),x.renderTarget=p.fromTexture(S,w,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function m(M){let S=!1,x=y(M);x===null?b(a,o):x&&x.isColor&&(b(x,1),S=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(M,S){let x=y(S);x&&x.isCubeTexture?(c===void 0&&(c=new Tt(new bi(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:fr(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nM.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(U0),c.material.toneMapped=ut.getTransfer(x.colorSpace)!==xt,(d!==x||h!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,d=x,h=x.version,u=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Tt(new Mi(2,2),new kn({name:"BackgroundMaterial",uniforms:fr(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ut.getTransfer(x.colorSpace)!==xt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,d=x,h=x.version,u=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function b(M,S){M.getRGB(Gu,Jf(s)),t.buffers.color.setClear(Gu.r,Gu.g,Gu.b,S,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,b(a,o)},render:m,addToRenderList:_,dispose:v}}function sM(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(I,D,L,B,G){let V=!1,H=h(I,B,L,D);r!==H&&(r=H,c(r.object)),V=f(I,B,L,G),V&&p(I,B,L,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(I,D,L,B),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function d(I){return s.deleteVertexArray(I)}function h(I,D,L,B){let G=B.wireframe===!0,V=n[D.id];V===void 0&&(V={},n[D.id]=V);let H=I.isInstancedMesh===!0?I.id:0,Y=V[H];Y===void 0&&(Y={},V[H]=Y);let q=Y[L.id];q===void 0&&(q={},Y[L.id]=q);let te=q[G];return te===void 0&&(te=u(l()),q[G]=te),te}function u(I){let D=[],L=[],B=[];for(let G=0;G<t;G++)D[G]=0,L[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:B,object:I,attributes:{},index:null}}function f(I,D,L,B){let G=r.attributes,V=D.attributes,H=0,Y=L.getAttributes();for(let q in Y)if(Y[q].location>=0){let le=G[q],we=V[q];if(we===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(we=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(we=I.instanceColor)),le===void 0||le.attribute!==we||we&&le.data!==we.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function p(I,D,L,B){let G={},V=D.attributes,H=0,Y=L.getAttributes();for(let q in Y)if(Y[q].location>=0){let le=V[q];le===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(le=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(le=I.instanceColor));let we={};we.attribute=le,le&&le.data&&(we.data=le.data),G[q]=we,H++}r.attributes=G,r.attributesNum=H,r.index=B}function y(){let I=r.newAttributes;for(let D=0,L=I.length;D<L;D++)I[D]=0}function g(I){m(I,0)}function m(I,D){let L=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;L[I]=1,B[I]===0&&(s.enableVertexAttribArray(I),B[I]=1),G[I]!==D&&(s.vertexAttribDivisor(I,D),G[I]=D)}function _(){let I=r.newAttributes,D=r.enabledAttributes;for(let L=0,B=D.length;L<B;L++)D[L]!==I[L]&&(s.disableVertexAttribArray(L),D[L]=0)}function b(I,D,L,B,G,V,H){H===!0?s.vertexAttribIPointer(I,D,L,G,V):s.vertexAttribPointer(I,D,L,B,G,V)}function v(I,D,L,B){y();let G=B.attributes,V=L.getAttributes(),H=D.defaultAttributeValues;for(let Y in V){let q=V[Y];if(q.location>=0){let te=G[Y];if(te===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),te!==void 0){let le=te.normalized,we=te.itemSize,We=e.get(te);if(We===void 0)continue;let $=We.buffer,pe=We.type,Te=We.bytesPerElement,ze=pe===s.INT||pe===s.UNSIGNED_INT||te.gpuType===bl;if(te.isInterleavedBufferAttribute){let me=te.data,Ge=me.isInterleavedBuffer===!0?me.stride:me.itemSize,wt=te.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let He=0;He<q.locationSize;He++)m(q.location+He,me.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let He=0;He<q.locationSize;He++)g(q.location+He);s.bindBuffer(s.ARRAY_BUFFER,$);for(let He=0;He<q.locationSize;He++)b(q.location+He,we/q.locationSize,pe,le,Ge*Te,(wt+we/q.locationSize*He)*Te,ze)}else{if(te.isInstancedBufferAttribute){for(let me=0;me<q.locationSize;me++)m(q.location+me,te.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let me=0;me<q.locationSize;me++)g(q.location+me);s.bindBuffer(s.ARRAY_BUFFER,$);for(let me=0;me<q.locationSize;me++)b(q.location+me,we/q.locationSize,pe,le,we*Te,we/q.locationSize*me*Te,ze)}}else if(H!==void 0){let le=H[Y];if(le!==void 0)switch(le.length){case 2:s.vertexAttrib2fv(q.location,le);break;case 3:s.vertexAttrib3fv(q.location,le);break;case 4:s.vertexAttrib4fv(q.location,le);break;default:s.vertexAttrib1fv(q.location,le)}}}}_()}function M(){R();for(let I in n){let D=n[I];for(let L in D){let B=D[L];for(let G in B){let V=B[G];for(let H in V)d(V[H].object),delete V[H];delete B[G]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let L in D){let B=D[L];for(let G in B){let V=B[G];for(let H in V)d(V[H].object),delete V[H];delete B[G]}}delete n[I.id]}function x(I){for(let D in n){let L=n[D];for(let B in L){let G=L[B];if(G[I.id]===void 0)continue;let V=G[I.id];for(let H in V)d(V[H].object),delete V[H];delete G[I.id]}}}function w(I){for(let D in n){let L=n[D],B=I.isInstancedMesh===!0?I.id:0,G=L[B];if(G!==void 0){for(let V in G){let H=G[V];for(let Y in H)d(H[Y].object),delete H[Y];delete G[V]}delete L[B],Object.keys(L).length===0&&delete n[D]}}}function R(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function rM(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(s.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function aM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==wn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==En&&x!==sn&&!w&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Se("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,maxSamples:M,samples:S}}function oM(s){let e=this,t=null,n=0,i=!1,r=!1,a=new tn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||i;return i=u,n=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){let p=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||p===null||p.length===0||r&&!g)r?d(null):c();else{let _=r?0:n,b=_*4,v=m.clippingState||null;l.value=v,v=d(p,u,b,f);for(let M=0;M!==b;++M)v[M]=t[M];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,p){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=f+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,v=f;b!==y;++b,v+=4)a.copy(h[b]).applyMatrix4(_,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var y0=256,lM=3,cM=20,F0=256,O0=16,hM=3,uM=new k,dM=new Re,lc=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=uM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(dM));let g=new lr(n,i,d);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(y0,rc(e))}_fromTexture(e,t){e.mapping===Kn||e.mapping===Ei?this._setSize(e.image.length===0?y0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Wu(e,!1,!1),n=Math.log2(e)-lM;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fM(),this._integrationMaterial=pM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/O0);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-hM)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(F0*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function fM(){return Fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${F0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function pM(){return Fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:O0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function mM(){return Fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function gM(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===hr||f===ur)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let y=new Ua(p.height);return y.fromEquirectangularTexture(s,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===hr||f===ur,y=f===Kn||f===Ei;if(p||y){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new lc(s)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return p&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new lc(s)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function o(u,f){return f===hr?u.mapping=Kn:f===ur&&(u.mapping=Ei),u}function l(u){let f=0,p=6;for(let y=0;y<p;y++)u[y]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(u){let f=u.target;f.removeEventListener("dispose",d);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function yM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&nn("WebGLRenderer: "+n+" extension not supported."),i}}}function _M(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return i[y.id]!==void 0||(y.addEventListener("dispose",o),i[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function d(p){let y=p.attributes;for(let g in y)e.update(y[g],s.ARRAY_BUFFER)}function h(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=y!==null?y.count:g.count-1,b=g.count>=65535?$r:Jr,v=new b(Math.ceil(_/3)*6,1),M=v.array;if(y!==null){let x=y.array;m=y.version;for(let w=0,R=0;w<_;w+=3){let E=x[w+0],I=x[w+1],D=x[w+2];M[R++]=E,M[R++]=I,M[R++]=I,M[R++]=D,M[R++]=D,M[R++]=E}}else{m=g.version;for(let x=0,w=0;x<_;x+=3){let R=x+0,E=x+1,I=x+2;M[w++]=R,M[w++]=E,M[w++]=E,M[w++]=I,M[w++]=I,M[w++]=R}}v.version=m;let S=r.get(p);S&&e.remove(S),r.set(p,v)}function u(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in i){let y=i[p].deref();y!==void 0&&l(y)}}return{get:c,update:d,getWireframeAttribute:u,dispose:f}}function xM(s,e,t){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){s.drawElements(n,u,r,h*a),t.update(u,n,1)}function c(h,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,h*a,f),t.update(u,n,f))}function d(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,f);let y=0;for(let g=0;g<f;g++)y+=u[g];t.update(y,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function vM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function bM(s,e,t){let n=new WeakMap,i=new lt;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==h){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),y===!0&&(b=3);let v=o.attributes.position.count*b,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*M*4*h),x=new Gs(S,v,M,h);x.type=sn,x.needsUpdate=!0;let w=b*4;for(let E=0;E<h;E++){let I=g[E],D=m[E],L=_[E],B=v*M*4*E;for(let G=0;G<I.count;G++){let V=G*w;f===!0&&(i.fromBufferAttribute(I,G),S[B+V+0]=i.x,S[B+V+1]=i.y,S[B+V+2]=i.z,S[B+V+3]=0),p===!0&&(i.fromBufferAttribute(D,G),S[B+V+4]=i.x,S[B+V+5]=i.y,S[B+V+6]=i.z,S[B+V+7]=0),y===!0&&(i.fromBufferAttribute(L,G),S[B+V+8]=i.x,S[B+V+9]=i.y,S[B+V+10]=i.z,S[B+V+11]=L.itemSize===4?i.w:1)}}u={count:h,texture:x,size:new ee(v,M)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function MM(s,e,t,n,i){let r=new WeakMap;function a(c){let d=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return u}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var SM={[vu]:"LINEAR_TONE_MAPPING",[bu]:"REINHARD_TONE_MAPPING",[Mu]:"CINEON_TONE_MAPPING",[Su]:"ACES_FILMIC_TONE_MAPPING",[Tu]:"AGX_TONE_MAPPING",[Eu]:"NEUTRAL_TONE_MAPPING",[wu]:"CUSTOM_TONE_MAPPING"};function wM(s,e,t,n,i,r){let a=new pn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new je;d.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let h=new ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Tt(d,h),f=new ar(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,_=null,b=[],v=!1,M=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let w=0;w<b.length;w++){let R=b[w];R.setSize&&R.setSize(S,x)}},this.setEffects=function(S){b=S,v=b.length>0&&b[0].isRenderPass===!0;let x=a.width,w=a.height;b.length>0&&o===null&&(o=new pn(x,w,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(x,w,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&b.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new vi(x,w),r===!0&&(c.format=ui,c.type=bs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<b.length;E++){let I=b[E];I.setSize&&I.setSize(x,w),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,x){if(g||S.toneMapping===Gn&&b.length===0)return!1;if(_=x,x!==null){let w=x.width,R=x.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return v===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Gn,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=m,g=!0;let x=performance.now(),w=(x-M)/1e3;M=x;let R=a,E=o;for(let I=0;I<b.length;I++){let D=b[I];D.enabled!==!1&&(D.render(S,E,R,w),D.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(p!==S.outputColorSpace||y!==S.toneMapping){p=S.outputColorSpace,y=S.toneMapping,h.defines={},ut.getTransfer(p)===xt&&(h.defines.SRGB_TRANSFER="");let I=SM[y];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(_),S.render(u,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}var B0=new zt,z0=new vi(1,1),G0=new ea(1),H0=new Gs,V0=new Hs,W0=new us,_0=[],x0=[],v0=new Float32Array(16),b0=new Float32Array(9),M0=new Float32Array(4);function Oa(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=_0[i];if(r===void 0&&(r=new Float32Array(i),_0[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function $t(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function jt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Xu(s,e){let t=x0[e];t===void 0&&(t=new Int32Array(e),x0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function TM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function EM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2fv(this.addr,e),jt(t,e)}}function AM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;s.uniform3fv(this.addr,e),jt(t,e)}}function RM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4fv(this.addr,e),jt(t,e)}}function CM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;M0.set(n),s.uniformMatrix2fv(this.addr,!1,M0),jt(t,n)}}function IM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;b0.set(n),s.uniformMatrix3fv(this.addr,!1,b0),jt(t,n)}}function kM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;v0.set(n),s.uniformMatrix4fv(this.addr,!1,v0),jt(t,n)}}function LM(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function DM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2iv(this.addr,e),jt(t,e)}}function PM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3iv(this.addr,e),jt(t,e)}}function NM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4iv(this.addr,e),jt(t,e)}}function UM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function FM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2uiv(this.addr,e),jt(t,e)}}function OM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3uiv(this.addr,e),jt(t,e)}}function BM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4uiv(this.addr,e),jt(t,e)}}function qu(s){return s.version===0&&(s.compareFunction=Fu,s.needsUpdate=!0),s}function zM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=qu(z0):r=B0,t.setTexture2D(e||r,i)}function GM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||V0,i)}function HM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=qu(G0):r=W0,t.setTextureCube(e||r,i)}function VM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||H0,i)}function WM(s){switch(s){case 5126:return TM;case 35664:return EM;case 35665:return AM;case 35666:return RM;case 35674:return CM;case 35675:return IM;case 35676:return kM;case 5124:case 35670:return LM;case 35667:case 35671:return DM;case 35668:case 35672:return PM;case 35669:case 35673:return NM;case 5125:return UM;case 36294:return FM;case 36295:return OM;case 36296:return BM;case 35678:case 36198:case 36298:case 36306:case 35682:return zM;case 35679:case 36299:case 36307:return GM;case 35680:case 36300:case 36308:case 36293:return HM;case 36289:case 36303:case 36311:case 36292:return VM}}function XM(s,e){s.uniform1fv(this.addr,e)}function qM(s,e){let t=Oa(e,this.size,2);s.uniform2fv(this.addr,t)}function YM(s,e){let t=Oa(e,this.size,3);s.uniform3fv(this.addr,t)}function ZM(s,e){let t=Oa(e,this.size,4);s.uniform4fv(this.addr,t)}function KM(s,e){let t=Oa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function JM(s,e){let t=Oa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function $M(s,e){let t=Oa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function jM(s,e){s.uniform1iv(this.addr,e)}function QM(s,e){s.uniform2iv(this.addr,e)}function eS(s,e){s.uniform3iv(this.addr,e)}function tS(s,e){s.uniform4iv(this.addr,e)}function nS(s,e){s.uniform1uiv(this.addr,e)}function iS(s,e){s.uniform2uiv(this.addr,e)}function sS(s,e){s.uniform3uiv(this.addr,e)}function rS(s,e){s.uniform4uiv(this.addr,e)}function aS(s,e,t){let n=this.cache,i=e.length,r=Xu(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=qu(z0):a=B0;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function oS(s,e,t){let n=this.cache,i=e.length,r=Xu(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||V0,r[a])}function lS(s,e,t){let n=this.cache,i=e.length,r=Xu(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=qu(G0):a=W0;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function cS(s,e,t){let n=this.cache,i=e.length,r=Xu(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||H0,r[a])}function hS(s){switch(s){case 5126:return XM;case 35664:return qM;case 35665:return YM;case 35666:return ZM;case 35674:return KM;case 35675:return JM;case 35676:return $M;case 5124:case 35670:return jM;case 35667:case 35671:return QM;case 35668:case 35672:return eS;case 35669:case 35673:return tS;case 5125:return nS;case 36294:return iS;case 36295:return sS;case 36296:return rS;case 35678:case 36198:case 36298:case 36306:case 35682:return aS;case 35679:case 36299:case 36307:return oS;case 35680:case 36300:case 36308:case 36293:return lS;case 36289:case 36303:case 36311:case 36292:return cS}}var ip=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=WM(t.type)}},sp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hS(t.type)}},rp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},ep=/(\w+)(\])?(\[|\.)?/g;function S0(s,e){s.seq.push(e),s.map[e.id]=e}function uS(s,e,t){let n=s.name,i=n.length;for(ep.lastIndex=0;;){let r=ep.exec(n),a=ep.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){S0(t,c===void 0?new ip(o,s,e):new sp(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new rp(o),S0(t,h)),t=h}}}var Na=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);uS(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function w0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var dS=37297,fS=0;function pS(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var T0=new $e;function mS(s){ut._getMatrix(T0,ut.workingColorSpace,s);let e=`mat3( ${T0.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(s)){case qr:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Se("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function E0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+pS(s.getShaderSource(e),o)}else return r}function gS(s,e){let t=mS(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yS={[vu]:"Linear",[bu]:"Reinhard",[Mu]:"Cineon",[Su]:"ACESFilmic",[Tu]:"AgX",[Eu]:"Neutral",[wu]:"Custom"};function _S(s,e){let t=yS[e];return t===void 0?(Se("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hu=new k;function xS(){ut.getLuminanceCoefficients(Hu);let s=Hu.x.toFixed(4),e=Hu.y.toFixed(4),t=Hu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oc).join(`
`)}function bS(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function MS(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function oc(s){return s!==""}function A0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function R0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var SS=/^[ \t]*#include +<([\w\d./]+)>/gm;function ap(s){return s.replace(SS,wS)}function wS(s,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ap(t)}var TS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(s){return s.replace(TS,ES)}function ES(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function I0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var AS={[Ma]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function RS(s){return AS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var CS={[Ei]:"ENVMAP_MODE_REFRACTION"};function IS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":CS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kS={[wa]:"ENVMAP_BLENDING_MULTIPLY",[kf]:"ENVMAP_BLENDING_MIX",[Lf]:"ENVMAP_BLENDING_ADD"};function LS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":kS[s.combine]||"ENVMAP_BLENDING_NONE"}function DS(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=RS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=IS(t),h=LS(t),u=vS(t),f=bS(r),p=i.createProgram(),y,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oc).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oc).join(`
`),g.length>0&&(g+=`
`)):(y=[I0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oc).join(`
`),g=[I0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?st.tonemapping_pars_fragment:"",t.toneMapping!==Gn?_S("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,gS("linearToOutputTexel",t.outputColorSpace),xS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oc).join(`
`)),a=ap(a),a=A0(a,t),a=R0(a,t),o=ap(o),o=A0(o,t),o=R0(o,t),a=C0(a),o=C0(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+y+a,b=m+g+o,v=w0(i,i.VERTEX_SHADER,_),M=w0(i,i.FRAGMENT_SHADER,b);i.attachShader(p,v),i.attachShader(p,M),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(E){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",D=i.getShaderInfoLog(v)||"",L=i.getShaderInfoLog(M)||"",B=I.trim(),G=D.trim(),V=L.trim(),H=!0,Y=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,v,M);else{let q=E0(i,v,"vertex"),te=E0(i,M,"fragment");Ue("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+q+`
`+te)}else B!==""?Se("WebGLProgram: Program Info Log:",B):(G===""||V==="")&&(Y=!1);Y&&(E.diagnostics={runnable:H,programLog:B,vertexShader:{log:G,prefix:y},fragmentShader:{log:V,prefix:g}})}i.deleteShader(v),i.deleteShader(M),x=new Na(i,p),w=MS(i,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,dS)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=M,this}var PS=0,op=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lp(e),t.set(e,n)),n}},lp=class{constructor(e){this.id=PS++,this.code=e,this.usedTimes=0}};function NS(s){return s===$i||s===ka||s===La}function US(s,e,t,n,i,r){let a=new Vs,o=new op,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,R,E,I,D){let L=E.fog,B=I.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||G,V),Y=u[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Se("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let te=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,le=te!==void 0?te.length:0,we=0;B.morphAttributes.position!==void 0&&(we=1),B.morphAttributes.normal!==void 0&&(we=2),B.morphAttributes.color!==void 0&&(we=3);let We,$,pe,Te;if(Y){let Ae=_n[Y];We=Ae.vertexShader,$=Ae.fragmentShader}else{We=x.vertexShader,$=x.fragmentShader;let Ae=o.getVertexShaderStage(x),at=o.getFragmentShaderStage(x);o.update(x,Ae,at),pe=Ae.id,Te=at.id}let ze=s.getRenderTarget(),me=s.state.buffers.depth.getReversed(),Ge=I.isInstancedMesh===!0,wt=I.isBatchedMesh===!0,He=!!x.map,tt=!!x.matcap,nt=!!H,se=nt&&H.isPMREMTexture===!0,de=!!x.aoMap,he=!!x.lightMap,ke=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,Ke=!!x.displacementMap,Oe=!!x.emissiveMap,Qe=!!x.metalnessMap,ot=!!x.roughnessMap,pt=x.anisotropy>0,U=x.clearcoat>0,Ct=x.diffuseRoughness>0,rt=x.dispersion>0,ct=x.retroreflectivity>0,fe=x.iridescence>0,kt=x.sheen>0,z=x.transmission>0,ie=pt&&!!x.anisotropyMap,C=U&&!!x.clearcoatMap,T=U&&!!x.clearcoatNormalMap,O=U&&!!x.clearcoatRoughnessMap,J=Ct&&!!x.diffuseRoughnessMap,Z=fe&&!!x.iridescenceMap,re=fe&&!!x.iridescenceThicknessMap,ce=kt&&!!x.sheenColorMap,Q=kt&&!!x.sheenRoughnessMap,ne=!!x.specularMap,ye=!!x.specularColorMap,De=!!x.specularIntensityMap,P=z&&!!x.transmissionMap,j=z&&!!x.thicknessMap,ae=!!x.gradientMap,ue=!!x.alphaMap,Me=x.alphaTest>0,Ee=!!x.alphaHash,Ye=!!x.extensions,oe=Gn;x.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(oe=s.toneMapping);let it=se?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Be={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:We,fragmentShader:$,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:Te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:wt,batchingColor:wt&&I._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&I.instanceColor!==null,instancingMorph:Ge&&I.morphTexture!==null,outputColorSpace:ze===null?s.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:He,matcap:tt,envMap:nt,envMapMode:nt&&H.mapping,envMapPMREM:se,envMapMaxLod:se?it.length-1:null,envMapSize:se?it[0].width:null,aoMap:de,lightMap:he,bumpMap:ke,normalMap:ge,displacementMap:Ke,emissiveMap:Oe,normalMapObjectSpace:ge&&x.normalMapType===Of,normalMapTangentSpace:ge&&x.normalMapType===Ri,packedNormalMap:ge&&x.normalMapType===Ri&&NS(x.normalMap.format),metalnessMap:Qe,roughnessMap:ot,anisotropy:pt,anisotropyMap:ie,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:O,diffuseRoughness:Ct,diffuseRoughnessMap:J,dispersion:rt,retroreflection:ct,iridescence:fe,iridescenceMap:Z,iridescenceThicknessMap:re,sheen:kt,sheenColorMap:ce,sheenRoughnessMap:Q,specularMap:ne,specularColorMap:ye,specularIntensityMap:De,transmission:z,transmissionMap:P,thicknessMap:j,gradientMap:ae,opaque:x.transparent===!1&&x.blending===Ji&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:Me,alphaHash:Ee,combine:x.combine,mapUv:He&&f(x.map.channel),aoMapUv:de&&f(x.aoMap.channel),lightMapUv:he&&f(x.lightMap.channel),bumpMapUv:ke&&f(x.bumpMap.channel),normalMapUv:ge&&f(x.normalMap.channel),displacementMapUv:Ke&&f(x.displacementMap.channel),emissiveMapUv:Oe&&f(x.emissiveMap.channel),metalnessMapUv:Qe&&f(x.metalnessMap.channel),roughnessMapUv:ot&&f(x.roughnessMap.channel),anisotropyMapUv:ie&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:ne&&f(x.specularMap.channel),specularColorMapUv:ye&&f(x.specularColorMap.channel),specularIntensityMapUv:De&&f(x.specularIntensityMap.channel),transmissionMapUv:P&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:ue&&f(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ge||pt),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(He||ue),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:we,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:oe,decodeVideoTexture:He&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===xt,decodeVideoTextureEmissive:Oe&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===xt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===zn,flipSided:x.side===gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ye&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&x.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function y(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(w,x),m(w,x)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=u[x.type],R;if(w){let E=_n[w];R=Pa.clone(E.uniforms)}else R=x.uniforms;return R}function b(x,w){let R=d.get(w);return R!==void 0?++R.usedTimes:(R=new DS(s,w,x,i),c.push(R),d.set(w,R)),R}function v(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),d.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:b,releaseProgram:v,releaseShaderCache:M,programs:c,dispose:S}}function FS(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function OS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function k0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function L0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,y,g,m){let _=s[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:m},s[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=p,_.materialVariant=a(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=g,_.group=m),e++,_}function l(u,f,p,y,g,m,_){_.reversedDepth===!0&&(g=-g);let b=o(u,f,p,y,g,m);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):t.push(b)}function c(u,f,p,y,g,m){let _=o(u,f,p,y,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):t.unshift(_)}function d(u,f){t.length>1&&t.sort(u||OS),n.length>1&&n.sort(f||k0),i.length>1&&i.sort(f||k0)}function h(){for(let u=e,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:d}}function BS(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new L0,s.set(n,[a])):i>=r.length?(a=new L0,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function zS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Re};break;case"SpotLight":t={position:new k,direction:new k,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function GS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var HS=0;function VS(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function WS(s){let e=new zS,t=GS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new k,r=new Ze,a=new Ze;function o(c){let d=0,h=0,u=0,f=0,p=0,y=0,g=0,m=0,_=0,b=0,v=0,M=0,S=0,x=0,w=0,R=0;c.sort(VS);for(let I=0,D=c.length;I<D;I++){let L=c[I],B=L.color,G=L.intensity,V=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===$i?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=B.r*G,h+=B.g*G,u+=B.b*G;else if(L.isSunLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,te=t.get(L);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=te,n.sunShadowMap[p]=H;let le=q.getViewportCount();for(let we=0;we<le;we++)n.sunShadowMatrix[y+we]=q.getMatrix(we),n.sunShadowCascade[y+we]=q._cascadeData[we];y+=le,p++}n.sun[f]=Y,f++}else if(L.isDirectionalLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,te=t.get(L);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,n.directionalShadow[g]=te,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=L.shadow.matrix,M++}n.directional[g]=Y,g++}else if(L.isSpotLight){let Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(B).multiplyScalar(G),Y.distance=V,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[_]=Y;let q=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,q.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[_]=q.matrix,L.castShadow){let te=t.get(L);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,n.spotShadow[_]=te,n.spotShadowMap[_]=H,x++}_++}else if(L.isRectAreaLight){let Y=e.get(L);Y.color.copy(B).multiplyScalar(G),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=Y,b++}else if(L.isPointLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let q=L.shadow,te=t.get(L);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,te.shadowCameraNear=q.camera.near,te.shadowCameraFar=q.camera.far,n.pointShadow[m]=te,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=Y,m++}else if(L.isHemisphereLight){let Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(G),Y.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[v]=Y,v++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;let E=n.hash;(E.sunLength!==f||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==_||E.rectAreaLength!==b||E.hemiLength!==v||E.numSunShadows!==p||E.numDirectionalShadows!==M||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=b,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=g,E.pointLength=m,E.spotLength=_,E.rectAreaLength=b,E.hemiLength=v,E.numSunShadows=p,E.numDirectionalShadows=M,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=w,n.version=HS++)}function l(c,d){let h=0,u=0,f=0,p=0,y=0,g=0,m=d.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let v=c[_];if(v.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),h++}else if(v.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),u++}else if(v.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let M=n.rectArea[y];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function D0(s){let e=new WS(s),t=[],n=[],i=[];function r(h){d.camera=h,t.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),i.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function XS(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new D0(s),e.set(i,[o])):r>=a.length?(o=new D0(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var qS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ZS=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],KS=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],P0=new Ze,ac=new k,tp=new k;function JS(s,e,t){let n=new xi,i=new ee,r=new ee,a=new lt,o=new ha,l=new ua,c={},d=t.maxTextureSize,h={[hi]:gn,[gn]:hi,[zn]:zn},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:qS,fragmentShader:YS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new je;p.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Tt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let m=this.type;this.render=function(S,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===df&&(Se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ma);let R=s.getRenderTarget(),E=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),D=s.state;D.setBlending(xs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(G=>G.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,G=S.length;B<G;B++){let V=S[B],H=V.shadow;if(H===void 0){Se("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let Y=H.getFrameExtents();i.multiply(Y),r.copy(H.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/Y.x),i.x=r.x*Y.x,H.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/Y.y),i.y=r.y*Y.y,H.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===cr){if(V.isPointLight){Se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new pn(i.x,i.y,{format:$i,type:Jn,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new vi(i.x,i.y,sn),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=oi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=At,H.map.depthTexture.magFilter=At}else V.isPointLight?(H.map=new Ua(i.x),H.map.depthTexture=new ea(i.x,Hn)):(H.map=new pn(i.x,i.y),H.map.depthTexture=new vi(i.x,i.y,Hn)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=oi,this.type===Ma?(H.map.depthTexture.compareFunction=q?Uu:Nu,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=At,H.map.depthTexture.magFilter=At);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let te=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();V.isPointLight!==!0&&H.updateMatrices(V,w);let le=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let we=0;we<te;we++){let We=H.getCamera(we);if(V.isPointLight){let $=H.camera,pe=H.matrix,Te=V.distance||$.far;Te!==$.far&&($.far=Te,$.updateProjectionMatrix()),ac.setFromMatrixPosition(V.matrixWorld),$.position.copy(ac),tp.copy($.position),tp.add(ZS[we]),$.up.copy(KS[we]),$.lookAt(tp),$.updateMatrixWorld(),pe.makeTranslation(-ac.x,-ac.y,-ac.z),P0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(P0,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,we),s.clear();else{we===0&&(s.setRenderTarget(H.map),s.clear());let $=H.getViewport(we);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),D.viewport(a)}n=H.getFrustum(we),v(x,w,We,V,le,this.type)}H.isPointLightShadow!==!0&&this.type===cr&&_(H,w),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(R,E,I)};function _(S,x){let w=e.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new pn(i.x,i.y,{format:$i,type:Jn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,w,u,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,w,f,y,null)}function b(S,x,w,R){let E=null,I=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)E=I;else if(E=w.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=E.uuid,L=x.uuid,B=c[D];B===void 0&&(B={},c[D]=B);let G=B[L];G===void 0&&(G=E.clone(),B[L]=G,x.addEventListener("dispose",M)),E=G}if(E.visible=x.visible,E.wireframe=x.wireframe,R===cr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:h[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=s.properties.get(E);D.light=w}return E}function v(S,x,w,R,E,I){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===cr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let B=e.update(S),G=S.material;if(Array.isArray(G)){let V=B.groups;for(let H=0,Y=V.length;H<Y;H++){let q=V[H],te=G[q.materialIndex];if(te&&te.visible){let le=b(S,te,R,I);S.onBeforeShadow(s,S,x,w,B,le,q),s.renderBufferDirect(w,null,B,le,S,q),S.onAfterShadow(s,S,x,w,B,le,q)}}}else if(G.visible){let V=b(S,G,R,I);S.onBeforeShadow(s,S,x,w,B,V,null),s.renderBufferDirect(w,null,B,V,S,null),S.onAfterShadow(s,S,x,w,B,V,null)}}let L=S.children;for(let B=0,G=L.length;B<G;B++)v(L[B],x,w,R,E,I)}function M(S){S.target.removeEventListener("dispose",M);for(let w in c){let R=c[w],E=S.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function $S(s,e){function t(){let P=!1,j=new lt,ae=null,ue=new lt(0,0,0,0);return{setMask:function(Me){ae!==Me&&!P&&(s.colorMask(Me,Me,Me,Me),ae=Me)},setLocked:function(Me){P=Me},setClear:function(Me,Ee,Ye,oe,it){it===!0&&(Me*=oe,Ee*=oe,Ye*=oe),j.set(Me,Ee,Ye,oe),ue.equals(j)===!1&&(s.clearColor(Me,Ee,Ye,oe),ue.copy(j))},reset:function(){P=!1,ae=null,ue.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,ae=null,ue=null,Me=null;return{setReversed:function(Ee){if(j!==Ee){let Ye=e.get("EXT_clip_control");Ee?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),j=Ee;let oe=Me;Me=null,this.setClear(oe)}},getReversed:function(){return j},setTest:function(Ee){Ee?me(s.DEPTH_TEST):Ge(s.DEPTH_TEST)},setMask:function(Ee){ae!==Ee&&!P&&(s.depthMask(Ee),ae=Ee)},setFunc:function(Ee){if(j&&(Ee=i0[Ee]),ue!==Ee){switch(Ee){case co:s.depthFunc(s.NEVER);break;case ho:s.depthFunc(s.ALWAYS);break;case uo:s.depthFunc(s.LESS);break;case Bs:s.depthFunc(s.LEQUAL);break;case fo:s.depthFunc(s.EQUAL);break;case po:s.depthFunc(s.GEQUAL);break;case mo:s.depthFunc(s.GREATER);break;case go:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ue=Ee}},setLocked:function(Ee){P=Ee},setClear:function(Ee){Me!==Ee&&(Me=Ee,j&&(Ee=1-Ee),s.clearDepth(Ee))},reset:function(){P=!1,ae=null,ue=null,Me=null,j=!1}}}function i(){let P=!1,j=null,ae=null,ue=null,Me=null,Ee=null,Ye=null,oe=null,it=null;return{setTest:function(Be){P||(Be?me(s.STENCIL_TEST):Ge(s.STENCIL_TEST))},setMask:function(Be){j!==Be&&!P&&(s.stencilMask(Be),j=Be)},setFunc:function(Be,Ae,at){(ae!==Be||ue!==Ae||Me!==at)&&(s.stencilFunc(Be,Ae,at),ae=Be,ue=Ae,Me=at)},setOp:function(Be,Ae,at){(Ee!==Be||Ye!==Ae||oe!==at)&&(s.stencilOp(Be,Ae,at),Ee=Be,Ye=Ae,oe=at)},setLocked:function(Be){P=Be},setClear:function(Be){it!==Be&&(s.clearStencil(Be),it=Be)},reset:function(){P=!1,j=null,ae=null,ue=null,Me=null,Ee=null,Ye=null,oe=null,it=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,d={},h={},u={},f=new WeakMap,p=[],y=null,g=!1,m=null,_=null,b=null,v=null,M=null,S=null,x=null,w=new Re(0,0,0),R=0,E=!1,I=null,D=null,L=null,B=null,G=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Y=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=Y>=1):q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=Y>=2);let te=null,le={},we=s.getParameter(s.SCISSOR_BOX),We=s.getParameter(s.VIEWPORT),$=new lt().fromArray(we),pe=new lt().fromArray(We);function Te(P,j,ae,ue){let Me=new Uint8Array(4),Ee=s.createTexture();s.bindTexture(P,Ee),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ye=0;Ye<ae;Ye++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,ue,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(j+Ye,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return Ee}let ze={};ze[s.TEXTURE_2D]=Te(s.TEXTURE_2D,s.TEXTURE_2D,1),ze[s.TEXTURE_CUBE_MAP]=Te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[s.TEXTURE_2D_ARRAY]=Te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ze[s.TEXTURE_3D]=Te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(s.DEPTH_TEST),a.setFunc(Bs),ge(!1),Ke(mu),me(s.CULL_FACE),he(xs);function me(P){d[P]!==!0&&(s.enable(P),d[P]=!0)}function Ge(P){d[P]!==!1&&(s.disable(P),d[P]=!1)}function wt(P,j){return P===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===j&&u[s.READ_FRAMEBUFFER]===j?!1:(s.bindFramebuffer(s.FRAMEBUFFER,j),u[s.DRAW_FRAMEBUFFER]=j,u[s.READ_FRAMEBUFFER]=j,!0):u[P]===j?!1:(s.bindFramebuffer(P,j),u[P]=j,!0)}function He(P){return P===s.FRAMEBUFFER&&(P=s.DRAW_FRAMEBUFFER),u[P]||null}function tt(P,j){let ae=p,ue=!1;if(P){ae=f.get(j),ae===void 0&&(ae=[],f.set(j,ae));let Me=P.textures;if(ae.length!==Me.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let Ee=0,Ye=Me.length;Ee<Ye;Ee++)ae[Ee]=s.COLOR_ATTACHMENT0+Ee;ae.length=Me.length,ue=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,ue=!0);ue&&s.drawBuffers(ae)}function nt(P){return y!==P?(s.useProgram(P),y=P,!0):!1}let se={[vs]:s.FUNC_ADD,[pf]:s.FUNC_SUBTRACT,[mf]:s.FUNC_REVERSE_SUBTRACT};se[gf]=s.MIN,se[yf]=s.MAX;let de={[_f]:s.ZERO,[xf]:s.ONE,[vf]:s.SRC_COLOR,[_u]:s.SRC_ALPHA,[Ef]:s.SRC_ALPHA_SATURATE,[wf]:s.DST_COLOR,[Mf]:s.DST_ALPHA,[bf]:s.ONE_MINUS_SRC_COLOR,[xu]:s.ONE_MINUS_SRC_ALPHA,[Tf]:s.ONE_MINUS_DST_COLOR,[Sf]:s.ONE_MINUS_DST_ALPHA,[Af]:s.CONSTANT_COLOR,[Rf]:s.ONE_MINUS_CONSTANT_COLOR,[Cf]:s.CONSTANT_ALPHA,[If]:s.ONE_MINUS_CONSTANT_ALPHA};function he(P,j,ae,ue,Me,Ee,Ye,oe,it,Be){if(P===xs){g===!0&&(Ge(s.BLEND),g=!1);return}if(g===!1&&(me(s.BLEND),g=!0),P!==ff){if(P!==m||Be!==E){if((_!==vs||M!==vs)&&(s.blendEquation(s.FUNC_ADD),_=vs,M=vs),Be)switch(P){case Ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sa:s.blendFunc(s.ONE,s.ONE);break;case gu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ue("WebGLState: Invalid blending: ",P);break}else switch(P){case Ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case gu:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yu:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",P);break}b=null,v=null,S=null,x=null,w.set(0,0,0),R=0,m=P,E=Be}return}Me=Me||j,Ee=Ee||ae,Ye=Ye||ue,(j!==_||Me!==M)&&(s.blendEquationSeparate(se[j],se[Me]),_=j,M=Me),(ae!==b||ue!==v||Ee!==S||Ye!==x)&&(s.blendFuncSeparate(de[ae],de[ue],de[Ee],de[Ye]),b=ae,v=ue,S=Ee,x=Ye),(oe.equals(w)===!1||it!==R)&&(s.blendColor(oe.r,oe.g,oe.b,it),w.copy(oe),R=it),m=P,E=!1}function ke(P,j){P.side===zn?Ge(s.CULL_FACE):me(s.CULL_FACE);let ae=P.side===gn;j&&(ae=!ae),ge(ae),P.blending===Ji&&P.transparent===!1?he(xs):he(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ue=P.stencilWrite;o.setTest(ue),ue&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Qe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?me(s.SAMPLE_ALPHA_TO_COVERAGE):Ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function ge(P){I!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),I=P)}function Ke(P){P!==hf?(me(s.CULL_FACE),P!==D&&(P===mu?s.cullFace(s.BACK):P===uf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ge(s.CULL_FACE),D=P}function Oe(P){P!==L&&(H&&s.lineWidth(P),L=P)}function Qe(P,j,ae){P?(me(s.POLYGON_OFFSET_FILL),(B!==j||G!==ae)&&(B=j,G=ae,a.getReversed()&&(j=-j,ae=-ae),s.polygonOffset(j,ae))):Ge(s.POLYGON_OFFSET_FILL)}function ot(P){P?me(s.SCISSOR_TEST):Ge(s.SCISSOR_TEST)}function pt(P){P===void 0&&(P=s.TEXTURE0+V-1),te!==P&&(s.activeTexture(P),te=P)}function U(P,j,ae){ae===void 0&&(te===null?ae=s.TEXTURE0+V-1:ae=te);let ue=le[ae];ue===void 0&&(ue={type:void 0,texture:void 0},le[ae]=ue),(ue.type!==P||ue.texture!==j)&&(te!==ae&&(s.activeTexture(ae),te=ae),s.bindTexture(P,j||ze[P]),ue.type=P,ue.texture=j)}function Ct(){let P=le[te];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function rt(){try{s.compressedTexImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function ct(){try{s.compressedTexImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function fe(){try{s.texSubImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function kt(){try{s.texSubImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function z(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function ie(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function C(){try{s.texStorage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function T(){try{s.texStorage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function O(){try{s.texImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function J(){try{s.texImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Z(P){return h[P]!==void 0?h[P]:s.getParameter(P)}function re(P,j){h[P]!==j&&(s.pixelStorei(P,j),h[P]=j)}function ce(P){$.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function Q(P){pe.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),pe.copy(P))}function ne(P,j){let ae=c.get(j);ae===void 0&&(ae=new WeakMap,c.set(j,ae));let ue=ae.get(P);ue===void 0&&(ue=s.getUniformBlockIndex(j,P.name),s.uniformBlockBinding(j,ue,ue),ae.set(P,ue))}function ye(P,j,ae){let Me=c.get(j).get(P);l[Me]!==ae&&(s.bindBufferBase(s.UNIFORM_BUFFER,Me,ae),l[Me]=ae)}function De(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),d={},h={},te=null,le={},u={},l={},f=new WeakMap,p=[],y=null,g=!1,m=null,_=null,b=null,v=null,M=null,S=null,x=null,w=new Re(0,0,0),R=0,E=!1,I=null,D=null,L=null,B=null,G=null,$.set(0,0,s.canvas.width,s.canvas.height),pe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:Ge,bindFramebuffer:wt,getBoundFramebuffer:He,drawBuffers:tt,useProgram:nt,setBlending:he,setMaterial:ke,setFlipSided:ge,setCullFace:Ke,setLineWidth:Oe,setPolygonOffset:Qe,setScissorTest:ot,activeTexture:pt,bindTexture:U,unbindTexture:Ct,compressedTexImage2D:rt,compressedTexImage3D:ct,texImage2D:O,texImage3D:J,pixelStorei:re,getParameter:Z,updateUBOMapping:ne,uniformBlockBinding:ye,texStorage2D:C,texStorage3D:T,texSubImage2D:fe,texSubImage3D:kt,compressedTexSubImage2D:z,compressedTexSubImage3D:ie,scissor:ce,viewport:Q,reset:De}}function jS(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,d=new WeakMap,h=new Set,u,f=new WeakMap,p=new Set,y=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return g?new OffscreenCanvas(C,T):Yr("canvas")}function _(C,T,O){let J=1,Z=ie(C);if((Z.width>O||Z.height>O)&&(J=O/Math.max(Z.width,Z.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let re=Math.floor(J*Z.width),ce=Math.floor(J*Z.height);u===void 0&&(u=m(re,ce));let Q=T?m(re,ce):u;return Q.width=re,Q.height=ce,Q.getContext("2d").drawImage(C,0,0,re,ce),Se("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+re+"x"+ce+")."),Q}else return"data"in C&&Se("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function b(C){return C.type===sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){s.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(C,T,O,J,Z,re=!1){if(C!==null){if(s[C]!==void 0)return s[C];Se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ce;J&&(ce=e.get("EXT_texture_norm16"),ce||Se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===s.RED&&(O===s.FLOAT&&(Q=s.R32F),O===s.HALF_FLOAT&&(Q=s.R16F),O===s.UNSIGNED_BYTE&&(Q=s.R8),O===s.UNSIGNED_SHORT&&ce&&(Q=ce.R16_EXT),O===s.SHORT&&ce&&(Q=ce.R16_SNORM_EXT)),T===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(Q=s.R8UI),O===s.UNSIGNED_SHORT&&(Q=s.R16UI),O===s.UNSIGNED_INT&&(Q=s.R32UI),O===s.BYTE&&(Q=s.R8I),O===s.SHORT&&(Q=s.R16I),O===s.INT&&(Q=s.R32I)),T===s.RG&&(O===s.FLOAT&&(Q=s.RG32F),O===s.HALF_FLOAT&&(Q=s.RG16F),O===s.UNSIGNED_BYTE&&(Q=s.RG8),O===s.UNSIGNED_SHORT&&ce&&(Q=ce.RG16_EXT),O===s.SHORT&&ce&&(Q=ce.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(Q=s.RG8UI),O===s.UNSIGNED_SHORT&&(Q=s.RG16UI),O===s.UNSIGNED_INT&&(Q=s.RG32UI),O===s.BYTE&&(Q=s.RG8I),O===s.SHORT&&(Q=s.RG16I),O===s.INT&&(Q=s.RG32I)),T===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),O===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),O===s.UNSIGNED_INT&&(Q=s.RGB32UI),O===s.BYTE&&(Q=s.RGB8I),O===s.SHORT&&(Q=s.RGB16I),O===s.INT&&(Q=s.RGB32I)),T===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),O===s.UNSIGNED_INT&&(Q=s.RGBA32UI),O===s.BYTE&&(Q=s.RGBA8I),O===s.SHORT&&(Q=s.RGBA16I),O===s.INT&&(Q=s.RGBA32I)),T===s.RGB&&(O===s.UNSIGNED_SHORT&&ce&&(Q=ce.RGB16_EXT),O===s.SHORT&&ce&&(Q=ce.RGB16_SNORM_EXT),O===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),T===s.RGBA){let ne=re?qr:ut.getTransfer(Z);O===s.FLOAT&&(Q=s.RGBA32F),O===s.HALF_FLOAT&&(Q=s.RGBA16F),O===s.UNSIGNED_BYTE&&(Q=ne===xt?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT&&ce&&(Q=ce.RGBA16_EXT),O===s.SHORT&&ce&&(Q=ce.RGBA16_SNORM_EXT),O===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(C,T){let O;return C?T===null||T===Hn||T===bs?O=s.DEPTH24_STENCIL8:T===sn?O=s.DEPTH32F_STENCIL8:T===dr&&(O=s.DEPTH24_STENCIL8,Se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hn||T===bs?O=s.DEPTH_COMPONENT24:T===sn?O=s.DEPTH_COMPONENT32F:T===dr&&(O=s.DEPTH_COMPONENT16),O}function w(C,T){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==At&&C.minFilter!==Lt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),y.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),y.unregister(T))}function I(C){L(C.target)}function D(C){B(C.target)}function L(C){C.removeEventListener("dispose",I),E(C),V(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&h.delete(C)}function B(C){C.removeEventListener("dispose",D),E(C),Y(C)}function G(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):L(T))}p.clear(),h.clear()}function V(C){let T=n.get(C);if(T.__webglInit===void 0)return;let O=C.source,J=f.get(O);if(J){let Z=J[T.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&H(C),Object.keys(J).length===0&&f.delete(O)}n.remove(C)}function H(C){let T=n.get(C);s.deleteTexture(T.__webglTexture);let O=C.source,J=f.get(O);delete J[T.__cacheKey],a.memory.textures--}function Y(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let O=C.depthTexture;if(O&&O.renderTarget===C&&L(O),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let re=0;re<T.__webglFramebuffer[Z].length;re++)s.deleteFramebuffer(T.__webglFramebuffer[Z][re]);else s.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)s.deleteFramebuffer(T.__webglFramebuffer[Z]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let J=C.textures;for(let Z=0,re=J.length;Z<re;Z++){let ce=n.get(J[Z]);ce.__webglTexture&&(s.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(J[Z])}n.remove(C)}let q=0;function te(){q=0}function le(){return q}function we(C){q=C}function We(){let C=q;return C>=i.maxTextures&&Se("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,C}function $(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function pe(C,T){let O=n.get(C);if(C.isVideoTexture&&kt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){let J=C.image;if(J===null)Se("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Se("WebGLRenderer: Texture marked for update but image is incomplete");else{he(O,C,T);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+T)}function Te(C,T){let O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){he(O,C,T);return}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+T)}function ze(C,T){let O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){he(O,C,T);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+T)}function me(C,T){let O=n.get(C);if(C.version>0&&O.__version!==C.version){ke(O,C,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+T)}let Ge={[Gr]:s.REPEAT,[Mn]:s.CLAMP_TO_EDGE,[Hr]:s.MIRRORED_REPEAT},wt={[At]:s.NEAREST,[Ta]:s.NEAREST_MIPMAP_NEAREST,[vl]:s.NEAREST_MIPMAP_LINEAR,[Lt]:s.LINEAR,[Au]:s.LINEAR_MIPMAP_NEAREST,[Ai]:s.LINEAR_MIPMAP_LINEAR},He={[zf]:s.NEVER,[Fu]:s.ALWAYS,[Gf]:s.LESS,[Nu]:s.LEQUAL,[Hf]:s.EQUAL,[Uu]:s.GEQUAL,[Vf]:s.GREATER,[Wf]:s.NOTEQUAL};function tt(C,T){let O=T.magFilter,J=T.minFilter;if(T.type===sn&&T.format!==oi&&T.format!==ui&&e.has("OES_texture_float_linear")===!1&&((O!==At||J!==At&&J!==Ta)&&nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=At,J=J!==At&&J!==Lt&&T.mipmaps.length>0?Ta:At),s.texParameteri(C,s.TEXTURE_WRAP_S,Ge[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Ge[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Ge[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,wt[O]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,wt[J]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,He[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===At||T.minFilter!==vl&&T.minFilter!==Ai||T.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function nt(C,T){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),R(T));let J=T.source,Z=f.get(J);Z===void 0&&(Z={},f.set(J,Z));let re=$(T);if(re!==C.__cacheKey){Z[re]===void 0&&(Z[re]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[re].usedTimes++;let ce=Z[C.__cacheKey];ce!==void 0&&(Z[C.__cacheKey].usedTimes--,ce.usedTimes===0&&H(T)),C.__cacheKey=re,C.__webglTexture=Z[re].texture}return O}function se(C,T,O){return Math.floor(Math.floor(C/O)/T)}function de(C,T,O,J){let re=C.updateRanges;if(re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,O,J,T.data);else{re.sort((De,P)=>De.start-P.start);let ce=0;for(let De=1;De<re.length;De++){let P=re[ce],j=re[De],ae=P.start+P.count,ue=se(j.start,T.width,4),Me=se(P.start,T.width,4);j.start<=ae+1&&ue===Me&&se(j.start+j.count-1,T.width,4)===ue?P.count=Math.max(P.count,j.start+j.count-P.start):(++ce,re[ce]=j)}re.length=ce+1;let Q=t.getParameter(s.UNPACK_ROW_LENGTH),ne=t.getParameter(s.UNPACK_SKIP_PIXELS),ye=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let De=0,P=re.length;De<P;De++){let j=re[De],ae=Math.floor(j.start/4),ue=Math.ceil(j.count/4),Me=ae%T.width,Ee=Math.floor(ae/T.width),Ye=ue,oe=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(s.TEXTURE_2D,0,Me,Ee,Ye,oe,O,J,T.data)}C.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Q),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(s.UNPACK_SKIP_ROWS,ye)}}function he(C,T,O){let J=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=s.TEXTURE_3D);let Z=nt(C,T),re=T.source;t.bindTexture(J,C.__webglTexture,s.TEXTURE0+O);let ce=n.get(re);if(re.version!==ce.__version||Z===!0){if(t.activeTexture(s.TEXTURE0+O),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let oe=ut.getPrimaries(ut.workingColorSpace),it=T.colorSpace===Ci?null:ut.getPrimaries(T.colorSpace),Be=T.colorSpace===Ci||oe===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let ne=_(T.image,!1,i.maxTextureSize);ne=z(T,ne);let ye=r.convert(T.format,T.colorSpace),De=r.convert(T.type),P=S(T.internalFormat,ye,De,T.normalized,T.colorSpace,T.isVideoTexture);tt(J,T);let j,ae=T.mipmaps,ue=T.isVideoTexture!==!0,Me=ce.__version===void 0||Z===!0,Ee=re.dataReady,Ye=w(T,ne);if(T.isDepthTexture)P=x(T.format===ui,T.type),Me&&(ue?t.texStorage2D(s.TEXTURE_2D,1,P,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,P,ne.width,ne.height,0,ye,De,null));else if(T.isDataTexture)if(ae.length>0){ue&&Me&&t.texStorage2D(s.TEXTURE_2D,Ye,P,ae[0].width,ae[0].height);for(let oe=0,it=ae.length;oe<it;oe++)j=ae[oe],ue?Ee&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,j.width,j.height,ye,De,j.data):t.texImage2D(s.TEXTURE_2D,oe,P,j.width,j.height,0,ye,De,j.data);T.generateMipmaps=!1}else ue?(Me&&t.texStorage2D(s.TEXTURE_2D,Ye,P,ne.width,ne.height),Ee&&de(T,ne,ye,De)):t.texImage2D(s.TEXTURE_2D,0,P,ne.width,ne.height,0,ye,De,ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ue&&Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ye,P,ae[0].width,ae[0].height,ne.depth);for(let oe=0,it=ae.length;oe<it;oe++)if(j=ae[oe],T.format!==wn)if(ye!==null)if(ue){if(Ee)if(T.layerUpdates.size>0){let Be=zu(j.width,j.height,T.format,T.type);for(let Ae of T.layerUpdates){let at=j.data.subarray(Ae*Be/j.data.BYTES_PER_ELEMENT,(Ae+1)*Be/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,Ae,j.width,j.height,1,ye,at)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,ne.depth,ye,j.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,oe,P,j.width,j.height,ne.depth,0,j.data,0,0);else Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Ee&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,ne.depth,ye,De,j.data):t.texImage3D(s.TEXTURE_2D_ARRAY,oe,P,j.width,j.height,ne.depth,0,ye,De,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ue&&Me&&t.texStorage2D(s.TEXTURE_2D,Ye,P,ae[0].width,ae[0].height);for(let oe=0,it=ae.length;oe<it;oe++)j=ae[oe],T.format!==wn?ye!==null?ue?Ee&&t.compressedTexSubImage2D(s.TEXTURE_2D,oe,0,0,j.width,j.height,ye,j.data):t.compressedTexImage2D(s.TEXTURE_2D,oe,P,j.width,j.height,0,j.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Ee&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,j.width,j.height,ye,De,j.data):t.texImage2D(s.TEXTURE_2D,oe,P,j.width,j.height,0,ye,De,j.data)}else if(T.isDataArrayTexture)if(ue){if(Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ye,P,ne.width,ne.height,ne.depth),Ee)if(T.layerUpdates.size>0){let oe=zu(ne.width,ne.height,T.format,T.type);for(let it of T.layerUpdates){let Be=ne.data.subarray(it*oe/ne.data.BYTES_PER_ELEMENT,(it+1)*oe/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,ne.width,ne.height,1,ye,De,Be)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ye,De,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,P,ne.width,ne.height,ne.depth,0,ye,De,ne.data);else if(T.isData3DTexture)ue?(Me&&t.texStorage3D(s.TEXTURE_3D,Ye,P,ne.width,ne.height,ne.depth),Ee&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ye,De,ne.data)):t.texImage3D(s.TEXTURE_3D,0,P,ne.width,ne.height,ne.depth,0,ye,De,ne.data);else if(T.isFramebufferTexture){if(Me)if(ue)t.texStorage2D(s.TEXTURE_2D,Ye,P,ne.width,ne.height);else{let oe=ne.width,it=ne.height;for(let Be=0;Be<Ye;Be++)t.texImage2D(s.TEXTURE_2D,Be,P,oe,it,0,ye,De,null),oe>>=1,it>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let oe=s.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==oe){oe.appendChild(ne),h.add(T),oe.onpaint=at=>{let qt=at.changedElements;for(let Qn of h)qt.includes(Qn.image)&&(Qn.needsUpdate=!0)},oe.requestPaint();return}let it;try{it=oe.getElementImageDefaultSize(ne)}catch(at){if(at.name!=="InvalidStateError")throw at;oe.requestPaint();return}let Be=Math.ceil(it.width),Ae=Math.ceil(it.height);if(Be===0||Ae===0)return;(Me||C.__width!==Be||C.__height!==Ae)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Be,Ae,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Be,C.__height=Ae),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ne,{width:Be,height:Ae}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ue&&Me){let oe=ie(ae[0]);t.texStorage2D(s.TEXTURE_2D,Ye,P,oe.width,oe.height)}for(let oe=0,it=ae.length;oe<it;oe++)j=ae[oe],ue?Ee&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,ye,De,j):t.texImage2D(s.TEXTURE_2D,oe,P,ye,De,j);T.generateMipmaps=!1}else if(ue){if(Me){let oe=ie(ne);t.texStorage2D(s.TEXTURE_2D,Ye,P,oe.width,oe.height)}Ee&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye,De,ne)}else t.texImage2D(s.TEXTURE_2D,0,P,ye,De,ne);b(T)&&T.mipmapsAutoUpdate===!0&&v(J),ce.__version=re.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ke(C,T,O){if(T.image.length!==6)return;let J=nt(C,T),Z=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+O);let re=n.get(Z);if(Z.version!==re.__version||J===!0){t.activeTexture(s.TEXTURE0+O);let ce=ut.getPrimaries(ut.workingColorSpace),Q=T.colorSpace===Ci?null:ut.getPrimaries(T.colorSpace),ne=T.colorSpace===Ci||ce===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ye=T.isCompressedTexture||T.image[0].isCompressedTexture,De=T.image[0]&&T.image[0].isDataTexture,P=[];for(let Ae=0;Ae<6;Ae++)!ye&&!De?P[Ae]=_(T.image[Ae],!0,i.maxCubemapSize):P[Ae]=De?T.image[Ae].image:T.image[Ae],P[Ae]=z(T,P[Ae]);let j=P[0],ae=r.convert(T.format,T.colorSpace),ue=r.convert(T.type),Me=S(T.internalFormat,ae,ue,T.normalized,T.colorSpace),Ee=T.isVideoTexture!==!0,Ye=re.__version===void 0||J===!0,oe=Z.dataReady,it=w(T,j);tt(s.TEXTURE_CUBE_MAP,T);let Be;if(T.isDepthTexture){if(Me=x(T.format===ui,T.type),Ye)if(Ee)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Me,j.width,j.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,j.width,j.height,0,ae,ue,null)}else if(ye){Ee&&Ye&&t.texStorage2D(s.TEXTURE_CUBE_MAP,it,Me,j.width,j.height);for(let Ae=0;Ae<6;Ae++){Be=P[Ae].mipmaps;for(let at=0;at<Be.length;at++){let qt=Be[at];T.format!==wn?ae!==null?Ee?oe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,0,0,qt.width,qt.height,ae,qt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,Me,qt.width,qt.height,0,qt.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,0,0,qt.width,qt.height,ae,ue,qt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,Me,qt.width,qt.height,0,ae,ue,qt.data)}}}else{if(Be=T.mipmaps,Ee&&Ye){Be.length>0&&it++;let Ae=ie(P[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,it,Me,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(De){Ee?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,P[Ae].width,P[Ae].height,ae,ue,P[Ae].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,P[Ae].width,P[Ae].height,0,ae,ue,P[Ae].data);for(let at=0;at<Be.length;at++){let Qn=Be[at].image[Ae].image;Ee?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,0,0,Qn.width,Qn.height,ae,ue,Qn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,Me,Qn.width,Qn.height,0,ae,ue,Qn.data)}}else{Ee?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ae,ue,P[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,ae,ue,P[Ae]);for(let at=0;at<Be.length;at++){let qt=Be[at];Ee?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,0,0,ae,ue,qt.image[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,Me,ae,ue,qt.image[Ae])}}}b(T)&&T.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),re.__version=Z.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ge(C,T,O,J,Z,re){let ce=r.convert(O.format,O.colorSpace),Q=r.convert(O.type),ne=S(O.internalFormat,ce,Q,O.normalized,O.colorSpace),ye=n.get(T),De=n.get(O);if(De.__renderTarget=T,!ye.__hasExternalTextures){let P=Math.max(1,T.width>>re),j=Math.max(1,T.height>>re);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?t.texImage3D(Z,re,ne,P,j,T.depth,0,ce,Q,null):t.texImage2D(Z,re,ne,P,j,0,ce,Q,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),fe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,Z,De.__webglTexture,0,ct(T)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,Z,De.__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(C,T,O){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let J=T.depthTexture,Z=J&&J.isDepthTexture?J.type:null,re=x(T.stencilBuffer,Z),ce=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;fe(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct(T),re,T.width,T.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct(T),re,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,re,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,C)}else{let J=T.textures;for(let Z=0;Z<J.length;Z++){let re=J[Z],ce=r.convert(re.format,re.colorSpace),Q=r.convert(re.type),ne=S(re.internalFormat,ce,Q,re.normalized,re.colorSpace);fe(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct(T),ne,T.width,T.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct(T),ne,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ne,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Oe(C,T,O){let J=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(T.depthTexture);Z.__renderTarget=T;let re=J?T.depthTexture.image[0]:T.depthTexture.image;(!Z.__webglTexture||re.width!==T.width||re.height!==T.height)&&(re.width=T.width,re.height=T.height,T.depthTexture.needsUpdate=!0),J?me(T.depthTexture,0):pe(T.depthTexture,0);let ce=Z.__webglTexture,Q=ct(T),ne=J?s.TEXTURE_CUBE_MAP_POSITIVE_X+O:s.TEXTURE_2D,ye=T.depthTexture.format===ui?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===oi)fe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,ne,ce,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,ye,ne,ce,0);else if(T.depthTexture.format===ui)fe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,ne,ce,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,ye,ne,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(C){let T=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){let Z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",Z)};J.addEventListener("dispose",Z),T.__depthDisposeCallback=Z}T.__boundDepthTexture=J}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(O)for(let J=0;J<6;J++)Oe(T.__webglFramebuffer[J],C,J);else C.texture.mipmaps.length>0?Oe(T.__webglFramebuffer[0],C,0):Oe(T.__webglFramebuffer,C,0);else if(O){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=s.createRenderbuffer(),Ke(T.__webglDepthbuffer[J],C,!1);else{let Z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,re)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Ke(T.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(C,T,O){let J=n.get(C);T!==void 0&&ge(J.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Qe(C)}function pt(C){let T=C.texture,O=n.get(C),J=n.get(T);C.addEventListener("dispose",D),R(C);let Z=C.textures,re=C.isWebGLCubeRenderTarget===!0,ce=Z.length>1;if(ce||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=T.version,a.memory.textures++),re){O.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){O.__webglFramebuffer[Q]=[];for(let ne=0;ne<T.mipmaps.length;ne++)O.__webglFramebuffer[Q][ne]=s.createFramebuffer()}else O.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(T.mipmaps.length>0){O.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)O.__webglFramebuffer[Q]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(ce)for(let Q=0,ne=Z.length;Q<ne;Q++){let ye=n.get(Z[Q]);ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&fe(C)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Q=0;Q<Z.length;Q++){let ne=Z[Q];O.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[Q]);let ye=r.convert(ne.format,ne.colorSpace),De=r.convert(ne.type),P=S(ne.internalFormat,ye,De,ne.normalized,ne.colorSpace,C.isXRRenderTarget===!0),j=ct(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,P,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,O.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),Ke(O.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(re){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),tt(s.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)ge(O.__webglFramebuffer[Q][ne],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ne);else ge(O.__webglFramebuffer[Q],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);b(T)?v(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Q=0,ne=Z.length;Q<ne;Q++){let ye=Z[Q],De=n.get(ye),P=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(P,De.__webglTexture),tt(P,ye),ge(O.__webglFramebuffer,C,ye,s.COLOR_ATTACHMENT0+Q,P,0),b(ye)&&v(P)}t.unbindTexture()}else{let Q=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,J.__webglTexture),tt(Q,T),T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)ge(O.__webglFramebuffer[ne],C,T,s.COLOR_ATTACHMENT0,Q,ne);else ge(O.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,Q,0);b(T)?v(Q):T.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Qe(C)}function U(C){let T=C.textures;for(let O=0,J=T.length;O<J;O++){let Z=T[O];if(b(Z)&&Z.mipmapsAutoUpdate===!0){let re=M(C),ce=n.get(Z).__webglTexture;t.bindTexture(re,ce),v(re),t.unbindTexture()}}}let Ct=[];function rt(C){if(C.samples>0){if(fe(C)===!1){let T=C.textures,O=C.width,J=C.height,Z=s.COLOR_BUFFER_BIT,re=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=n.get(C),Q=T.length>1;if(Q)for(let ye=0;ye<T.length;ye++)t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let ye=0;ye<T.length;ye++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ce.__webglColorRenderbuffer[ye]);let De=n.get(T[ye]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,De,0)}s.blitFramebuffer(0,0,O,J,0,0,O,J,Z,s.NEAREST),l===!0&&(Ct.length=0,Ct.push(s.COLOR_ATTACHMENT0+ye),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ct.push(re),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let ye=0;ye<T.length;ye++){t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,ce.__webglColorRenderbuffer[ye]);let De=n.get(T[ye]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,De,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ct(C){return Math.min(i.maxSamples,C.samples)}function fe(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function kt(C){let T=a.render.frame;d.get(C)!==T&&(d.set(C,T),C.update())}function z(C,T){let O=C.colorSpace,J=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Xr&&O!==Ci&&(ut.getTransfer(O)===xt?(J!==wn||Z!==En)&&Se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",O)),T}function ie(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=We,this.resetTextureUnits=te,this.getTextureUnits=le,this.setTextureUnits=we,this.setTexture2D=pe,this.setTexture2DArray=Te,this.setTexture3D=ze,this.setTextureCube=me,this.rebindTextures=ot,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=fe,this.dispose=G}function X0(s,e){function t(n,i=Ci){let r,a=ut.getTransfer(i);if(n===En)return s.UNSIGNED_BYTE;if(n===Ml)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ku)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return s.BYTE;if(n===Cu)return s.SHORT;if(n===dr)return s.UNSIGNED_SHORT;if(n===bl)return s.INT;if(n===Hn)return s.UNSIGNED_INT;if(n===sn)return s.FLOAT;if(n===Jn)return s.HALF_FLOAT;if(n===Lu)return s.ALPHA;if(n===Du)return s.RGB;if(n===wn)return s.RGBA;if(n===oi)return s.DEPTH_COMPONENT;if(n===ui)return s.DEPTH_STENCIL;if(n===wl)return s.RED;if(n===Ea)return s.RED_INTEGER;if(n===$i)return s.RG;if(n===Tl)return s.RG_INTEGER;if(n===El)return s.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Ia)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Rl||n===Cl||n===Il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Ll||n===Dl||n===Pl||n===Nl||n===ka||n===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Ll)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===Gl||n===Hl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Kl||n===Jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===jl||n===Ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===tc||n===La||n===nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var QS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kn({vertexShader:QS,fragmentShader:e1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hp=class extends Cn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new cp,m={},_=t.getContextAttributes(),b=null,v=null,M=[],S=[],x=new ee,w=null,R=null,E=new Vt;E.viewport=new lt;let I=new Vt;I.viewport=new lt;let D=[E,I],L=new fl,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let pe=M[$];return pe===void 0&&(pe=new Ws,M[$]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function($){let pe=M[$];return pe===void 0&&(pe=new Ws,M[$]=pe),pe.getGripSpace()},this.getHand=function($){let pe=M[$];return pe===void 0&&(pe=new Ws,M[$]=pe),pe.getHandSpace()};function V($){let pe=S.indexOf($.inputSource);if(pe===-1)return;let Te=M[pe];Te!==void 0&&(Te.update($.inputSource,$.frame,c||a),Te.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Y);for(let $=0;$<M.length;$++){let pe=S[$];pe!==null&&(S[$]=null,M[$].disconnect(pe))}B=null,G=null,g.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(b),f=null,u=null,h=null,i=null,v=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,ze=null,me=null;_.depth&&(me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=_.stencil?ui:oi,ze=_.stencil?bs:Hn);let Ge={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Ge),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new pn(u.textureWidth,u.textureHeight,{format:wn,type:En,depthTexture:new vi(u.textureWidth,u.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Te={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Te),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new pn(f.framebufferWidth,f.framebufferHeight,{format:wn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),We.setContext(i),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y($){for(let pe=0;pe<$.removed.length;pe++){let Te=$.removed[pe],ze=S.indexOf(Te);ze>=0&&(S[ze]=null,M[ze].disconnect(Te))}for(let pe=0;pe<$.added.length;pe++){let Te=$.added[pe],ze=S.indexOf(Te);if(ze===-1){for(let Ge=0;Ge<M.length;Ge++)if(Ge>=S.length){S.push(Te),ze=Ge;break}else if(S[Ge]===null){S[Ge]=Te,ze=Ge;break}if(ze===-1)break}let me=M[ze];me&&me.connect(Te)}}function q($,pe){pe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(pe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let pe=$.near,Te=$.far;g.texture!==null&&(g.depthNear>0&&(pe=g.depthNear),g.depthFar>0&&(Te=g.depthFar)),L.near=I.near=E.near=pe,L.far=I.far=E.far=Te,(B!==L.near||G!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,G=L.far),L.layers.mask=$.layers.mask|6,E.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let ze=$.parent,me=L.cameras;q(L,ze);for(let Ge=0;Ge<me.length;Ge++)q(me[Ge],ze);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),te($,L,ze)};function te($,pe,Te){Te===null?$.matrix.copy(pe.matrixWorld):($.matrix.copy(Te.matrixWorld),$.matrix.invert(),$.matrix.multiply(pe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(pe.projectionMatrix),$.projectionMatrixInverse.copy(pe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=zs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function($){return m[$]};let le=null;function we($,pe){if(d=pe.getViewerPose(c||a),p=pe,d!==null){let Te=d.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ze=!1;Te.length!==L.cameras.length&&(L.cameras.length=0,ze=!0);for(let He=0;He<Te.length;He++){let tt=Te[He],nt=null;if(f!==null)nt=f.getViewport(tt);else{let de=h.getViewSubImage(u,tt);nt=de.viewport,He===0&&(e.setRenderTargetTextures(v,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(v))}let se=D[He];se===void 0&&(se=new Vt,se.layers.enable(He),se.viewport=new lt,D[He]=se),se.matrix.fromArray(tt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(tt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(nt.x,nt.y,nt.width,nt.height),He===0&&(L.matrix.copy(se.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ze===!0&&L.cameras.push(se)}let me=i.enabledFeatures;if(me&&me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let He=h.getDepthInformation(Te[0]);He&&He.isValid&&He.texture&&g.init(He,i.renderState)}if(me&&me.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let He=0;He<Te.length;He++){let tt=Te[He].camera;if(tt){let nt=m[tt];nt||(nt=new ta,m[tt]=nt);let se=h.getCameraImage(tt);nt.sourceTexture=se}}}}for(let Te=0;Te<M.length;Te++){let ze=S[Te],me=M[Te];ze!==null&&me!==void 0&&me.update(ze,pe,c||a)}le&&le($,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),p=null}let We=new N0;We.setAnimationLoop(we),this.setAnimationLoop=function($){le=$},this.dispose=function(){}}},t1=new Ze,q0=new $e;q0.set(-1,0,0,0,1,0,0,0,1);function n1(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Jf(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,b,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),b=_.envMap,v=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(t1.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(q0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function i1(s,e,t,n){let i={},r={};function a(_,b){let v=b.program;n.uniformBlockBinding(_,v,i[_.id])}function o(_,b){let v=i[_.id];v===void 0&&(p(_),v=l(_),i[_.id]=v,_.addEventListener("dispose",g));let M=b.program;n.updateUBOMapping(_,M);let S=e.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let b=s.createBuffer(),v=_.__size,M=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,v,M),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(_){let b=i[_.id],v=_.uniforms,M=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let S=0,x=v.length;S<x;S++){let w=v[S];if(Array.isArray(w))for(let R=0,E=w.length;R<E;R++)d(w[R],S,R,M);else d(w,S,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,b,v,M){if(u(_,b,v,M)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let R=0;R<x.length;R++){let E=x[R],I=y(E,!0);h(E,_.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,_.__data)}}function h(_,b,v){typeof _=="number"||typeof _=="boolean"?b[v]=_:_.isMatrix3?(b[v]=_.elements[0],b[v+1]=_.elements[1],b[v+2]=_.elements[2],b[v+3]=0,b[v+4]=_.elements[3],b[v+5]=_.elements[4],b[v+6]=_.elements[5],b[v+7]=0,b[v+8]=_.elements[6],b[v+9]=_.elements[7],b[v+10]=_.elements[8],b[v+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-v),v):_.toArray(b,v)}function u(_,b,v,M){let S=_.value,x=b+"_"+v;if(Array.isArray(S)){M[x]===void 0&&(M[x]=[]);let w=M[x],R=!1;for(let E=0;E<S.length;E++)f(S[E],w,E)===!0&&(R=!0);return R}return f(S,M,x)}function f(_,b,v){if(b[v]===void 0)return typeof _=="number"||typeof _=="boolean"?b[v]=_:ArrayBuffer.isView(_)?b[v]=_.slice():b[v]=_.clone(),!0;{let M=b[v];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return b[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function p(_){let b=_.uniforms,v=0,M=16;for(let x=0,w=b.length;x<w;x++){let R=Array.isArray(b[x])?b[x]:[b[x]];for(let E=0,I=R.length;E<I;E++){let D=R[E],L=Array.isArray(D.value)?D.value:[D.value],B=Array.isArray(b[x])||Array.isArray(D.value),G=v;for(let H=0,Y=L.length;H<Y;H++){let q=L[H],te=y(q,B),le=v%M,we=le%te.boundary,We=le+we;v+=we,We!==0&&M-We<te.storage&&(v+=M-We),H===0&&(G=v),v+=te.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((v-G)/Float32Array.BYTES_PER_ELEMENT),D.__offset=G}}let S=v%M;return S>0&&(v+=M-S),_.__size=v,_.__cache={},this}function y(_,b){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Se("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(_){let b=_.target;b.removeEventListener("dispose",g),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:m}}var s1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function r1(){return Ii===null&&(Ii=new Sn(s1,16,16,$i,Jn),Ii.name="DFG_LUT",Ii.minFilter=Lt,Ii.magFilter=Lt,Ii.wrapS=Mn,Ii.wrapT=Mn,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var cc=class{constructor(e={}){let{canvas:t=Xf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=En}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=f,g=new Set([El,Tl,Ea]),m=new Set([En,Hn,dr,bs,Ml,Sl]),_=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,S=null,x=[],w=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,D=null,L=null,B=null,G=null;this._outputColorSpace=bn;let V=0,H=0,Y=null,q=-1,te=null,le=new lt,we=new lt,We=null,$=new Re(0),pe=0,Te=t.width,ze=t.height,me=1,Ge=null,wt=null,He=new lt(0,0,Te,ze),tt=new lt(0,0,Te,ze),nt=!1,se=new xi,de=new Qr,he=!1,ke=!1,ge=new Ze,Ke=new k,Oe=new lt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function pt(){return Y===null?me:1}let U=n;function Ct(A,F){return t.getContext(A,F)}let rt,ct,fe,kt,z,ie,C,T,O,J,Z,re,ce,Q,ne,ye,De,P,j,ae,ue,Me,Ee;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),U===null){let F="webgl2";if(U=Ct(F,A),U===null)throw Ct(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(A){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Ue("WebGLRenderer: "+A.message),A}function Ye(){rt=new yM(U),rt.init(),ue=new X0(U,rt),ct=new aM(U,rt,e,ue),fe=new $S(U,rt),ct.reversedDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),L=U.createFramebuffer(),B=U.createFramebuffer(),G=U.createFramebuffer(),kt=new vM(U),z=new FS,ie=new jS(U,rt,fe,z,ct,ue,kt),C=new gM(E),T=new xx(U),Me=new sM(U,T),O=new _M(U,T,kt,Me),J=new MM(U,O,T,Me,kt),P=new bM(U,ct,ie),ne=new oM(z),Z=new US(E,C,rt,ct,Me,ne),re=new n1(E,z),ce=new BS,Q=new XS(rt),De=new iM(E,C,fe,J,p,l),ye=new JS(E,J,ct),Ee=new i1(U,kt,ct,fe),j=new rM(U,rt,kt),ae=new xM(U,rt,kt),kt.programs=Z.programs,E.capabilities=ct,E.extensions=rt,E.properties=z,E.renderLists=ce,E.shadowMap=ye,E.state=fe,E.info=kt}y!==En&&(R=new wM(y,t.width,t.height,o,i,r));let oe=new hp(E,U);this.xr=oe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(A){A===void 0||A===me||(me=A,this.setSize(Te,ze,!1))},this.getSize=function(A){return A.set(Te,ze)},this.setSize=function(A,F,K=!0){if(oe.isPresenting){Se("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=A,ze=F,t.width=Math.floor(A*me),t.height=Math.floor(F*me),K===!0&&(t.style.width=A+"px",t.style.height=F+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(Te*me,ze*me).floor()},this.setDrawingBufferSize=function(A,F,K){Te=A,ze=F,me=K,t.width=Math.floor(A*K),t.height=Math.floor(F*K),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(y===En){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(le)},this.getViewport=function(A){return A.copy(He)},this.setViewport=function(A,F,K,W){A.isVector4?He.set(A.x,A.y,A.z,A.w):He.set(A,F,K,W),fe.viewport(le.copy(He).multiplyScalar(pt()).round())},this.getScissor=function(A){return A.copy(tt)},this.setScissor=function(A,F,K,W){A.isVector4?tt.set(A.x,A.y,A.z,A.w):tt.set(A,F,K,W),fe.scissor(we.copy(tt).multiplyScalar(pt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(A){fe.setScissorTest(nt=A)},this.setOpaqueSort=function(A){Ge=A},this.setTransparentSort=function(A){wt=A},this.getClearColor=function(A){return A.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,K=!0){let W=0;if(A){let X=!1;if(Y!==null){let _e=Y.texture.format;X=g.has(_e)}if(X){let _e=Y.texture.type,Pe=m.has(_e),xe=De.getClearColor(),Ie=De.getClearAlpha(),Ve=xe.r,Je=xe.g,ft=xe.b;Pe?(_[0]=Ve,_[1]=Je,_[2]=ft,_[3]=Ie,U.clearBufferuiv(U.COLOR,0,_)):(b[0]=Ve,b[1]=Je,b[2]=ft,b[3]=Ie,U.clearBufferiv(U.COLOR,0,b))}else W|=U.COLOR_BUFFER_BIT}F&&(W|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),R!==null&&R.dispose(),De.dispose(),ce.dispose(),Q.dispose(),ie.dispose(),z.dispose(),C.dispose(),J.dispose(),O.dispose(),Me.dispose(),Ee.dispose(),Z.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",kp),oe.removeEventListener("sessionend",Lp),ws.stop()};function it(A){A.preventDefault(),Zr("WebGLRenderer: Context Lost."),I=!0}function Be(){Zr("WebGLRenderer: Context Restored."),I=!1;let A=kt.autoReset,F=ye.enabled,K=ye.autoUpdate,W=ye.needsUpdate,X=ye.type;Ye(),kt.autoReset=A,ye.enabled=F,ye.autoUpdate=K,ye.needsUpdate=W,ye.type=X}function Ae(A){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function at(A){let F=A.target;F.removeEventListener("dispose",at),qt(F)}function qt(A){Qn(A),z.remove(A)}function Qn(A){let F=z.get(A).programs;F!==void 0&&(F.forEach(function(K){Z.releaseProgram(K)}),(A.isShaderMaterial||A.isNodeMaterial)&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,K,W,X,_e){F===null&&(F=Qe);let Pe=X.isMesh&&X.matrixWorld.determinantAffine()<0,xe=yy(A,F,K,W,X);fe.setMaterial(W,Pe);let Ie=K.index,Ve=1;if(W.wireframe===!0){if(Ie=O.getWireframeAttribute(K),Ie===void 0)return;Ve=2}let Je=K.drawRange,ft=K.attributes.position,Fe=Je.start*Ve,ht=(Je.start+Je.count)*Ve;_e!==null&&(Fe=Math.max(Fe,_e.start*Ve),ht=Math.min(ht,(_e.start+_e.count)*Ve)),Ie!==null?(Fe=Math.max(Fe,0),ht=Math.min(ht,Ie.count)):ft!=null&&(Fe=Math.max(Fe,0),ht=Math.min(ht,ft.count));let Ot=ht-Fe;if(Ot<0||Ot===1/0)return;Me.setup(X,W,xe,K,Ie);let Rt,Et=j;if(Ie!==null&&(Rt=T.get(Ie),Et=ae,Et.setIndex(Rt)),X.isMesh)W.wireframe===!0?(fe.setLineWidth(W.wireframeLinewidth*pt()),Et.setMode(U.LINES)):Et.setMode(U.TRIANGLES);else if(X.isLine){let cn=W.linewidth;cn===void 0&&(cn=1),fe.setLineWidth(cn*pt()),X.isLineSegments?Et.setMode(U.LINES):X.isLineLoop?Et.setMode(U.LINE_LOOP):Et.setMode(U.LINE_STRIP)}else X.isPoints?Et.setMode(U.POINTS):X.isSprite&&Et.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Et.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let cn=X._multiDrawStarts,Ne=X._multiDrawCounts,xn=X._multiDrawCount,_t=Ie?T.get(Ie).bytesPerElement:1,Ts=z.get(W).currentProgram.getUniforms();for(let hn=0;hn<xn;hn++)Ts.setValue(U,"_gl_DrawID",hn),Et.render(cn[hn]/_t,Ne[hn])}else if(X.isInstancedMesh)Et.renderInstances(Fe,Ot,X.count);else if(K.isInstancedBufferGeometry){let cn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ne=Math.min(K.instanceCount,cn);Et.renderInstances(Fe,Ot,Ne)}else Et.render(Fe,Ot)};function Ip(A,F,K,W){D!==null&&A.isNodeMaterial&&D.setObject(W,A),he===!0&&ne.setState(A,K,!1),A.transparent===!0&&A.side===zn&&A.forceSinglePass===!1?(A.side=gn,A.needsUpdate=!0,Wa(A,F,W),A.side=hi,A.needsUpdate=!0,Wa(A,F,W),A.side=zn):Wa(A,F,W)}this.compile=function(A,F,K=null){K===null&&(K=A),D!==null&&D.renderStart(A,F,K),S=Q.get(K),S.init(F),w.push(S),K.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),A!==K&&A.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),ke=this.localClippingEnabled,he=ne.init(this.clippingPlanes,ke),he===!0&&ne.setGlobalState(this.clippingPlanes,F),D!==null&&ye.render(S.state.shadowsArray,K,F);let W=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _e=X.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){let xe=_e[Pe];Ip(xe,K,F,X),W.add(xe)}else Ip(_e,K,F,X),W.add(_e)}),S=w.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(A,F,K=null){let W=this.compile(A,F,K);return new Promise(X=>{function _e(){if(W.forEach(function(Pe){let Ie=z.get(Pe).currentProgram;(Ie===void 0||Ie.isReady())&&W.delete(Pe)}),W.size===0){X(A);return}setTimeout(_e,10)}rt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let hd=null;function my(A){hd&&hd(A)}function kp(){ws.stop()}function Lp(){ws.start()}let ws=new N0;ws.setAnimationLoop(my),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(A){hd=A,oe.setAnimationLoop(A),A===null?ws.stop():ws.start()},oe.addEventListener("sessionstart",kp),oe.addEventListener("sessionend",Lp),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(A,F);let K=oe.enabled===!0&&oe.isPresenting===!0,W=R!==null&&(Y===null||K)&&R.begin(E,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(F),F=oe.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,F,Y),S=Q.get(A,w.length),S.init(F),S.state.textureUnits=ie.getTextureUnits(),w.push(S),ge.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?de.setFromArrayCamera(F):se.setFromProjectionMatrix(ge,Rn,F.reversedDepth),ke=this.localClippingEnabled,he=ne.init(this.clippingPlanes,ke),M=ce.get(A,x.length),M.init(),x.push(M),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Pe=E.xr.getDepthSensingMesh();Pe!==null&&ud(Pe,F,-1/0,E.sortObjects)}ud(A,F,0,E.sortObjects),M.finish(),D!==null&&D.updateLights(S.state.lightsArray),E.sortObjects===!0&&M.sort(Ge,wt),ot=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ot&&De.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),he===!0&&ne.beginShadows();let X=S.state.shadowsArray;if(ye.render(X,A,F),he===!0&&ne.endShadows(),(W&&R.hasRenderPass())===!1){let Pe=M.opaque,xe=M.transmissive;if(S.setupLights(),F.isArrayCamera){let Ie=F.cameras;if(xe.length>0)for(let Ve=0,Je=Ie.length;Ve<Je;Ve++){let ft=Ie[Ve];Pp(Pe,xe,A,ft)}ot&&De.render(A);for(let Ve=0,Je=Ie.length;Ve<Je;Ve++){let ft=Ie[Ve];Dp(M,A,ft,ft.viewport)}}else xe.length>0&&Pp(Pe,xe,A,F),ot&&De.render(A),Dp(M,A,F)}Y!==null&&H===0&&(ie.updateMultisampleRenderTarget(Y),ie.updateRenderTargetMipmap(Y)),W&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,F),Me.resetDefaultState(),q=-1,te=null,w.pop(),w.length>0?(S=w[w.length-1],ie.setTextureUnits(S.state.textureUnits),he===!0&&ne.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,D!==null&&D.renderEnd()};function ud(A,F,K,W){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Pe=F.isArrayCamera?de:se;if(!A.frustumCulled||A.intersectsFrustum(Pe)){W&&Oe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ge);let xe=J.update(A),Ie=A.material;Ie.visible&&M.push(A,xe,Ie,K,Oe.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Pe=F.isArrayCamera?de:se;if(!A.frustumCulled||A.intersectsFrustum(Pe)){let xe=J.update(A),Ie=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Oe.copy(A.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Oe.copy(xe.boundingSphere.center)),Oe.applyMatrix4(A.matrixWorld).applyMatrix4(ge)),Array.isArray(Ie)){let Ve=xe.groups;for(let Je=0,ft=Ve.length;Je<ft;Je++){let Fe=Ve[Je],ht=Ie[Fe.materialIndex];ht&&ht.visible&&M.push(A,xe,ht,K,Oe.z,Fe,F)}}else Ie.visible&&M.push(A,xe,Ie,K,Oe.z,null,F)}}}let _e=A.children;for(let Pe=0,xe=_e.length;Pe<xe;Pe++)ud(_e[Pe],F,K,W)}function Dp(A,F,K,W){let{opaque:X,transmissive:_e,transparent:Pe}=A;S.setupLightsView(K),he===!0&&ne.setGlobalState(E.clippingPlanes,K),W&&fe.viewport(le.copy(W)),X.length>0&&gc(X,F,K),_e.length>0&&gc(_e,F,K),Pe.length>0&&gc(Pe,F,K),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Pp(A,F,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Fe=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new pn(1,1,{generateMipmaps:!0,type:Fe?Jn:En,minFilter:Ai,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let _e=S.state.transmissionRenderTarget[W.id],Pe=W.viewport||le;_e.setSize(Pe.z*E.transmissionResolutionScale,Pe.w*E.transmissionResolutionScale);let xe=E.getRenderTarget(),Ie=E.getActiveCubeFace(),Ve=E.getActiveMipmapLevel();E.setRenderTarget(_e),E.getClearColor($),pe=E.getClearAlpha(),pe<1&&E.setClearColor(16777215,.5),E.clear(),ot&&De.render(K);let Je=E.toneMapping;E.toneMapping=Gn;let ft=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),he===!0&&ne.setGlobalState(E.clippingPlanes,W),gc(A,K,W),ie.updateMultisampleRenderTarget(_e),ie.updateRenderTargetMipmap(_e),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ht=0,Ot=F.length;ht<Ot;ht++){let Rt=F[ht],{object:Et,geometry:cn,material:Ne,group:xn}=Rt;if(Ne.side===zn&&Et.layers.test(W.layers)){let _t=Ne.side;Ne.side=gn,Ne.needsUpdate=!0,Np(Et,K,W,cn,Ne,xn),Ne.side=_t,Ne.needsUpdate=!0,Fe=!0}}Fe===!0&&(ie.updateMultisampleRenderTarget(_e),ie.updateRenderTargetMipmap(_e))}E.setRenderTarget(xe,Ie,Ve),E.setClearColor($,pe),ft!==void 0&&(W.viewport=ft),E.toneMapping=Je}function gc(A,F,K){let W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,_e=A.length;X<_e;X++){let Pe=A[X],{object:xe,geometry:Ie,group:Ve}=Pe,Je=Pe.material;Je.allowOverride===!0&&W!==null&&(Je=W),xe.layers.test(K.layers)&&Np(xe,F,K,Ie,Je,Ve)}}function Np(A,F,K,W,X,_e){D!==null&&X.isNodeMaterial&&D.setObject(A,X),A.onBeforeRender(E,F,K,W,X,_e),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(E,F,K,W,A,_e),X.transparent===!0&&X.side===zn&&X.forceSinglePass===!1?(X.side=gn,X.needsUpdate=!0,E.renderBufferDirect(K,F,W,X,A,_e),X.side=hi,X.needsUpdate=!0,E.renderBufferDirect(K,F,W,X,A,_e),X.side=zn):E.renderBufferDirect(K,F,W,X,A,_e),A.onAfterRender(E,F,K,W,X,_e)}function Up(A){let F=0;for(let K of A)K.texture!==null&&F++;return F}function Wa(A,F,K){F.isScene!==!0&&(F=Qe);let W=z.get(A),X=S.state.lights,_e=S.state.shadowsArray,Pe=X.state.version,xe=Z.getParameters(A,X.state,_e,F,K,S.state.lightProbeGridArray),Ie=Z.getProgramCacheKey(xe),Ve=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let Je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=C.get(A.envMap||W.environment,Je),W.envMapRotation=W.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Ve===void 0&&(A.addEventListener("dispose",at),Ve=new Map,W.programs=Ve,W.programVariants=new Map);let ft=Ve.get(Ie);if(ft!==void 0){if(W.currentProgram===ft&&W.lightsStateVersion===Pe)return Op(A,xe),ft}else xe.uniforms=Z.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,K,xe),A.onBeforeCompile(xe,E),ft=Z.acquireProgram(xe,Ie),Ve.set(Ie,ft),W.uniforms=xe.uniforms;let Fe=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=ne.uniform),Op(A,xe),W.needsLights=xy(A),W.lightsStateVersion=Pe,W.needsLights&&(Fe.ambientLightColor.value=X.state.ambient,Fe.sunLights.value=X.state.sun,Fe.sunLightShadows.value=X.state.sunShadow,Fe.directionalLights.value=X.state.directional,Fe.directionalLightShadows.value=X.state.directionalShadow,Fe.spotLights.value=X.state.spot,Fe.spotLightShadows.value=X.state.spotShadow,Fe.rectAreaLights.value=X.state.rectArea,Fe.ltc_1.value=X.state.rectAreaLTC1,Fe.ltc_2.value=X.state.rectAreaLTC2,Fe.pointLights.value=X.state.point,Fe.pointLightShadows.value=X.state.pointShadow,Fe.hemisphereLights.value=X.state.hemi,Fe.sunShadowMatrix.value=X.state.sunShadowMatrix,Fe.sunShadowCascade.value=X.state.sunShadowCascade,Fe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Fe.spotLightMatrix.value=X.state.spotLightMatrix,Fe.spotLightMap.value=X.state.spotLightMap,Fe.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Up(S.state.lightProbeGridArray),W.currentProgram=ft,W.uniformsList=null,ft}function gy(A,F,K,W,X){let _e=z.get(A),Pe=_e.currentProgram.id+","+W+","+X,xe=_e.programVariants.get(Pe);return xe===void 0?(xe=Wa(A,F,K),_e.programVariants.set(Pe,xe)):(_e.currentProgram=xe,_e.uniformsList=null,_e.outputColorSpace=W,_e.toneMapping=X),xe}function Fp(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Na.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Op(A,F){let K=z.get(A);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function yy(A,F,K,W,X){F.isScene!==!0&&(F=Qe),ie.resetTextureUnits();let _e=F.fog,Pe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,xe=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ut.workingColorSpace,Ie=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ve=C.get(W.envMap||Pe,Ie),Je=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ft=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Fe=!!K.morphAttributes.position,ht=!!K.morphAttributes.normal,Ot=!!K.morphAttributes.color,Rt=Gn;W.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Rt=E.toneMapping);let Et=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,cn=Et!==void 0?Et.length:0,Ne=z.get(W),xn=S.state.lights;if(he===!0&&(ke===!0||A!==te)){let It=A===te&&W.id===q;ne.setState(W,A,It)}let _t=!1,Ts=!1;W.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==xn.state.version||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==Ve||W.fog===!0&&Ne.fog!==_e||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ne.numPlanes||Ne.numIntersection!==ne.numIntersection)||Ne.vertexAlphas!==Je||Ne.vertexTangents!==ft||Ne.morphTargets!==Fe||Ne.morphNormals!==ht||Ne.morphColors!==Ot||Ne.morphTargetsCount!==cn||Ne.numLightProbeGrids!==Up(S.state.lightProbeGridArray)?_t=!0:(Ne.outputColorSpace!==xe||Ne.toneMapping!==Rt)&&(Ts=!0):(_t=!0,Ne.__version=W.version);let hn=Ne.currentProgram;(_t===!0||Ts===!0)&&(hn=Ts===!0?gy(W,F,X,xe,Rt):Wa(W,F,X),D&&W.isNodeMaterial&&D.onUpdateProgram(W,hn,Ne));let yc=!1,ji=!1,Es=!1,gt=hn.getUniforms(),en=Ne.uniforms;if(fe.useProgram(hn.program)&&(yc=!0,ji=!0,Es=!0),W.id!==q&&(q=W.id,ji=!0),yc||te!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),gt.setValue(U,"projectionMatrix",A.projectionMatrix),gt.setValue(U,"viewMatrix",A.matrixWorldInverse);let Jt=gt.map.cameraPosition;Jt!==void 0&&Jt.setValue(U,Ke.setFromMatrixPosition(A.matrixWorld)),ct.logarithmicDepthBuffer&&gt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&gt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),te!==A&&(te=A,ji=!0,Es=!0)}if(Ne.needsLights&&(xn.state.sunShadowMap.length>0&&gt.setValue(U,"sunShadowMap",xn.state.sunShadowMap,ie),xn.state.directionalShadowMap.length>0&&gt.setValue(U,"directionalShadowMap",xn.state.directionalShadowMap,ie),xn.state.spotShadowMap.length>0&&gt.setValue(U,"spotShadowMap",xn.state.spotShadowMap,ie),xn.state.pointShadowMap.length>0&&gt.setValue(U,"pointShadowMap",xn.state.pointShadowMap,ie)),X.isSkinnedMesh){gt.setOptional(U,X,"bindMatrix"),gt.setOptional(U,X,"bindMatrixInverse");let It=X.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),gt.setValue(U,"boneTexture",It.boneTexture,ie))}X.isBatchedMesh&&(gt.setOptional(U,X,"batchingTexture"),gt.setValue(U,"batchingTexture",X._matricesTexture,ie),gt.setOptional(U,X,"batchingIdTexture"),gt.setValue(U,"batchingIdTexture",X._indirectTexture,ie),gt.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&gt.setValue(U,"batchingColorTexture",X._colorsTexture,ie));let ei=K.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&P.update(X,K,hn),(ji||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,gt.setValue(U,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(en.envMapIntensity.value=F.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=r1()),ji){if(gt.setValue(U,"toneMappingExposure",E.toneMappingExposure),Ne.needsLights&&_y(en,Es),_e&&W.fog===!0&&re.refreshFogUniforms(en,_e),re.refreshMaterialUniforms(en,W,me,ze,S.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let It=v,Jt=0;for(let pi of S.state.lightProbeGridArray)pi.texture!==null&&(It.textures[Jt]=pi.texture,It.min[Jt]=pi.boundingBox.min,It.max[Jt]=pi.boundingBox.max,It.resolution[Jt]=pi.resolution,It.intensity[Jt]=pi.intensity,Jt++);for(let pi in It)It[pi].length=Jt;en.probesSH.value=It.textures,en.probesMin.value=It.min,en.probesMax.value=It.max,en.probesResolution.value=It.resolution,en.probesIntensity.value=It.intensity}Na.upload(U,Fp(Ne),en,ie)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Na.upload(U,Fp(Ne),en,ie),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&gt.setValue(U,"center",X.center),gt.setValue(U,"modelViewMatrix",X.modelViewMatrix),gt.setValue(U,"normalMatrix",X.normalMatrix),gt.setValue(U,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let It=W.uniformsGroups;for(let Jt=0,pi=It.length;Jt<pi;Jt++){let zp=It[Jt];Ee.update(zp,hn),Ee.bind(zp,hn)}}return hn}function _y(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function xy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,F,K){let W=z.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),z.get(A.texture).__webglTexture=F,z.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let K=z.get(A);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,K=0){Y=A,V=F,H=K;let W=null,X=!1,_e=!1;if(A){let xe=z.get(A);if(xe.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(U.FRAMEBUFFER,xe.__webglFramebuffer),le.copy(A.viewport),we.copy(A.scissor),We=A.scissorTest,fe.viewport(le),fe.scissor(we),fe.setScissorTest(We),q=-1;return}else if(xe.__webglFramebuffer===void 0)ie.setupRenderTarget(A);else if(xe.__hasExternalTextures)ie.rebindTextures(A,z.get(A.texture).__webglTexture,z.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Je=A.depthTexture;if(xe.__boundDepthTexture!==Je){if(Je!==null&&z.has(Je)&&(A.width!==Je.image.width||A.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(A)}}let Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(_e=!0);let Ve=z.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[F])?W=Ve[F][K]:W=Ve[F],X=!0):A.samples>0&&ie.useMultisampledRTT(A)===!1?W=z.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?W=Ve[K]:W=Ve,le.copy(A.viewport),we.copy(A.scissor),We=A.scissorTest}else le.copy(He).multiplyScalar(me).round(),we.copy(tt).multiplyScalar(me).round(),We=nt;if(K!==0&&(W=L),fe.bindFramebuffer(U.FRAMEBUFFER,W)&&fe.drawBuffers(A,W),fe.viewport(le),fe.scissor(we),fe.setScissorTest(We),X){let xe=z.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,xe.__webglTexture,K)}else if(_e){let xe=F;for(let Ie=0;Ie<A.textures.length;Ie++){let Ve=z.get(A.textures[Ie]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ie,Ve.__webglTexture,K,xe)}}else if(A!==null&&K!==0){let xe=z.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xe.__webglTexture,K)}q=-1};function Bp(A){let F=z.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=ct.textureFormatReadable(A.format),F.__typeReadable=ct.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,K,W,X,_e,Pe,xe=0){if(!(A&&A.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=z.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ie=Ie[Pe]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Ve=fe.getBoundFramebuffer(U.READ_FRAMEBUFFER);fe.bindFramebuffer(U.READ_FRAMEBUFFER,Ie);try{let Je=A.textures[xe],ft=Je.format,Fe=Je.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe);let ht=Bp(Je);if(ht.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-W&&K>=0&&K<=A.height-X&&U.readPixels(F,K,W,X,ue.convert(ft),ue.convert(Fe),_e)}finally{fe.bindFramebuffer(U.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,F,K,W,X,_e,Pe,xe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=z.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ie=Ie[Pe]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(F>=0&&F<=A.width-W&&K>=0&&K<=A.height-X){let Ve=fe.getBoundFramebuffer(U.READ_FRAMEBUFFER);fe.bindFramebuffer(U.READ_FRAMEBUFFER,Ie);let Je=A.textures[xe],ft=Je.format,Fe=Je.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe);let ht=Bp(Je);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ot),U.bufferData(U.PIXEL_PACK_BUFFER,_e.byteLength,U.STREAM_READ),U.readPixels(F,K,W,X,ue.convert(ft),ue.convert(Fe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(U.READ_FRAMEBUFFER,Ve);let Rt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await n0(U,Rt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ot),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,_e),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ot),U.deleteSync(Rt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,K=0){let W=Math.pow(2,-K),X=Math.floor(A.image.width*W),_e=Math.floor(A.image.height*W),Pe=F!==null?F.x:0,xe=F!==null?F.y:0;ie.setTexture2D(A,0),fe.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Pe,xe,X,_e),fe.unbindTexture()},this.copyTextureToTexture=function(A,F,K=null,W=null,X=0,_e=0){let Pe,xe,Ie,Ve,Je,ft,Fe,ht,Ot,Rt=A.isCompressedTexture?A.mipmaps[_e]:A.image;if(K!==null)Pe=K.max.x-K.min.x,xe=K.max.y-K.min.y,Ie=K.isBox3?K.max.z-K.min.z:1,Ve=K.min.x,Je=K.min.y,ft=K.isBox3?K.min.z:0;else{let gt=Math.pow(2,-X);Pe=Math.floor(A.width*gt),xe=Math.floor(A.height*gt),A.isDataArrayTexture?Ie=Rt.depth:A.isData3DTexture?Ie=Math.floor(Rt.depth*gt):Ie=1,Ve=0,Je=0,ft=0}W!==null?(Fe=W.x,ht=W.y,Ot=W.z):(Fe=0,ht=0,Ot=0);let Et=ue.convert(F.format),cn=ue.convert(F.type),Ne;F.isData3DTexture?(ie.setTexture3D(F,0),Ne=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ie.setTexture2DArray(F,0),Ne=U.TEXTURE_2D_ARRAY):(ie.setTexture2D(F,0),Ne=U.TEXTURE_2D),fe.activeTexture(U.TEXTURE0),fe.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),fe.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),fe.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let xn=fe.getParameter(U.UNPACK_ROW_LENGTH),_t=fe.getParameter(U.UNPACK_IMAGE_HEIGHT),Ts=fe.getParameter(U.UNPACK_SKIP_PIXELS),hn=fe.getParameter(U.UNPACK_SKIP_ROWS),yc=fe.getParameter(U.UNPACK_SKIP_IMAGES);fe.pixelStorei(U.UNPACK_ROW_LENGTH,Rt.width),fe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Rt.height),fe.pixelStorei(U.UNPACK_SKIP_PIXELS,Ve),fe.pixelStorei(U.UNPACK_SKIP_ROWS,Je),fe.pixelStorei(U.UNPACK_SKIP_IMAGES,ft);let ji=A.isDataArrayTexture||A.isData3DTexture,Es=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let gt=z.get(A),en=z.get(F),ei=z.get(gt.__renderTarget),It=z.get(en.__renderTarget);fe.bindFramebuffer(U.READ_FRAMEBUFFER,ei.__webglFramebuffer),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Jt=0;Jt<Ie;Jt++)ji&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,z.get(A).__webglTexture,X,ft+Jt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,z.get(F).__webglTexture,_e,Ot+Jt)),U.blitFramebuffer(Ve,Je,Ve+Pe,Je+xe,Fe,ht,Fe+Pe,ht+xe,U.DEPTH_BUFFER_BIT,U.NEAREST);fe.bindFramebuffer(U.READ_FRAMEBUFFER,null),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||z.has(A)){let gt=z.get(A),en=z.get(F);fe.bindFramebuffer(U.READ_FRAMEBUFFER,B),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let ei=0;ei<Ie;ei++)ji?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.__webglTexture,X,ft+ei):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gt.__webglTexture,X),Es?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,en.__webglTexture,_e,Ot+ei):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,en.__webglTexture,_e),X!==0?U.blitFramebuffer(Ve,Je,Ve+Pe,Je+xe,Fe,ht,Fe+Pe,ht+xe,U.COLOR_BUFFER_BIT,U.NEAREST):Es?U.copyTexSubImage3D(Ne,_e,Fe,ht,Ot+ei,Ve,Je,Pe,xe):U.copyTexSubImage2D(Ne,_e,Fe,ht,Ve,Je,Pe,xe);fe.bindFramebuffer(U.READ_FRAMEBUFFER,null),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Es?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Ne,_e,Fe,ht,Ot,Pe,xe,Ie,Et,cn,Rt.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Ne,_e,Fe,ht,Ot,Rt.width,Rt.height,Ie,Et,Rt.data):U.texSubImage3D(Ne,_e,Fe,ht,Ot,Pe,xe,Ie,Et,cn,Rt):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,_e,Fe,ht,Pe,xe,Et,cn,Rt.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,_e,Fe,ht,Rt.width,Rt.height,Et,Rt.data):U.texSubImage2D(U.TEXTURE_2D,_e,Fe,ht,Pe,xe,Et,cn,Rt);fe.pixelStorei(U.UNPACK_ROW_LENGTH,xn),fe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t),fe.pixelStorei(U.UNPACK_SKIP_PIXELS,Ts),fe.pixelStorei(U.UNPACK_SKIP_ROWS,hn),fe.pixelStorei(U.UNPACK_SKIP_IMAGES,yc),_e===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Ne),fe.unbindTexture()},this.initRenderTarget=function(A){z.get(A).__webglFramebuffer===void 0&&ie.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ie.setTextureCube(A,0):A.isData3DTexture?ie.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ie.setTexture2DArray(A,0):ie.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){V=0,H=0,Y=null,fe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Y0={type:"change"},dp={type:"start"},K0={type:"end"},Yu=new li,Z0=new tn,a1=Math.cos(70*Da.DEG2RAD),Qt=new k,Ln=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},up=1e-6,Zu=class extends ba{constructor(e,t=null){super(e,t),this.state=vt.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zi.ROTATE,MIDDLE:Zi.DOLLY,RIGHT:Zi.PAN},this.touches={ONE:Ki.ROTATE,TWO:Ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Wt,this._lastTargetPosition=new k,this._quat=new Wt().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Yi,this._sphericalDelta=new Yi,this._scale=1,this._panOffset=new k,this._rotateStart=new ee,this._rotateEnd=new ee,this._rotateDelta=new ee,this._panStart=new ee,this._panEnd=new ee,this._panDelta=new ee,this._dollyStart=new ee,this._dollyEnd=new ee,this._dollyDelta=new ee,this._dollyDirection=new k,this._mouse=new ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=l1.bind(this),this._onPointerDown=o1.bind(this),this._onPointerUp=c1.bind(this),this._onContextMenu=g1.bind(this),this._onMouseWheel=d1.bind(this),this._onKeyDown=f1.bind(this),this._onTouchStart=p1.bind(this),this._onTouchMove=m1.bind(this),this._onMouseDown=h1.bind(this),this._onMouseMove=u1.bind(this),this._interceptControlDown=y1.bind(this),this._interceptControlUp=_1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=vt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Y0),this.update(),this.state=vt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Qt.copy(t).sub(this.target),Qt.applyQuaternion(this._quat),this._spherical.setFromVector3(Qt),this.autoRotate&&this.state===vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Ln:n>Math.PI&&(n-=Ln),i<-Math.PI?i+=Ln:i>Math.PI&&(i-=Ln),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Qt.setFromSpherical(this._spherical),Qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Qt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Qt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new k(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Yu.origin.copy(this.object.position),Yu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yu.direction))<a1?this.object.lookAt(this.target):(Z0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yu.intersectPlane(Z0,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>up||8*(1-this._lastQuaternion.dot(this.object.quaternion))>up||this._lastTargetPosition.distanceToSquared(this.target)>up?(this.dispatchEvent(Y0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ln/60*this.autoRotateSpeed*e:Ln/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Qt.setFromMatrixColumn(t,0),Qt.multiplyScalar(-e),this._panOffset.add(Qt)}_panUp(e,t){this.screenSpacePanning===!0?Qt.setFromMatrixColumn(t,1):(Qt.setFromMatrixColumn(t,0),Qt.crossVectors(this.object.up,Qt)),Qt.multiplyScalar(e),this._panOffset.add(Qt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Qt.copy(i).sub(this.target);let r=Qt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ee,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function o1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function l1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function c1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(K0),this.state=vt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function h1(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=vt.DOLLY;break;case Zi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=vt.ROTATE}break;case Zi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=vt.PAN}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(dp)}function u1(s){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function d1(s){this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE||(s.preventDefault(),this.dispatchEvent(dp),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(K0))}function f1(s){this.enabled!==!1&&this._handleKeyDown(s)}function p1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ki.ROTATE:if(this.enableRotate===!1){this.state=vt.NONE;break}this._handleTouchStartRotate(s),this.state=vt.TOUCH_ROTATE;break;case Ki.PAN:if(this.enablePan===!1){this.state=vt.NONE;break}this._handleTouchStartPan(s),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case Ki.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=vt.TOUCH_DOLLY_PAN;break;case Ki.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(dp)}function m1(s){switch(this._trackPointer(s),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=vt.NONE}}function g1(s){this.enabled!==!1&&s.preventDefault()}function y1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function _1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var J0=new Dt,Ku=new k,Ba=class extends or{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Ce(e,3)),this.setAttribute("uv",new Ce(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let i=new Ti(t,6,1);this.setAttribute("instanceStart",new mn(i,3,0)),this.setAttribute("instanceEnd",new mn(i,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let i=new Ti(t,6,1);this.setAttribute("instanceColorStart",new mn(i,3,0)),this.setAttribute("instanceColorEnd",new mn(i,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new er(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dt);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),J0.setFromBufferAttribute(t),this.boundingBox.union(J0))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pt),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Ku.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ku)),Ku.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ku));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};ve.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ee},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};_n.line={uniforms:Pa.merge([ve.common,ve.fog,ve.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Ms=class extends kn{constructor(e){super({type:"LineMaterial",uniforms:Pa.clone(_n.line.uniforms),vertexShader:_n.line.vertexShader,fragmentShader:_n.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var fp=new lt,$0=new k,j0=new k,an=new lt,on=new lt,ki=new lt,pp=new k,mp=new Ze,ln=new va,Q0=new k,Ju=new Dt,$u=new Pt,Li=new lt,Di,pr;function ey(s,e,t){return Li.set(0,0,-e,1).applyMatrix4(s.projectionMatrix),Li.multiplyScalar(1/Li.w),Li.x=pr/t.width,Li.y=pr/t.height,Li.applyMatrix4(s.projectionMatrixInverse),Li.multiplyScalar(1/Li.w),Math.abs(Math.max(Li.x,Li.y))}function x1(s,e){let t=s.matrixWorld,n=s.geometry,i=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,i.count);for(let o=0,l=a;o<l;o++){ln.start.fromBufferAttribute(i,o),ln.end.fromBufferAttribute(r,o),ln.applyMatrix4(t);let c=new k,d=new k;Di.distanceSqToSegment(ln.start,ln.end,d,c),d.distanceTo(c)<pr*.5&&e.push({point:d,pointOnLine:c,distance:Di.origin.distanceTo(d),object:s,face:null,faceIndex:o,uv:null,uv1:null})}}function v1(s,e,t){let n=e.projectionMatrix,r=s.material.resolution,a=s.matrixWorld,o=s.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,d=Math.min(o.instanceCount,l.count),h=-e.near;Di.at(1,ki),ki.w=1,ki.applyMatrix4(e.matrixWorldInverse),ki.applyMatrix4(n),ki.multiplyScalar(1/ki.w),ki.x*=r.x/2,ki.y*=r.y/2,ki.z=0,pp.copy(ki),mp.multiplyMatrices(e.matrixWorldInverse,a);for(let u=0,f=d;u<f;u++){if(an.fromBufferAttribute(l,u),on.fromBufferAttribute(c,u),an.w=1,on.w=1,an.applyMatrix4(mp),on.applyMatrix4(mp),an.z>h&&on.z>h)continue;if(an.z>h){let b=an.z-on.z,v=(an.z-h)/b;an.lerp(on,v)}else if(on.z>h){let b=on.z-an.z,v=(on.z-h)/b;on.lerp(an,v)}an.applyMatrix4(n),on.applyMatrix4(n),an.multiplyScalar(1/an.w),on.multiplyScalar(1/on.w),an.x*=r.x/2,an.y*=r.y/2,on.x*=r.x/2,on.y*=r.y/2,ln.start.copy(an),ln.start.z=0,ln.end.copy(on),ln.end.z=0;let y=ln.closestPointToPointParameter(pp,!0);ln.at(y,Q0);let g=Da.lerp(an.z,on.z,y),m=g>=-1&&g<=1,_=pp.distanceTo(Q0)<pr*.5;if(m&&_){ln.start.fromBufferAttribute(l,u),ln.end.fromBufferAttribute(c,u),ln.start.applyMatrix4(a),ln.end.applyMatrix4(a);let b=new k,v=new k;Di.distanceSqToSegment(ln.start,ln.end,v,b),t.push({point:v,pointOnLine:b,distance:Di.origin.distanceTo(v),object:s,face:null,faceIndex:u,uv:null,uv1:null})}}}var ju=class extends Tt{constructor(e=new Ba,t=new Ms({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let a=0,o=0,l=t.count;a<l;a++,o+=2)$0.fromBufferAttribute(t,a),j0.fromBufferAttribute(n,a),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+$0.distanceTo(j0);let r=e.attributes.instanceDistanceStart;if(r!==void 0&&r.count===t.count)r.data.array=i,r.data.needsUpdate=!0;else{let a=new Ti(i,2,1);e.setAttribute("instanceDistanceStart",new mn(a,1,0)),e.setAttribute("instanceDistanceEnd",new mn(a,1,1))}return this}raycast(e,t){let n=this.material.worldUnits,i=e.camera;if(i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Di=e.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;pr=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),$u.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=pr*.5;else{let h=Math.max(i.near,$u.distanceToPoint(Di.origin));c=ey(i,h,l.resolution)}if($u.radius+=c,Di.intersectsSphere($u)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Ju.copy(o.boundingBox).applyMatrix4(a);let d;if(n)d=pr*.5;else{let h=Math.max(i.near,Ju.distanceToPoint(Di.origin));d=ey(i,h,l.resolution)}Ju.expandByScalar(d),Di.intersectsBox(Ju)!==!1&&(n?x1(this,t):v1(this,i,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(fp),this.material.uniforms.resolution.value.set(fp.z,fp.w))}};var mr=class extends Ba{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let i=0;i<t;i+=3)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];return super.setPositions(n),this}setColors(e){let t=e.length-3,n=new Float32Array(2*t);for(let i=0;i<t;i+=3)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];return super.setColors(n),this}setFromPoints(e){let t=e.length-1,n=new Float32Array(6*t);for(let i=0;i<t;i++)n[6*i]=e[i].x,n[6*i+1]=e[i].y,n[6*i+2]=e[i].z||0,n[6*i+3]=e[i+1].x,n[6*i+4]=e[i+1].y,n[6*i+5]=e[i+1].z||0;return super.setPositions(n),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}};var Qu=class extends ju{constructor(e=new mr,t=new Ms({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}};var N={re:5941759,im:16751949,prob:8249539,ink:15330549,dim:7041936,faint:3422802,good:9429896,bad:16739197,gold:16765286,violet:11832575,glass:10466559},gr={},yp=[],mt=(s,e)=>{gr[s]={id:s,...e},yp.push(s)},dc="en",ny=s=>{dc=s==="tr"?"tr":"en"},dt=s=>Array.isArray(s)&&s.length===2&&typeof s[0]=="string"?dc==="tr"?s[1]:s[0]:s,be=(s,e=2)=>{if(typeof s!="number")return String(s);if(!isFinite(s))return"\u221E";let t=Math.abs(s),n=t&&(t<.001||t>=1e6)?s.toExponential(2).replace(/e([+-])(\d+)/,(i,r,a)=>"\xD710"+[...(r==="-"?"-":"")+a].map(o=>"\u207B\u2070\xB9\xB2\xB3\u2074\u2075\u2076\u2077\u2078\u2079"["-0123456789".indexOf(o)]).join("")):s.toFixed(e);return!/×/.test(n)&&/\./.test(n)&&(n=n.replace(/\.?0+$/,"")),n==="-0"&&(n="0"),(dc==="tr"?n.replace(".",","):n).replace("-","\u2212")},St=(s,e,t)=>Math.max(e,Math.min(t,s)),di=(s,e,t)=>s+(e-s)*t,Gt=Math.PI*2,et=s=>s*Math.PI/180,Dn=s=>()=>{s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},jn=s=>Math.sqrt(-2*Math.log(1-s()))*Math.cos(Gt*s()),ty=new Re,za=(s,e=.6)=>(ty.setHSL(((s/Gt+.58)%1+1)%1,.85,e),ty),Xe=(s,e={},...t)=>{let n=document.createElement(s);for(let i in e){let r=e[i];r==null||r===!1||(i.startsWith("on")?n.addEventListener(i.slice(2),r):i==="html"?n.innerHTML=r:n.setAttribute(i,r===!0?"":r))}return n.append(...t.flat().filter(i=>i!=null&&i!==!1)),n};var b1={play:"M7 5l12 7-12 7z",pause:"M7 5h4v14H7zM13 5h4v14h-4z",full:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",close:"M6 6l12 12M18 6L6 18",home:"M4 12a8 8 0 1 0 2.500-5.800M4 4v5h5",cam:"M4 8h4l2-3h4l2 3h4v11H4zM12 10a3.500 3.500 0 1 0 0 7a3.500 3.500 0 0 0 0-7z",rule:"M3 17L17 3l4 4L7 21zM8 12l2 2M11 9l3 3M14 6l2 2",back:"M6 5v14M19 5L9 12l10 7z",ask:"M12 3l1.900 5.100L19 10l-5.100 1.900L12 17l-1.900-5.100L5 10l5.100-1.900z"},gp=s=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${b1[s]}"/></svg>`,td,M1=()=>{if(td)return td;let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.75)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),td=new Js(s)},hc,nd=()=>{if(hc!=null)return hc;try{hc=!!document.createElement("canvas").getContext("webgl2")}catch{hc=!1}return hc};function id(s,e,t,n,i,r){let a=new Int32Array(e*e*e).fill(-1),o=[],l=[],c=(f,p,y)=>f+e*(p+e*y),d=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],h=new Float32Array(8);for(let f=0;f<e-1;f++)for(let p=0;p<e-1;p++)for(let y=0;y<e-1;y++){let g=0;for(let M=0;M<8;M++)h[M]=i*s[c(y+(M&1),p+(M>>1&1),f+(M>>2))]-r,h[M]>0&&(g|=1<<M);if(g===0||g===255)continue;let m=0,_=0,b=0,v=0;for(let[M,S]of d){if((g>>M&1)===(g>>S&1))continue;let x=h[M]/(h[M]-h[S]);m+=di(M&1,S&1,x),_+=di(M>>1&1,S>>1&1,x),b+=di(M>>2,S>>2,x),v++}a[c(y,p,f)]=o.length/3,o.push(-n+(y+m/v)*t,-n+(p+_/v)*t,-n+(f+b/v)*t)}for(let f=1;f<e-1;f++)for(let p=1;p<e-1;p++)for(let y=1;y<e-1;y++){let g=i*s[c(y,p,f)]>r;for(let[m,_,b]of[[0,1,2],[1,2,0],[2,0,1]]){let v=[0,0,0];v[m]=1;let M=i*s[c(y+v[0],p+v[1],f+v[2])]>r;if(g===M)continue;let S=(I,D)=>{let L=[y,p,f];return L[_]-=I,L[b]-=D,a[c(...L)]},x=S(0,0),w=S(1,0),R=S(1,1),E=S(0,1);x<0||w<0||R<0||E<0||(g?l.push(x,w,R,x,R,E):l.push(x,R,w,x,E,R))}}let u=new je;return u.setAttribute("position",new Ce(o,3)),u.setIndex(l),u.computeVertexNormals(),u}var uc=[],S1=0;function _p(s,e,t={}){let n=gr[e];if(!n)return null;let i=globalThis.QZHOST||{},r=i.tex||(z=>z),a="l3"+ ++S1,o={};for(let z of n.params||[])o[z.k]=z.def;Object.assign(o,t.set||{});let l=matchMedia("(prefers-reduced-motion:reduce)").matches,c=n.time!==!1&&!l&&t.play!==!1,d=1,h=0,u=null,f=null,p=0,y=0,g=!0,m=!1,_=!0,b=null,v=0,M=0,S=Math.min(devicePixelRatio||1,i.quality==="low"?1:2),x,w=Xe("section",{class:"lab3",id:a,"data-lab":e,"aria-label":dt(n.title)}),R=Xe("div",{class:"l3-stage"}),E=Xe("canvas",{tabindex:"0",role:"img","aria-label":dt(n.title)+". "+dt(n.intro)}),I=Xe("div",{class:"l3-tip",hidden:!0}),D=Xe("div",{class:"l3-side"}),L=Xe("dl",{class:"l3-read","aria-live":"off"}),B=Xe("canvas",{class:"l3-plot","aria-hidden":"true"}),G=Xe("div",{class:"l3-ctr"}),V={},H=(z,ie,C)=>Xe("button",{type:"button",class:"l3-b",title:ie,"aria-label":ie,onclick:C,html:gp(z)}),Y=(z,ie)=>dc==="tr"?ie:z,q=H("play",Y("Play or pause","Oynat ya da durdur"),()=>{c=!c,pe()}),te=n.loop?Xe("input",{type:"range",min:0,max:n.loop,step:n.loop/400,value:0,"aria-label":Y("Time","Zaman"),oninput:z=>{h=+z.target.value,c=!1,pe(),_=!0}}):null,le=Xe("select",{"aria-label":Y("Speed","H\u0131z"),onchange:z=>{d=+z.target.value}},[.25,.5,1,2,4].map(z=>Xe("option",{value:z,selected:z===1},"\xD7"+be(z)))),we=H("full",Y("Full screen","Tam ekran"),()=>$(!w.classList.contains("full"))),We=H("rule",Y("Measure: tap two places","\xD6l\xE7: iki noktaya dokun"),()=>{b=b?null:[],We.setAttribute("aria-pressed",String(!!b)),u&&(u.ruler.visible=!1,_=!0),Te(b?Y("Tap a place in the picture.","Resimde bir noktaya dokun."):"")}),$=z=>{w.classList.toggle("full",z),document.documentElement.classList.toggle("l3-lock",z),we.innerHTML=gp(z?"close":"full"),we.title=z?Y("Close","Kapat"):Y("Full screen","Tam ekran"),requestAnimationFrame(Qe)},pe=()=>{q.innerHTML=gp(c?"pause":"play"),q.setAttribute("aria-pressed",String(c))},Te=z=>{I.hidden=!z,I.textContent=z||""};R.append(...[E,I,Xe("div",{class:"l3-top"},n.unit?We:null,H("home",Y("Turn the view back","G\xF6r\xFCn\xFCm\xFC s\u0131f\u0131rla"),()=>u&&se()),H("cam",Y("Save as a picture","Resim olarak kaydet"),tt),i.ask?H("ask",Y("Ask the AI about this scene","Bu sahneyi AI hocaya sor"),()=>{$(!1),i.ask(He())}):null,we),n.time===!1?null:Xe("div",{class:"l3-time"},H("back",Y("Start again","Ba\u015Ftan ba\u015Flat"),()=>{h=0,te&&(te.value=0),de()}),q,te,le)].filter(Boolean));for(let z of n.params||[])G.append(ze(z));function ze(z){let ie=Xe("span",{class:"l3-l"},dt(z.label)),C=Xe("output",{}),T=J=>{C.textContent=be(+J,z.d??2)+(z.unit?" "+dt(z.unit):"")};if(z.type==="select"){let J=Xe("select",{onchange:Z=>me(z.k,isNaN(+Z.target.value)?Z.target.value:+Z.target.value)},z.of.map(([Z,re])=>Xe("option",{value:Z,selected:Z===o[z.k]},dt(re))));return V[z.k]=Z=>{J.value=Z},Xe("label",{class:"l3-c"},ie,J)}if(z.type==="toggle"){let J=Xe("input",{type:"checkbox",onchange:Z=>me(z.k,Z.target.checked?1:0)});return J.checked=!!o[z.k],V[z.k]=Z=>{J.checked=!!Z},Xe("label",{class:"l3-c chk"},J,ie)}if(z.type==="button")return Xe("button",{type:"button",class:"l3-act",onclick:()=>{f?.act?.(z.k,o),_=!0}},dt(z.label));let O=Xe("input",{type:"range",min:z.min,max:z.max,step:z.step||"any",value:o[z.k],oninput:J=>me(z.k,+J.target.value)});return T(o[z.k]),V[z.k]=J=>{O.value=J,T(J)},Xe("label",{class:"l3-c"},ie,C,O)}function me(z,ie,C){o[z]=ie,V[z]?.(ie),C||Ge(z)}function Ge(z){if(!f)return;if((n.params||[]).find(C=>C.k===z)?.rebuild){de();return}f.update?.(o,z),_=!0,nt(1)}let wt=z=>{for(let ie in z)me(ie,z[ie],!0);h=0,de()};if(n.predict?.length&&!t.plain){let z=0,ie=Xe("div",{class:"l3-pred"}),C=()=>{let T=n.predict[z],O=T.o.map((J,Z)=>Xe("button",{type:"button",onclick:()=>{O.forEach((re,ce)=>{re.disabled=!0,ce===T.a?re.classList.add("l3-ok"):ce===Z&&re.classList.add("l3-no")}),T.set&&wt(T.set),n.time!==!1&&!l&&(c=!0,pe()),i.predicted?.(e,z,Z===T.a),ie.append(Xe("p",{class:"l3-why",role:"status"},Xe("b",{},Z===T.a?Y("Right. ","Do\u011Fru. "):Y("Look at the scene. ","Sahneye bak. ")),Xe("span",{html:r(dt(T.why))})),n.predict[z+1]?Xe("button",{type:"button",class:"l3-nx",onclick:()=>{z++,C()}},Y("Next prediction","S\u0131radaki tahmin")):"")}},Xe("span",{html:r(dt(J))})));ie.replaceChildren(Xe("p",{class:"l3-k"},Y("Predict first","\xD6nce tahmin et")+` ${z+1}/${n.predict.length}`),Xe("p",{class:"l3-q",html:r(dt(T.q))}),Xe("div",{class:"l3-o"},O))};C(),D.append(ie)}n.presets&&D.append(Xe("div",{class:"l3-pre"},n.presets.map(z=>Xe("button",{type:"button",onclick:()=>wt(z.set)},dt(z.name))))),D.append(G),n.sym&&D.append(Xe("div",{class:"l3-sym"},n.sym.map(([z,ie,C])=>Xe("button",{type:"button",title:dt(C),onclick:()=>{u?.pulse(ie),Te(dt(C)),clearTimeout(Te.t),Te.t=setTimeout(()=>Te(""),3500)}},Xe("span",{html:r("\u27E6"+z+"\u27E7")}))))),n.plot&&D.append(B),D.append(L),w.append(Xe("header",{},Xe("h3",{html:r(dt(n.title))}),Xe("p",{html:r(dt(n.intro))})),Xe("div",{class:"l3-main"},R,D),Xe("p",{class:"l3-note"},Xe("b",{},Y("Real or a picture? ","Ger\xE7ek mi, benzetme mi? ")),Xe("span",{html:r(dt(n.note))}))),s.append(w),pe();function He(){return`3D scene "${n.title[0]}". ${n.intro[0]}
Settings now: ${(n.params||[]).filter(z=>z.type!=="button").map(z=>`${z.label[0]} = ${z.type==="select"?(z.of.find(ie=>ie[0]===o[z.k])||[0,["?"]])[1][0]:o[z.k]}`).join("; ")}
Readings now: ${(f?.read?.(o,h)||[]).map(z=>z[0]+" = "+z[1]).join("; ")}`}function tt(){if(!u)return;ot();let z=document.createElement("canvas");z.width=E.width,z.height=E.height;let ie=z.getContext("2d");ie.fillStyle="#0c0f18",ie.fillRect(0,0,z.width,z.height),ie.drawImage(E,0,0);let C=Xe("a",{download:`quantum-lab-${e}.png`,href:z.toDataURL("image/png")});i.save?i.save(C.download,C.href):C.click(),Te(Y("Picture saved.","Resim kaydedildi.")),setTimeout(()=>Te(""),2e3)}function nt(z){if(!f)return;let ie=f.read?.(o,h)||[];L.children.length!==ie.length&&L.replaceChildren(...ie.map(()=>Xe("div",{},Xe("dt"),Xe("dd")))),ie.forEach((C,T)=>{let O=L.children[T];O.firstChild.textContent!==dt(C[0])&&(O.firstChild.textContent=dt(C[0]));let J=dt(C[1]);typeof J=="number"&&(J=be(J)),O.lastChild.textContent!==J&&(O.lastChild.textContent=J)}),n.plot&&B.isConnected&&T1(B,n.plot(o,h,f))}function se(){let z=n.cam||[5,3.5,6];u.camera.position.set(...z),u.orbit.target.set(...n.look||[0,0,0]);let ie=R.clientWidth/Math.max(1,R.clientHeight);ie<1&&u.camera.position.sub(u.orbit.target).multiplyScalar(Math.min(1.7,1/ie**.8)).add(u.orbit.target),u.orbit.update(),_=!0}function de(){if(!u)return;let z=u.group;f?.dispose?.(),z.traverse(ie=>{ie.geometry?.dispose?.();for(let C of[].concat(ie.material||[]))C.dispose?.()}),z.clear(),u.parts={},u.lines.length=0,u.pick.length=0,u.t0=h,f=n.make(u,o)||{},f.update?.(o),f.tick?.(h,0,o),_=!0,nt(1)}function he(){if(u||m||!nd())return;for(;uc.length>=3;)uc[0].stop(!0);let z;try{z=new cc({canvas:E,antialias:!0,alpha:!0,preserveDrawingBuffer:!1})}catch{ke();return}z.setPixelRatio(S),z.localClippingEnabled=!0,z.toneMapping=Gn;let ie=new Xs,C=new Vt(42,1,.05,400),T=new Zu(C,E);T.enableDamping=!l,T.dampingFactor=.09,T.enablePan=!0,T.minDistance=1.2,T.maxDistance=60,T.addEventListener("change",()=>{_=!0}),E.style.touchAction="none",ie.add(new ir(14674175,2106938,1.6));let O=new _s(16777215,2.2);O.position.set(4,7,5),ie.add(O);let J=new _s(8956671,.7);J.position.set(-6,2,-5),ie.add(J);let Z=new Fn;ie.add(Z);let re=new Fn;re.visible=!1,ie.add(re),u={r:z,scene:ie,camera:C,orbit:T,group:Z,ruler:re,lines:[],parts:{},pick:[],P:o,set:(ce,Q)=>me(ce,Q),say:Te,lang:dc,dirty:()=>{_=!0},w:1,h:1,phone:R.clientWidth<520},Object.assign(u,w1(u)),uc.push(ct),Qe(),de(),se(),pt(performance.now())}function ke(){R.replaceChildren(Xe("p",{class:"l3-fail"},Y("This device cannot draw the 3D scene. The flat drawing in the lesson shows the same idea.","Bu cihaz 3B sahneyi \xE7izemiyor. Dersteki d\xFCz \xE7izim ayn\u0131 fikri g\xF6sterir.")))}function ge(z){cancelAnimationFrame(p);let ie=uc.indexOf(ct);if(ie>=0&&uc.splice(ie,1),u){f?.dispose?.(),u.orbit.dispose(),u.scene.traverse(T=>{T.geometry?.dispose?.();for(let O of[].concat(T.material||[]))O.map&&O.map!==td&&O.map.dispose?.(),O.dispose?.()}),u.r.dispose(),u.r.forceContextLoss(),u=null,f=null;let C=E.cloneNode();E.replaceWith(C),z&&!m&&Oe(C)}}let Ke=E;function Oe(z){Ke=z,Object.defineProperty(ct,"canvas",{value:z,configurable:!0})}function Qe(){if(!u)return;let z=R.clientWidth,ie=R.clientHeight;if(!(!z||!ie)){u.w=z,u.h=ie,u.r.setSize(z,ie,!1),u.camera.aspect=z/ie,u.camera.updateProjectionMatrix();for(let C of u.lines)C.material.resolution.set(z,ie);_=!0}}function ot(){u.r.render(u.scene,u.camera)}function pt(z){if(!u)return;p=requestAnimationFrame(pt);let ie=Math.min(.05,(z-y)/1e3||0);if(y=z,!g||document.hidden)return;let C=c&&n.time!==!1;if(C&&(h+=ie*d,n.loop&&h>n.loop&&(h=f?.hold?n.loop:h%n.loop),te&&(te.value=h)),(C||_)&&(f?.tick?.(h,C?ie*d:0,o),C&&z-(nt.t||0)>140?(nt.t=z,nt()):_&&nt()),u.anim?.(z),u.orbit.update(),(C||_||u.anim)&&(ot(),_=!1),C&&(v++,z-M>1500)){let T=v*1e3/(z-M);ct.fps=T,T<26&&S>.8&&M&&(S=Math.max(.75,S*.75),u.r.setPixelRatio(S),Qe()),v=0,M=z}}U(E);function U(z){let ie=null;z.addEventListener("pointerdown",T=>{ie=[T.clientX,T.clientY],u&&f?.down?.(Ct(T),T,o)&&(u.orbit.enabled=!1,z.setPointerCapture(T.pointerId),ct.drag=1)}),z.addEventListener("pointermove",T=>{ct.drag&&f?.drag&&(f.drag(Ct(T),T,o),_=!0)});let C=T=>{ct.drag?(ct.drag=0,u&&(u.orbit.enabled=!0),f?.up?.(o)):ie&&Math.hypot(T.clientX-ie[0],T.clientY-ie[1])<5&&u&&(b?rt(Ct(T)):f?.tap&&(f.tap(Ct(T),o),_=!0)),ie=null};z.addEventListener("pointerup",C),z.addEventListener("pointercancel",C),z.addEventListener("keydown",T=>{if(!u)return;let O=T.key,J=u.orbit,Z=u.camera.position.clone().sub(J.target),re=new Yi().setFromVector3(Z),ce=!0;O==="ArrowLeft"?re.theta-=.12:O==="ArrowRight"?re.theta+=.12:O==="ArrowUp"?re.phi=Math.max(.05,re.phi-.1):O==="ArrowDown"?re.phi=Math.min(3.09,re.phi+.1):O==="+"||O==="="?re.radius*=.9:O==="-"?re.radius*=1.1:O===" "?(c=!c,pe()):O==="r"||O==="R"?se():O==="Escape"&&w.classList.contains("full")?$(!1):ce=!1,ce&&(T.preventDefault(),T.stopPropagation(),/Arrow|[+=-]/.test(O)&&u.camera.position.copy(J.target).add(new k().setFromSpherical(re)),_=!0)})}function Ct(z){let ie=u.r.domElement.getBoundingClientRect(),C=new ee((z.clientX-ie.left)/ie.width*2-1,1-(z.clientY-ie.top)/ie.height*2),T=new xa;return T.params.Points.threshold=.08,T.setFromCamera(C,u.camera),T}function rt(z){let ie=z.intersectObjects(u.group.children,!0).find(O=>O.object.visible&&!O.object.isSprite&&!O.object.userData.skip),C=ie?.point;if(!C){let O=new tn().setFromNormalAndCoplanarPoint(u.camera.getWorldDirection(new k),u.orbit.target);if(C=z.ray.intersectPlane(O,new k),!C)return}b.length>1&&(b.length=0),b.push(C.clone());let T=u.ruler;T.clear(),T.visible=!0;for(let O of b){let J=new Tt(new Xi(.05,12,8),new Yn({color:N.gold,depthTest:!1}));J.position.copy(O),J.renderOrder=9,T.add(J)}if(b.length===2){let O=new je().setFromPoints(b),J=new On(O,new Kt({color:N.gold,depthTest:!1}));J.renderOrder=9,T.add(J);let Z=n.unit(o);Te(Y("Distance: ","Uzakl\u0131k: ")+be(b[0].distanceTo(b[1])*Z[0],Z[2]??2)+" "+dt(Z[1]))}else Te(Y("Now the second place.","\u015Eimdi ikinci nokta."));_=!0}let ct={id:e,root:w,state:()=>({id:e,...o}),describe:He,set:z=>wt(z),get P(){return o},get t(){return h},get api(){return f},get ctx(){return u},seek:z=>{h=z,c=!1,pe(),_=!0},stop:ge,dispose(){m=!0,fe.disconnect(),x.disconnect(),document.documentElement.classList.remove("l3-lock"),ge()}},fe=new IntersectionObserver(z=>{if(g=z.at(-1).isIntersecting,g&&!u&&!m){if(!R.contains(Ke)||Ke!==E){kt();return}nd()?he():ke()}},{rootMargin:"120px"});fe.observe(w);function kt(){if(!ct.canvas)return;m=!0,fe.disconnect(),x.disconnect();let ie=Xe("div");w.replaceWith(ie);let C=_p(ie,e,{...t,set:{...o}});ie.replaceWith(C.root),t.moved?.(C)}return x=new ResizeObserver(Qe),x.observe(R),ct}function w1(s){let e=()=>s.group,t=(r,a,o)=>((o||e()).add(r),a&&(s.parts[a]||=[]).push(r),r),n=(r,a={})=>new ms({color:r,roughness:a.rough??.45,metalness:a.metal??.05,emissive:a.emi?r:0,emissiveIntensity:a.emi||0,transparent:a.op!=null&&a.op<1,opacity:a.op??1,side:a.two?zn:hi,depthWrite:!(a.op!=null&&a.op<1),flatShading:!!a.flat,wireframe:!!a.wire,vertexColors:!!a.vc,clippingPlanes:a.clip||null}),i=(r,a,o={},l)=>t(new Tt(r,n(a,o)),l,o.to);return{add:t,mat:n,mesh:i,ball:(r,a,o={},l)=>i(new Xi(r,o.seg||28,o.seg?o.seg/2:20),a,o,l),box:(r,a,o,l,c={},d)=>i(new bi(r,a,o),l,c,d),cyl:(r,a,o,l={},c)=>i(new Vi(l.r2??r,r,a,l.seg||32,1,!!l.open),o,l,c),plane:(r,a,o,l={},c)=>i(new Mi(r,a),o,{two:!0,...l},c),ring:(r,a,o={},l)=>i(new Qs(r,o.w||.02,10,96),a,o,l),line(r,a,o=2,l={},c){let d=new mr,h=new Ms({color:a,linewidth:o,transparent:!0,opacity:l.op??1,vertexColors:!!l.vc,dashed:!!l.dash,dashSize:.12,gapSize:.1}),u=new Qu(d,h);return h.resolution.set(s.w,s.h),s.lines.push(u),u.userData.skip=!0,u.frustumCulled=!1,u.set=(f,p)=>{let y=f.length&&f[0].length?f.flat():f;return y.length<6?(u.visible=!1,u):(u.visible=!0,u.n!==y.length&&(u.geometry.dispose(),u.geometry=new mr,u.n=y.length),u.geometry.setPositions(y),p&&u.geometry.setColors(p),l.dash&&u.computeLineDistances(),u)},r&&u.set(r),t(u,c,l.to)},arrow(r,a=.035,o,l={}){let c=new Fn,d=n(r,{emi:.25,op:l.op}),h=new Tt(new Vi(a,a,1,14),d),u=new Tt(new ds(a*2.8,a*8,18),d);c.add(h,u);let f=new k(0,1,0),p=new k,y=new k;return c.to=(g,m)=>{p.set(...g),y.set(...m).sub(p);let _=y.length();if(c.visible=_>.001,!c.visible)return c;let b=Math.min(a*8,_*.6);return u.scale.setScalar(b/(a*8)),h.scale.y=Math.max(.001,_-b),h.position.y=(_-b)/2,u.position.y=_-b/2,c.position.copy(p),c.quaternion.setFromUnitVectors(f,y.normalize()),c},t(c,o,l.to)},points(r,a={},o){let l=new je,c=new Float32Array(r*3),d=new Float32Array(r*3),h=new Re;l.setAttribute("position",new yt(c,3)),l.setAttribute("color",new yt(d,3));let u=new Zs(l,new hs({size:a.size||.08,map:M1(),vertexColors:!0,transparent:!0,depthWrite:!1,opacity:a.op??1,blending:a.glow===!1?Ji:Sa,clippingPlanes:a.clip||null}));return u.frustumCulled=!1,u.put=(f,p,y,g,m)=>{c[3*f]=p,c[3*f+1]=y,c[3*f+2]=g,m!=null&&(m.isColor||(m=h.set(m)),d[3*f]=m.r,d[3*f+1]=m.g,d[3*f+2]=m.b)},u.done=f=>(l.attributes.position.needsUpdate=!0,l.attributes.color.needsUpdate=!0,f!=null&&l.setDrawRange(0,f),u),t(u,o,a.to)},text(r,a,o={}){let l=document.createElement("canvas"),c=l.getContext("2d"),d='600 44px system-ui,"Segoe UI",Roboto,sans-serif';c.font=d;let h=Math.ceil(c.measureText(r).width)+16;l.width=h,l.height=60,c.font=d,c.fillStyle="#"+new Re(o.c??N.ink).getHexString(),c.textBaseline="middle",c.fillText(r,8,32);let u=new Js(l);u.anisotropy=4;let f=new Ys(new cs({map:u,transparent:!0,depthTest:o.front===!1}));f.renderOrder=8;let p=o.h||.3;return f.scale.set(p*h/60,p,1),f.position.set(...a),t(f,o.part,o.to)},axes(r,a={}){let o=a.len||3;for(let[l,c]of r){let d=l.map(h=>h*o);this.line([[0,0,0].map((h,u)=>a.both?-d[u]:0),d],N.dim,1.5),c&&this.text(c,l.map(h=>h*(o+.25)),{c:N.dim,h:a.h||.26})}},sheet(r,a,o,l,c={},d){let h=new Mi(o,l,r-1,a-1);h.rotateX(-Math.PI/2);let u=new Float32Array(r*a*3);h.setAttribute("color",new yt(u,3));let f=i(h,16777215,{vc:!0,two:!0,rough:.55,...c},d),p=h.attributes.position.array;return f.put=(y,g,m,_)=>{let b=(g*r+y)*3;p[b+1]=m,_&&(u[b]=_.r,u[b+1]=_.g,u[b+2]=_.b)},f.done=y=>{h.attributes.position.needsUpdate=!0,h.attributes.color.needsUpdate=!0,y!==!1&&h.computeVertexNormals()},f.X=y=>-o/2+o*y/(r-1),f.Z=y=>-l/2+l*y/(a-1),f.frustumCulled=!1,f},shape(r,a,o={},l){return i(r,a,{two:!0,...o},l)},pulse(r){let a=s.parts[r];if(!a)return;let o=performance.now(),l=a.map(d=>d.scale.clone()),c=a.map(d=>d.visible);s.anim=d=>{let h=(d-o)/1400;if(h>=1){a.forEach((f,p)=>{f.scale.copy(l[p]),f.visible=c[p]}),s.anim=null,s.dirty();return}let u=Math.sin(h*Gt*2);a.forEach((f,p)=>{f.isLine2||f.isPoints?f.visible=c[p]&&Math.sin(h*Gt*3)>-.3:f.scale.copy(l[p]).multiplyScalar(1+.12*u)})}},clip:(r,a=0)=>new tn(new k(...r),a)}}var ed=s=>typeof s=="number"?"#"+s.toString(16).padStart(6,"0"):s;function T1(s,e){if(!e)return;let t=s.clientWidth||300,n=s.clientHeight||150,i=Math.min(2,devicePixelRatio||1);s.width!==Math.round(t*i)&&(s.width=Math.round(t*i),s.height=Math.round(n*i));let r=s.getContext("2d");r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,t,n);let a=34,o=22,l=16,[c,d]=e.x,[h,u]=e.y;u===h&&(u=h+1);let f=y=>a+(y-c)/(d-c)*(t-a-8),p=y=>n-o-(y-h)/(u-h)*(n-o-l);r.font="11px system-ui,sans-serif",r.lineWidth=1,r.strokeStyle="#39405a",r.fillStyle="#a9b1c9",r.beginPath(),r.moveTo(a,l-4),r.lineTo(a,n-o),r.lineTo(t-6,n-o),h<0&&u>0&&(r.moveTo(a,p(0)),r.lineTo(t-6,p(0))),r.stroke(),r.textAlign="right",r.fillText(be(u,1),a-4,l+4),r.fillText(be(h,1),a-4,n-o),r.textAlign="left",r.fillText(be(c,1),a,n-7),r.textAlign="right",r.fillText(be(d,1),t-6,n-7),r.textAlign="center",e.xl&&r.fillText(dt(e.xl),(a+t)/2,n-7),e.yl&&(r.textAlign="left",r.fillText(dt(e.yl),a+4,10)),r.save(),r.beginPath(),r.rect(a,l-6,t-a-6,n-o-l+7),r.clip();for(let y of e.s||[]){let g=y.f?Array.from({length:161},(m,_)=>{let b=c+(d-c)*_/160;return[b,y.f(b)]}):y.p;if(g.length){if(r.strokeStyle=r.fillStyle=ed(y.c||N.re),r.lineWidth=y.w||2,y.bar){let m=(t-a-8)/(d-c)*y.bar;for(let[_,b]of g)r.fillRect(f(_)-m/2,p(Math.max(b,0)),m,Math.abs(p(b)-p(0)));continue}if(y.dots){for(let[m,_]of g)r.beginPath(),r.arc(f(m),p(_),y.dots,0,Gt),r.fill();continue}r.beginPath(),g.forEach(([m,_],b)=>b?r.lineTo(f(m),p(St(_,-1e6,1e6))):r.moveTo(f(m),p(_))),y.dash&&r.setLineDash(y.dash),r.stroke(),r.setLineDash([]),y.fill&&(r.lineTo(f(g.at(-1)[0]),p(Math.max(0,h))),r.lineTo(f(g[0][0]),p(Math.max(0,h))),r.globalAlpha=.22,r.fill(),r.globalAlpha=1)}}for(let y of e.m||[])r.strokeStyle=ed(y.c||N.gold),r.lineWidth=1.5,r.beginPath(),y.y!=null&&y.x!=null?(r.arc(f(y.x),p(y.y),4,0,Gt),r.fillStyle=ed(y.c||N.gold),r.fill()):y.x!=null?(r.moveTo(f(y.x),l-6),r.lineTo(f(y.x),n-o),r.stroke()):(r.moveTo(a,p(y.y)),r.lineTo(t-6,p(y.y)),r.stroke()),y.t&&(r.fillStyle="#dfe4f2",r.textAlign="left",r.fillText(dt(y.t),St(f(y.x??c)+5,a+4,t-60),y.y!=null?p(y.y)-5:l+4));if(r.restore(),e.key){r.textAlign="right";let y=10,g=t-6;for(let[m,_]of[...e.key].reverse()){let b=dt(_);r.fillStyle="#cfd5e6",r.fillText(b,g,y),g-=r.measureText(b).width+6,r.fillStyle=ed(m),r.fillRect(g-8,y-8,8,8),g-=16}}}var E1=2*Math.PI;function xp(s,e,t,n){let i=1+(e/(2*n*n))**2,r=s-t*e,a=(E1*n*n*i)**-.25,o=Math.exp(-r*r/(4*n*n*i)),l=t*s-t*t*e/2+r*r*e/(8*n**4*i)-.5*Math.atan(e/(2*n*n));return[a*o*Math.cos(l),a*o*Math.sin(l)]}var sy=(s,e)=>e*Math.sqrt(1+(s/(2*e*e))**2),rd=s=>{let e=1;for(;s>1;s--)e*=s;return e},A1=(s,e,t)=>{let n=1,i=1+e-t;if(!s)return 1;for(let r=1;r<s;r++){let a=((2*r+1+e-t)*i-(r+e)*n)/(r+1);n=i,i=a}return i},vp=(s,e,t)=>{let n=2*t/s;return Math.sqrt((2/s)**3*rd(s-e-1)/(2*s*rd(s+e)))*Math.exp(-n/2)*n**e*A1(s-e-1,2*e+1,n)};function R1(s,e,t){let n=1;if(e>0){let r=Math.sqrt(Math.max(0,1-t*t)),a=1;for(let o=1;o<=e;o++)n*=a*r,a+=2}if(s===e)return n;let i=t*(2*e+1)*n;for(let r=e+2;r<=s;r++){let a=(t*(2*r-1)*i-(r+e-1)*n)/(r-e);n=i,i=a}return i}function fc(s,e,t,n,i){let r=Math.abs(e),a=Math.sqrt((2*s+1)/(4*Math.PI)*rd(s-r)/rd(s+r)),o=a*R1(s,r,i);if(!e)return o;let l=Math.atan2(n,t);return Math.SQRT2*o*(e>0?Math.cos(r*l):Math.sin(r*l))}var ad=class{constructor(e,t){this.n=e,this.dx=t;let n=e*e;this.a=new Float32Array(n),this.b=new Float32Array(n),this.b0=new Float32Array(n),this.V=new Float32Array(n),this.wall=new Uint8Array(n),this.vmax=0,this.t=0}start(e,t,n,i,r){let{n:a,dx:o}=this,l=(a-1)/2,c=0;this.t=0;for(let d=0;d<a;d++)for(let h=0;h<a;h++){let u=(h-l)*o,f=(d-l)*o,p=d*a+h,y=this.wall[p]||!h||!d||h===a-1||d===a-1?0:Math.exp(-((u-e)**2+(f-t)**2)/(4*n*n)),g=i*u+r*f;this.a[p]=y*Math.cos(g),this.b[p]=y*Math.sin(g),c+=y*y}c=1/Math.sqrt(c*o*o);for(let d=0;d<a*a;d++)this.a[d]*=c,this.b[d]*=c;this.dt=.8/(4/(o*o)+Math.max(0,this.vmax)/1),this.b0.set(this.b),this.half(this.b0,this.a,.5),this.half(this.b,this.a,-.5)}half(e,t,n){let{n:i,dx:r,V:a,wall:o}=this,l=.5/(r*r),c=n*this.dt;for(let d=1;d<i-1;d++)for(let h=1;h<i-1;h++){let u=d*i+h;o[u]||(e[u]+=c*(l*(4*t[u]-t[u-1]-t[u+1]-t[u-i]-t[u+i])+a[u]*t[u]))}}step(e=1){for(let t=0;t<e;t++)this.half(this.a,this.b,1),this.b0.set(this.b),this.half(this.b,this.a,-1),this.t+=this.dt}dens(e){return this.a[e]*this.a[e]+this.b[e]*this.b0[e]}norm(e){let{n:t,dx:n}=this,i=0;for(let r=0;r<t;r++)for(let a=0;a<t;a++)(!e||e(a,r))&&(i+=this.dens(r*t+a));return i*n*n}},ry=(s,e)=>Array.from({length:s},(t,n)=>-2*e*Math.cos((n+1)*Math.PI/(s+1)));function Ha(s){let e=Math.exp(-s)*(1+s+s*s/3),t=-1/s+Math.exp(-2*s)*(1+1/s),n=-Math.exp(-s)*(1+s),i=-.5;return{S:e,plus:i+(t+n)/(1+e)+1/s,minus:i+(t-n)/(1-e)+1/s}}function od(s,e){let t=[],n=[];n[0]=-Math.cos(e)/e,n[1]=-Math.cos(e)/(e*e)-Math.sin(e)/e;for(let h=1;h<s;h++)n[h+1]=(2*h+1)/e*n[h]-n[h-1];let i=s+16+Math.ceil(e),r=0,a=1e-30,o=[];for(let h=i;h>=0;h--){let u=(2*h+3)/e*a-r;if(h<=s&&(o[h]=u),r=a,a=u,Math.abs(a)>1e200){r/=1e200,a/=1e200;for(let f=h;f<=s;f++)o[f]/=1e200}}let l=Math.sin(e)/e,c=Math.sin(e)/(e*e)-Math.cos(e)/e,d=Math.abs(l)>Math.abs(c)?l/o[0]:c/o[1];for(let h=0;h<=s;h++)t[h]=o[h]*d;return{j:t,y:n}}function ay(s,e,t,n){let i=od(n+1,s*e),r=[];for(let a=0;a<=n;a++){let o;if(t===1/0)o=i.j[a]/i.y[a];else{let l=s*s-t,c=(h,u,f)=>u?h[u-1]-(u+1)/f*h[u]:-h[1],d;if(l>0){let h=Math.sqrt(l),u=od(n+1,h*e);d=h*c(u.j,a,h*e)/u.j[a]}else{let h=Math.sqrt(-l),u=h*e,f=C1(n+1,u);d=h*(a?f[a-1]/f[a]-(a+1)/u:f[1]/f[0])}o=(s*c(i.j,a,s*e)-d*i.j[a])/(s*c(i.y,a,s*e)-d*i.y[a])}r[a]=Math.atan(o)}return r}function C1(s,e){let t=s+20+Math.ceil(e),n=0,i=1e-30,r=[];for(let o=t;o>=0;o--){let l=n+(2*o+3)/e*i;if(o<=s&&(r[o]=l),n=i,i=l,i>1e200){n/=1e200,i/=1e200;for(let c=o;c<=s;c++)r[c]/=1e200}}let a=Math.sinh(e)/e/r[0];return r.map(o=>o*a)}var oy=(s,e)=>4*Math.PI/(s*s)*e.reduce((t,n,i)=>t+(2*i+1)*Math.sin(n)**2,0);function ly(s,e,t){let n=0,i=0,r=1,a=t;return e.forEach((o,l)=>{let c=l===0?1:l===1?t:0;l>1&&(c=((2*l-1)*t*a-(l-1)*r)/l,r=a,a=c);let d=Math.sin(o);n+=(2*l+1)*d*Math.cos(o)*c,i+=(2*l+1)*d*d*c}),[n/s,i/s]}function bp(s){let e=0,t=1/s,n=0,i=.002;for(;n<60;n+=i){let r=y=>-y+1.5*y*y,a=t,o=r(e),l=t+i/2*o,c=r(e+i/2*a),d=t+i/2*c,h=r(e+i/2*l),u=t+i*h,f=r(e+i*d),p=e+i/6*(a+2*l+2*d+u);if(t+=i/6*(o+2*c+2*h+f),p<0)return n+i*e/(e-p)-Math.PI;if(e=p,e>=1)return 1/0}return 1/0}var Mp=(s,e)=>Math.cos((s-e)/2)**2,Sp=(s,e,t,n)=>{let i=t<.5?1:-1,r=Math.sin((s-e)/2)**2;return[i,n<r?i:-i]};var Ga=Math.SQRT1_2,I1={H:[[Ga,0],[Ga,0],[Ga,0],[-Ga,0]],X:[[0,0],[1,0],[1,0],[0,0]],Y:[[0,0],[0,-1],[0,1],[0,0]],Z:[[1,0],[0,0],[0,0],[-1,0]],S:[[1,0],[0,0],[0,0],[0,1]],T:[[1,0],[0,0],[0,0],[Ga,Ga]]},sd=(s,e)=>[s[0]*e[0]-s[1]*e[1],s[0]*e[1]+s[1]*e[0]],iy=(s,e)=>[s[0]+e[0],s[1]+e[1]];function cy(s,e,t,n,i=[]){let r=I1[t],a=1<<e-1-n,o=s.map(l=>l.slice());for(let l=0;l<s.length;l++){if(l&a||i.some(h=>!(l>>e-1-h&1)))continue;let c=s[l],d=s[l|a];o[l]=iy(sd(r[0],c),sd(r[1],d)),o[l|a]=iy(sd(r[2],c),sd(r[3],d))}return o}var wp=s=>Array.from({length:1<<s},(e,t)=>[t?0:1,0]),hy=s=>s.map(e=>e[0]*e[0]+e[1]*e[1]);var mc=Le.Vector3,fi=s=>new Le.Color(s),Ft=Math.PI;mt("corkscrew",{title:["The wave function in space","Uzayda dalga fonksiyonu"],intro:["\u03C8 is an arrow at every place. Real part up, imaginary part towards you: together they draw a corkscrew.","\u03C8 her noktada bir oktur. Ger\xE7ek k\u0131s\u0131m yukar\u0131, sanal k\u0131s\u0131m sana do\u011Fru: ikisi birlikte bir tirbu\u015Fon \xE7izer."],note:["Real calculation: the exact solution for a free particle (\u0127 = m = 1). The arrows live in a plane of numbers, not in real space. Only the horizontal axis is a place.","Ger\xE7ek hesap: serbest par\xE7ac\u0131\u011F\u0131n tam \xE7\xF6z\xFCm\xFC (\u0127 = m = 1). Oklar ger\xE7ek uzayda de\u011Fil, say\u0131 d\xFCzleminde durur. Yaln\u0131zca yatay eksen bir yerdir."],cam:[3.5,3,7.5],unit:()=>[1,["length units","uzunluk birimi"]],params:[{k:"kind",type:"select",label:["Wave","Dalga"],def:"p",of:[["p",["a packet","dalga paketi"]],["w",["endless wave","sonsuz dalga"]],["s",["two directions at once","ayn\u0131 anda iki y\xF6n"]]]},{k:"k",label:["Momentum k","Momentum k"],min:-6,max:6,step:.1,def:3},{k:"s",label:["Width at the start","Ba\u015Flang\u0131\xE7 geni\u015Fli\u011Fi"],min:.3,max:1.5,step:.05,def:.7},{k:"arrows",type:"toggle",label:["Show the arrows","Oklar\u0131 g\xF6ster"],def:1}],presets:[{name:["Look along the axis","Eksen boyunca bak"],set:{kind:"w",k:2}},{name:["Narrow packet","Dar paket"],set:{kind:"p",s:.35,k:2}},{name:["Standing still","Yerinde duran"],set:{kind:"p",k:0,s:.6}}],predict:[{q:["You make the packet narrower at the start. What happens later?","Paketi ba\u015Fta daralt\u0131rsan sonra ne olur?"],o:[["it spreads faster","daha h\u0131zl\u0131 yay\u0131l\u0131r"],["it stays narrow","dar kal\u0131r"],["it moves faster","daha h\u0131zl\u0131 gider"]],a:0,set:{kind:"p",s:.35,k:2},why:["A narrow packet is a mixture of many momenta. The fast parts run ahead, the slow ones stay behind.","Dar paket bir\xE7ok momentumun kar\u0131\u015F\u0131m\u0131d\u0131r. H\u0131zl\u0131 par\xE7alar \xF6ne ge\xE7er, yava\u015Flar geride kal\u0131r."]},{q:["The momentum k is turned around. What changes in the corkscrew?","k\u2019nin i\u015Fareti de\u011Fi\u015Firse tirbu\u015Fonda ne de\u011Fi\u015Fir?"],o:[["its height","y\xFCksekli\u011Fi"],["its winding direction","sar\u0131m y\xF6n\xFC"],["nothing","hi\xE7bir \u015Fey"]],a:1,set:{kind:"w",k:-2},why:["The sense of winding is the direction of motion. A real wave alone could not show it.","Sar\u0131m y\xF6n\xFC, hareketin y\xF6n\xFCd\xFCr. Yaln\u0131zca ger\xE7ek bir dalga bunu g\xF6steremezdi."]}],sym:[["\\psi","psi",["the wave function, the curve itself","dalga fonksiyonu, e\u011Frinin kendisi"]],["|\\psi|^2","prob",["the chance per length, the floor","uzunluk ba\u015F\u0131na olas\u0131l\u0131k, zemindeki e\u011Fri"]],["x","x",["the place","yer"]]],make(s,e){let n=h=>-7+14*h/419;s.axes([[[1,0,0],"x"]],{len:7,both:!0}),s.parts.x=[s.group.children.at(-1),s.group.children.at(-2)],s.text("Re",[-7,1.9,0],{c:N.re}),s.text("Im",[-7,.1,1.9],{c:N.im});let i=s.line(null,16777215,3.5,{vc:!0},"psi"),r=s.line(null,N.prob,2.5,{},"prob"),a=s.sheet(140,2,14,1,{op:.35},"prob"),o=new Le.BufferGeometry,l=new Float32Array(540);o.setAttribute("position",new Le.BufferAttribute(l,3));let c=s.add(new Le.LineSegments(o,new Le.LineBasicMaterial({color:N.glass,transparent:!0,opacity:.45})));c.frustumCulled=!1;let d=(h,u,f)=>{if(f.kind==="p"){let m=h+2.5*Math.sign(f.k),_=xp(m,u,f.k,f.s);return[_[0]*1.6,_[1]*1.6]}let p=f.k*f.k/2,y=f.k*h-p*u;if(f.kind==="w")return[1.2*Math.cos(y),1.2*Math.sin(y)];let g=1.5*Math.cos(f.k*h);return[g*Math.cos(p*u),-g*Math.sin(p*u)]};return{tick(h,u,f){let p=f.kind==="p"?h%(Math.abs(f.k)>1?7/Math.abs(f.k)*1.2:4):h,y=[],g=[],m=[];for(let b=0;b<420;b++){let v=n(b),[M,S]=d(v,p,f),x=za(Math.atan2(S,M));y.push(v,M,S),g.push(x.r,x.g,x.b),m.push(v,-2.2+(M*M+S*S)*.55,0)}i.set(y,g),r.set(m);for(let b=0;b<140;b++){let v=-7+14*b/139,[M,S]=d(v,p,f),x=M*M+S*S;a.put(b,0,-2.2,fi(N.prob)),a.put(b,1,-2.2+x*.55,fi(N.prob))}let _=a.geometry.attributes.position.array;for(let b=0;b<280;b++)_[3*b+2]=0;a.done(!1),c.visible=!!f.arrows;for(let b=0;b<90;b++){let v=-7+14*b/89,[M,S]=d(v,p,f);l.set([v,0,0,v,M,S],6*b)}o.attributes.position.needsUpdate=!0,this.tt=p},read(h){let u=sy(this.tt||0,h.s);return h.kind==="p"?[[["Width \u0394x","Geni\u015Flik \u0394x"],u],[["Spread of momentum \u0394p","Momentum yay\u0131l\u0131m\u0131 \u0394p"],1/(2*h.s)],["\u0394x\xB7\u0394p",be(u/(2*h.s))+" \u0127  \u2265 0.5".replace(".",dt([".",","]))]]:[[["Wavelength","Dalga boyu"],h.k?Gt/Math.abs(h.k):1/0],[["Energy of motion","Hareket enerjisi"],h.k*h.k/2]]}}},plot(s,e){let t=s.kind==="p"?e%(Math.abs(s.k)>1?7/Math.abs(s.k)*1.2:4):e;return{x:[-7,7],y:[0,s.kind==="p"?Math.min(1.4,.42/s.s):1.2],xl:["place","yer"],yl:"|\u03C8|\xB2",s:[{c:N.prob,fill:1,f:n=>{if(s.kind==="p"){let i=xp(n+2.5*Math.sign(s.k),t,s.k,s.s);return i[0]**2+i[1]**2}return s.kind==="w"?.5:Math.cos(s.k*n)**2}}]}}});var Ss=[["1s",1,0,0],["2s",2,0,0],["2p z",2,1,0],["2p x",2,1,1],["2p y",2,1,-1],["3s",3,0,0],["3p z",3,1,0],["3d z\xB2",3,2,0],["3d xz",3,2,1],["3d yz",3,2,-1],["3d x\xB2\u2212y\xB2",3,2,2],["3d xy",3,2,-2],["4s",4,0,0],["4p z",4,1,0],["4d z\xB2",4,2,0],["4f z\xB3",4,3,0],["4f xz\xB2",4,3,1],["4f x(x\xB2\u22123y\xB2)",4,3,3],["4f xyz",4,3,-2]],Va=[0,5.5,15,28,46],pc=(s,e,t,n)=>{let i=Math.hypot(e,t,n)||1e-6;return vp(s[1],s[2],i)*fc(s[2],s[3],e/i,t/i,n/i)};function uy(s,e){let t=Float32Array.from(s,r=>r*r).sort(),n=0,i=0;for(let r of t)n+=r;for(let r=t.length-1;r>=0;r--)if(i+=t[r],i>=e*n)return Math.sqrt(t[r]);return 0}mt("orbital",{title:["Orbital studio","Orbital st\xFCdyosu"],intro:["The standing waves of hydrogen. Cut them open, mix two of them and watch the charge swing.","Hidrojenin duran dalgalar\u0131. Kesip i\xE7ine bak, ikisini kar\u0131\u015Ft\u0131r ve y\xFCk\xFCn sallan\u0131\u015F\u0131n\u0131 izle."],note:["Real calculation: exact hydrogen wave functions. The skin is a chosen limit, not an edge: outside it the wave goes on. Blue and orange are the two signs of \u03C8, not electric charge.","Ger\xE7ek hesap: hidrojenin tam dalga fonksiyonlar\u0131. Y\xFCzey se\xE7ilmi\u015F bir s\u0131n\u0131rd\u0131r, kenar de\u011Fil: dalga d\u0131\u015Far\u0131da s\xFCrer. Mavi ve turuncu \u03C8\u2019nin iki i\u015Faretidir, elektrik y\xFCk\xFC de\u011Fil."],cam:[4.6,3.2,5.6],unit:s=>[Math.max(Va[Ss[s.a][1]],s.b>=0?Va[Ss[s.b][1]]:0)/3,["Bohr radii","Bohr yar\u0131\xE7ap\u0131"],1],params:[{k:"a",type:"select",label:["Orbital","Orbital"],def:10,rebuild:1,of:Ss.map((s,e)=>[e,s[0]])},{k:"b",type:"select",label:["Mix with","Kar\u0131\u015Ft\u0131r"],def:-1,rebuild:1,of:[[-1,["nothing","hi\xE7biriyle"]],...Ss.map((s,e)=>[e,s[0]])]},{k:"in",label:["Chance inside the skin","Y\xFCzeyin i\xE7indeki olas\u0131l\u0131k"],min:30,max:95,step:5,def:80,d:0,unit:"%"},{k:"look",type:"select",label:["Show as","G\xF6r\xFCn\xFCm"],def:"s",rebuild:1,of:[["s",["skin","y\xFCzey"]],["c",["cloud of dots","nokta bulutu"]]]},{k:"cut",type:"toggle",label:["Cut it open","Kes, i\xE7ine bak"],def:0},{k:"cz",label:["Position of the cut","Kesim yeri"],min:-3,max:3,step:.05,def:0}],presets:[{name:["Clover","Yonca"],set:{a:10,b:-1,cut:0,look:"s"}},{name:["Ring and dumbbell","Halka ve halter"],set:{a:7,b:-1,cut:0,look:"s"}},{name:["Shells inside 3s","3s\u2019in i\xE7 kabuklar\u0131"],set:{a:5,b:-1,cut:1,cz:0,in:90,look:"s"}},{name:["Charge that swings: 1s + 2p","Sallanan y\xFCk: 1s + 2p"],set:{a:0,b:2,cut:0,look:"s",in:70}}],predict:[{q:["1s and 2p are mixed. What does the cloud do?","1s ile 2p kar\u0131\u015F\u0131rsa bulut ne yapar?"],o:[["it stands still","durur"],["it swings up and down","a\u015Fa\u011F\u0131 yukar\u0131 sallan\u0131r"],["it falls into the proton","protona d\xFC\u015Fer"]],a:1,set:{a:0,b:2,cut:0,look:"s",in:70},why:["The two waves turn at different speeds, so they help each other above, then below. A swinging charge sends out light: this is how hydrogen glows.","\u0130ki dalga farkl\u0131 h\u0131zda d\xF6ner; bir \xFCstte, bir altta birbirini g\xFC\xE7lendirir. Sallanan y\xFCk \u0131\u015F\u0131k yayar: hidrojen b\xF6yle parlar."]},{q:["Cut 3s open. How many places with \u03C8 = 0 will you find between the middle and the outside?","3s\u2019i kes. Ortadan d\u0131\u015Far\u0131ya ka\xE7 yerde \u03C8 = 0 bulursun?"],o:[["0","0"],["1","1"],["2","2"]],a:2,set:{a:5,b:-1,cut:1,cz:0,in:95,look:"s"},why:["An s orbital has \u27E6n-1\u27E7 hollow shells, here two. The colour changes at each of them.","Bir s orbitalinin \u27E6n-1\u27E7 bo\u015F kabu\u011Fu vard\u0131r, burada iki. Her birinde renk de\u011Fi\u015Fir."]}],sym:[["\\psi","psi",["the wave: blue and orange are its two signs","dalga: mavi ve turuncu iki i\u015Fareti"]],["r","r",["the distance from the proton","protondan uzakl\u0131k"]],["+","p",["the proton, drawn far too large","proton, \xE7ok b\xFCy\xFCt\xFClm\xFC\u015F"]]],make(s,e){let t=Ss[e.a],n=e.b>=0&&e.b!==e.a?Ss[e.b]:null,i=Math.max(Va[t[1]],n?Va[n[1]]:0),r=s.phone?34:42,a=r+1,o=2*i/r,l=3/i,c=x=>{let w=new Float32Array(a*a*a);for(let R=0;R<a;R++)for(let E=0;E<a;E++)for(let I=0;I<a;I++)w[I+a*(E+a*R)]=pc(x,-i+I*o+1e-4,-(-i+R*o)+1e-4,-i+E*o+1e-4);return w},d=c(t),h=n&&c(n),u=d.slice(),f=[s.clip([0,0,-1],0)],p=new Le.Group;p.scale.setScalar(l),s.add(p),s.axes([[[1,0,0],"x"],[[0,1,0],"z"],[[0,0,-1],"y"]],{len:3.1}),s.parts.r=[s.line([[0,0,0],[3,0,0]],N.gold,2)],s.ball(.06,N.gold,{emi:1},"p");let y=[],g=0,m=null,_;if(e.look==="c"){m=s.points(6e3,{size:.07,clip:f},"psi");let x=Dn(7),w=0;for(let D=0;D<u.length;D++)w=Math.max(w,d[D]**2,h?h[D]**2:0);let R=0,E=0,I=s.pc=[];for(;R<6e3&&E++<4e6;){let D=(2*x()-1)*i,L=(2*x()-1)*i,B=(2*x()-1)*i,G=pc(t,D,-B,L),V=n?pc(n,D,-B,L):0;x()*w*(n?2:1)<G*G+V*V&&(I.push([D*l,L*l,B*l,G,V]),R++)}}else for(let x of[0,1])y.push(s.shape(new Le.BufferGeometry,n?N.prob:x?N.im:N.re,{to:p,clip:f,rough:.35,op:.93},"psi"));{let x=new Le.PlaneGeometry(6,6,90,90),w=new Float32Array(8281*3);x.setAttribute("color",new Le.BufferAttribute(w,3)),_=s.add(new Le.Mesh(x,new Le.MeshBasicMaterial({vertexColors:!0,side:Le.DoubleSide,transparent:!0,opacity:.96})))}let b=()=>{if(y.length)for(let x of[0,1])y[x].geometry.dispose(),y[x].geometry=n&&x?new Le.BufferGeometry:id(u,a,o,i,x?-1:1,n?g*g:g)},v=(x,w)=>{let R=_.geometry,E=R.attributes.position.array,I=R.attributes.color.array,D=x.cz/l,L=g*2.2,B=new Le.Color;for(let G=0;G<E.length;G+=3){let V=E[G]/l+1e-4,H=E[G+1]/l+1e-4,Y=pc(t,V,-D+1e-4,H),q=Y,te=0;n&&(te=pc(n,V,-D+1e-4,H),q=Math.sqrt(Math.max(0,(Y*Y+te*te)/2+Y*te*Math.cos(w))));let le=Math.min(1,Math.abs(q)/L)**.7;B.set(n?N.prob:q>0?N.re:N.im),I[G]=di(.05,B.r,le),I[G+1]=di(.06,B.g,le),I[G+2]=di(.1,B.b,le)}R.attributes.color.needsUpdate=!0},M=n?.5/t[1]**2-.5/n[1]**2:0,S=0;return{update(x){if(n){let R=d.map((E,I)=>Math.sqrt((E*E+h[I]*h[I])/2));g=uy(R,x.in/100)}else g=uy(d,x.in/100);let w=!!x.cut;f[0].constant=w?x.cz:1e3,_.visible=w,_.position.z=x.cz,n||b(),w&&v(x,S),this.dots(0)},dots(x){m&&(s.pc.forEach((w,R)=>{let[E,I,D,L,B]=w,G=n?((L*L+B*B)/2+L*B*Math.cos(x))/((L*L+B*B)/2*2):1,V=fi(n?N.prob:L>0?N.re:N.im).multiplyScalar(n?G:.8);m.put(R,E,I,D,V)}),m.done(s.pc.length))},tick(x,w,R){if(!n)return;S=x*1.8;let E=Math.cos(S);if(m)this.dots(S);else{for(let I=0;I<u.length;I++)u[I]=(d[I]*d[I]+h[I]*h[I])/2+d[I]*h[I]*E;b()}R.cut&&v(R,S)},read(x){let w=[[["Quantum numbers","Kuantum say\u0131lar\u0131"],`n=${t[1]}  l=${t[2]}  |m|=${Math.abs(t[3])}`],[["Energy","Enerji"],be(-13.6057/t[1]**2)+" eV"],[["Mean distance","Ortalama uzakl\u0131k"],be((3*t[1]**2-t[2]*(t[2]+1))/2,1)+" a\u2080"],[["Shells with \u03C8 = 0","\u03C8 = 0 olan kabuk"],t[1]-t[2]-1]];return n&&(w=[w[0],[["Mixed with","Kar\u0131\u015Fan"],n[0]],M?[["Swings per second","Saniyedeki sallanma"],be(Math.abs(M)*27.2114/4135667e-21)+" Hz"]:[["Same energy","Ayn\u0131 enerji"],["it stands still","durur"]]]),w}}},plot(s){let e=Ss[s.a],t=s.b>=0?Ss[s.b]:null,n=Math.max(Va[e[1]],t?Va[t[1]]:0),i=a=>o=>(o*vp(a[1],a[2],o))**2,r=0;for(let a=0;a<n;a+=n/150)r=Math.max(r,i(e)(a),t?i(t)(a):0);return{x:[0,n],y:[0,r*1.08],xl:["distance, a\u2080","uzakl\u0131k, a\u2080"],yl:["chance per distance","uzakl\u0131k ba\u015F\u0131na olas\u0131l\u0131k"],s:[{f:i(e),c:N.re,fill:1},...t?[{f:i(t),c:N.im}]:[]]}}});var ld=(s,e)=>{let r=Gt/s.lam,a=c=>{let d=0,h=0;for(let u=0;u<7;u++){let f=c+(u/6-.5)*.16,p=Math.hypot(5,e-f);d+=Math.cos(r*p),h+=Math.sin(r*p)}return[d/7,h/7]},o=a(-s.d/2),l=a(s.d/2);return s.open===1?(o[0]**2+o[1]**2)/2:s.det?(o[0]**2+o[1]**2+l[0]**2+l[1]**2)/2:((o[0]+l[0])**2+(o[1]+l[1])**2)/2};mt("doubleslit",{title:["The double slit, one by one","\xC7ift yar\u0131k, tek tek"],intro:["Each electron makes one dot. The dots together make stripes, unless somebody looks which way it went.","Her elektron tek bir nokta b\u0131rak\u0131r. Noktalar birlikte \xE7izgi olu\u015Fturur; ama hangi yoldan ge\xE7ti\u011Fine bak\u0131l\u0131rsa olu\u015Fturmaz."],note:["Real calculation: the landing places are drawn from the wave that passes both slits. The ripples show the size of this wave. The flying dot is a picture only: between source and screen no path exists that one could draw.","Ger\xE7ek hesap: d\xFC\u015Fme yerleri iki yar\u0131ktan ge\xE7en dalgadan \xE7ekilir. Dalgalanma bu dalgan\u0131n b\xFCy\xFCkl\xFC\u011F\xFCn\xFC g\xF6sterir. U\xE7an nokta yaln\u0131zca benzetmedir: kaynakla ekran aras\u0131nda \xE7izilebilecek bir yol yoktur."],cam:[-5.5,4.5,6.5],look:[.5,0,0],unit:()=>[1,["units","birim"]],params:[{k:"d",label:["Distance of the slits","Yar\u0131k aral\u0131\u011F\u0131"],min:.4,max:2,step:.05,def:1},{k:"lam",label:["Wavelength","Dalga boyu"],min:.15,max:.7,step:.01,def:.35},{k:"open",type:"select",label:["Open slits","A\xE7\u0131k yar\u0131k"],def:2,of:[[2,["both","ikisi"]],[1,["only one","yaln\u0131z biri"]]]},{k:"det",type:"toggle",label:["Detector at the slits","Yar\u0131klarda dedekt\xF6r"],def:0},{k:"rate",label:["Electrons per second","Saniyede elektron"],min:1,max:300,step:1,def:60,d:0}],presets:[{name:["One at a time","Tek tek"],set:{rate:3,det:0,open:2}},{name:["Fast","H\u0131zl\u0131"],set:{rate:300,det:0,open:2}},{name:["Who looks?","Biri bak\u0131yor"],set:{rate:200,det:1,open:2}}],predict:[{q:["Only one electron is on its way at a time. What appears after thousands of them?","Ayn\u0131 anda yaln\u0131zca bir elektron yolda. Binlercesinden sonra ne \xE7\u0131kar?"],o:[["two bars behind the slits","yar\u0131klar\u0131n arkas\u0131nda iki \u015Ferit"],["many stripes","bir\xE7ok \xE7izgi"],["an even grey","d\xFCz gri"]],a:1,set:{rate:300,det:0,open:2},why:["Each electron interferes with itself. Nobody else is there.","Her elektron kendisiyle giri\u015Fir. Yolda ba\u015Fkas\u0131 yoktur."]},{q:["A detector notes the slit for each electron. And now?","Dedekt\xF6r her elektronun yar\u0131\u011F\u0131n\u0131 kaydederse?"],o:[["the stripes get sharper","\xE7izgiler keskinle\u015Fir"],["nothing changes","bir \u015Fey de\u011Fi\u015Fmez"],["the stripes vanish","\xE7izgiler kaybolur"]],a:2,set:{rate:300,det:1,open:2},why:["The path is now written down in the world. The two ways can no longer add as arrows, only as chances.","Yol art\u0131k d\xFCnyaya yaz\u0131lm\u0131\u015Ft\u0131r. \u0130ki yol ok olarak de\u011Fil, yaln\u0131zca olas\u0131l\u0131k olarak toplan\u0131r."]}],sym:[["\\psi","psi",["the wave between slits and screen","yar\u0131klarla ekran aras\u0131ndaki dalga"]],["|\\psi|^2","hits",["the chance to land here","buraya d\xFC\u015Fme olas\u0131l\u0131\u011F\u0131"]],["d","d",["the distance of the slits","yar\u0131klar\u0131n aral\u0131\u011F\u0131"]]],make(s,e){s.box(.5,.5,.5,N.dim).position.set(-4.6,0,0),s.cyl(.12,.5,N.gold,{emi:.5}).rotation.z=Ft/2,s.group.children.at(-1).position.set(-4.2,0,0);let t=new Le.Group;s.add(t,"d"),s.box(.05,3.4,6,1712182,{rough:.8}).position.set(4.06,0,0);let n=s.sheet(70,90,4.9,6,{op:.75,rough:.3},"psi");n.position.set(1.5,0,0);let i=s.points(9e3,{size:.075,glow:!1},"hits"),r=s.ball(.07,N.gold,{emi:1}),a=[],o=0,l=0,c=Dn(Date.now()&65535),d=[],h=1,u=new Float32Array(60),f=g=>{t.clear();let m=.16,_=g.d/2,b=(v,M)=>{s.box(.08,3.4,M-v,4608122,{to:t}).position.set(-1,0,(v+M)/2)};if(b(-3,-_-m/2),b(-_+m/2,_-m/2),b(_+m/2,3),g.open===1&&s.box(.12,3.4,m+.04,N.bad,{to:t}).position.set(-1,0,_),g.det)for(let v of g.open===1?[-_]:[-_,_])s.ball(.13,N.good,{emi:.7,to:t}).position.set(-.8,1.1,v)},p=g=>{a=[],o=0,u.fill(0),i.done(0),f(g),d=[0],h=0;for(let m=0;m<600;m++){let _=ld(g,-3+6*(m+.5)/600);h=Math.max(h,_),d.push(d[m]+_)}},y=()=>{let g=c()*d[600],m=0,_=600;for(;_-m>1;){let b=m+_>>1;d[b]<g?m=b:_=b}return-3+6*(m+c())/600};return{update(g,m){m!=="rate"&&p(g)},tick(g,m,_){l+=m*_.rate;let b=Math.min(60,Math.floor(l));l-=b;for(let x=0;x<b;x++){let w=y(),R=St(jn(c)*.55,-1.6,1.6);i.put(o%9e3,4.02,R,w,fi(N.prob)),o++,u[St(Math.floor((w+3)*10),0,59)]++}i.done(Math.min(o,9e3));let v=g*Math.min(_.rate,4)%1,M=_.open===1?-_.d/2:(Math.floor(g*Math.min(_.rate,4))%2?1:-1)*_.d/2;r.visible=_.rate<8,r.position.set(-4+v*3,0,v*M),v>.98&&(r.visible=!1);let S=Gt/_.lam;for(let x=0;x<90;x++)for(let w=0;w<70;w++){let R=n.X(w)+2.45,E=n.Z(x),I=Math.hypot(R,E+_.d/2)+.15,D=Math.hypot(R,E-_.d/2)+.15,L=Math.cos(S*I-g*9)/Math.sqrt(I),B=_.open===1?0:Math.cos(S*D-g*9)/Math.sqrt(D),G;_.det&&_.open!==1?G=Math.floor(g*3)%2?L:B:G=L+B,G*=.22;let V=G>0?fi(N.re):fi(N.im);n.put(w,x,G,V.multiplyScalar(.15+Math.min(1,Math.abs(G)*3.2)))}n.done()},read(g){return[[["Electrons on the screen","Ekrandaki elektron"],be(o,0)],[["Distance of the stripes","\xC7izgi aral\u0131\u011F\u0131"],g.det||g.open===1?["no stripes","\xE7izgi yok"]:be(g.lam*5/g.d)]]},hist:u,get mx(){return h}}},plot(s,e,t){let n=t?.hist;return{x:[-3,3],y:[0,1.15],xl:["place on the screen","ekrandaki yer"],yl:["line: |\u03C8|\xB2, bars: counted","\xE7izgi: |\u03C8|\xB2, s\xFCtun: say\u0131lan"],s:[...n?[{bar:.09,c:N.prob,p:(()=>{let i=Math.max(1,...n),r=0;for(let l=0;l<60;l++)r=Math.max(r,ld(s,-2.95+l*.1));let a=0,o=0;for(let l=0;l<60;l++)a+=n[l],o+=ld(s,-2.95+l*.1);return[...n].map((l,c)=>[-2.95+c*.1,a?l/a*o/r:0])})()}]:[],{c:N.gold,p:(()=>{let i=0,r=[];for(let a=0;a<=200;a++){let o=-3+.03*a,l=ld(s,o);i=Math.max(i,l),r.push([o,l])}return r.map(([a,o])=>[a,o/i])})()}]}}});var Ut=108,dy=.2;mt("tank",{title:["The wave tank","Dalga tank\u0131"],intro:["A live Schr\xF6dinger equation. Choose a landscape, or draw walls with your finger, and shoot a wave into it.","Canl\u0131 Schr\xF6dinger denklemi. Bir arazi se\xE7 ya da duvarlar\u0131 parma\u011F\u0131nla \xE7iz, sonra dalgay\u0131 f\u0131rlat."],note:["Real calculation: the equation is solved step by step on 108 \xD7 108 points (\u0127 = m = 1). The edge of the tank is a hard wall and reflects. Height is |\u03C8|\xB2, colour is the direction of the arrow \u03C8.","Ger\xE7ek hesap: denklem 108 \xD7 108 noktada ad\u0131m ad\u0131m \xE7\xF6z\xFCl\xFCr (\u0127 = m = 1). Tank\u0131n kenar\u0131 sert duvard\u0131r, yans\u0131t\u0131r. Y\xFCkseklik |\u03C8|\xB2, renk \u03C8 okunun y\xF6n\xFCd\xFCr."],cam:[0,7.5,7.5],unit:()=>[3.5,["length units","uzunluk birimi"]],params:[{k:"land",type:"select",label:["Landscape","Arazi"],def:"bar",rebuild:1,of:[["free",["empty","bo\u015F"]],["bar",["thin wall to tunnel through","t\xFCnellenecek ince duvar"]],["two",["two slits","iki yar\u0131k"]],["well",["a hollow","\xE7ukur"]],["bowl",["a bowl (spring)","k\xE2se (yay)"]],["post",["a post","direk"]],["step",["a step up","basamak"]]]},{k:"k",label:["Momentum of the wave","Dalgan\u0131n momentumu"],min:0,max:4,step:.1,def:2.4},{k:"v",label:["Height of the wall","Duvar\u0131n y\xFCksekli\u011Fi"],min:-6,max:10,step:.2,def:3.6},{k:"pen",type:"select",label:["Finger or mouse","Parmak ya da fare"],def:"turn",of:[["turn",["turns the view","g\xF6r\xFCn\xFCm\xFC d\xF6nd\xFCr\xFCr"]],["wall",["draws hard walls","sert duvar \xE7izer"]],["erase",["removes walls","duvar siler"]]]},{k:"go",type:"button",label:["Shoot the wave","Dalgay\u0131 f\u0131rlat"]}],presets:[{name:["Tunnel","T\xFCnelle"],set:{land:"bar",k:2.4,v:3.6}},{name:["Two slits","\u0130ki yar\u0131k"],set:{land:"two",k:3}},{name:["Swing in a bowl","K\xE2sede sal\u0131n"],set:{land:"bowl",k:0,v:4}},{name:["Draw it yourself","Kendin \xE7iz"],set:{land:"free",k:2.5,pen:"wall"}}],predict:[{q:["The energy of motion is smaller than the wall. What does the wave do?","Hareket enerjisi duvardan k\xFC\xE7\xFCk. Dalga ne yapar?"],o:[["all of it comes back","tamam\u0131 geri d\xF6ner"],["a small part gets through","k\xFC\xE7\xFCk bir k\u0131sm\u0131 ge\xE7er"],["all of it gets through, slower","tamam\u0131 yava\u015Flay\u0131p ge\xE7er"]],a:1,set:{land:"bar",k:2.4,v:3.6},why:["Inside the wall the wave fades but does not end. What arrives behind has the full energy: tunnelling costs nothing.","Dalga duvar\u0131n i\xE7inde s\xF6ner ama bitmez. Arkaya ge\xE7enin enerjisi tamd\u0131r: t\xFCnelleme enerji harcatmaz."]},{q:["Now the wall is a hollow. The wave rolls over it. Does something come back?","Duvar yerine \xE7ukur olsun. Dalga \xFCst\xFCnden ge\xE7erken geri d\xF6nen olur mu?"],o:[["yes, a small part","evet, k\xFC\xE7\xFCk bir k\u0131s\u0131m"],["no, a hollow stops nothing","hay\u0131r, \xE7ukur durdurmaz"]],a:0,set:{land:"well",k:1.6,v:-5},why:["Every sudden change of the landscape reflects a wave, also a change downwards. A ball would never do that.","Arazideki her ani de\u011Fi\u015Fim, a\u015Fa\u011F\u0131 do\u011Fru bile olsa, dalgay\u0131 yans\u0131t\u0131r. Bir top bunu asla yapmaz."]}],sym:[["|\\psi|^2","psi",["the hills: where the particle would be found","tepeler: par\xE7ac\u0131\u011F\u0131n bulunaca\u011F\u0131 yer"]],["V","V",["the landscape of energy","enerji arazisi"]]],make(s,e){let t=new ad(Ut,dy),n=s.sheet(Ut,Ut,6.2,6.2,{rough:.4},"psi"),i=s.sheet(Ut,Ut,6.2,6.2,{op:.32,rough:.9},"V"),r=new Le.InstancedMesh(new Le.BoxGeometry(6.2/Ut,.5,6.2/Ut),s.mat(8161720),Ut*Ut);r.count=0,r.frustumCulled=!1,s.add(r,"V"),r.userData.skip=!0;let a=new Le.Matrix4;s.ring(4.4,N.faint,{w:.01}).visible=!1;for(let[p,y,g,m]of[[0,-3.15,6.4,.08],[0,3.15,6.4,.08],[-3.15,0,.08,6.4],[3.15,0,.08,6.4]])s.box(g,.35,m,3752543).position.set(p,.1,y);let o=(p,y)=>y*Ut+p,l=p=>(p-(Ut-1)/2)*dy,c=.1,d=p=>{t.wall.fill(0),t.V.fill(0),t.vmax=0;for(let y=0;y<Ut;y++)for(let g=0;g<Ut;g++){let m=l(g),_=l(y),b=o(g,y),v=0;p.land==="bar"&&m>0&&m<.75&&(v=p.v),p.land==="step"&&m>0&&(v=p.v),p.land==="well"&&m>0&&m<2.5&&(v=-Math.abs(p.v)),p.land==="bowl"&&(v=.045*Math.abs(p.v)*(m*m+_*_)),p.land==="post"&&Math.hypot(m,_)<1.3&&(v=p.v),p.land==="two"&&m>0&&m<.35&&!(Math.abs(Math.abs(_)-1.3)<.45)&&(t.wall[b]=1),t.V[b]=v,t.vmax=Math.max(t.vmax,v)}if(s.own)for(let y of s.own)t.wall[y]=1;h(p)},h=p=>{let y=0;for(let g=0;g<Ut;g++)for(let m=0;m<Ut;m++){let _=o(m,g);t.wall[_]&&(a.setPosition(n.X(m),.2,n.Z(g)),r.setMatrixAt(y++,a)),i.put(m,g,t.V[_]*.12-.02,fi(t.V[_]>0?N.bad:t.V[_]<0?N.violet:N.faint).multiplyScalar(t.V[_]?1:.4))}r.count=y,r.instanceMatrix.needsUpdate=!0,i.done(),i.visible=p.land!=="free"&&p.land!=="two"},u=p=>{let y=p.land==="bowl";t.start(y?-4:-5.2,0,y?1.05:1.35,p.k,0),c=0;for(let g=0;g<Ut*Ut;g++)c=Math.max(c,t.dens(g))},f=(p,y)=>{let g=p.intersectObject(n)[0]||p.intersectObject(i)[0],m=g?.point;if(!m){let v=new mc;if(!p.ray.intersectPlane(new Le.Plane(new mc(0,1,0),0),v))return;m=v}let _=Math.round((m.x+3.1)/6.2*(Ut-1)),b=Math.round((m.z+3.1)/6.2*(Ut-1));s.own||=new Set;for(let v=-1;v<=1;v++)for(let M=-1;M<=1;M++){let S=_+v,x=b+M;if(S<1||x<1||S>Ut-2||x>Ut-2)continue;let w=o(S,x);y.pen==="wall"?(t.wall[w]=1,t.a[w]=t.b[w]=t.b0[w]=0,s.own.add(w)):(t.wall[w]=0,s.own.delete(w))}h(y)};return{update(p,y){y!=="pen"&&(d(p),y!=="v"||p.land,u(p))},act(p,y){u(y)},down(p,y,g){return g.pen==="turn"?!1:(f(p,g),!0)},drag(p,y,g){f(p,g)},tick(p,y,g){y&&t.step(St(Math.round(y*1.7/t.dt),1,14));let m=1.5/(c||1);for(let _=0;_<Ut;_++)for(let b=0;b<Ut;b++){let v=o(b,_),M=t.dens(v)*m,S=za(Math.atan2(t.b[v],t.a[v]),St(.1+M*.55,.09,.66));n.put(b,_,Math.min(2.4,M),S)}n.done()},read(p){let y=t.norm(),g=t.norm(_=>l(_)>(p.land==="bar"?.75:.35)),m=p.k*p.k/2+1/(4*(p.land==="bowl"?1.05:1.35)**2);return[[["Energy of the wave","Dalgan\u0131n enerjisi"],m],...p.land==="bar"||p.land==="step"||p.land==="post"?[[["Height of the wall","Duvar\u0131n y\xFCksekli\u011Fi"],p.v]]:[],[["Chance on the right side","Sa\u011F taraftaki olas\u0131l\u0131k"],be(g/y*100,1)+"%"],[["Chance in the whole tank","Tank\u0131n tamam\u0131"],be(y*100,1)+"%"]]}}}});mt("stern",{title:["Stern-Gerlach bench","Stern-Gerlach tezg\xE2h\u0131"],intro:["Silver atoms fly through magnets. Turn a magnet, and the atoms always leave it in two beams, never in between.","G\xFCm\xFC\u015F atomlar\u0131 m\u0131knat\u0131slardan ge\xE7er. M\u0131knat\u0131s\u0131 \xE7evir; atomlar her zaman iki demet h\xE2linde \xE7\u0131kar, aras\u0131 hi\xE7 olmaz."],note:["Real calculation: every atom draws its lot with cos\xB2(\u03B8/2). Only the upper beam of a magnet goes on, the lower one is stopped by a plate. The bending is drawn much too large.","Ger\xE7ek hesap: her atom kuras\u0131n\u0131 cos\xB2(\u03B8/2) ile \xE7eker. Yaln\u0131zca \xFCst demet devam eder, alt demeti bir levha durdurur. Sapma \xE7ok b\xFCy\xFCt\xFClm\xFC\u015Ft\xFCr."],cam:[-3.5,3.5,8],look:[.4,0,0],params:[{k:"n",type:"select",label:["Magnets","M\u0131knat\u0131s say\u0131s\u0131"],def:2,rebuild:1,of:[[1,"1"],[2,"2"],[3,"3"]]},{k:"a",label:["Angle of magnet 1","1. m\u0131knat\u0131s\u0131n a\xE7\u0131s\u0131"],min:0,max:360,step:5,def:0,d:0,unit:"\xB0"},{k:"b",label:["Angle of magnet 2","2. m\u0131knat\u0131s\u0131n a\xE7\u0131s\u0131"],min:0,max:360,step:5,def:90,d:0,unit:"\xB0"},{k:"c",label:["Angle of magnet 3","3. m\u0131knat\u0131s\u0131n a\xE7\u0131s\u0131"],min:0,max:360,step:5,def:0,d:0,unit:"\xB0"}],presets:[{name:["Same question twice","Ayn\u0131 soru iki kez"],set:{n:2,a:0,b:0}},{name:["Quarter turn","\xC7eyrek d\xF6n\xFC\u015F"],set:{n:2,a:0,b:90}},{name:["Up, sideways, up again?","Yukar\u0131, yana, yine yukar\u0131?"],set:{n:3,a:0,b:90,c:0}}],predict:[{q:["The first magnet lets only \u201Cup\u201D pass. The second stands sideways, the third upright again. What does the third show?","\u0130lk m\u0131knat\u0131s yaln\u0131z \u201Cyukar\u0131\u201Dy\u0131 ge\xE7irir. \u0130kincisi yan, \xFC\xE7\xFCnc\xFCs\xFC yine dik. \xDC\xE7\xFCnc\xFC ne g\xF6sterir?"],o:[["all up","hepsi yukar\u0131"],["half up, half down","yar\u0131s\u0131 yukar\u0131, yar\u0131s\u0131 a\u015Fa\u011F\u0131"],["all down","hepsi a\u015Fa\u011F\u0131"]],a:1,set:{n:3,a:0,b:90,c:0},why:["The sideways question has erased the answer to the first one. The two cannot both be known.","Yana sorulan soru ilk cevab\u0131 sildi. \u0130kisi birlikte bilinemez."]}],sym:[["\\theta","mag",["the angle between two magnets","iki m\u0131knat\u0131s aras\u0131ndaki a\xE7\u0131"]],["P","res",["the share that leaves upwards","yukar\u0131 \xE7\u0131kanlar\u0131n pay\u0131"]]],make(s,e){let t=+e.n,n=-5,i=3,r=_=>-3.2+_*i,a=r(t-1)+2.6,o=[],l=260,c=s.points(l,{size:.13}),d=Dn(5),h=[];s.box(.8,.8,.8,N.dim).position.set(n-.5,0,0),s.text(dt(["oven","f\u0131r\u0131n"]),[n-.5,.8,0],{c:N.dim});for(let _=0;_<t;_++){let b=new Le.Group;b.position.x=r(_),s.add(b,"mag");let v=s.box(1.2,.45,.8,N.bad,{to:b}),M=s.box(1.2,.45,1.2,N.re,{to:b});v.position.y=.75,M.position.y=-.75;let S=s.box(1.2,.3,.25,N.bad,{to:b});S.position.y=.45,o.push(b),_<t-1&&s.box(.08,.75,.9,5857663,{to:b}).position.set(1.7,-.68,0)}s.box(.06,3,3,1712182,{rough:.8}).position.set(a,0,0);let u=[[0,0],[0,0],[0,0]],f=()=>[e.a,e.b,e.c].map(et),p=s.points(1500,{size:.1,glow:!1},"res"),y=0,g=_=>{_.x=n-d()*2.5,_.i=0,_.s=null,_.y=_.z=0,_.dead=!1,_.sp=2.6+d()*.5,_.j=[(d()-.5)*.09,(d()-.5)*.09],_.k=N.gold};for(let _=0;_<l;_++){let b={};g(b),b.x=n-d()*12,h.push(b)}let m=()=>{u=[[0,0],[0,0],[0,0]],y=0,p.done(0)};return{update(_,b){o.forEach((v,M)=>v.rotation.x=et([_.a,_.b,_.c][M])),m()},tick(_,b,v){let M=f();for(let S=0;S<l;S++){let x=h[S];if(x.x+=x.sp*b,x.i<t&&x.x>r(x.i)){let E=x.s==null?.5:Mp(x.s,M[x.i]),I=d()<E;u[x.i][I?0:1]++,x.up=I,x.s=I?M[x.i]:M[x.i]+Ft,x.at=x.i++,x.k=I?N.prob:N.im}let w=0,R=0;if(x.s!=null&&x.i){let E=x.x-r(x.at),I=x.at===t-1,D=St(E/(I?2.6:1.6),0,1)*(I?.95:.62),L=M[x.at]+(x.up?0:Ft);!I&&E>1.75&&(D*=St(1-(E-1.75)/1.1,0,1)),w=Math.cos(L)*D,R=Math.sin(L)*D,!I&&!x.up&&E>1.7&&g(x),I&&x.x>a-.05&&(p.put(y%1500,a-.06,w+jn(d)*.09,R+jn(d)*.09,fi(x.k)),y++,g(x))}c.put(S,x.x<n?1e3:x.x,w+x.j[0],R+x.j[1],fi(x.k))}c.done(),p.done(Math.min(y,1500))},read(_){let b=f(),v=u[t-1],M=v[0]+v[1];return[...u.slice(0,t).map((S,x)=>[[`Magnet ${x+1}: up / down`,`${x+1}. m\u0131knat\u0131s: yukar\u0131 / a\u015Fa\u011F\u0131`],S[0]+" / "+S[1]]),[["Up at the last magnet","Son m\u0131knat\u0131sta yukar\u0131"],M?be(v[0]/M*100,1)+"%":"\u2013"],[["Expected: cos\xB2(\u03B8/2)","Beklenen: cos\xB2(\u03B8/2)"],be((t>1?Mp(b[t-2],b[t-1]):.5)*100,1)+"%"]]}}}});mt("bloch",{title:["Qubit globe and gates","K\xFCbit k\xFCresi ve kap\u0131lar"],intro:["Every state of a qubit is one point on this globe. Every gate is a turn of it.","K\xFCbitin her durumu bu k\xFCrede bir noktad\u0131r. Her kap\u0131 k\xFCrenin bir d\xF6n\xFC\u015F\xFCd\xFCr."],note:["Real calculation: the arrow follows the exact turn of each gate. The globe is a map of states, not a direction in the room. Opposite points are states that a measurement can tell apart for sure.","Ger\xE7ek hesap: ok her kap\u0131n\u0131n tam d\xF6n\xFC\u015F\xFCn\xFC izler. K\xFCre durumlar\u0131n haritas\u0131d\u0131r, odadaki bir y\xF6n de\u011Fil. Kar\u015F\u0131t noktalar, \xF6l\xE7\xFCm\xFCn kesin ay\u0131rabildi\u011Fi durumlard\u0131r."],cam:[3.6,2.6,4.6],time:!0,params:[{k:"th",label:["\u03B8 from the top","\u03B8, tepeden a\xE7\u0131"],min:0,max:180,step:1,def:0,d:0,unit:"\xB0"},{k:"ph",label:["\u03C6 around","\u03C6, \xE7evredeki a\xE7\u0131"],min:0,max:360,step:1,def:0,d:0,unit:"\xB0"},...[["X","X"],["Y","Y"],["Z","Z"],["H","H"],["S","S"],["T","T"]].map(([s,e])=>({k:s,type:"button",label:["Gate "+e,e+" kap\u0131s\u0131"]})),{k:"M",type:"button",label:["Measure: 0 or 1?","\xD6l\xE7: 0 m\u0131 1 mi?"]},{k:"W",type:"button",label:["Back to |0\u27E9","|0\u27E9\u2019a d\xF6n"]}],predict:[{q:["H takes |0\u27E9 to the equator. What does a second H do?","H, |0\u27E9\u2019\u0131 ekvatora g\xF6t\xFCr\xFCr. \u0130kinci H ne yapar?"],o:[["goes on to |1\u27E9","|1\u27E9\u2019e ge\xE7er"],["stays on the equator","ekvatorda kal\u0131r"],["back to |0\u27E9","|0\u27E9\u2019a geri d\xF6ner"]],a:2,set:{th:90,ph:0},why:["H is a half turn about a slanted axis. Two half turns are one whole turn. Press H and see. A real coin would stay random.","H, e\u011Fik bir eksen \xE7evresinde yar\u0131m d\xF6n\xFC\u015Ft\xFCr. \u0130ki yar\u0131m d\xF6n\xFC\u015F bir tam d\xF6n\xFC\u015F eder. H\u2019ye bas ve g\xF6r. Ger\xE7ek para rastgele kal\u0131rd\u0131."]}],sym:[["|\\psi\\rangle","psi",["the state, the arrow","durum, ok"]],["|0\\rangle","n",["the north pole","kuzey kutbu"]],["|1\\rangle","s",["the south pole","g\xFCney kutbu"]]],make(s,e){s.ball(2,2833003,{op:.22,seg:48});for(let m of[-60,-30,0,30,60]){let _=et(m),b=s.ring(2*Math.cos(_),m?N.faint:N.glass,{w:m?.006:.012});b.rotation.x=Ft/2,b.position.y=2*Math.sin(_)}for(let m=0;m<4;m++)s.ring(2,N.faint,{w:.006}).rotation.y=m*Ft/4;s.axes([[[1,0,0],"x"],[[0,0,-1],"y"],[[0,1,0],""]],{len:2*1.18,both:!0}),s.text("|0\u27E9",[0,2+.4,0],{part:"n",c:N.ink,h:.4}),s.text("|1\u27E9",[0,-2-.4,0],{part:"s",c:N.ink,h:.4});let n=s.arrow(N.gold,.05,"psi"),i=s.line(null,N.prob,3),r=s.ball(.09,N.prob,{emi:.8}),a=s.line(null,N.dim,1.5,{dash:!0}),o=new mc(0,1,0),l=[],c=null,d=[],h=0,u=0,f=m=>({X:[1,0,0,Ft],Y:[0,0,-1,Ft],Z:[0,1,0,Ft],H:[Math.SQRT1_2,Math.SQRT1_2,0,Ft],S:[0,1,0,Ft/2],T:[0,1,0,Ft/4]})[m],p=()=>{let m=o.clone().multiplyScalar(2);n.to([0,0,0],m.toArray()),r.position.copy(m),a.set([m.toArray(),[m.x,0,m.z],[0,0,0]]),i.set(l.flat())},y=()=>{s.set,e.th=Math.round(Math.acos(St(o.y,-1,1))*180/Ft),e.ph=Math.round((Math.atan2(-o.z,o.x)*180/Ft+360)%360)},g=()=>{c&&(o.copy(c.v0).applyAxisAngle(c.a,c.g),c=null)};return{update(m,_){g(),o.set(Math.sin(et(m.th))*Math.cos(et(m.ph)),Math.cos(et(m.th)),-Math.sin(et(m.th))*Math.sin(et(m.ph))),l=[],d=[],p()},act(m,_){if(g(),m==="M"){u++;let x=Math.random()>(1+o.y)/2;h+=x,o.set(0,x?-1:1,0),l=[],d.push("M="+(x?1:0)),p();return}if(m==="W"){o.set(0,1,0),l=[],d=[],h=u=0,p();return}let[b,v,M,S]=f(m);d.push(m),d.length>9&&d.shift(),c={a:new mc(b,v,M),g:S,v0:o.clone(),u:0},l=[]},tick(m,_){if(c){c.u=Math.min(1,c.u+_*1.3);let b=c.u*c.u*(3-2*c.u);o.copy(c.v0).applyAxisAngle(c.a,c.g*b),l.push(o.clone().multiplyScalar(2*1.005).toArray()),l.length>300&&l.shift(),c.u>=1&&g()}p()},read(){let m=Math.sqrt((1+o.y)/2),_=Math.sqrt((1-o.y)/2),b=Math.atan2(-o.z,o.x)*180/Ft;return[["|\u03C8\u27E9",be(m)+" |0\u27E9 + "+be(_)+(_>.005&&Math.abs(b)>.5?` \u2220${be(b,0)}\xB0`:"")+" |1\u27E9"],[["Chance for 0","0 gelme olas\u0131l\u0131\u011F\u0131"],be(m*m*100,1)+"%"],[["Chance for 1","1 gelme olas\u0131l\u0131\u011F\u0131"],be(_*_*100,1)+"%"],[["Circuit so far","\u015Eimdiye kadarki devre"],d.join(" \u2192 ")||"\u2013"],...u?[[["Measured 1","1 \xF6l\xE7\xFClen"],h+" / "+u]]:[]]}}}});mt("bell",{title:["Bell\u2019s test with your own data","Kendi verinle Bell deneyi"],intro:["A pair of entangled spins flies apart. Choose the two angles, collect pairs, and compare with every plan the two could have agreed on.","Dolan\u0131k iki spin ayr\u0131 y\xF6nlere gider. \u0130ki a\xE7\u0131y\u0131 se\xE7, \xE7iftleri topla; sonucu ikisinin \xF6nceden anla\u015Fabilece\u011Fi b\xFCt\xFCn planlarla kar\u015F\u0131la\u015Ft\u0131r."],note:["Real calculation: the pairs are drawn with the chances of quantum mechanics for the singlet state. The computer needs both angles at once to do this. Nature does it at a distance, and that is the point.","Ger\xE7ek hesap: \xE7iftler, singlet durumu i\xE7in kuantum olas\u0131l\u0131klar\u0131yla \xE7ekilir. Bilgisayar bunun i\xE7in iki a\xE7\u0131y\u0131 birden bilmek zorunda. Do\u011Fa bunu uzaktan yapar; i\u015Fin \xF6z\xFC de bu."],cam:[0,3.2,8],params:[{k:"a",label:["Angle of the left detector","Sol dedekt\xF6r\xFCn a\xE7\u0131s\u0131"],min:0,max:180,step:5,def:0,d:0,unit:"\xB0"},{k:"b",label:["Angle of the right detector","Sa\u011F dedekt\xF6r\xFCn a\xE7\u0131s\u0131"],min:0,max:180,step:5,def:45,d:0,unit:"\xB0"},{k:"rate",label:["Pairs per second","Saniyede \xE7ift"],min:1,max:2e3,step:1,def:200,d:0},{k:"four",type:"button",label:["Run Bell\u2019s four settings","Bell\u2019in d\xF6rt ayar\u0131n\u0131 \xE7al\u0131\u015Ft\u0131r"]}],presets:[{name:["Same angle","Ayn\u0131 a\xE7\u0131"],set:{a:0,b:0}},{name:["45\xB0 apart","45\xB0 fark"],set:{a:0,b:45}},{name:["90\xB0 apart","90\xB0 fark"],set:{a:0,b:90}}],predict:[{q:["Both detectors stand at the same angle. How often do the two results agree?","\u0130ki dedekt\xF6r ayn\u0131 a\xE7\u0131da. Sonu\xE7lar ne s\u0131kl\u0131kla ayn\u0131 \xE7\u0131kar?"],o:[["always","her zaman"],["half of the time","yar\u0131 yar\u0131ya"],["never","hi\xE7bir zaman"]],a:2,set:{a:30,b:30},why:["Always opposite, whatever the common angle. Alone, each side is a fair coin.","Ortak a\xE7\u0131 ne olursa olsun hep z\u0131t. Tek ba\u015F\u0131na bak\u0131nca her taraf adil bir parad\u0131r."]},{q:["Any plan made in advance gives S \u2264 2. What do the pairs reach with the four best settings?","\xD6nceden yap\u0131lm\u0131\u015F her plan i\xE7in S \u2264 2\u2019dir. En iyi d\xF6rt ayarda \xE7iftler ka\xE7a ula\u015F\u0131r?"],o:[["2 exactly","tam 2"],["about 2.8","yakla\u015F\u0131k 2,8"],["4","4"]],a:1,why:["Press \u201CRun Bell\u2019s four settings\u201D. The limit is \u27E62\\sqrt2\u27E7. No plan in advance can do it.","\u201CBell\u2019in d\xF6rt ayar\u0131n\u0131 \xE7al\u0131\u015Ft\u0131r\u201Da bas. S\u0131n\u0131r \u27E62\\sqrt2\u27E7. \xD6nceden yap\u0131lm\u0131\u015F hi\xE7bir plan buna ula\u015Famaz."]}],sym:[["a","a",["the angle on the left","soldaki a\xE7\u0131"]],["b","b",["the angle on the right","sa\u011Fdaki a\xE7\u0131"]]],make(s,e){let t=[-1,1].map((_,b)=>{let v=new Le.Group;v.position.x=_*4,v.rotation.y=_*.8,s.add(v,b?"b":"a");let M=s.cyl(.85,.18,2765912,{to:v});M.rotation.z=Ft/2;let S=s.arrow(b?N.im:N.re,.05,null,{to:v}),x=[s.ball(.16,N.good,{to:v}),s.ball(.16,N.bad,{to:v})];return x[0].position.set(_*.2,1.25,.3),x[1].position.set(_*.2,1.25,-.3),{ar:S,l:x,s:_}}),n=s.ball(.28,N.gold,{emi:.6}),i=40,r=s.points(2*i,{size:.17}),a=Dn(Date.now()&65535);s.text("+1",[-4,1.7,.3],{c:N.good}),s.text("\u22121",[-4,1.7,-.4],{c:N.bad}),s.line([[-3.8,0,0],[3.8,0,0]],N.faint,1.5);let o=Array.from({length:i},(_,b)=>b/i),l=0,c=0,d=0,h=0,u=null,f=[0,0],p=[1,1],y=[],g=()=>d?c/d:0,m=(_,b,v)=>{let M=0;for(let S=0;S<v;S++){let[x,w]=Sp(et(_),et(b),a(),a());M+=x*w}return M/v};return{update(_,b){b!=="rate"&&(c=d=h=0,[_.a,_.b].forEach((v,M)=>{let S=-t[M].s*.16;t[M].ar.to([S,-Math.cos(et(v))*.75,-Math.sin(et(v))*.75],[S,Math.cos(et(v))*.75,Math.sin(et(v))*.75])}))},act(){let _=[[0,45],[0,135],[90,45],[90,135]].map(([b,v])=>[b,v,m(b,v,5e3)]);u=Math.abs(_[0][2]-_[1][2]+_[2][2]+_[3][2]),y=_.map(([b,v,M])=>[Math.abs(b-v),M])},tick(_,b,v){l+=b*v.rate;let M=Math.min(200,Math.floor(l));l-=M;for(let w=0;w<M;w++){let R=Sp(et(v.a),et(v.b),a(),a());c+=R[0]*R[1],d++,h+=R[0]===R[1],p=R}let S=St(v.rate/60,.15,1);for(let w=0;w<i;w++){o[w]=(o[w]+b*.55)%1;let R=w/i<S,E=o[w]*3.7;r.put(2*w,R?-E:99,0,0,fi(N.re)),r.put(2*w+1,R?E:99,0,0,fi(N.im))}r.done(),Math.floor(_*Math.min(v.rate,6))!==Math.floor((_-b)*Math.min(v.rate,6))&&t.forEach((w,R)=>w.l.forEach((E,I)=>{let D=p[R]>0==(I===0);E.material.emissive.set(D?I?N.bad:N.good:0),E.material.emissiveIntensity=1.5}))},read(_){return[[["Pairs","\xC7ift say\u0131s\u0131"],be(d,0)],[["Same result","Ayn\u0131 sonu\xE7"],d?be(h/d*100,1)+"%":"\u2013"],[["Correlation E, counted","Say\u0131lan korelasyon E"],g()],[["Quantum: \u2212cos(a \u2212 b)","Kuantum: \u2212cos(a \u2212 b)"],-Math.cos(et(_.a-_.b))],...u?[[["S from four settings","D\xF6rt ayardan S"],be(u)+" > 2"]]:[]]},get pt(){return[e,g(),d,y]}}},plot(s,e,t){let n=t?.pt;return{x:[0,180],y:[-1.05,1.05],xl:["angle between the detectors, \xB0","dedekt\xF6rler aras\u0131 a\xE7\u0131, \xB0"],yl:"E",s:[{f:i=>-Math.cos(et(i)),c:N.prob},{f:i=>-1+i/90,c:N.dim,dash:[5,4]},...n?.[3].length?[{p:n[3],dots:4,c:N.gold}]:[]],m:n&&n[2]?[{x:Math.abs(s.a-s.b),y:n[1],c:N.im}]:[],key:[[N.prob,["quantum","kuantum"]],[N.dim,["best plan","en iyi plan"]]]}}});mt("optics",{title:["Optical table: two ways at once","Optik masa: ayn\u0131 anda iki yol"],intro:["One photon, two half mirrors, two detectors. Change one way a little and the photon changes its mind at the end.","Tek foton, iki yar\u0131 ayna, iki dedekt\xF6r. Yollardan birini az\u0131c\u0131k de\u011Fi\u015Ftir, foton en sonda karar\u0131n\u0131 de\u011Fi\u015Ftirsin."],note:["Real calculation: the arrows of both ways are added, then each photon draws its lot. The two moving lights show the two parts of one wave, not two photons.","Ger\xE7ek hesap: iki yolun oklar\u0131 toplan\u0131r, sonra her foton kuras\u0131n\u0131 \xE7eker. Hareket eden iki \u0131\u015F\u0131k, tek bir dalgan\u0131n iki par\xE7as\u0131d\u0131r; iki foton de\u011Fil."],cam:[-.5,6.5,6],look:[0,0,0],params:[{k:"ph",label:["Phase of the glass in the lower way","Alt yoldaki cam\u0131n faz\u0131"],min:0,max:360,step:5,def:0,d:0,unit:"\xB0"},{k:"b2",type:"toggle",label:["Second half mirror in place","\u0130kinci yar\u0131 ayna yerinde"],def:1},{k:"bomb",type:"toggle",label:["A detector blocks the upper way","\xDCst yolu bir dedekt\xF6r kapat\u0131yor"],def:0},{k:"rate",label:["Photons per second","Saniyede foton"],min:1,max:200,step:1,def:30,d:0}],presets:[{name:["All to detector 1","Hepsi dedekt\xF6r 1\u2019e"],set:{ph:0,b2:1,bomb:0}},{name:["All to detector 2","Hepsi dedekt\xF6r 2\u2019ye"],set:{ph:180,b2:1,bomb:0}},{name:["See without touching","Dokunmadan g\xF6r"],set:{ph:0,b2:1,bomb:1,rate:60}}],predict:[{q:["The phase is 0 and both half mirrors stand. Where do the photons land?","Faz 0, iki yar\u0131 ayna da yerinde. Fotonlar nereye d\xFC\u015Fer?"],o:[["half in each detector","her dedekt\xF6re yar\u0131s\u0131"],["all in detector 1","hepsi dedekt\xF6r 1\u2019e"],["nowhere","hi\xE7bir yere"]],a:1,set:{ph:0,b2:1,bomb:0},why:["The arrows of the two ways agree at detector 1 and cancel at detector 2. A photon that took only one way could not know that.","\u0130ki yolun oklar\u0131 dedekt\xF6r 1\u2019de uyu\u015Fur, 2\u2019de birbirini siler. Tek yoldan ge\xE7en bir foton bunu bilemezdi."]},{q:["Now one way is blocked. Can detector 2 click?","\u015Eimdi yollardan biri kapal\u0131. Dedekt\xF6r 2 \xF6ter mi?"],o:[["no, it stays dark","hay\u0131r, karanl\u0131k kal\u0131r"],["yes, for a quarter of the photons","evet, fotonlar\u0131n d\xF6rtte birinde"]],a:1,set:{ph:0,b2:1,bomb:1,rate:60},why:["A click in detector 2 tells you that something stands in the way, although this photon never touched it. This is interaction-free measurement.","Dedekt\xF6r 2\u2019nin \xF6tmesi yolda bir \u015Fey oldu\u011Funu s\xF6yler; oysa bu foton ona hi\xE7 dokunmad\u0131. Buna etkile\u015Fimsiz \xF6l\xE7\xFCm denir."]}],sym:[["\\varphi","glass",["the delay in the glass","camdaki gecikme"]],["D_1","d1",["detector 1","dedekt\xF6r 1"]],["D_2","d2",["detector 2","dedekt\xF6r 2"]]],make(s,e){s.box(8,.15,6,1843768,{rough:.9}).position.y=-.6;let t=[-2.4,1.6],n=[2.4,1.6],i=[-2.4,-1.6],r=[2.4,-1.6],a=0,o=(E,I,D)=>{let L=s.box(1,.8,.06,I?N.glass:13621486,{op:I?.45:1,metal:I?0:.8,rough:.15});return L.position.set(E[0],0,E[1]),L.rotation.y=D,L};o(t,1,Ft/4),o(i,0,Ft/4),o(n,0,Ft/4);let l=o(r,1,Ft/4);s.box(.7,.35,.35,N.bad).position.set(-4,0,1.6);let c=(E,I)=>s.line([[E[0],0,E[1]],[I[0],0,I[1]]],N.gold,1.5,{op:.35});c([-3.6,1.6],t),c(t,n),c(n,r),c(t,i),c(i,r),c(r,[4,-1.6]),c(r,[2.4,-3]);let d=s.cyl(.35,.5,N.good,{},"d1"),h=s.cyl(.35,.5,N.violet,{},"d2");d.rotation.z=Ft/2,d.position.set(4.1,0,-1.6),h.rotation.x=Ft/2,h.position.set(2.4,0,-3.1),s.text("D1",[4.1,.7,-1.6],{c:N.good}),s.text("D2",[2.4,.7,-3.1],{c:N.violet}),s.box(.9,.6,.5,8377599,{op:.4},"glass").position.set(0,0,1.6);let f=s.ball(.3,N.bad,{emi:.4});f.position.set(0,0,-1.6);let p=[s.ball(.12,N.gold,{emi:1.5}),s.ball(.12,N.gold,{emi:1.5})],y=s.ball(.15,N.gold,{emi:2}),g=[[[-3.6,1.6],t,n,r],[[-3.6,1.6],t,i,r]],m=[1.2,4.8,3.2],_=(E,I)=>{for(let D=0;D<3;D++){let L=[1.2,D===1?E===g[0]?4.8:3.2:0,D===2?E===g[0]?3.2:4.8:0][D];if(I<=L){let B=E[D],G=E[D+1];return[di(B[0],G[0],I/L),di(B[1],G[1],I/L)]}I-=L}return r},b=[0,0,0],v=0,M=Dn(9),S=0,x=[0,0,0],w=E=>{let I=et(E.ph);return E.bomb?[.25,.25,.5]:E.b2?[Math.cos(I/2)**2,Math.sin(I/2)**2,0]:[.5,.5,0]},R=E=>{let[I,D]=w(E),L=M();return L<I?0:L<I+D?1:2};return{update(E,I){I!=="rate"&&(b=[0,0,0]),l.visible=!!E.b2,f.visible=!!E.bomb},tick(E,I,D){v+=I*D.rate;let L=Math.min(50,Math.floor(v));v-=L;for(let V=0;V<L;V++)S=R(D),b[S]++,x[S]=1;let B=E*.55%1,G=B*11;if(p.forEach((V,H)=>{let Y=G*9.2/9.2;if(Y>9.2){V.visible=!1;return}let q=_(g[H],Y);V.visible=!(D.bomb&&H===1&&Y>6.8),V.position.set(q[0],0,q[1])}),y.visible=G>9.2&&S<2,y.visible){let V=(G-9.2)/1.8;y.position.set(...S?[2.4,0,-1.6-1.4*V]:[2.4+1.6*V,0,-1.6])}x=x.map(V=>Math.max(0,V-I*3)),[d,h,f].forEach((V,H)=>{V.material.emissive.set([N.good,N.violet,N.bad][H]),V.material.emissiveIntensity=x[H]*1.5})},read(E){let I=b[0]+b[1]+b[2]||1,D=w(E);return[["D1",b[0]+`  (${be(b[0]/I*100,1)}%)`],["D2",b[1]+`  (${be(b[1]/I*100,1)}%)`],...E.bomb?[[["Caught on the way","Yolda yakalanan"],b[2]+`  (${be(b[2]/I*100,1)}%)`]]:[],[["Expected","Beklenen"],D.slice(0,E.bomb?3:2).map(L=>be(L*100,0)+"%").join(" / ")]]}}},plot(s){return{x:[0,360],y:[0,1.05],xl:["phase, \xB0","faz, \xB0"],yl:["chance at D1 and D2","D1 ve D2\u2019de olas\u0131l\u0131k"],s:s.bomb?[{f:()=>.25,c:N.good}]:s.b2?[{f:e=>Math.cos(et(e)/2)**2,c:N.good},{f:e=>Math.sin(et(e)/2)**2,c:N.violet}]:[{f:()=>.5,c:N.good}],m:[{x:s.ph}]}}});function k1(s){let e=s.length,t=s.map((n,i)=>s.map((r,a)=>+(i===a)));for(let n=0;n<60;n++){let i=0;for(let r=0;r<e;r++)for(let a=0;a<r;a++)i+=s[r][a]**2;if(i<1e-18)break;for(let r=0;r<e;r++)for(let a=r+1;a<e;a++){if(Math.abs(s[r][a])<1e-14)continue;let o=(s[a][a]-s[r][r])/(2*s[r][a]),l=Math.sign(o||1)/(Math.abs(o)+Math.sqrt(o*o+1)),c=1/Math.sqrt(l*l+1),d=l*c;for(let h=0;h<e;h++){let u=s[h][r],f=s[h][a];s[h][r]=c*u-d*f,s[h][a]=d*u+c*f}for(let h=0;h<e;h++){let u=s[r][h],f=s[a][h];s[r][h]=c*u-d*f,s[a][h]=d*u+c*f}for(let h=0;h<e;h++){let u=t[h][r],f=t[h][a];t[h][r]=c*u-d*f,t[h][a]=d*u+c*f}}}return s.map((n,i)=>({e:n[i],v:t.map(r=>r[i])})).sort((n,i)=>n.e-i.e)}var fy=(s,e,t)=>{let n=Math.exp(1-e),i=Array.from({length:s},()=>new Array(s).fill(0));for(let r=0;r+1<s;r++)i[r][r+1]=i[r+1][r]=-n*(1+(r%2?-t:t));return k1(i)};mt("bands",{title:["From atoms to bands","Atomdan banda"],intro:["Push atoms together. One level splits into many, until they form a band. Unequal bonds open a gap.","Atomlar\u0131 yakla\u015Ft\u0131r. Tek d\xFCzey \xE7o\u011Fal\u0131r, sonunda bant olur. E\u015Fit olmayan ba\u011Flar bir bo\u015Fluk a\xE7ar."],note:["Real calculation of a simple model: one level per atom, and an electron can hop only to its neighbours. Real crystals have more levels and three directions. The posts show \u03C8 of the chosen level at each atom.","Basit bir modelin ger\xE7ek hesab\u0131: atom ba\u015F\u0131na bir d\xFCzey, elektron yaln\u0131z kom\u015Fusuna s\u0131\xE7rar. Ger\xE7ek kristalde daha \xE7ok d\xFCzey ve \xFC\xE7 y\xF6n vard\u0131r. Direkler se\xE7ilen d\xFCzeyin her atomdaki \u03C8\u2019sini g\xF6sterir."],cam:[0,3.2,9.5],time:!0,params:[{k:"N",label:["Atoms","Atom say\u0131s\u0131"],min:1,max:36,step:1,def:12,d:0,rebuild:1},{k:"d",label:["Distance of neighbours","Kom\u015Fu uzakl\u0131\u011F\u0131"],min:.8,max:4,step:.05,def:1.2},{k:"g",label:["Unequal bonds","Ba\u011Flar\u0131n e\u015Fitsizli\u011Fi"],min:0,max:.6,step:.02,def:0},{k:"j",label:["Chosen level, from below","Se\xE7ilen d\xFCzey, alttan"],min:1,max:36,step:1,def:1,d:0}],presets:[{name:["Two atoms","\u0130ki atom"],set:{N:2,d:1.2,g:0,j:1}},{name:["A metal","Metal"],set:{N:30,d:1.1,g:0,j:15}},{name:["A semiconductor","Yar\u0131 iletken"],set:{N:30,d:1.1,g:.3,j:15}}],predict:[{q:["Twelve atoms move together. What becomes of their equal levels?","On iki atom yakla\u015F\u0131rsa ayn\u0131 olan d\xFCzeylerine ne olur?"],o:[["they stay equal","ayn\u0131 kal\u0131r"],["they split into twelve","on ikiye ayr\u0131l\u0131r"],["they join to one","tek d\xFCzeyde birle\u015Fir"]],a:1,set:{N:12,d:1,g:0,j:1},why:["As many levels as atoms, always. In a crystal there are so many that they look like a solid band.","Her zaman atom say\u0131s\u0131 kadar d\xFCzey. Kristalde o kadar \xE7okturlar ki dolu bir bant gibi g\xF6r\xFCn\xFCrler."]}],sym:[["E","lev",["the levels on the shelf","raftaki enerji d\xFCzeyleri"]],["\\psi","psi",["the wave of the chosen level","se\xE7ilen d\xFCzeyin dalgas\u0131"]]],make(s,e){let t=e.N,n=Array.from({length:t},()=>s.ball(.16,N.dim)),i=Array.from({length:t},()=>s.box(.16,1,.16,N.re,{},"psi")),r=s.line(null,N.gold,2,{},"psi");s.box(.05,4.2,1.4,1777976).position.set(-5.3,1,0);let a=Array.from({length:t},()=>s.box(1.5,.022,.7,N.dim,{},"lev"));s.text("E",[-4.4,3.3,0],{c:N.dim});let o=[];return{update(l){o=fy(t,l.d,l.g);let c=Math.min(8/t,.45*l.d+.05),d=Math.min(l.j,t)-1,h=u=>(u-(t-1)/2)*c*1+(u%2?-1:1)*l.g*c*.35+1;for(let u=0;u<t;u++)n[u].position.set(h(u),0,0),n[u].scale.setScalar(Math.min(1,c*2.2));a.forEach((u,f)=>{u.position.set(-4.4,1+o[f].e*.85,0);let p=f<Math.ceil(t/2),y=f===d;u.material.color.set(y?N.gold:p?N.re:N.dim),u.material.emissive.set(y?N.gold:p?N.re:0),u.material.emissiveIntensity=y?1.2:.35,u.scale.y=y?2:1}),this.x=h,this.j=d},tick(l,c,d){let h=this.j,u=Math.cos(l*2.2),f=[];for(let p=0;p<t;p++){let y=o[h].v[p]*Math.sqrt(t/2)*1.1*u,g=this.x(p);i[p].scale.y=Math.max(.01,Math.abs(y)),i[p].position.set(g,y/2,0),i[p].material.color.set(y>0?N.re:N.im),f.push(g,y,0)}t>1&&r.set(f)},read(l){let c=o.map(h=>h.e),d=Math.ceil(t/2);return[[["Energy of the chosen level","Se\xE7ilen d\xFCzeyin enerjisi"],o[this.j].e],[["Width of the band","Band\u0131n geni\u015Fli\u011Fi"],c.at(-1)-c[0]],[["Gap above the filled half","Dolu yar\u0131n\u0131n \xFCst\xFCndeki bo\u015Fluk"],d<t?c[d]-c[d-1]:0]]},get E(){return o.map(l=>l.e)}}},plot(s){let e=Math.min(s.N,24),t=[];for(let n=0;n<e;n++)t.push({c:n<e/2?N.re:N.dim,w:1,p:[]});for(let n=.8;n<=4.01;n+=.16)s.g?fy(e,n,s.g).forEach((i,r)=>t[r].p.push([n,i.e])):ry(e,Math.exp(1-n)).forEach((i,r)=>t[r].p.push([n,i]));return{x:[.8,4],y:[-3,3],xl:["distance of the atoms","atomlar\u0131n uzakl\u0131\u011F\u0131"],yl:"E",s:t,m:[{x:s.d}]}}});mt("hole",{title:["A black hole bends light","Kara delik \u0131\u015F\u0131\u011F\u0131 b\xFCker"],intro:["Every point of this picture is a light ray followed backwards through bent space. The far side of the disk appears above and below.","Bu resmin her noktas\u0131, b\xFCk\xFCk uzayda geriye do\u011Fru izlenen bir \u0131\u015F\u0131nd\u0131r. Diskin arka y\xFCz\xFC \xFCstte ve altta g\xF6r\xFCn\xFCr."],note:["Real calculation: light paths around a black hole that does not spin (Schwarzschild). The colours of the disk and the stars are invented, and the brightness by speed is simplified.","Ger\xE7ek hesap: d\xF6nmeyen bir kara deli\u011Fin (Schwarzschild) \xE7evresindeki \u0131\u015F\u0131k yollar\u0131. Diskin renkleri ve y\u0131ld\u0131zlar uydurmad\u0131r; h\u0131za ba\u011Fl\u0131 parlakl\u0131k basitle\u015Ftirilmi\u015Ftir."],cam:[0,2.2,13],unit:s=>[1/s.rs,["Schwarzschild radii","Schwarzschild yar\u0131\xE7ap\u0131"]],params:[{k:"rs",label:["Mass (size of the horizon)","K\xFCtle (ufkun boyu)"],min:.05,max:1.6,step:.05,def:1},{k:"disk",type:"toggle",label:["Disk of hot gas","S\u0131cak gaz diski"],def:1},{k:"bend",type:"toggle",label:["Space is bent","Uzay b\xFCk\xFCk"],def:1},{k:"b",label:["A ray that passes at distance","\u015Eu uzakl\u0131ktan ge\xE7en \u0131\u015F\u0131n"],min:1.5,max:12,step:.1,def:3,unit:["radii","yar\u0131\xE7ap"]}],presets:[{name:["From the side","Yandan"],set:{rs:1,disk:1,bend:1}},{name:["Without bending","B\xFCk\xFClme olmasa"],set:{bend:0}},{name:["Only stars","Yaln\u0131z y\u0131ld\u0131zlar"],set:{disk:0,rs:1.2,bend:1}}],predict:[{q:["Look at the disk nearly from the side. Can you see its far side behind the hole?","Diske neredeyse yandan bak. Deli\u011Fin arkas\u0131ndaki k\u0131sm\u0131 g\xF6rebilir misin?"],o:[["no, the hole covers it","hay\u0131r, delik kapat\u0131r"],["yes, bent over the top","evet, \xFCstten k\u0131vr\u0131lm\u0131\u015F olarak"]],a:1,set:{rs:1,disk:1,bend:1},why:["Light from behind is bent around the hole into your eye. Switch the bending off to compare.","Arkadan gelen \u0131\u015F\u0131k deli\u011Fin \xE7evresinden b\xFCk\xFCl\xFCp g\xF6z\xFCne gelir. Kar\u015F\u0131la\u015Ft\u0131rmak i\xE7in b\xFCk\xFClmeyi kapat."]}],make(s,e){let t=new Le.ShaderMaterial({side:Le.BackSide,depthWrite:!1,uniforms:{rs:{value:1},disk:{value:1},bend:{value:1},time:{value:0},eye:{value:new mc}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;varying vec3 p;uniform float rs,disk,bend,time;uniform vec3 eye;
float h(vec3 q){return fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5453);}
vec3 sky(vec3 d){vec3 c=vec3(.012,.016,.035);for(int k=0;k<2;k++){float s=k==0?38.:75.;vec3 q=d*s,i=floor(q),f=fract(q)-.5;float r=h(i+float(k)*9.);if(r>.965){float b=smoothstep(.32,.0,length(f));c+=b*mix(vec3(1.,.8,.6),vec3(.7,.82,1.),h(i+3.))*(k==0?1.1:.6);}}float g=exp(-pow(d.y*.8+d.x*.45,2.)*14.);c+=g*vec3(.05,.045,.08);return c;}
vec3 hot(vec3 q,vec3 v){float r=length(q.xz),u=clamp((r/rs-2.6)/6.4,0.,1.);float a=atan(q.z,q.x),w=1.6/pow(r/rs,1.5);float n=.62+.38*sin(r*7./rs+3.*sin(a*2.-time*w*2.))*sin(a*5.-time*w*5.);vec3 c=mix(vec3(1.,.93,.8),vec3(1.,.36,.08),pow(u,.55))*(1.35-1.05*u)*n;vec3 t=normalize(vec3(-q.z,0.,q.x));float be=.55/sqrt(max(r/rs,1.));float dp=1./(1.+be*dot(t,normalize(v)));return c*pow(dp,3.);}
void main(){vec3 x=eye,v=normalize(p-eye);vec3 L=cross(x,v);float h2=dot(L,L);vec3 col=vec3(0.);float al=1.;bool in_=false;for(int i=0;i<${s.phone?130:200};i++){float r=length(x);if(r<rs){in_=true;break;}if(r>30.&&dot(x,v)>0.)break;float dt=clamp(.09*r,.035,1.2);if(r<4.*rs)dt=.06*r;vec3 a=bend>.5?-1.5*rs*h2*x/pow(r,5.):vec3(0.);vec3 vn=v+a*dt*.5;vec3 xn=x+vn*dt;float r2=length(xn);vec3 a2=bend>.5?-1.5*rs*h2*xn/pow(r2,5.):vec3(0.);if(disk>.5&&x.y*xn.y<0.){vec3 q=mix(x,xn,x.y/(x.y-xn.y));float d=length(q.xz)/rs;if(d>2.6&&d<9.){float e=smoothstep(2.6,3.,d)*(1.-smoothstep(7.,9.,d))*.88;col+=al*e*hot(q,vn);al*=1.-e;}}v=vn+a2*dt*.5;x=xn;}if(!in_)col+=al*sky(normalize(v));gl_FragColor=vec4(pow(col,vec3(.85)),1.);}`}),n=s.add(new Le.Mesh(new Le.SphereGeometry(60,24,16),t));return n.userData.skip=!0,n.frustumCulled=!1,{update(i){t.uniforms.rs.value=i.rs,t.uniforms.disk.value=i.disk,t.uniforms.bend.value=i.bend},tick(i){t.uniforms.time.value=i,t.uniforms.eye.value.copy(s.camera.position)},read(i){let r=bp(i.b),a=s.camera.position.length()/i.rs;return[[["Mass, if one unit is 3 km","K\xFCtle, bir birim 3 km ise"],be(i.rs*3/2.953)+dt([" suns"," G\xFCne\u015F"])],[["Clock at your place runs at","Bulundu\u011Fun yerde saatin h\u0131z\u0131"],a>1?be(Math.sqrt(1-1/a)*100,1)+"%":"0%"],[["The chosen ray is bent by","Se\xE7ilen \u0131\u015F\u0131n\u0131n b\xFCk\xFClmesi"],isFinite(r)?be(r*180/Ft,1)+"\xB0":["swallowed","yutulur"]],[["Edge of no return for light","I\u015F\u0131\u011F\u0131n d\xF6n\xFC\u015F\xFC olmayan s\u0131n\u0131r\u0131"],be(2.598,2)+dt([" radii"," yar\u0131\xE7ap"])]]}}},plot(s){return{x:[2.6,12],y:[0,200],xl:["distance at which light passes, radii","\u0131\u015F\u0131\u011F\u0131n ge\xE7ti\u011Fi uzakl\u0131k, yar\u0131\xE7ap"],yl:["bending, \xB0","b\xFCk\xFClme, \xB0"],s:[{c:N.gold,p:py}],m:[{x:s.b}]}}});var py=[];for(let s=2.61;s<12;s*=1.03)py.push([s,Math.min(400,bp(s)*180/Ft)]);var cd=Le.Vector3,Rp=s=>new Le.Color(s),Xt=Math.PI,L1=[["x\xB2/4 \u2212 y\xB2/4",(s,e)=>(s*s-e*e)/4,(s,e)=>[s/2,-e/2]],["bump",(s,e)=>1.6*Math.exp(-(s*s+e*e)/2.5),(s,e)=>{let t=1.6*Math.exp(-(s*s+e*e)/2.5);return[-2*s/2.5*t,-2*e/2.5*t]}],["sin x \xB7 cos y",(s,e)=>Math.sin(s)*Math.cos(e),(s,e)=>[Math.cos(s)*Math.cos(e),-Math.sin(s)*Math.sin(e)]],["bowl",(s,e)=>(s*s+e*e)/6-.8,(s,e)=>[s/3,e/3]]];mt("slope",{title:["Slopes on a landscape","Bir arazide e\u011Fimler"],time:!1,intro:["A function of two places is a landscape. Stand on it: one slope along x, one along y, and one arrow that points straight uphill.","\u0130ki yer de\u011Fi\u015Fkenli fonksiyon bir arazidir. \xDCst\xFCnde dur: x boyunca bir e\u011Fim, y boyunca bir e\u011Fim ve dosdo\u011Fru yoku\u015F yukar\u0131 bakan bir ok."],note:["Real calculation. The lines are the true tangents. The arrow lies flat, like an arrow on a map: it is the gradient.","Ger\xE7ek hesap. \xC7izgiler ger\xE7ek te\u011Fetlerdir. Yatay duran ok, haritadaki bir ok gibi, gradyand\u0131r."],cam:[4.5,4,5.5],unit:()=>[1,["units","birim"]],params:[{k:"f",type:"select",label:["Landscape","Arazi"],def:1,rebuild:1,of:[[0,["saddle","eyer"]],[1,["hill","tepe"]],[2,["egg box","yumurta kutusu"]],[3,["bowl","k\xE2se"]]]},{k:"x",label:["x","x"],min:-2.8,max:2.8,step:.05,def:1},{k:"y",label:["y","y"],min:-2.8,max:2.8,step:.05,def:.8}],predict:[{q:["At the top of the hill, how long is the gradient arrow?","Tepenin zirvesinde gradyan oku ne kadar uzun?"],o:[["zero","s\u0131f\u0131r"],["as long as possible","en uzun h\xE2linde"],["it points straight up","d\xFCmd\xFCz yukar\u0131 bakar"]],a:0,set:{f:1,x:0,y:0},why:["At the top every direction is flat. Zero gradient marks tops, bottoms and saddles.","Zirvede her y\xF6n d\xFCzd\xFCr. S\u0131f\u0131r gradyan zirveyi, dibi ve eyeri g\xF6sterir."]}],sym:[["\\partial f/\\partial x","dx",["slope if only x changes","yaln\u0131z x de\u011Fi\u015Firken e\u011Fim"]],["\\partial f/\\partial y","dy",["slope if only y changes","yaln\u0131z y de\u011Fi\u015Firken e\u011Fim"]],["\\nabla f","grad",["the arrow uphill","yoku\u015F yukar\u0131 ok"]]],make(s,e){let[,t,n]=L1[e.f],i=70,r=s.sheet(i,i,6,6,{rough:.6});for(let h=0;h<i;h++)for(let u=0;u<i;u++){let f=t(r.X(u),-r.Z(h));r.put(u,h,f,new Le.Color().setHSL(.62-.12*f,.55,.42+.08*f))}r.done();for(let h=-5;h<=5;h++){let u=h*.55,f=[],p=[];for(let y=0;y<=60;y++){let g=-3+y*.1;f.push([g,t(g,u)+.008,-u]),p.push([u,t(u,g)+.008,-g])}s.line(f,16777215,1,{op:.16}),s.line(p,16777215,1,{op:.16})}s.axes([[[1,0,0],"x"],[[0,0,-1],"y"]],{len:3.3,both:!0});let a=s.ball(.09,N.gold,{emi:.8}),o=s.line(null,N.re,4,{},"dx"),l=s.line(null,N.im,4,{},"dy"),c=s.arrow(N.prob,.045,"grad"),d=s.line(null,N.dim,1.5,{dash:!0});return{update(h){let u=t(h.x,h.y),[f,p]=n(h.x,h.y),y=.9;a.position.set(h.x,u,-h.y),o.set([[h.x-y,u-f*y,-h.y],[h.x+y,u+f*y,-h.y]]),l.set([[h.x,u-p*y,-h.y+y],[h.x,u+p*y,-h.y-y]]),c.to([h.x,u+.07,-h.y],[h.x+f*1.2,u+.07,-h.y-p*1.2]),d.set([[h.x,u,-h.y],[h.x,-1.8,-h.y]])},read(h){let[u,f]=n(h.x,h.y);return[[["Height f","Y\xFCkseklik f"],t(h.x,h.y)],["\u2202f/\u2202x",u],["\u2202f/\u2202y",f],[["Steepest slope |\u2207f|","En dik e\u011Fim |\u2207f|"],Math.hypot(u,f)]]},tap(h){let u=h.intersectObject(r)[0];u&&(s.set("x",St(u.point.x,-2.8,2.8)),s.set("y",St(-u.point.z,-2.8,2.8)))}}}});var Ep={sq:s=>s%2?4/(Xt*s):0,sa:s=>2/(Xt*s)*(s%2?1:-1),tr:s=>s%2?8/(Xt*Xt*s*s)*((s-1)/2%2?-1:1):0},D1={sq:s=>Math.sign(Math.sin(s)),sa:s=>(((s+Xt)%Gt+Gt)%Gt-Xt)/Xt,tr:s=>2/Xt*Math.asin(Math.sin(s))};mt("fourier",{title:["Any shape from waves","Dalgalardan her \u015Fekil"],intro:["One wave behind the other: the front line is their sum. The heights on the left are the recipe.","Dalgalar arka arkaya dizili: en \xF6ndeki \xE7izgi toplamlar\u0131. Soldaki y\xFCkseklikler tariftir."],note:["Real calculation of the first terms of the Fourier series.","Fourier serisinin ilk terimlerinin ger\xE7ek hesab\u0131."],cam:[-5.5,3.5,6.5],params:[{k:"s",type:"select",label:["Shape","\u015Eekil"],def:"sq",of:[["sq",["square","kare"]],["sa",["saw","testere"]],["tr",["triangle","\xFC\xE7gen"]]]},{k:"n",label:["Number of waves","Dalga say\u0131s\u0131"],min:1,max:15,step:1,def:5,d:0}],predict:[{q:["Which shape needs the most waves to look right?","Do\u011Fru g\xF6r\xFCnmek i\xE7in en \xE7ok dalga isteyen \u015Fekil hangisi?"],o:[["the triangle","\xFC\xE7gen"],["the square","kare"]],a:1,set:{s:"sq",n:3},why:["A jump needs very fast waves. The triangle has only corners, so its recipe fades quickly. Sharp in place means wide in waves.","S\u0131\xE7rama \xE7ok h\u0131zl\u0131 dalgalar ister. \xDC\xE7gende yaln\u0131z k\xF6\u015Fe var, tarifi \xE7abuk s\xF6ner. Yerde keskin olan, dalgada geni\u015Ftir."]}],sym:[["f(x)","sum",["the sum in front","\xF6ndeki toplam"]],["b_n","rec",["the recipe: how much of each wave","tarif: her dalgadan ne kadar"]]],make(s,e){let n=Array.from({length:15},()=>s.line(null,N.re,2.2)),i=Array.from({length:15},()=>s.box(.16,1,.12,N.im,{},"rec")),r=s.line(null,N.gold,4.5,{},"sum"),a=s.line(null,16777215,1.2,{op:.35});return s.axes([[[1,0,0],"x"]],{len:4.6}),{tick(o,l,c){let d=o*.5,h=Ep[c.s],u=9,f=m=>-4.5+u*m/220,p=m=>1.4-m*.42;for(let m=1;m<=15;m++){let _=m<=c.n&&Math.abs(h(m))>1e-9;if(n[m-1].visible=_,i[m-1].visible=_,!_)continue;let b=[];for(let v=0;v<=220;v++)b.push(f(v),h(m)*Math.sin(m*(f(v)*1.1-d)),p(m));n[m-1].set(b),i[m-1].scale.y=Math.max(.01,Math.abs(h(m))),i[m-1].position.set(-5,h(m)/2,p(m))}let y=[],g=[];for(let m=0;m<=220;m++){let _=f(m)*1.1-d,b=0;for(let v=1;v<=c.n;v++)b+=h(v)*Math.sin(v*_);y.push(f(m),b,2.2),g.push(f(m),D1[c.s](_),2.2)}r.set(y),a.set(g)},read(o){let l=Ep[o.s],c=0,d=0;for(let u=1;u<=o.n;u++)c+=l(u)**2/2,Math.abs(l(u))>1e-9&&d++;let h={sq:1,sa:1/3,tr:1/3}[o.s];return[[["Waves used","Kullan\u0131lan dalga"],d],[["Share of the full strength","Toplam g\xFCc\xFCn pay\u0131"],be(c/h*100,1)+"%"]]}}},plot(s){let e=Ep[s.s];return{x:[0,16],y:[0,1.35],xl:["number n of the wave","dalgan\u0131n numaras\u0131 n"],yl:"|b\u2099|",s:[{bar:.6,c:N.im,p:Array.from({length:s.n},(t,n)=>[n+1,Math.abs(e(n+1))])}]}}});var Ap=[[1.5,.5,0,.5,1.5,0,0,0,1],[0,-1,0,1,0,0,0,0,1],[1,.8,0,0,1,0,0,0,1],[1,0,0,0,1,0,0,0,0],[2,0,0,0,.5,0,0,0,1]];mt("matrix",{title:["A matrix moves space","Matris uzay\u0131 hareket ettirir"],intro:["See what a matrix does to a cube, a ball of arrows and your own arrow. Look for arrows that keep their direction.","Bir matrisin k\xFCpe, oklara ve kendi okuna ne yapt\u0131\u011F\u0131n\u0131 g\xF6r. Y\xF6n\xFCn\xFC koruyan oklar\u0131 ara."],note:["Real calculation. The slider runs from \u201Cnothing\u201D to the full matrix.","Ger\xE7ek hesap. Kayd\u0131r\u0131c\u0131 \u201Chi\xE7bir \u015Fey\u201Dden tam matrise gider."],cam:[4,3.4,5],loop:4,unit:()=>[1,["units","birim"]],params:[{k:"m",type:"select",label:["Matrix","Matris"],def:0,of:[[0,["stretch along a slant","e\u011Fik eksende germe"]],[1,["turn by 90\xB0","90\xB0 d\xF6nd\xFCrme"]],[2,["shear","kayd\u0131rma"]],[3,["shadow on the floor","zemine g\xF6lge"]],[4,["stretch x, squeeze y","x\u2019i ger, y\u2019yi s\u0131k"]]]},{k:"a",label:["Direction of your arrow","Okunun y\xF6n\xFC"],min:0,max:360,step:5,def:20,d:0,unit:"\xB0"}],predict:[{q:["A quarter turn about the upright axis: is there an arrow that keeps its direction?","Dik eksen \xE7evresinde \xE7eyrek d\xF6n\xFC\u015F: y\xF6n\xFCn\xFC koruyan ok var m\u0131?"],o:[["no","yok"],["yes, the axis itself","var, eksenin kendisi"],["yes, all of them","var, hepsi"]],a:1,set:{m:1},why:["The axis is an eigenvector with eigenvalue 1. In a flat plane there would be no real one.","Eksen, \xF6zde\u011Feri 1 olan \xF6zvekt\xF6rd\xFCr. D\xFCz bir d\xFCzlemde ger\xE7ek bir \xF6zvekt\xF6r olmazd\u0131."]}],sym:[["\\vec v","v",["your arrow before","okun \xF6nceki h\xE2li"]],["A\\vec v","Av",["your arrow after","okun sonraki h\xE2li"]]],make(s,e){s.axes([[[1,0,0],"x"],[[0,0,-1],"y"],[[0,1,0],"z"]],{len:2.6});let t=new Le.Matrix4,n=new Le.Group;s.add(n),n.matrixAutoUpdate=!1;let i=s.box(2,2,2,N.glass,{op:.16,to:n}),r=new Le.LineSegments(new Le.EdgesGeometry(new Le.BoxGeometry(2,2,2)),new Le.LineBasicMaterial({color:N.glass}));n.add(r);let a=s.points(900,{size:.06}),o=Dn(3),l=[];for(let p=0;p<900;p++){let y=2*o()-1,g=Gt*o(),m=Math.sqrt(1-y*y);l.push([m*Math.cos(g),m*Math.sin(g),y])}let c=s.arrow(N.dim,.03,"v"),d=s.arrow(N.gold,.045,"Av"),h=p=>[p[0],p[2],-p[1]],u=(p,y)=>[0,1,2].map(g=>p[3*g]*y[0]+p[3*g+1]*y[1]+p[3*g+2]*y[2]),f=[];return{hold:1,tick(p,y,g){let m=Math.min(1,p/3),_=m*m*(3-2*m),b=Ap[g.m],v;if(g.m===1){let E=_*Xt/2;v=[Math.cos(E),-Math.sin(E),0,Math.sin(E),Math.cos(E),0,0,0,1]}else v=b.map((E,I)=>di(+(I%4===0),E,_));let M=h(u(v,[1,0,0])),S=h(u(v,[0,1,0])),x=h(u(v,[0,0,1]));t.set(M[0],x[0],-S[0],0,M[1],x[1],-S[1],0,M[2],x[2],-S[2],0,0,0,0,1),n.matrix.copy(t),l.forEach((E,I)=>{let D=h(u(v,E).map(V=>V*1)),L=u(v,E),B=Math.hypot(...L)||1,G=(E[0]*L[0]+E[1]*L[1]+E[2]*L[2])/B;a.put(I,...D,Math.abs(G)>.9985?N.gold:N.re)}),a.done();let w=et(g.a),R=[1.6*Math.cos(w),1.6*Math.sin(w),0];c.to([0,0,0],h(R)),f=u(v,R),d.to([0,0,0],h(f)),this.m=v},read(p){let y=et(p.a),g=[Math.cos(y),Math.sin(y),0],m=u(Ap[p.m],g),_=Math.hypot(...m),b=(g[0]*m[0]+g[1]*m[1])/(_||1),v=Ap[p.m],M=v[0]*(v[4]*v[8]-v[5]*v[7])-v[1]*(v[3]*v[8]-v[5]*v[6])+v[2]*(v[3]*v[7]-v[4]*v[6]);return[[["Your arrow is turned by","Okunun d\xF6nmesi"],_<1e-6?"\u2013":be(Math.acos(St(b,-1,1))*180/Xt,1)+"\xB0"],[["and stretched by","ve gerilmesi"],_],[["Is it an eigenvector?","\xD6zvekt\xF6r m\xFC?"],Math.abs(b)>.99999?["yes, eigenvalue "+be(_*Math.sign(b)),"evet, \xF6zde\u011Fer "+be(_*Math.sign(b))]:["no","hay\u0131r"]],[["Volume times (determinant)","Hacim kat\u0131 (determinant)"],M]]}}}});mt("sphere",{title:["Places on a ball","K\xFCre \xFCzerinde yerler"],time:!1,intro:["Three numbers name every place: the distance r, the angle \u03B8 down from the pole, the angle \u03C6 around.","\xDC\xE7 say\u0131 her yeri adland\u0131r\u0131r: uzakl\u0131k r, kutuptan a\u015Fa\u011F\u0131 a\xE7\u0131 \u03B8, \xE7evredeki a\xE7\u0131 \u03C6."],note:["Real calculation. The gold block is one small step in r, \u03B8 and \u03C6: it shrinks near the poles.","Ger\xE7ek hesap. Alt\u0131n renkli blok r, \u03B8 ve \u03C6\u2019deki k\xFC\xE7\xFCk bir ad\u0131md\u0131r: kutuplara yakla\u015Ft\u0131k\xE7a k\xFC\xE7\xFCl\xFCr."],cam:[4.4,3,5],unit:()=>[1,["units","birim"]],params:[{k:"r",label:["r","r"],min:.5,max:2.5,step:.05,def:2},{k:"th",label:["\u03B8","\u03B8"],min:0,max:180,step:1,def:55,d:0,unit:"\xB0"},{k:"ph",label:["\u03C6","\u03C6"],min:0,max:360,step:1,def:40,d:0,unit:"\xB0"}],predict:[{q:["Same step in \u03B8 and \u03C6, but near the pole. What happens to the volume of the block?","Ayn\u0131 \u03B8 ve \u03C6 ad\u0131m\u0131, ama kutba yak\u0131n. Blo\u011Fun hacmi ne olur?"],o:[["it stays","ayn\u0131 kal\u0131r"],["it shrinks","k\xFC\xE7\xFCl\xFCr"],["it grows","b\xFCy\xFCr"]],a:1,set:{th:12},why:["The circle around the axis is only \u27E6r\\sin\\theta\u27E7 wide. That is why \u27E6\\sin\\theta\u27E7 stands in every integral over a ball.","Eksen \xE7evresindeki \xE7emberin yar\u0131\xE7ap\u0131 yaln\u0131zca \u27E6r\\sin\\theta\u27E7\u2019d\u0131r. K\xFCre \xFCzerindeki her integralde \u27E6\\sin\\theta\u27E7 bu y\xFCzden vard\u0131r."]}],sym:[["r","r",["distance from the middle","merkezden uzakl\u0131k"]],["\\theta","th",["angle down from the pole","kutuptan a\u015Fa\u011F\u0131 a\xE7\u0131"]],["\\varphi","ph",["angle around","\xE7evredeki a\xE7\u0131"]],["dV","dv",["the small block","k\xFC\xE7\xFCk blok"]]],make(s,e){s.axes([[[1,0,0],"x"],[[0,0,-1],"y"],[[0,1,0],"z"]],{len:3});let t=s.ball(1,2833003,{op:.16,seg:40}),n=s.arrow(N.gold,.03,"r"),i=s.line(null,N.re,4,{},"th"),r=s.line(null,N.im,4,{},"ph"),a=s.line(null,N.dim,1.5,{dash:!0}),o=s.shape(new Le.BufferGeometry,N.gold,{op:.75,flat:!0},"dv"),l=(c,d,h)=>[c*Math.sin(d)*Math.cos(h),c*Math.cos(d),-c*Math.sin(d)*Math.sin(h)];return{update(c){let d=et(c.th),h=et(c.ph),u=c.r;t.scale.setScalar(u),n.to([0,0,0],l(u,d,h));let f=[],p=[];for(let v=0;v<=40;v++)f.push(l(u*.5,d*v/40,h)),p.push(l(u*.5,Xt/2,h*v/40));i.set(f),r.set(p);let y=l(u,d,h);a.set([y,[y[0],0,y[2]],[0,0,0]]);let g=[],m=.16,_=.12*u;for(let v of[0,1])for(let M of[0,1])for(let S of[0,1])g.push(...l(u+v*_,St(d+(M-.5)*m*2,0,Xt),h+(S-.5)*m*2));o.geometry.dispose();let b=new Le.BufferGeometry;b.setAttribute("position",new Le.Float32BufferAttribute(g,3)),b.setIndex([0,1,3,0,3,2,4,6,7,4,7,5,0,4,5,0,5,1,2,3,7,2,7,6,0,2,6,0,6,4,1,5,7,1,7,3]),b.computeVertexNormals(),o.geometry=b},read(c){let d=l(c.r,et(c.th),et(c.ph));return[["x, y, z",[d[0],-d[2],d[1]].map(h=>be(h)).join(", ")],[["Radius of the circle around, r sin \u03B8","\xC7evredeki \xE7emberin yar\u0131\xE7ap\u0131, r sin \u03B8"],c.r*Math.sin(et(c.th))],[["Volume of a step: r\xB2 sin \u03B8","Ad\u0131m\u0131n hacmi: r\xB2 sin \u03B8"],c.r**2*Math.sin(et(c.th))]]}}}});mt("emwave",{title:["Light as a wave","Dalga olarak \u0131\u015F\u0131k"],intro:["The electric field swings up and down, the magnetic field sideways, and both run forward together. Add a delay and the arrow starts to turn.","Elektrik alan\u0131 yukar\u0131 a\u015Fa\u011F\u0131, manyetik alan yana sal\u0131n\u0131r; ikisi birlikte ileri ko\u015Far. Gecikme eklersen ok d\xF6nmeye ba\u015Flar."],note:["Real calculation of a plane wave. The arrows show the strength of the fields at each place, nothing sticks out of the ray.","D\xFCzlem dalgan\u0131n ger\xE7ek hesab\u0131. Oklar her noktadaki alan g\xFCc\xFCn\xFC g\xF6sterir; \u0131\u015F\u0131ndan d\u0131\u015Far\u0131 uzanan bir \u015Fey yoktur."],cam:[-4.5,3,6],params:[{k:"l",label:["Wavelength","Dalga boyu"],min:1,max:6,step:.1,def:3.2},{k:"d",label:["Delay between the two directions","\u0130ki y\xF6n aras\u0131ndaki gecikme"],min:0,max:180,step:5,def:0,d:0,unit:"\xB0"},{k:"a",label:["Tilt of the light","I\u015F\u0131\u011F\u0131n e\u011Fimi"],min:0,max:90,step:5,def:90,d:0,unit:"\xB0"},{k:"f",label:["Polariser at","S\xFCzgecin a\xE7\u0131s\u0131"],min:0,max:180,step:5,def:90,d:0,unit:"\xB0"},{k:"on",type:"toggle",label:["Put a polariser in the way","Yola s\xFCzge\xE7 koy"],def:0}],presets:[{name:["Upright light","Dik \u0131\u015F\u0131k"],set:{a:90,d:0,on:0}},{name:["Circular light","Dairesel \u0131\u015F\u0131k"],set:{a:45,d:90,on:0}},{name:["Crossed filter","\xC7apraz s\xFCzge\xE7"],set:{a:90,d:0,on:1,f:0}},{name:["45\xB0 filter","45\xB0 s\xFCzge\xE7"],set:{a:90,d:0,on:1,f:45}}],predict:[{q:["Upright light meets a filter at 45\xB0. How much energy passes?","Dik \u0131\u015F\u0131k 45\xB0\u2019lik s\xFCzgece gelir. Enerjinin ne kadar\u0131 ge\xE7er?"],o:[["none","hi\xE7biri"],["half","yar\u0131s\u0131"],["all","hepsi"]],a:1,set:{a:90,d:0,on:1,f:45},why:["The arrow is shortened by \u27E6\\cos45^\\circ\u27E7, the energy goes with its square: \u27E6\\tfrac12\u27E7. For a single photon the same number is a chance.","Ok \u27E6\\cos45^\\circ\u27E7 ile k\u0131sal\u0131r, enerji karesiyle gider: \u27E6\\tfrac12\u27E7. Tek foton i\xE7in ayn\u0131 say\u0131 bir olas\u0131l\u0131kt\u0131r."]}],sym:[["\\vec E","E",["the electric field","elektrik alan\u0131"]],["\\vec B","B",["the magnetic field","manyetik alan"]]],make(s,e){s.axes([[[1,0,0],""]],{len:6,both:!0});let t=60,n=Array.from({length:t},()=>s.line(null,N.re,2,{op:.8},"E")),i=Array.from({length:t/2},()=>s.line(null,N.im,1.6,{op:.5},"B")),r=s.line(null,N.re,3.5,{},"E"),a=s.line(null,N.im,2.5,{op:.8},"B"),o=s.ring(1.7,N.glass,{w:.05}),l=new Le.Group;s.add(l),o.rotation.y=Xt/2;for(let d=-4;d<=4;d++){let h=2*Math.sqrt(2.8899999999999997-(d*.35)**2);s.box(.03,h,.03,N.glass,{to:l,op:.6}).position.z=d*.35}s.text("E",[-6,2,0],{c:N.re}),s.text("B",[-6,0,2],{c:N.im});let c=(d,h,u)=>{let f=Gt/u.l,p=f*d-h*2.4,y=et(u.a),g=1.5*Math.sin(y)*Math.cos(p),m=1.5*Math.cos(y)*Math.cos(p-et(u.d));if(u.on&&d>0){let _=et(u.f),b=g*Math.sin(_)+m*Math.cos(_);g=b*Math.sin(_),m=b*Math.cos(_)}return[g,m]};return{tick(d,h,u){o.visible=l.visible=!!u.on,l.rotation.x=et(u.f)-Xt/2;let f=[],p=[];for(let y=0;y<=240;y++){let g=-6+y*.05,[m,_]=c(g,d,u);f.push(g,m,_),p.push(g,-_*.8,m*.8)}r.set(f),a.set(p);for(let y=0;y<t;y++){let g=-6+12*y/(t-1),[m,_]=c(g,d,u);n[y].set([g,0,0,g,m,_]),y%2===0&&i[y/2].set([g,0,0,g,-_*.8,m*.8])}},read(d){let h=et(d.a),u=et(d.f),f=Math.sin(h)*Math.sin(u),p=Math.cos(h)*Math.cos(u),y=f*f+p*p+2*f*p*Math.cos(et(d.d)),g=Math.sin(2*h)*Math.sin(et(d.d));return[[["Kind of light","I\u015F\u0131\u011F\u0131n t\xFCr\xFC"],Math.abs(g)<.01?["straight","do\u011Frusal"]:Math.abs(g)>.99?["circular","dairesel"]:["elliptic","eliptik"]],...d.on?[[["Energy that passes","Ge\xE7en enerji"],be(y*100,1)+"%"]]:[]]}}}});mt("field",{title:["Fields of charges","Y\xFCklerin alanlar\u0131"],intro:["Lines show the direction of the push on a small plus charge. Move the charges and let test charges run.","\xC7izgiler k\xFC\xE7\xFCk bir art\u0131 y\xFCke etkiyen itmenin y\xF6n\xFCn\xFC g\xF6sterir. Y\xFCkleri oynat ve deneme y\xFCklerini b\u0131rak."],note:["Real calculation with Coulomb\u2019s law, all pushes added. The colour on the floor is the potential in that plane.","Coulomb yasas\u0131yla ger\xE7ek hesap, b\xFCt\xFCn itmeler toplan\u0131r. Zemindeki renk, o d\xFCzlemdeki potansiyeldir."],cam:[0,4.5,6.5],params:[{k:"q1",label:["Left charge","Sol y\xFCk"],min:-3,max:3,step:1,def:2,d:0},{k:"q2",label:["Right charge","Sa\u011F y\xFCk"],min:-3,max:3,step:1,def:-2,d:0},{k:"d",label:["Distance","Uzakl\u0131k"],min:1,max:5,step:.1,def:3}],presets:[{name:["Plus and minus","Art\u0131 ve eksi"],set:{q1:2,q2:-2,d:3}},{name:["Two plus","\u0130ki art\u0131"],set:{q1:2,q2:2,d:3}},{name:["Alone","Tek ba\u015F\u0131na"],set:{q1:3,q2:0}}],predict:[{q:["Two equal plus charges. Is there a place without any push?","\u0130ki e\u015Fit art\u0131 y\xFCk. Hi\xE7 itme olmayan bir yer var m\u0131?"],o:[["no","yok"],["yes, exactly in the middle","var, tam ortada"],["yes, very near to one of them","var, birine \xE7ok yak\u0131n"]],a:1,set:{q1:2,q2:2,d:3},why:["There the two arrows are equal and opposite. Fields add like arrows.","Orada iki ok e\u015Fit ve z\u0131tt\u0131r. Alanlar ok gibi toplan\u0131r."]}],sym:[["\\vec E","E",["the field lines","alan \xE7izgileri"]],["V","V",["the potential: height and colour","potansiyel: y\xFCkseklik ve renk"]]],make(s,e){let t=s.ball(.22,N.bad),n=s.ball(.22,N.re),i=s.sheet(60,60,9,9,{op:.55},"V"),r=Array.from({length:48},()=>s.line(null,N.gold,1.6,{op:.75},"E")),a=s.points(70,{size:.12}),o=Dn(4),l=[];i.position.y=-2.2;for(let h=0;h<70;h++)l.push([0,99,0,0]);let c=[],d=h=>{let u=[0,0,0];for(let[f,p]of c){let y=[h[0]-f,h[1],h[2]],g=Math.hypot(...y)+.001;for(let m=0;m<3;m++)u[m]+=p*y[m]/g**3}return u};return{update(h){c=[[-h.d/2,h.q1],[h.d/2,h.q2]],[t,n].forEach((p,y)=>{let g=c[y][1];p.position.x=c[y][0],p.visible=!!g,p.material.color.set(g>0?N.bad:N.re),p.scale.setScalar(.6+.25*Math.abs(g))});for(let p=0;p<60;p++)for(let y=0;y<60;y++){let g=i.X(y),m=i.Z(p),_=0;for(let[b,v]of c)_+=v/Math.hypot(g-b,m,.45);i.put(y,p,St(_*.35,-1.6,1.6),Rp(_>0?N.bad:N.re).multiplyScalar(.12+Math.min(.8,Math.abs(_)*.35)))}i.done();let u=0,f=Math.abs(h.q1)+Math.abs(h.q2)||1;for(let[p,y]of c){let g=Math.round(24*Math.abs(y)/Math.max(Math.abs(h.q1),Math.abs(h.q2),1));if(!(h.q1*h.q2<0&&y<0&&Math.abs(h.q2)<=Math.abs(h.q1)&&Math.abs(h.q1)<=Math.abs(h.q2)))for(let m=0;m<g&&u<48;m++){let _=1-2*(m+.5)/g,b=m*2.39996,v=Math.sqrt(1-_*_),M=[p+.25*_,.25*v*Math.cos(b),.25*v*Math.sin(b)],S=[M.slice()],x=Math.sign(y);for(let w=0;w<220;w++){let R=d(M),E=Math.hypot(...R)||1;if(M=M.map((I,D)=>I+x*R[D]/E*.07),S.push(M.slice()),Math.hypot(...M)>6||c.some(([I,D])=>D*x<0&&Math.hypot(M[0]-I,M[1],M[2])<.2))break}r[u++].set(S)}}for(;u<48;u++)r[u].visible=!1},tick(h,u){l.forEach((f,p)=>{if(f[3]-=u,f[3]<=0||Math.hypot(...f.slice(0,3))>6||c.some(([_,b])=>b<0&&Math.hypot(f[0]-_,f[1],f[2])<.2)){let _=c.filter(w=>w[1]>0),b=2*o()-1,v=Gt*o(),M=Math.sqrt(1-b*b),S=_.length?_[Math.floor(o()*_.length)][0]:0,x=_.length?.3:3.5;l[p]=f=[S+x*b,x*M*Math.cos(v),x*M*Math.sin(v),2+3*o()]}let y=d(f),g=Math.hypot(...y)||1,m=Math.min(2.4,.5+g)*u;for(let _=0;_<3;_++)f[_]+=y[_]/g*m;a.put(p,f[0],f[1],f[2],N.prob)}),a.done()},read(h){let u=h.q1*h.q2/h.d**2;return[[["Force between the two","Aralar\u0131ndaki kuvvet"],u===0?"0":u>0?["they push: ","iter: "].map(f=>f+be(u)):["they pull: ","\xE7eker: "].map(f=>f+be(-u))],[["At half the distance","Yar\u0131 uzakl\u0131kta"],["4 times as much","4 kat\u0131"]]]}}}});mt("gyro",{title:["A spinning top that does not fall","D\xFC\u015Fmeyen topa\xE7"],intro:["Gravity pulls at the wheel, but the wheel answers by going round. Spin in a magnetic field does the same.","Yer\xE7ekimi tekerle\u011Fi \xE7eker, tekerlek buna \xE7evresinde d\xF6nerek cevap verir. Manyetik alandaki spin de ayn\u0131s\u0131n\u0131 yapar."],note:["Real calculation of the slow precession of a fast wheel. The small nodding is left out. Below, a spin in a field turns by the same law, but nothing inside it really rotates.","H\u0131zl\u0131 d\xF6nen tekerle\u011Fin yava\u015F dolanmas\u0131n\u0131n ger\xE7ek hesab\u0131. K\xFC\xE7\xFCk ba\u015F sallama ihmal edilmi\u015Ftir. Alandaki spin ayn\u0131 yasayla dolan\u0131r, ama i\xE7inde ger\xE7ekten d\xF6nen bir \u015Fey yoktur."],cam:[4,2.5,5],params:[{k:"w",label:["Turns of the wheel per second","Tekerle\u011Fin saniyedeki d\xF6n\xFC\u015F\xFC"],min:3,max:30,step:1,def:12,d:0},{k:"m",label:["Pull (weight or field)","\xC7ekme (a\u011F\u0131rl\u0131k ya da alan)"],min:0,max:3,step:.1,def:1},{k:"a",label:["Tilt","E\u011Fim"],min:10,max:90,step:5,def:60,d:0,unit:"\xB0"}],predict:[{q:["The wheel spins twice as fast. How does it go round now?","Tekerlek iki kat h\u0131zl\u0131 d\xF6nerse \xE7evrede dolanmas\u0131 nas\u0131l olur?"],o:[["twice as fast","iki kat h\u0131zl\u0131"],["half as fast","yar\u0131 h\u0131zda"],["the same","ayn\u0131"]],a:1,set:{w:24,m:1},why:["A larger angular momentum is harder to turn aside: \u27E6\\Omega=\\tau/L\u27E7.","B\xFCy\xFCk a\xE7\u0131sal momentumu yana \xE7evirmek daha zordur: \u27E6\\Omega=\\tau/L\u27E7."]}],sym:[["\\vec L","L",["the angular momentum","a\xE7\u0131sal momentum"]],["\\vec\\tau","tau",["the turning push, always sideways","d\xF6nd\xFCrme etkisi, hep yana"]]],make(s,e){s.cyl(.06,1.8,N.dim).position.y=-1.1,s.cyl(.7,.1,2765912).position.y=-2;let t=new Le.Group;s.add(t);let n=s.cyl(.03,2,13621486,{to:t});n.position.y=1;let i=new Le.Group;i.position.y=1.4,t.add(i);let r=s.ring(.8,N.gold,{w:.09,to:i});r.rotation.x=Xt/2;for(let f=0;f<4;f++){let p=s.cyl(.02,1.6,13621486,{to:i});p.rotation.set(0,0,Xt/2),p.rotation.order="YXZ",p.rotation.y=f*Xt/4}let a=s.arrow(N.prob,.045,"L"),o=s.arrow(N.im,.04,"tau"),l=s.line(null,N.prob,2,{op:.6});s.text("L",[0,0,0],{part:"L",c:N.prob});let c=0,d=0,h=[],u=s.parts.L[1];return{update(){h=[]},tick(f,p,y){let g=y.m*9/y.w;c+=g*p,d+=y.w*p*2;let m=et(y.a),_=new cd(Math.sin(m)*Math.cos(c),Math.cos(m),-Math.sin(m)*Math.sin(c)),b=new cd(0,-.2,0);t.position.copy(b),t.quaternion.setFromUnitVectors(new cd(0,1,0),_),i.rotation.y=d;let v=1.4+y.w*.06,M=_.clone().multiplyScalar(v).add(b);a.to(b.toArray(),M.toArray()),u.position.copy(M).y+=.25;let S=new cd(0,-1,0).cross(_).negate();o.to(M.toArray(),M.clone().add(S.multiplyScalar(y.m*.6)).toArray()),p&&(h.push(M.x,M.y,M.z),h.length>900&&h.splice(0,3)),l.set(h)},read(f){return[[["Time for one round","Bir tur s\xFCresi"],f.m?be(Gt/(f.m*9/f.w))+" s":"\u221E"],[["Goes round at","Dolanma h\u0131z\u0131"],["\u221D pull / L","\u221D \xE7ekme / L"]]]}}}});mt("gas",{title:["Gas, chance and entropy","Gaz, \u015Fans ve entropi"],intro:["Open the wall. Nothing pushes the particles to the right, and still they fill the box. Count the ways and you know why.","Duvar\u0131 a\xE7. Par\xE7ac\u0131klar\u0131 sa\u011Fa iten bir \u015Fey yok, yine de kutuyu doldururlar. Yollar\u0131 say, nedenini g\xF6r\xFCrs\xFCn."],note:["Real motion with bounces off the walls; the particles do not hit each other. The entropy counts only left and right.","Duvarlardan yans\u0131mal\u0131 ger\xE7ek hareket; par\xE7ac\u0131klar birbirine \xE7arpmaz. Entropi yaln\u0131zca sol ve sa\u011F\u0131 sayar."],cam:[0,3.5,7.5],params:[{k:"N",label:["Particles","Par\xE7ac\u0131k"],min:4,max:600,step:4,def:200,d:0,rebuild:1},{k:"T",label:["Temperature","S\u0131cakl\u0131k"],min:50,max:1200,step:50,def:300,d:0,unit:"K"},{k:"open",type:"toggle",label:["Open the wall","Duvar\u0131 a\xE7"],def:0}],presets:[{name:["Four particles","D\xF6rt par\xE7ac\u0131k"],set:{N:4,open:1}},{name:["Six hundred","Alt\u0131 y\xFCz"],set:{N:600,open:1}}],predict:[{q:["Four particles, wall open. Will all of them ever be on the left again?","D\xF6rt par\xE7ac\u0131k, duvar a\xE7\u0131k. Hepsi yine solda toplan\u0131r m\u0131?"],o:[["never","asla"],["yes, about one time in sixteen","evet, yakla\u015F\u0131k on alt\u0131da bir"],["half of the time","zaman\u0131n yar\u0131s\u0131nda"]],a:1,set:{N:4,open:1},why:["\u27E6(1/2)^4=1/16\u27E7. With 600 particles it is \u27E6(1/2)^{600}\u27E7: allowed, but nobody will see it. That is the arrow of time.","\u27E6(1/2)^4=1/16\u27E7. 600 par\xE7ac\u0131kta \u27E6(1/2)^{600}\u27E7 olur: yasak de\u011Fil, ama kimse g\xF6remez. Zaman\u0131n oku budur."]}],sym:[["\\Omega","pts",["the number of arrangements","dizili\u015Flerin say\u0131s\u0131"]]],make(s,e){let t=new Le.LineSegments(new Le.EdgesGeometry(new Le.BoxGeometry(6,2.6,2.6)),new Le.LineBasicMaterial({color:N.glass}));s.add(t);let n=s.box(.06,2.6,2.6,N.glass,{op:.4}),i=e.N,r=s.points(i,{size:i<20?.3:.14},"pts"),a=Dn(i+3),o=[];for(let u=0;u<i;u++)o.push([-2.9+2.8*a(),-1.2+2.4*a(),-1.2+2.4*a(),jn(a),jn(a),jn(a)]);let l=0,c=0,d=i,h=u=>{let f=0;for(let p=2;p<=u;p++)f+=Math.log(p);return f};return{tick(u,f,p){let y=1.1*Math.sqrt(p.T/300);n.visible=!p.open,d=0;for(let g=0;g<i;g++){let m=o[g],_=m[0];for(let v=0;v<3;v++){m[v]+=m[v+3]*y*f;let M=v?1.25:2.95;Math.abs(m[v])>M&&(m[v]=Math.sign(m[v])*(2*M-Math.abs(m[v])),m[v+3]*=-1)}!p.open&&_*m[0]<0&&(m[0]=_<0?-.02:.02,m[3]*=-1),m[0]<0&&d++;let b=Math.hypot(m[3],m[4],m[5]);r.put(g,m[0],m[1],m[2],new Le.Color().setHSL(St(.62-.2*b,0,.62),.9,.6))}r.done(),f&&p.open&&(c++,d===i&&l++)},read(u){let f=h(i)-h(d)-h(i-d);return[[["Left / right","Sol / sa\u011F"],d+" / "+(i-d)],[["Entropy S/k = ln \u03A9","Entropi S/k = ln \u03A9"],be(f,1)],[["Largest possible","Olabilecek en b\xFCy\xFCk"],be(h(i)-2*h(i/2),1)],[["Chance: all on the left","Hepsinin solda olma olas\u0131l\u0131\u011F\u0131"],i<30?be(.5**i):`10${[...String(-Math.round(i*Math.log10(2)))].map(p=>"\u207B\u2070\xB9\xB2\xB3\u2074\u2075\u2076\u2077\u2078\u2079"["-0123456789".indexOf(p)]).join("")}`]]},get q(){return o}}},plot(s,e,t){let n=new Array(24).fill(0),i=t?.q||[],r=Math.sqrt(s.T/300);for(let l of i){let c=Math.hypot(l[3],l[4],l[5])*r/.35;c<24&&n[Math.floor(c)]++}let a=i.length||1,o=l=>Math.sqrt(2/Xt)*l*l/r**3*Math.exp(-l*l/(2*r*r));return{x:[0,8.4],y:[0,1.1/r],xl:["speed","h\u0131z"],yl:["share per speed","h\u0131z ba\u015F\u0131na pay"],s:[{bar:.3,c:N.re,p:n.map((l,c)=>[(c+.5)*.35,l/a/.35])},{f:o,c:N.gold}]}}});mt("harm",{title:["Spherical harmonics","K\xFCresel harmonikler"],intro:["The notes of a sphere: how a wave can stand on a ball. l counts the node lines, m how many of them run through the poles.","K\xFCrenin notalar\u0131: bir dalgan\u0131n topun \xFCst\xFCnde nas\u0131l durabilece\u011Fi. l d\xFC\u011F\xFCm \xE7izgilerini, m bunlar\u0131n ka\xE7\u0131n\u0131n kutuplardan ge\xE7ti\u011Fini sayar."],note:["Real calculation. \u201CBalloon\u201D draws the size of Y as distance from the middle, \u201Cball\u201D draws it as colour. Both show the same function.","Ger\xE7ek hesap. \u201CBalon\u201D Y\u2019nin b\xFCy\xFCkl\xFC\u011F\xFCn\xFC merkezden uzakl\u0131k olarak, \u201Ck\xFCre\u201D renk olarak \xE7izer. \u0130kisi ayn\u0131 fonksiyondur."],cam:[4,2.6,4.6],params:[{k:"l",label:["l","l"],min:0,max:6,step:1,def:3,d:0},{k:"m",label:["m","m"],min:0,max:6,step:1,def:2,d:0},{k:"as",type:"select",label:["Show as","G\xF6r\xFCn\xFCm"],def:"b",of:[["b",["balloon","balon"]],["s",["ball","k\xFCre"]]]},{k:"run",type:"toggle",label:["Let the wave run round (e^{im\u03C6})","Dalga \xE7evrede d\xF6ns\xFCn (e^{im\u03C6})"],def:1}],predict:[{q:["For l = 3, how many different patterns are there (all m)?","l = 3 i\xE7in ka\xE7 farkl\u0131 desen vard\u0131r (b\xFCt\xFCn m)?"],o:[["3","3"],["6","6"],["7","7"]],a:2,set:{l:3,m:0},why:["m runs from \u22123 to 3: \u27E62l+1=7\u27E7.","m, \u22123\u2019ten 3\u2019e gider: \u27E62l+1=7\u27E7."]}],sym:[["Y_l^m","Y",["the pattern on the ball","k\xFCredeki desen"]]],make(s,e){let i=new Le.SphereGeometry(1,144,72),r=i.attributes.position.array.slice(),a=new Float32Array(r.length);i.setAttribute("color",new Le.BufferAttribute(a,3));let o=s.shape(i,16777215,{vc:!0,rough:.4},"Y");s.axes([[[0,1,0],"z"]],{len:2.5,both:!0});let l=-1,c,d;return{update(h){let u=Math.min(h.m,h.l);c=new Float32Array(r.length/3),d=new Float32Array(r.length/3);for(let f=0;f<c.length;f++){let p=r[3*f],y=r[3*f+1],g=r[3*f+2];c[f]=fc(h.l,u,p,-g,y),d[f]=u?fc(h.l,-u,p,-g,y):0}this.mx=Math.max(...c.map(Math.abs)),this.M=u},tick(h,u,f){let p=f.run&&this.M?h*1.6:0,y=Math.cos(p),g=Math.sin(p),m=i.attributes.position.array,_=Rp(N.re),b=Rp(N.im);for(let v=0;v<c.length;v++){let M=(c[v]*y+d[v]*g)/this.mx,S=f.as==="b"?2.1*Math.abs(M)+.02:1.7,x=M>0?_:b,w=f.as==="b"?1:Math.min(1,Math.abs(M)*1.3+.05);for(let R=0;R<3;R++)m[3*v+R]=r[3*v+R]*S;a[3*v]=x.r*w,a[3*v+1]=x.g*w,a[3*v+2]=x.b*w}i.attributes.position.needsUpdate=i.attributes.color.needsUpdate=!0,i.computeVertexNormals()},read(h){return[["l, m",`${h.l}, ${this.M}`],[["Size of L","L\u2019nin b\xFCy\xFCkl\xFC\u011F\xFC"],be(Math.sqrt(h.l*(h.l+1)))+" \u0127"],[["Part along z","z y\xF6n\xFCndeki k\u0131sm\u0131"],this.M+" \u0127"],[["Node lines","D\xFC\u011F\xFCm \xE7izgisi"],`${h.l}  (${this.M} ${dt(["through the poles","kutuplardan"])})`],[["Patterns with this l","Bu l\u2019deki desenler"],2*h.l+1]]}}}});mt("cone",{title:["Angular momentum in steps","Basamakl\u0131 a\xE7\u0131sal momentum"],intro:["The size of the arrow is fixed, its height comes in steps of \u0127, and the other two parts stay open: a cone, not an arrow.","Okun boyu sabittir, y\xFCksekli\u011Fi \u0127 basamaklar\u0131yla gelir, \xF6teki iki bile\u015Fen a\xE7\u0131k kal\u0131r: ok de\u011Fil, koni."],note:["Real numbers for the size and the steps. The cone is a picture: the arrow does not run round it. It says that Lx and Ly have no fixed value.","Boy ve basamaklar ger\xE7ek say\u0131lard\u0131r. Koni bir benzetmedir: ok \xE7evresinde dola\u015Fmaz. Lx ve Ly\u2019nin belli bir de\u011Feri olmad\u0131\u011F\u0131n\u0131 s\xF6yler."],cam:[4.4,2,5.4],params:[{k:"j",type:"select",label:["j (or l)","j (ya da l)"],def:2,rebuild:1,of:[[.5,"1/2"],[1,"1"],[1.5,"3/2"],[2,"2"],[3,"3"],[6,"6"]]},{k:"i",label:["Step, from the top","Basamak, \xFCstten"],min:0,max:12,step:1,def:0,d:0}],predict:[{q:["Can the arrow stand exactly upright?","Ok tam dik durabilir mi?"],o:[["yes, at the highest step","evet, en \xFCst basamakta"],["no, never","hay\u0131r, asla"]],a:1,set:{j:2,i:0},why:["The highest step is \u27E6j\u27E7, but the size is \u27E6\\sqrt{j(j+1)}\u27E7, always a little longer. Upright would mean Lx = Ly = 0 exactly, and that is forbidden.","En \xFCst basamak \u27E6j\u27E7, ama boy \u27E6\\sqrt{j(j+1)}\u27E7; hep biraz daha uzun. Dik durmak Lx = Ly = 0 demek olurdu, bu yasakt\u0131r."]}],sym:[["L_z","z",["the height, in steps of \u0127","y\xFCkseklik, \u0127 basamaklar\u0131"]],["|\\vec L|","L",["the size of the arrow","okun boyu"]]],make(s,e){let t=e.j,n=Math.sqrt(t*(t+1)),i=2.4/n,r=Math.round(2*t+1);s.ball(2.4,2833003,{op:.1,seg:40}),s.axes([[[0,1,0],"z"]],{len:2.7,both:!0}),s.parts.z=[];let a=[];for(let l=0;l<r;l++){let c=t-l,d=c*i,h=Math.sqrt(n*n-c*c)*i,u=s.ring(h,N.dim,{w:.012});u.rotation.x=Xt/2,u.position.y=d,s.text((c>0?"+":c<0?"\u2212":"")+(Number.isInteger(c)?Math.abs(c):Math.abs(c*2)+"/2")+" \u0127",[-h-.45,d,0],{h:.24,c:N.dim,part:"z"});let f=new Le.ConeGeometry(h,Math.abs(d)||.001,64,1,!0),p=s.shape(f,N.gold,{op:.28});p.position.y=d/2,d>0&&(p.rotation.x=Xt),a.push([p,u,d,h])}let o=s.arrow(N.gold,.04,"L");return{tick(l,c,d){let h=Math.min(d.i,r-1);a.forEach(([y,g],m)=>{y.visible=m===h,g.material.color.set(m===h?N.gold:N.dim)});let[,,u,f]=a[h],p=l*.9;o.to([0,0,0],[f*Math.cos(p),u,f*Math.sin(p)])},read(l){let c=t-Math.min(l.i,r-1);return[[["Size","Boy"],be(n)+" \u0127"],[["Height Lz","Y\xFCkseklik Lz"],be(c)+" \u0127"],[["Smallest angle to the axis","Eksenle en k\xFC\xE7\xFCk a\xE7\u0131"],be(Math.acos(t/n)*180/Xt,1)+"\xB0"],[["Number of steps","Basamak say\u0131s\u0131"],r]]}}}});var dw=Le.Vector3,yr=s=>new Le.Color(s),Vn=Math.PI;mt("box2",{title:["A drum for one electron","Bir elektronluk davul"],intro:["An electron in a flat square box. Two numbers count the bumps, and different patterns can share one energy.","D\xFCz kare kutuda bir elektron. \u0130ki say\u0131 t\xFCmsekleri sayar ve farkl\u0131 desenler ayn\u0131 enerjiyi payla\u015Fabilir."],note:["Real calculation: exact states of a box with hard walls. Height is \u03C8, floor colour |\u03C8|\xB2. The turning in time is slowed down.","Ger\xE7ek hesap: sert duvarl\u0131 kutunun tam durumlar\u0131. Y\xFCkseklik \u03C8, renk i\u015Faret. Zaman i\xE7indeki d\xF6n\xFC\u015F yava\u015Flat\u0131lm\u0131\u015Ft\u0131r."],cam:[4,4,5.5],params:[{k:"n",label:["Bumps along x","x boyunca t\xFCmsek"],min:1,max:6,step:1,def:2,d:0},{k:"m",label:["Bumps along y","y boyunca t\xFCmsek"],min:1,max:6,step:1,def:1,d:0},{k:"r",label:["Side y / side x","Kenar y / kenar x"],min:.5,max:1.5,step:.05,def:1},{k:"mix",type:"toggle",label:["Add the twin with x and y swapped","x ve y\u2019si de\u011Fi\u015Fmi\u015F ikizi ekle"],def:0}],predict:[{q:["(2,1) and (1,2) have the same energy in a square. What if one side gets longer?","Karede (2,1) ile (1,2)\u2019nin enerjisi ayn\u0131. Bir kenar uzarsa?"],o:[["still equal","yine ayn\u0131"],["they split","ayr\u0131l\u0131rlar"]],a:1,set:{n:2,m:1,r:1.3},why:["Equal energies come from symmetry. Break the symmetry and they split. This is how fields and crystals split atomic levels.","E\u015Fit enerjinin kayna\u011F\u0131 simetridir. Simetri bozulursa ayr\u0131l\u0131rlar. Alanlar ve kristaller atom d\xFCzeylerini b\xF6yle ay\u0131r\u0131r."]}],sym:[["\\psi","psi",["the wave on the drum","davuldaki dalga"]]],make(s,e){let n=s.sheet(64,64,5,5,{rough:.4},"psi"),i=s.add(new Le.LineSegments(new Le.EdgesGeometry(new Le.BoxGeometry(5,1.4,5)),new Le.LineBasicMaterial({color:N.glass})));return{update(r){n.scale.z=i.scale.z=r.r},tick(r,a,o){let l=o.n**2+o.m**2/o.r**2,c=o.m**2+o.n**2/o.r**2,d=Math.cos(r*2.2);for(let h=0;h<64;h++)for(let u=0;u<64;u++){let f=u/63*Vn,p=h/63*Vn,y=Math.sin(o.n*f)*Math.sin(o.m*p);o.mix?y=(y*Math.cos(r*2.2)+Math.sin(o.m*f)*Math.sin(o.n*p)*Math.cos(r*2.2*c/l))*.72:y*=d,n.put(u,h,y*1.1,yr(y>0?N.re:N.im).multiplyScalar(.18+.82*Math.min(1,Math.abs(y))))}n.done()},read(r){let a=(o,l)=>(o*o+l*l/r.r**2)/2;return[[["Energy, lowest one = 1","Enerji, en d\xFC\u015F\xFC\u011F\xFC = 1"],a(r.n,r.m)/a(1,1)],[["Energy of the twin","\u0130kizin enerjisi"],a(r.m,r.n)/a(1,1)],[["Lines with \u03C8 = 0 inside","\u0130\xE7eride \u03C8 = 0 olan \xE7izgi"],r.n+r.m-2]]}}}});mt("scatter",{title:["A wave hits a ball","Bir dalga topa \xE7arpar"],intro:["A straight wave comes from the left. A small ball or a hollow turns part of it into round waves. From them we read what sits in the middle.","Soldan d\xFCz bir dalga gelir. K\xFC\xE7\xFCk bir top ya da \xE7ukur bunun bir k\u0131sm\u0131n\u0131 yuvarlak dalgaya \xE7evirir. Ortada ne oldu\u011Funu bu dalgalardan okuruz."],note:["Real calculation in three dimensions, added up from partial waves; the picture shows one flat cut. \u0127 = 2m = 1, radius 1.","\xDC\xE7 boyutta k\u0131smi dalgalardan toplanan ger\xE7ek hesap; resim tek bir d\xFCz kesittir. \u0127 = 2m = 1, yar\u0131\xE7ap 1."],cam:[-3.5,6,6.5],unit:()=>[2,["ball radii","top yar\u0131\xE7ap\u0131"]],params:[{k:"k",label:["Wave number k","Dalga say\u0131s\u0131 k"],min:.3,max:5,step:.05,def:2.5},{k:"v",label:["Energy of the ball (\u2212 is a hollow)","Topun enerjisi (\u2212 ise \xE7ukur)"],min:-20,max:30,step:.5,def:20},{k:"hard",type:"toggle",label:["Perfectly hard ball","Tam sert top"],def:0},{k:"only",type:"toggle",label:["Show only the scattered part","Yaln\u0131z sa\xE7\u0131lan k\u0131sm\u0131 g\xF6ster"],def:0}],presets:[{name:["Hard ball","Sert top"],set:{hard:1,k:3}},{name:["Slow and round","Yava\u015F ve yuvarlak"],set:{hard:1,k:.4}},{name:["A resonance","Rezonans"],set:{hard:0,v:-9,k:.7}}],predict:[{q:["A very slow particle hits a hard ball of radius a. How large does the ball look to it?","\xC7ok yava\u015F bir par\xE7ac\u0131k, a yar\u0131\xE7apl\u0131 sert topa \xE7arpar. Top ona ne kadar b\xFCy\xFCk g\xF6r\xFCn\xFCr?"],o:[["\u03C0a\xB2, its shadow","\u03C0a\xB2, g\xF6lgesi kadar"],["4\u03C0a\xB2, its whole surface","4\u03C0a\xB2, b\xFCt\xFCn y\xFCzeyi kadar"],["nearly zero","neredeyse s\u0131f\u0131r"]],a:1,set:{hard:1,k:.3},why:["A long wave does not see an outline. It feels the whole ball at once, four times the shadow.","Uzun dalga bir s\u0131n\u0131r \xE7izgisi g\xF6rmez. Topun tamam\u0131n\u0131 bir anda duyar: g\xF6lgenin d\xF6rt kat\u0131."]}],sym:[["\\sigma","ball",["how large the target seems","hedefin ne kadar b\xFCy\xFCk g\xF6r\xFCnd\xFC\u011F\xFC"]],["f(\\theta)","psi",["the strength in each direction","her y\xF6ndeki \u015Fiddet"]]],make(s,e){let n=s.sheet(96,96,7,7,{rough:.4},"psi"),i=s.ball(.5,N.gold,{op:.5},"ball"),r,a,o=[],l=0,c=d=>{let h=d.k,u=Math.ceil(h*7+6);o=ay(h,1,d.hard?1/0:d.v,Math.min(u,Math.ceil(h)+7)),l=oy(h,o),r=new Float32Array(9216),a=new Float32Array(9216);for(let f=0;f<96;f++)for(let p=0;p<96;p++){let y=n.X(p)*2,g=n.Z(f)*2,m=Math.hypot(y,g),_=f*96+p,b=d.only?0:Math.cos(h*y),v=d.only?0:Math.sin(h*y);if(m<1){r[_]=a[_]=NaN;continue}let M=od(o.length,h*m),S=y/m,x=1,w=S;for(let R=0;R<o.length;R++){let E=R===0?1:R===1?S:0;R>1&&(E=((2*R-1)*S*w-(R-1)*x)/R,x=w,w=E);let I=Math.sin(o[R]),D=Math.cos(o[R]),L=I*-M.y[R]*1,B=M.j[R],G=M.y[R],V=-I*I,H=I*D,Y=V*B-H*G,q=H*B+V*G,te=(2*R+1)*E,le=R%4,we=te*Y,We=te*q;le===0?(b+=we,v+=We):le===1?(b-=We,v+=we):le===2?(b-=we,v-=We):(b+=We,v-=we)}r[_]=b,a[_]=v}};return{update(d){c(d),i.material.color.set(d.hard||d.v>0?N.gold:N.violet)},tick(d){let h=d*3,u=Math.cos(h),f=Math.sin(h),p=e.only?.7:.42;for(let y=0;y<9216;y++){let g=y%96,m=(y-g)/96;if(isNaN(r[y])){n.put(g,m,0,yr(1448748));continue}let _=r[y]*u+a[y]*f;n.put(g,m,St(_,-2.2,2.2)*p,yr(_>0?N.re:N.im).multiplyScalar(St(.1+Math.abs(_)*.5,0,1)))}n.done()},read(d){let h=0;return o.forEach((u,f)=>{(2*f+1)*Math.sin(u)**2>(2*h+1)*Math.sin(o[h])**2&&(h=f)}),[[["Apparent size \u03C3","G\xF6r\xFCnen b\xFCy\xFCkl\xFCk \u03C3"],be(l)+" a\xB2"],[["Compared with the shadow \u03C0a\xB2","G\xF6lgeye (\u03C0a\xB2) g\xF6re"],be(l/Vn)+" \xD7"],[["Phase shifts \u03B4\u2080, \u03B4\u2081, \u03B4\u2082","Faz kaymalar\u0131 \u03B4\u2080, \u03B4\u2081, \u03B4\u2082"],o.slice(0,3).map(u=>be(u*180/Vn,0)+"\xB0").join(", ")],[["Strongest part","En g\xFC\xE7l\xFC k\u0131s\u0131m"],"l = "+h]]},get d(){return o}}},plot(s,e,t){let n=t?.d||[],i=[],r=0;for(let a=0;a<=180;a+=2){let[o,l]=ly(s.k,n,Math.cos(et(a))),c=o*o+l*l;r=Math.max(r,c),i.push([a,c])}return{x:[0,180],y:[0,r*1.05||1],xl:["angle, \xB0","a\xE7\u0131, \xB0"],yl:"|f(\u03B8)|\xB2",s:[{p:i,c:N.gold,fill:1}]}}});mt("landau",{title:["Circles in a magnetic field","Manyetik alanda \xE7emberler"],intro:["A field bends every path into a circle. Quantum mechanics allows only some circles: the Landau levels. More field, more seats per level.","Alan her yolu \xE7embere b\xFCker. Kuantum mekani\u011Fi yaln\u0131z baz\u0131 \xE7emberlere izin verir: Landau d\xFCzeyleri. Alan b\xFCy\xFCd\xFCk\xE7e d\xFCzey ba\u015F\u0131na koltuk artar."],note:["Real numbers for free electrons in a sheet of 100 nm \xD7 100 nm; spin is left out. The rings are a picture: the true states are spread out, and their area grows in the same equal steps.","100 nm \xD7 100 nm\u2019lik levhadaki serbest elektronlar i\xE7in ger\xE7ek say\u0131lar; spin ihmal edildi. Halkalar benzetmedir: ger\xE7ek durumlar yay\u0131lm\u0131\u015Ft\u0131r, alanlar\u0131 ayn\u0131 e\u015Fit basamaklarla b\xFCy\xFCr."],cam:[0,5.5,6],params:[{k:"B",label:["Magnetic field","Manyetik alan"],min:1,max:20,step:.5,def:6,unit:"T",d:1},{k:"n",label:["Level n","D\xFCzey n"],min:0,max:5,step:1,def:0,d:0},{k:"N",label:["Electrons in the sheet","Levhadaki elektron"],min:1,max:100,step:1,def:30,d:0}],predict:[{q:["The field is doubled. What happens to the number of seats in one level?","Alan iki kat\u0131na \xE7\u0131karsa bir d\xFCzeydeki koltuk say\u0131s\u0131 ne olur?"],o:[["it halves","yar\u0131ya iner"],["it doubles","iki kat\u0131na \xE7\u0131kar"],["it stays","ayn\u0131 kal\u0131r"]],a:1,set:{B:12},why:["Each seat needs one flux quantum \u27E6h/e\u27E7. Twice the field brings twice as many through the sheet.","Her koltuk bir ak\u0131 kuantumu \u27E6h/e\u27E7 ister. \u0130ki kat alan, levhadan iki kat fazla ak\u0131 ge\xE7irir."]}],sym:[["\\vec B","B",["the field, straight up","alan, d\xFCmd\xFCz yukar\u0131"]],["r_n","r",["the allowed circle","izin verilen \xE7ember"]]],make(s,e){s.box(6,.05,6,1844544,{rough:.9}).position.y=-.05;for(let a=-2;a<=2;a++)for(let o=-2;o<=2;o++)s.arrow(N.glass,.018,"B",{op:.4}).to([a*1.3,-.9,o*1.3],[a*1.3,1.5,o*1.3]);let t=Array.from({length:6},(a,o)=>s.ring(1,o?N.dim:N.re,{w:.012},null)),n=s.ring(1,N.gold,{w:.02},"r"),i=s.ball(.1,N.gold,{emi:1}),r=s.points(400,{size:.16,glow:!1});return{update(a){let o=25.656/Math.sqrt(a.B),l=6/100;t.forEach((h,u)=>{let f=o*Math.sqrt(2*u+1)*l*1.7;h.rotation.x=Vn/2,h.scale.setScalar(f),h.visible=u!==a.n}),n.rotation.x=Vn/2,this.R=o*Math.sqrt(2*a.n+1)*l*1.7,n.scale.setScalar(this.R);let c=1e4*a.B/4135.667,d=0;for(let h=0;h<6;h++){let u=Math.floor(c);for(let f=0;f<u&&d<400;f++){let p=-2.8+f%28*.2,y=3.4+h*.35+Math.floor(f/28)*.15;r.put(d,p,.05,y,d<a.N?N.re:3818082),d++}}r.done(d)},tick(a,o,l){let c=-a*l.B*.35;i.position.set(this.R*Math.cos(c),0,this.R*Math.sin(c))},read(a){let o=1e4*a.B/4135.667,l=.115768*a.B;return[[["Step between levels \u0127\u03C9","D\xFCzey aral\u0131\u011F\u0131 \u0127\u03C9"],be(l)+" meV"],[["Energy of level n","n d\xFCzeyinin enerjisi"],be(l*(a.n+.5))+" meV"],[["Radius of the circle","\xC7emberin yar\u0131\xE7ap\u0131"],be(25.656/Math.sqrt(a.B)*Math.sqrt(2*a.n+1),1)+" nm"],[["Seats per level","D\xFCzey ba\u015F\u0131na koltuk"],be(o,1)],[["Filled levels","Dolu d\xFCzey"],be(a.N/o,1)]]}}}});mt("molecule",{title:["How a bond is made","Bir ba\u011F nas\u0131l kurulur"],intro:["Two protons, one electron. Added waves pile up charge in the middle and hold; subtracted waves leave a gap and push.","\u0130ki proton, bir elektron. Toplanan dalgalar y\xFCk\xFC ortada biriktirir ve tutar; \xE7\u0131kar\u0131lanlar bo\u015Fluk b\u0131rak\u0131r ve iter."],note:["Real calculation with the simplest recipe: one 1s wave per proton (LCAO). It gives a bond of 1.76 eV at 2.5 a\u2080. Measured: 2.8 eV at 2.0 a\u2080, so the picture is right and the numbers are rough.","En basit tarifle ger\xE7ek hesap: proton ba\u015F\u0131na bir 1s dalgas\u0131 (LCAO). 2,5 a\u2080\u2019da 1,76 eV ba\u011F verir. \xD6l\xE7\xFClen: 2,0 a\u2080\u2019da 2,8 eV; yani resim do\u011Fru, say\u0131lar kabad\u0131r."],cam:[0,2.2,6],unit:()=>[2,["Bohr radii","Bohr yar\u0131\xE7ap\u0131"],1],time:!1,params:[{k:"R",label:["Distance of the protons","Proton uzakl\u0131\u011F\u0131"],min:.8,max:7,step:.1,def:2.5,d:1,unit:"a\u2080"},{k:"s",type:"select",label:["The two waves are","\u0130ki dalga"],def:1,of:[[1,["added","toplan\u0131r"]],[-1,["subtracted","\xE7\u0131kar\u0131l\u0131r"]]]},{k:"in",label:["Chance inside the skin","Y\xFCzeyin i\xE7indeki olas\u0131l\u0131k"],min:30,max:90,step:5,def:75,d:0,unit:"%"}],predict:[{q:["The waves are subtracted. Does the energy ever fall below two separate pieces?","Dalgalar \xE7\u0131kar\u0131l\u0131rsa enerji, ayr\u0131 duran iki par\xE7an\u0131n alt\u0131na iner mi?"],o:[["yes, at a shorter distance","evet, daha k\u0131sa uzakl\u0131kta"],["no, it always pushes","hay\u0131r, hep iter"]],a:1,set:{s:-1,R:2.5},why:["Between the protons \u03C8 is zero, so nothing holds them together. The curve only goes up.","Protonlar\u0131n aras\u0131nda \u03C8 s\u0131f\u0131rd\u0131r, onlar\u0131 tutan bir \u015Fey yoktur. E\u011Fri yaln\u0131z yukar\u0131 gider."]}],sym:[["\\psi_\\pm","psi",["the wave of the molecule","molek\xFCl\xFCn dalgas\u0131"]],["+","p",["the protons","protonlar"]]],make(s,e){let t=s.ball(.08,N.gold,{emi:1},"p"),n=s.ball(.08,N.gold,{emi:1},"p"),i=[N.re,N.im].map(u=>s.shape(new Le.BufferGeometry,u,{op:.85,rough:.35},"psi")),r=s.phone?34:44,a=r+1,o=7,l=2*o/r,c=new Float32Array(a*a*a),d=s.sheet(80,2,7,1,{op:.7});d.position.y=0;let h=s.line(null,N.prob,3);return{update(u){let f=Ha(u.R).S,p=1/Math.sqrt(2*(1+u.s*f)*Vn),y=(M,S,x)=>p*(Math.exp(-Math.hypot(M+u.R/2,S,x))+u.s*Math.exp(-Math.hypot(M-u.R/2,S,x)));for(let M=0;M<a;M++)for(let S=0;S<a;S++)for(let x=0;x<a;x++)c[x+a*(S+a*M)]=y(-o+x*l,-o+S*l,-o+M*l);let g=Float32Array.from(c,M=>M*M).sort(),m=0,_=0,b=0;for(let M of g)m+=M;for(let M=g.length-1;M>=0;M--)if(_+=g[M],_>u.in/100*m){b=Math.sqrt(g[M]);break}i.forEach((M,S)=>{M.geometry.dispose(),M.geometry=id(c,a,l,o,S?-1:1,b),M.scale.setScalar(.5)}),t.position.x=-u.R/4,n.position.x=u.R/4,d.visible=!1;let v=[];for(let M=0;M<=160;M++){let S=-7+M*14/160;v.push(S/2,-2.2+y(S,0,.05)**2*5,0)}h.set(v)},read(u){let f=Ha(u.R),p=(u.s>0?f.plus:f.minus)+.5;return[[["Energy against separate pieces","Ayr\u0131 par\xE7alara g\xF6re enerji"],be(p*27.2114)+" eV"],[["Result","Sonu\xE7"],p<0?["it holds","tutar"]:["it flies apart","da\u011F\u0131l\u0131r"]],[["Overlap S","\xD6rt\xFC\u015Fme S"],f.S]]}}},plot(s){return{x:[1,7],y:[-3,10],xl:["distance, a\u2080","uzakl\u0131k, a\u2080"],yl:"E, eV",s:[{f:e=>(Ha(e).plus+.5)*27.2114,c:N.re},{f:e=>(Ha(e).minus+.5)*27.2114,c:N.im}],m:[{x:s.R,y:St((Ha(s.R)[s.s>0?"plus":"minus"]+.5)*27.2114,-3,10)}],key:[[N.re,["added","toplanan"]],[N.im,["subtracted","\xE7\u0131kar\u0131lan"]]]}}});mt("pn",{title:["The p-n junction: diode and LED","p-n eklemi: diyot ve LED"],intro:["Left side poor in electrons, right side rich. A step in energy stops them. A voltage the right way lowers the step, and light comes out.","Sol taraf elektron fakiri, sa\u011F taraf zengin. Aradaki enerji basama\u011F\u0131 onlar\u0131 durdurur. Do\u011Fru y\xF6ndeki gerilim basama\u011F\u0131 indirir ve \u0131\u015F\u0131k \xE7\u0131kar."],note:["The step and the current follow the ideal diode law at room temperature. The number of balls and their speed are only a picture.","Basamak ve ak\u0131m oda s\u0131cakl\u0131\u011F\u0131nda ideal diyot yasas\u0131n\u0131 izler. Toplar\u0131n say\u0131s\u0131 ve h\u0131z\u0131 yaln\u0131zca benzetmedir."],cam:[0,3.5,8.5],params:[{k:"V",label:["Voltage","Gerilim"],min:-2,max:3,step:.05,def:0,unit:"V"},{k:"g",type:"select",label:["Material","Malzeme"],def:2,of:[[0,["gallium arsenide, 1.42 eV","galyum arsenit, 1,42 eV"]],[1,["red LED, 1.9 eV","k\u0131rm\u0131z\u0131 LED, 1,9 eV"]],[2,["green LED, 2.3 eV","ye\u015Fil LED, 2,3 eV"]],[3,["blue LED, 2.75 eV","mavi LED, 2,75 eV"]]]}],presets:[{name:["No voltage","Gerilim yok"],set:{V:0}},{name:["Forwards","\u0130leri y\xF6n"],set:{V:2.2}},{name:["Backwards","Ters y\xF6n"],set:{V:-1.5}}],predict:[{q:["Turn the battery round. How much current flows?","Pili ters \xE7evir. Ne kadar ak\u0131m ge\xE7er?"],o:[["the same, backwards","ayn\u0131s\u0131, ters y\xF6nde"],["almost none","neredeyse hi\xE7"]],a:1,set:{V:-1.5},why:["The step gets higher instead of lower. One way open, one way closed: a diode.","Basamak al\xE7alaca\u011F\u0131na y\xFCkselir. Bir y\xF6n a\xE7\u0131k, \xF6teki kapal\u0131: diyot."]}],sym:[["E_g","gap",["the gap: it sets the colour","bo\u015Fluk: rengi belirler"]],["V","step",["the voltage lowers the step","gerilim basama\u011F\u0131 indirir"]]],make(s,e){let t=[1.424,1.9,2.3,2.75],n=[8000544,16726832,3789651,4881919],i=80,r=s.sheet(i,2,9,2,{op:.6},"step"),a=s.sheet(i,2,9,2,{op:.6},"gap"),o=s.points(120,{size:.22}),l=s.points(120,{size:.22}),c=Array.from({length:14},()=>s.line(null,N.gold,3)),d=Dn(6);s.text("p",[-3.8,3,0],{h:.5,c:N.im}),s.text("n",[3.8,3,0],{h:.5,c:N.re});let h=Array.from({length:120},()=>({x:1+3.4*d(),z:(d()-.5)*1.8,k:0})),u=Array.from({length:120},()=>({x:-1-3.4*d(),z:(d()-.5)*1.8})),f=[],p=(y,g)=>{let m=t[y.g];return St((m-.25-y.V)*.8,0,4)*(1/(1+Math.exp(g*2.6)))};return{update(y){let g=t[y.g];for(let m=0;m<i;m++){let _=r.X(m),b=p(y,_);for(let v of[0,1])r.put(m,v,b+g*.8-1,yr(N.re).multiplyScalar(.5)),a.put(m,v,b-1.2,yr(N.im).multiplyScalar(.5))}r.done(),a.done()},tick(y,g,m){let _=t[m.g],b=St(Math.exp((m.V-(_-.35))/.12),0,1);for(let v=0;v<120;v++){let M=h[v];if(M.x+=(d()-.5)*.12*(g?1:0),d()<b*g*1.6&&M.x<1.6&&(M.k=1),M.k&&(M.x-=g*2.2),M.x>4.4&&(M.x=4.4),!M.k&&M.x<.6&&(M.x=.6),M.k&&M.x<-.4-d()*1.2){let x=f.find(R=>R.u>=1)||(f.length<14?(f.push({u:1}),f.at(-1)):null);x&&(x.u=0,x.x=M.x,x.z=M.z,x.a=(d()-.5)*1.6);let w=u[v];w.x=-4.4,M.x=4.4,M.k=0}o.put(v,M.x,p(m,M.x)+_*.8-.9,M.z,N.re);let S=u[v];S.x+=(d()-.5)*.12*(g?1:0)+(b>.05?g*b*.8:0),S.x=St(S.x,-4.4,-.5),l.put(v,S.x,p(m,S.x)-1.3,S.z,N.im)}o.done(),l.done(),c.forEach((v,M)=>{let S=f[M];if(!S||S.u>=1){v.visible=!1;return}S.u+=g*.9;let x=[];for(let w=0;w<=24;w++){let R=S.u*4+w*.035;x.push(S.x+Math.sin(w*.9)*.07+S.a*R*.3,.2+R,S.z+Math.cos(w*.9)*.02)}v.set(x),v.material.color.set(n[m.g])})},read(y){let g=t[y.g],m=y.V/.02585;return[[["Colour of the light","I\u015F\u0131\u011F\u0131n dalga boyu"],be(1239.84/g,0)+" nm"],[["Current against the leak I\u2080","S\u0131z\u0131nt\u0131 ak\u0131m\u0131 I\u2080\u2019a g\xF6re ak\u0131m"],be((m>1,Math.exp(m)-1))],[["Step that is left","Kalan basamak"],be(Math.max(0,g-.25-y.V))+" eV"]]}}}});mt("sc",{title:["A magnet floats","M\u0131knat\u0131s havada durur"],intro:["Cool the disk. Below its limit it pushes every field line out, and the magnet above it is carried by its own mirror image.","Diski so\u011Fut. S\u0131n\u0131r\u0131n alt\u0131nda b\xFCt\xFCn alan \xE7izgilerini d\u0131\u015Far\u0131 iter ve \xFCst\xFCndeki m\u0131knat\u0131s\u0131 kendi ayna g\xF6r\xFCnt\xFCs\xFC ta\u015F\u0131r."],note:["Real calculation for a flat, perfect superconductor: the field of the magnet plus the field of a mirror magnet. The height is where the push equals the weight. The disk is drawn finite, calculated as endless.","D\xFCz ve kusursuz \xFCst\xFCn iletken i\xE7in ger\xE7ek hesap: m\u0131knat\u0131s\u0131n alan\u0131 art\u0131 ayna m\u0131knat\u0131s\u0131n alan\u0131. Y\xFCkseklik, itmenin a\u011F\u0131rl\u0131\u011Fa e\u015Fit oldu\u011Fu yerdir. Disk sonlu \xE7izildi, sonsuz hesapland\u0131."],cam:[0,1.8,6.5],params:[{k:"T",label:["Temperature","S\u0131cakl\u0131k"],min:4,max:140,step:1,def:120,d:0,unit:"K"},{k:"m",label:["Strength of the magnet","M\u0131knat\u0131s\u0131n g\xFCc\xFC"],min:.5,max:2,step:.05,def:1}],presets:[{name:["Warm","Il\u0131k"],set:{T:120}},{name:["In liquid nitrogen","S\u0131v\u0131 azotta"],set:{T:77}}],predict:[{q:["The magnet lies on the warm disk. Now the disk is cooled below its limit. What happens?","M\u0131knat\u0131s \u0131l\u0131k diskin \xFCst\xFCnde duruyor. Disk s\u0131n\u0131r\u0131n\u0131n alt\u0131na so\u011Futulursa?"],o:[["nothing, the magnet did not move","hi\xE7bir \u015Fey, m\u0131knat\u0131s k\u0131p\u0131rdamad\u0131"],["it lifts off","havalan\u0131r"]],a:1,set:{T:77},why:["A perfect conductor would only keep the old field. A superconductor throws it out: the Meissner effect.","Yaln\u0131zca kusursuz bir iletken eski alan\u0131 korurdu. \xDCst\xFCn iletken alan\u0131 d\u0131\u015Far\u0131 atar: Meissner etkisi."]}],sym:[["\\vec B","B",["the field lines","alan \xE7izgileri"]],["T_c","d",["the disk: 93 K for YBCO","disk: YBCO i\xE7in 93 K"]]],make(s,e){let t=s.cyl(2.2,.35,2239044,{rough:.4,seg:64},"d");t.position.y=-1.4;let n=new Le.Group;s.add(n),s.cyl(.42,.16,N.bad,{to:n}).position.y=.08,s.cyl(.42,.16,N.re,{to:n}).position.y=-.08;let i=Array.from({length:32},()=>s.line(null,N.gold,1.7,{op:.7},"B")),r=s.points(200,{size:.35,op:.25}),a=Dn(2),o=-1,l=0,c=-1.22,d=(f,p,y,g)=>{let m=[0,0,0];for(let[_,b]of[[p,1],[2*c-p,g?-1:0]]){if(!b)continue;let v=f[0],M=f[1]-_,S=f[2],x=Math.hypot(v,M,S)+.05,w=3*M/x**5;m[0]+=b*y*w*v,m[1]+=b*y*(w*M-1/x**3),m[2]+=b*y*w*S}return m},h=(f,p)=>{let y=0;for(let g=0;g<8;g++)for(let m=0;m<4;m++){let _=g*Vn/4+.2,b=.08+.1*m,v=[b*Math.cos(_),o+.22,b*Math.sin(_)],M=[v.slice()];for(let S=0;S<260;S++){let x=d(v,o,f.m,p),w=Math.hypot(...x)||1;if(v=v.map((R,E)=>R+x[E]/w*.055),Math.hypot(v[0],v[1]-o,v[2])<.18&&S>8||Math.hypot(...v)>6)break;M.push(v.slice())}i[y++].set(M)}},u=null;return{update(f){l=f.T<93?c+.18+.62*Math.sqrt(f.m)*(1-(f.T/93)**4)**.25:c+.17,u=null},tick(f,p,y){let g=y.T<93,m=o;o+=(l-o)*Math.min(1,p*3||1);let _=o+(g?Math.sin(f*2)*.015:0);n.position.y=_,n.rotation.y=g?f*.8:0,(u!==g||Math.abs(m-o)>.002)&&(h(y,g),u=g),t.material.color.set(g?4087720:2239044);for(let b=0;b<200;b++){let v=b*2.4,M=(b/200+f*.03)%1;r.put(b,g||y.T<100?2.3*Math.sqrt(M)*Math.cos(v):99,-1.15-.5*M*M,2.3*Math.sqrt(M)*Math.sin(v),10466520)}r.done()},read(f){return[[["State of the disk","Diskin durumu"],f.T<93?["superconducting","\xFCst\xFCn iletken"]:["ordinary","s\u0131radan"]],[["Limit of YBCO","YBCO\u2019nun s\u0131n\u0131r\u0131"],"93 K"],[["Resistance","Diren\xE7"],f.T<93?["exactly zero","tam s\u0131f\u0131r"]:["not zero","s\u0131f\u0131r de\u011Fil"]]]}}}});var Cp=[["e\u207B",511e-6,-1],["\u03BC\u207B",.10566,-1],["\u03C0\u207A",.13957,1],["p",.93827,1],["\u03B3",0,0],["n",.93957,0]];mt("detector",{title:["Inside a detector","Dedekt\xF6r\xFCn i\xE7inde"],intro:["A magnet bends the charged ones, the layers stop them one by one. From the bend and the last layer you can tell who it was.","M\u0131knat\u0131s y\xFCkl\xFCleri b\xFCker, katmanlar onlar\u0131 s\u0131rayla durdurur. B\xFCk\xFClme ve son katmandan kim oldu\u011Funu anlars\u0131n."],note:["The bend is calculated: r = p/(0.3 B). Where a particle ends follows the usual rule for each kind. Sizes and showers are simplified.","B\xFCk\xFClme hesapt\u0131r: r = p/(0,3 B). Bir par\xE7ac\u0131\u011F\u0131n nerede durdu\u011Fu, t\xFCr\xFCn\xFCn bilinen kural\u0131n\u0131 izler. Boyutlar ve sa\u011Fanaklar basitle\u015Ftirilmi\u015Ftir."],cam:[2.5,3.5,7],loop:3,params:[{k:"w",type:"select",label:["Particle","Par\xE7ac\u0131k"],def:1,of:[[0,["electron","elektron"]],[1,["muon","m\xFCon"]],[2,["pion","pion"]],[3,["proton","proton"]],[4,["photon","foton"]],[5,["neutron","n\xF6tron"]],[6,["secret: who am I?","gizli: ben kimim?"]]]},{k:"p",label:["Momentum","Momentum"],min:.5,max:20,step:.5,def:4,unit:"GeV/c",d:1},{k:"B",label:["Magnetic field","Manyetik alan"],min:0,max:4,step:.2,def:2,unit:"T",d:1}],predict:[{q:["A track bends, crosses all layers and leaves. Which particle?","Bir iz b\xFCk\xFCl\xFCr, b\xFCt\xFCn katmanlar\u0131 ge\xE7er ve \xE7\u0131kar. Hangi par\xE7ac\u0131k?"],o:[["an electron","elektron"],["a muon","m\xFCon"],["a photon","foton"]],a:1,set:{w:1,p:6},why:["Heavy enough not to shower, and blind to the strong force. That is why the muon rooms are on the outside.","Sa\u011Fanak yapmayacak kadar a\u011F\u0131r ve g\xFC\xE7l\xFC kuvveti duymaz. M\xFCon odalar\u0131 bu y\xFCzden en d\u0131\u015Ftad\u0131r."]}],sym:[["r","tr",["the bend of the track","izin b\xFCk\xFClmesi"]],["B","mag",["the magnet","m\u0131knat\u0131s"]]],make(s,e){let t=[1.1,1.7,2.3,3.1],n=[3096439,3111514,9067055,5857663];t.forEach((h,u)=>{let f=s.shape(new Le.CylinderGeometry(h,h,3.6,64,1,!0,.6,Gt*.72),n[u],{op:.28},u===0?"mag":null);f.rotation.x=Vn/2}),[["tracker","iz odas\u0131"],["light layer (ECAL)","\u0131\u015F\u0131k katman\u0131 (ECAL)"],["heavy layer (HCAL)","a\u011F\u0131r katman (HCAL)"],["muon rooms","m\xFCon odalar\u0131"]].forEach((h,u)=>s.text(dt(h),[0,t[u]+.02,1.95],{h:.2,c:12173526}));let i=Array.from({length:3},()=>s.line(null,N.gold,3.5,{},"tr")),r=s.points(400,{size:.1}),a=s.ball(.06,16777215,{emi:1}),o=Dn(8),l=0,c=[],d=h=>h.w<6?h.w:[2,1,0,3,4,5][Math.floor(l*6)];return{hold:1,update(h,u){(u==="w"||!u)&&(l=(l*7.3+.37)%1),c=[];let f=d(h),[,p,y]=Cp[f],g=y&&h.B?h.p/(.3*h.B)*1.1/1.15:1e6;this.w=f;let m=[1.45,3.9,2.1,2.15,1.45,2.15][f];this.tr=[];for(let[_,b]of[[0,0],[1,2.2],[2,4.1]]){let v=.5+b,M=[],S=(_-1)*.25;for(let x=0;x<4.2;x+=.05){let w=x/g*y*-1,R,E;if(y&&h.B){let L=g;R=L*Math.sin(x/L),E=y*L*(1-Math.cos(x/L))}else R=x,E=0;let I=R*Math.cos(v)-E*Math.sin(v),D=R*Math.sin(v)+E*Math.cos(v);if(Math.hypot(I,D)>m)break;M.push([I,D,S*x])}if(this.tr.push(M),f!==1&&M.length){let x=M.at(-1),w=f===0||f===4?70:100,R=f===0||f===4?.13:.28;for(let E=0;E<w;E++)c.push([x[0]+jn(o)*R,x[1]+jn(o)*R,x[2]+jn(o)*R,_])}}},tick(h,u,f){let p=St(h/1.6,0,1);this.tr.forEach((g,m)=>{let _=Math.max(2,Math.floor(g.length*p)),b=i[m],v=!Cp[this.w][2];b.set(g.slice(0,_)),b.material.opacity=v?.18:1,b.material.color.set(N.gold)});let y=0;if(p>=1)for(let g of c)y<(h-1.6)*600&&r.put(y++,g[0],g[1],g[2],[0,4].includes(this.w)?N.good:N.im);r.done(y)},read(h){let[u,f,p]=Cp[this.w],y=p&&h.B?h.p/(.3*h.B):1/0;return[[["Particle","Par\xE7ac\u0131k"],h.w===6?["look and guess","bak ve tahmin et"]:u],[["Radius of the bend","B\xFCk\xFClme yar\u0131\xE7ap\u0131"],isFinite(y)?be(y,1)+" m":["straight","d\xFCz"]],...h.w===6?[]:[[["Energy","Enerji"],be(Math.hypot(h.p,f),3)+" GeV"],[["Speed","H\u0131z"],be(h.p/Math.hypot(h.p,f)*100,3)+"% c"]]]}}}});mt("quanta",{title:["A particle is a wobble of a field","Par\xE7ac\u0131k, alan\u0131n titre\u015Fimidir"],intro:["The field is a mattress of springs. Tap it: a wobble runs away. Its smallest possible portion is what we call a particle.","Alan, yaylardan bir \u015Filtedir. Dokun: bir titre\u015Fim yay\u0131l\u0131r. Onun m\xFCmk\xFCn olan en k\xFC\xE7\xFCk porsiyonuna par\xE7ac\u0131k deriz."],note:["Real motion of 60 \xD7 60 coupled points. The mattress behaves like the field; the step to smallest portions needs quantum mechanics and is not drawn.","60 \xD7 60 ba\u011Fl\u0131 noktan\u0131n ger\xE7ek hareketi. \u015Eilte alan gibi davran\u0131r; en k\xFC\xE7\xFCk porsiyona ge\xE7i\u015F kuantum mekani\u011Fi ister ve \xE7izilmemi\u015Ftir."],cam:[3.5,4.5,5.5],params:[{k:"m",label:["Mass: springs to the floor","K\xFCtle: zemine ba\u011Fl\u0131 yaylar"],min:0,max:3,step:.1,def:0},{k:"hit",type:"button",label:["Tap in the middle","Ortas\u0131na dokun"]},{k:"wave",type:"button",label:["Send a wave packet","Dalga paketi g\xF6nder"]}],predict:[{q:["Tie every point to the floor with a spring. How does the wobble change?","Her noktay\u0131 bir yayla zemine ba\u011Fla. Titre\u015Fim nas\u0131l de\u011Fi\u015Fir?"],o:[["it runs faster","daha h\u0131zl\u0131 gider"],["it runs slower and stays behind","yava\u015Flar ve geride kal\u0131r"],["no change","de\u011Fi\u015Fmez"]],a:1,set:{m:2.5},why:["The springs to the floor are the mass. Without them every wobble runs at one speed, like light.","Zemine ba\u011Fl\u0131 yaylar k\xFCtledir. Onlar yoksa her titre\u015Fim \u0131\u015F\u0131k gibi tek h\u0131zla gider."]}],sym:[["\\phi","f",["the field, a number at every place","alan, her noktada bir say\u0131"]],["m","fl",["the springs to the floor","zemine ba\u011Fl\u0131 yaylar"]]],make(s,e){let n=s.sheet(60,60,6,6,{rough:.35},"f"),i=new Float32Array(3600),r=new Float32Array(3600),a=new Le.Group;s.add(a,"fl");for(let c=0;c<7;c++)for(let d=0;d<7;d++){let h=[];for(let u=0;u<=24;u++)h.push(-2.7+c*.9+.05*Math.sin(u*1.7),-1.4+1.4*u/24,-2.7+d*.9+.05*Math.cos(u*1.7));s.line(h,N.dim,1,{to:a,op:.6})}let o=(c,d)=>d*60+c,l=(c,d,h=1.6)=>{for(let u=1;u<59;u++)for(let f=1;f<59;f++)i[o(f,u)]+=h*Math.exp(-((f-c)**2+(u-d)**2)/7)};return l(60/2,60/2),{update(c){a.visible=c.m>0},act(c,d){if(c==="hit")l(60/2,60/2);else{i.fill(0),r.fill(0);let h=Math.sqrt(.9*.9+d.m*d.m*.02);for(let u=1;u<59;u++)for(let f=1;f<59;f++){let p=1.1*Math.exp(-((f-14)**2+(u-30)**2)/40);i[o(f,u)]=p*Math.cos(.9*f),r[o(f,u)]=p*h*Math.sin(.9*f)}}},tap(c){let d=c.intersectObject(n)[0];d&&l((d.point.x+3)/6*59,(d.point.z+3)/6*59)},tick(c,d,h){let u=d?Math.max(1,Math.round(d*60*1)):0,f=h.m*h.m*.02;for(let p=0;p<u*2;p++){let y=.35;for(let g=1;g<59;g++)for(let m=1;m<59;m++){let _=o(m,g);r[_]+=y*(i[_-1]+i[_+1]+i[_-60]+i[_+60]-4*i[_]-f*i[_])}for(let g=0;g<3600;g++)r[g]*=.9994,i[g]+=y*r[g]}for(let p=0;p<60;p++)for(let y=0;y<60;y++){let g=i[o(y,p)];n.put(y,p,St(g,-1.5,1.5),yr(g>0?N.re:N.im).multiplyScalar(.2+Math.min(.8,Math.abs(g)*1.5)))}n.done()},read(c){return[[["Lowest frequency possible","M\xFCmk\xFCn olan en d\xFC\u015F\xFCk frekans"],c.m?be(c.m*Math.sqrt(.02),3)+dt([" (not zero: mass)"," (s\u0131f\u0131r de\u011Fil: k\xFCtle)"]):"0"],[["Like","Benzeri"],c.m?["an electron: heavy, slow","elektron: a\u011F\u0131r, yava\u015F"]:["light: no mass, one speed","\u0131\u015F\u0131k: k\xFCtlesiz, tek h\u0131z"]]]}}},plot(s){let e=s.m*s.m*.02;return{x:[0,2],y:[0,2.2],xl:["wave number k (momentum)","dalga say\u0131s\u0131 k (momentum)"],yl:["frequency (energy)","frekans (enerji)"],s:[{f:t=>Math.sqrt(e+4*Math.sin(t/2)**2),c:N.prob},{f:t=>t,c:N.dim,dash:[4,4]}]}}});mt("light",{title:["Space-time and the light cone","Uzay-zaman ve \u0131\u015F\u0131k konisi"],intro:["Time runs up, space lies flat. Get into a moving train and watch events slide, while the cone of light stays.","Zaman yukar\u0131 akar, uzay d\xFCz yatar. Hareket eden trene bin: olaylar kayar, \u0131\u015F\u0131k konisi yerinde kal\u0131r."],note:["Real calculation: the Lorentz transformation, with c = 1. Two directions of space are drawn, the third is left out.","Ger\xE7ek hesap: Lorentz d\xF6n\xFC\u015F\xFCm\xFC, c = 1. Uzay\u0131n iki y\xF6n\xFC \xE7izildi, \xFC\xE7\xFCnc\xFCs\xFC b\u0131rak\u0131ld\u0131."],cam:[5,2.5,6],time:!1,params:[{k:"v",label:["Speed of your train","Treninin h\u0131z\u0131"],min:-.95,max:.95,step:.01,def:0,unit:"c"},{k:"x",label:["Event: place","Olay: yer"],min:-2.5,max:2.5,step:.1,def:1.5},{k:"t",label:["Event: time","Olay: zaman"],min:-2.5,max:2.5,step:.1,def:1}],presets:[{name:["Same time, two places","Ayn\u0131 an, iki yer"],set:{v:.6,x:2,t:0}},{name:["Inside the cone","Koninin i\xE7inde"],set:{v:.6,x:.8,t:2}}],predict:[{q:["An event lies outside the cone, at time 1. Can a fast enough train see it happen before \u201Chere and now\u201D?","Koninin d\u0131\u015F\u0131nda, zaman\u0131 1 olan bir olay. Yeterince h\u0131zl\u0131 bir tren onu \u201Cburada ve \u015Fimdi\u201Dden \xF6nce g\xF6rebilir mi?"],o:[["yes","evet"],["no, order is order","hay\u0131r, s\u0131ra s\u0131rad\u0131r"]],a:0,set:{x:2.2,t:1,v:.7},why:["Outside the cone no signal can connect the two, so their order means nothing. Inside, the order is the same for all.","Koninin d\u0131\u015F\u0131nda ikisini hi\xE7bir sinyal ba\u011Flayamaz; s\u0131ralar\u0131 anlam ta\u015F\u0131maz. \u0130\xE7eride s\u0131ra herkes i\xE7in ayn\u0131d\u0131r."]}],sym:[["s^2","hy",["the interval: the same for everyone","aral\u0131k: herkes i\xE7in ayn\u0131"]],["c","cone",["the cone of light","\u0131\u015F\u0131k konisi"]]],make(s,e){for(let h of[1,-1]){let u=s.shape(new Le.ConeGeometry(2.8,2.8,64,1,!0),N.gold,{op:.2},"cone");u.position.y=h*1.4,h>0&&(u.rotation.x=Vn)}s.axes([[[1,0,0],"x"],[[0,0,-1],"y"],[[0,1,0],"t"]],{len:3.1,both:!0});let t=s.ball(.12,N.im,{emi:.8}),n=s.line(null,N.re,3.5),i=s.line(null,N.prob,3.5),r=s.line(null,N.violet,2.5,{},"hy"),a=s.ball(.08,N.dim),o=Array.from({length:14},()=>s.line(null,N.dim,1,{op:.45})),l=s.text("t'",[0,0,0],{c:N.re}),c=s.text("x'",[0,0,0],{c:N.prob}),d=(h,u,f)=>{let p=1/Math.sqrt(1-f*f);return[p*(h-f*u),p*(u-f*h)]};return{update(h){let[u,f]=d(h.x,h.t,h.v);t.position.set(St(u,-4,4),St(f,-4,4),0),a.position.set(h.x,h.t,0);let p=-h.v,y=2.9;n.set([[-p*0,0,0],[0,y,0]]),i.set([[-y,0,0],[y,0,0]]);let g=d(0,2.4,h.v),m=d(2.4,0,h.v);n.set([[-g[0],-g[1],0],[g[0],g[1],0]]),i.set([[-m[0],-m[1],0],[m[0],m[1],0]]),l.position.set(g[0],g[1]+.25,0),c.position.set(m[0]+.25,m[1],0);let _=0;for(let M=-3;M<=3;M++){let S=M*.8,x=d(S,-2.4,h.v),w=d(S,2.4,h.v),R=d(-2.4,S,h.v),E=d(2.4,S,h.v);o[_++].set([[...x,0],[...w,0]]),o[_++].set([[...R,0],[...E,0]])}let b=h.t*h.t-h.x*h.x,v=[];if(Math.abs(b)>.02){for(let M=-60;M<=60;M++){let S=M/60*1.6,x=Math.sqrt(Math.abs(b));v.push(b>0?[x*Math.sinh(S),Math.sign(h.t)*x*Math.cosh(S),0]:[Math.sign(h.x)*x*Math.cosh(S),x*Math.sinh(S),0])}r.set(v.filter(M=>Math.hypot(...M)<4))}else r.visible=!1},read(h){let[u,f]=d(h.x,h.t,h.v),p=h.t**2-h.x**2;return[[["On the platform: x, t","Peronda: x, t"],be(h.x,1)+", "+be(h.t,1)],[["On the train: x\u2032, t\u2032","Trende: x\u2032, t\u2032"],be(u)+", "+be(f)],[["Interval t\xB2 \u2212 x\xB2, both","Aral\u0131k t\xB2 \u2212 x\xB2, ikisinde"],be(p)],[["Kind","T\xFCr\xFC"],Math.abs(p)<.02?["on the cone: light","koni \xFCzerinde: \u0131\u015F\u0131k"]:p>0?["inside: cause possible","i\xE7eride: sebep olabilir"]:["outside: no cause","d\u0131\u015Far\u0131da: sebep olamaz"]],["\u03B3",1/Math.sqrt(1-h.v**2)]]}}}});mt("gwave",{title:["A gravitational wave passes","K\xFCtle\xE7ekim dalgas\u0131 ge\xE7er"],intro:["Two black holes circle each other. Space itself is stretched one way and squeezed the other, and a detector compares two arms.","\u0130ki kara delik birbirinin \xE7evresinde d\xF6ner. Uzay\u0131n kendisi bir y\xF6nde uzar, \xF6tekinde k\u0131sal\u0131r; dedekt\xF6r iki kolunu kar\u015F\u0131la\u015Ft\u0131r\u0131r."],note:["The rhythm is real: the leading formula for two circling masses, slowed down 40 times. The stretching is drawn about 10\xB2\u2070 times too large.","Ritim ger\xE7ektir: d\xF6nen iki k\xFCtle i\xE7in ba\u015Ftaki form\xFCl, 40 kat yava\u015Flat\u0131lm\u0131\u015F. Uzama yakla\u015F\u0131k 10\xB2\u2070 kat b\xFCy\xFCt\xFClm\xFC\u015Ft\xFCr."],cam:[4.5,3.5,6],loop:8,params:[{k:"M",label:["Mass of each hole","Her deli\u011Fin k\xFCtlesi"],min:5,max:60,step:1,def:32,d:0,unit:["suns","G\xFCne\u015F"]},{k:"amp",label:["Drawn stretching","\xC7izilen uzama"],min:.05,max:.4,step:.01,def:.2}],predict:[{q:["Heavier holes: is the last tone higher or lower?","Daha a\u011F\u0131r delikler: son ton daha tiz mi, daha pes mi?"],o:[["higher","tiz"],["lower","pes"]],a:1,set:{M:60},why:["Heavier holes are larger, so they touch earlier, at a slower turn. The mass can be read from the tone.","A\u011F\u0131r delikler daha b\xFCy\xFCkt\xFCr; daha erken, daha yava\u015F d\xF6nerken temas ederler. K\xFCtle tondan okunur."]}],sym:[["h","r",["the stretching of space","uzay\u0131n uzamas\u0131"]],["f","bh",["the tone: twice the turns per second","ton: saniyedeki d\xF6n\xFC\u015F\xFCn iki kat\u0131"]]],make(s,e){let t=[s.ball(.3,329226,{rough:.2},"bh"),s.ball(.3,329226,{rough:.2},"bh")],n=[s.ring(.31,N.gold,{w:.02}),s.ring(.31,N.gold,{w:.02})],i=s.sheet(80,80,9,9,{op:.8,rough:.5});i.position.y=-.8;let r=48,a=Array.from({length:r},()=>s.ball(.05,N.prob,{seg:10},"r")),o=s.line(null,N.re,4),l=s.line(null,N.im,4),c=f=>f.M*Math.pow(.25,.6)*Math.pow(2,1)*4925e-9,d=(f,p)=>1/Vn*Math.pow(5/(256*Math.max(p,1e-4)),3/8)*Math.pow(c(f),-5/8),h=(f,p)=>-2*Math.pow(Math.max(p,1e-4)/(5*c(f)),5/8),u=f=>4400/(2*f.M);return{hold:0,tick(f,p,y){let g=u(y),m=5/256*Math.pow(Vn*g,-8/3)*Math.pow(c(y),-5/3),_=Math.max(0,(6.8-f)/40)+m,b=f>6.8,v=b?Math.exp(-(f-6.8)*2.6):1,M=h(y,_)+(b?(f-6.8)*g/40*Gt:0),S=d(y,_),x=St(1.5*Math.pow(S/g,-2/3),.28,2.6);this.f=b?0:S,this.h=Math.cos(M)*Math.pow(S/g,2/3)*v;let w=M/2;t.forEach((E,I)=>{let D=b?0:x/2*(I?-1:1);E.position.set(D*Math.cos(w),0,D*Math.sin(w)),E.scale.setScalar(b?1.3:1),n[I].position.copy(E.position),n[I].scale.copy(E.scale),n[I].quaternion.copy(s.camera.quaternion)});for(let E=0;E<80;E++)for(let I=0;I<80;I++){let D=i.X(I),L=i.Z(E),B=Math.hypot(D,L)+.4,G=Math.cos(M-2*Math.atan2(L,D)-B*2.6)*Math.pow(S/g,2/3)*v*Math.min(1,B/1.2)*.6/Math.sqrt(B);i.put(I,E,G*.5,yr(G>0?N.re:N.im).multiplyScalar(.12+Math.min(.8,Math.abs(G)*2)))}i.done();let R=this.h*y.amp;for(let E=0;E<r;E++){let I=E/r*Gt;a[E].position.set(3.4+0*I,1.6+Math.sin(I)*(1+R),Math.cos(I)*(1-R))}o.set([[3.4,1.6-1-R,0],[3.4,1.6+1+R,0]]),l.set([[3.4,1.6,-1+R],[3.4,1.6,1-R]])},read(f){return[[["Tone now","\u015Eu anki ton"],this.f?be(this.f,0)+" Hz":["one hole","tek delik"]],[["Last tone before contact, about","Temastan \xF6nceki son ton, yakla\u015F\u0131k"],be(u(f),0)+" Hz"],[["Chirp mass","C\u0131v\u0131lt\u0131 k\xFCtlesi"],be(f.M*2*Math.pow(.25,.6),1)+dt([" suns"," G\xFCne\u015F"])]]},ft:d,isco:u,Mc:c}}});mt("circuit",{title:["Circuit builder","Devre kurucu"],intro:["Build a quantum circuit gate by gate. The pillars are the arrows of all answers: height is the size, colour is the direction.","Kuantum devresini kap\u0131 kap\u0131 kur. S\xFCtunlar b\xFCt\xFCn cevaplar\u0131n oklar\u0131d\u0131r: y\xFCkseklik b\xFCy\xFCkl\xFC\u011F\xFC, renk y\xF6n\xFC g\xF6sterir."],note:["Real calculation of all 2\u207F arrows, exactly what a quantum computer does by nature. \u201CNoise\u201D mixes in random answers.","B\xFCt\xFCn 2\u207F okun ger\xE7ek hesab\u0131; kuantum bilgisayar\u0131n do\u011Fal olarak yapt\u0131\u011F\u0131 i\u015F. \u201CG\xFCr\xFClt\xFC\u201D rastgele cevaplar kar\u0131\u015Ft\u0131r\u0131r."],cam:[0,4.2,7],params:[{k:"n",type:"select",label:["Qubits","K\xFCbit say\u0131s\u0131"],def:2,rebuild:1,of:[[1,"1"],[2,"2"],[3,"3"]]},{k:"q",type:"select",label:["Gate acts on qubit","Kap\u0131n\u0131n uyguland\u0131\u011F\u0131 k\xFCbit"],def:0,of:[[0,"1"],[1,"2"],[2,"3"]]},{k:"c",type:"select",label:["Only if qubit \u2026 is 1","Yaln\u0131z \u015Fu k\xFCbit 1 ise"],def:-1,of:[[-1,["no condition","ko\u015Ful yok"]],[0,"1"],[1,"2"],[2,"3"],[9,["all others","di\u011Fer hepsi"]]]},...["H","X","Z","S","T"].map(s=>({k:s,type:"button",label:[s,s]})),{k:"undo",type:"button",label:["Undo","Geri al"]},{k:"clr",type:"button",label:["Empty","Bo\u015Falt"]},{k:"run",type:"button",label:["Measure 100 times","100 kez \xF6l\xE7"]},{k:"noise",label:["Noise per gate","Kap\u0131 ba\u015F\u0131na g\xFCr\xFClt\xFC"],min:0,max:.2,step:.01,def:0},{k:"pre",type:"select",label:["Ready-made","Haz\u0131r devre"],def:"",of:[["",["none","yok"]],["bell",["Bell pair","Bell \xE7ifti"]],["ghz",["three together (GHZ)","\xFC\xE7\xFC birlikte (GHZ)"]],["grover",["Grover, 4 boxes","Grover, 4 kutu"]],["inter",["H, Z, H","H, Z, H"]],["qft",["Fourier on 3 qubits of |001\u27E9","|001\u27E9 i\xE7in 3 k\xFCbit Fourier"]]]}],predict:[{q:["H on qubit 1, then X on qubit 2 only if qubit 1 is 1. Which answers can come out?","K\xFCbit 1\u2019e H, sonra yaln\u0131z k\xFCbit 1 \u201C1\u201D ise k\xFCbit 2\u2019ye X. Hangi cevaplar \xE7\u0131kabilir?"],o:[["all four","d\xF6rd\xFC de"],["only 00 and 11","yaln\u0131z 00 ve 11"],["only 11","yaln\u0131z 11"]],a:1,set:{n:2,pre:"bell"},why:["Each qubit alone is a fair coin, but the two always agree. This is entanglement, made with two gates.","Her k\xFCbit tek ba\u015F\u0131na adil bir parad\u0131r, ama ikisi hep ayn\u0131 \xE7\u0131kar. Bu, iki kap\u0131yla yap\u0131lm\u0131\u015F dolan\u0131kl\u0131kt\u0131r."]}],sym:[["c_{00}\\dots","amp",["one arrow for every answer","her cevap i\xE7in bir ok"]]],make(s,e){let t=+e.n,n=1<<t,i=6.5/n,r=Array.from({length:n},(g,m)=>{let _=s.box(i*.6,1,.8,N.re,{},"amp"),b=(m-(n-1)/2)*i;return _.position.x=b,s.text("|"+m.toString(2).padStart(t,"0")+"\u27E9",[b,-.45,.6],{h:.36}),_}),a=Array.from({length:n},()=>s.points(100,{size:.14,glow:!1})),o=Array.from({length:n},(g,m)=>s.arrow(16777215,.025));s.box(7.4,.06,1.6,1777976).position.y=-.05;let l=[],c=wp(t),d=Array(n).fill(0),h=null,u=()=>{c=wp(t);for(let[g,m,_]of l)c=cy(c,t,g,m,_)},f=g=>{let m=hy(c),_=(1-g.noise)**l.length;return m.map(b=>_*b+(1-_)/n)},p={bell:[["H",0,[]],["X",1,[0]]],ghz:[["H",0,[]],["X",1,[0]],["X",2,[1]]],grover:[["H",0,[]],["H",1,[]],["Z",1,[0]],["H",0,[]],["H",1,[]],["X",0,[]],["X",1,[]],["Z",1,[0]],["X",0,[]],["X",1,[]],["H",0,[]],["H",1,[]]],inter:[["H",0,[]],["Z",0,[]],["H",0,[]]],qft:[["X",2,[]],["H",0,[]],["S",0,[1]],["T",0,[2]],["H",1,[]],["S",1,[2]],["H",2,[]],["X",2,[0]],["X",0,[2]],["X",2,[0]]]},y=g=>{if(!g.pre)return;let m={bell:2,ghz:3,grover:2,inter:1,qft:3}[g.pre];if(m>t){s.say(dt(["Needs "+m+" qubits.",m+" k\xFCbit gerekir."]));return}l=p[g.pre].map(_=>[_[0],_[1],_[2]]),h=null,u()};return{update(g,m){(m==="pre"||!m)&&y(g)},act(g,m){if(h=null,g==="undo")l.pop();else if(g==="clr")l=[];else if(g==="run"){let _=f(m);h=Array(n).fill(0);for(let b=0;b<100;b++){let v=Math.random(),M=0;for(;M<n-1&&(v-=_[M])>0;)M++;h[M]++}}else{let _=Math.min(+m.q,t-1),b=+m.c==9?[...Array(t).keys()].filter(v=>v!==_):+m.c>=0&&+m.c<t&&+m.c!==_?[+m.c]:[];l.push([g,_,b])}u()},tick(g,m){for(let _=0;_<n;_++){let b=Math.hypot(...c[_]);d[_]+=(b-d[_])*Math.min(1,m*6||1);let v=Math.max(.01,d[_]*2.8),M=r[_],S=Math.atan2(c[_][1],c[_][0]);M.scale.y=v,M.position.y=v/2,M.material.color.copy(za(S));let x=M.position.x;o[_].to([x,v+.45,0],b>.01?[x+.4*Math.cos(S),v+.45+.4*Math.sin(S),0]:[x,v+.45,0]);let w=h?h[_]:0;for(let R=0;R<w;R++)a[_].put(R,x-i*.22+R%5*i*.11,.06+Math.floor(R/5)*.12,.9,N.gold);a[_].done(w)}},read(g){let m=f(g);return[[["Circuit","Devre"],l.map(([_,b,v])=>(v.length?v.map(M=>M+1).join("")+"\u2192":"")+_+(b+1)).join("  ")||"\u2013"],...m.map((_,b)=>["P("+b.toString(2).padStart(t,"0")+")",be(_*100,1)+"%"+(h?"  \xB7  "+h[b]:"")])]}}}});mt("paths",{title:["All ways at once","B\xFCt\xFCn yollar birden"],intro:["Take every way from A to B, give each one a small arrow, and add them. Only the ways near the straight one point together.","A\u2019dan B\u2019ye b\xFCt\xFCn yollar\u0131 al, her birine k\xFC\xE7\xFCk bir ok ver ve topla. Yaln\u0131zca d\xFCz yola yak\u0131n olanlar ayn\u0131 y\xF6ne bakar."],note:["Real calculation for ways with one bend, free particle. The full sum has bends at every moment. The chain of arrows on the right is the famous Cornu spiral.","Tek b\xFCk\xFCml\xFC yollar i\xE7in ger\xE7ek hesap, serbest par\xE7ac\u0131k. Tam toplamda her anda b\xFCk\xFCm vard\u0131r. Sa\u011Fdaki ok zinciri \xFCnl\xFC Cornu sarmal\u0131d\u0131r."],cam:[.6,2,8.5],time:!1,params:[{k:"h",label:["\u0127 (how quantum the world is)","\u0127 (d\xFCnyan\u0131n kuantumlulu\u011Fu)"],min:.05,max:1,step:.01,def:.35},{k:"w",label:["Ways up to this far aside","Yana do\u011Fru en uzak yol"],min:.2,max:3,step:.05,def:3},{k:"n",label:["Number of ways","Yol say\u0131s\u0131"],min:11,max:161,step:2,def:101,d:0}],predict:[{q:["\u0127 becomes very small, as for a football. Which ways still count?","\u0127 \xE7ok k\xFC\xE7\xFCl\xFCr, bir futbol topu i\xE7in oldu\u011Fu gibi. Hangi yollar say\u0131l\u0131r?"],o:[["all of them","hepsi"],["only those right next to the straight one","yaln\u0131z d\xFCz yolun hemen yan\u0131ndakiler"],["none","hi\xE7biri"]],a:1,set:{h:.05,w:3},why:["Far ways have arrows that turn wildly and cancel. What remains is the one path of Newton.","Uzak yollar\u0131n oklar\u0131 \xE7\u0131lg\u0131nca d\xF6ner ve birbirini siler. Geriye Newton\u2019un tek yolu kal\u0131r."]}],sym:[["S","p",["the action: it sets the turn of the arrow","eylem: okun d\xF6n\xFC\u015F\xFCn\xFC belirler"]],["\\sum","sum",["the sum of all arrows","b\xFCt\xFCn oklar\u0131n toplam\u0131"]]],make(s,e){s.ball(.12,N.gold,{emi:1}).position.set(-4.5,0,0),s.ball(.12,N.gold,{emi:1}).position.set(1.2,0,0),s.text("A",[-4.5,.4,0]),s.text("B",[1.2,.4,0]);let t=Array.from({length:161},()=>s.line(null,16777215,1.6,{op:.5},"p")),n=s.line(null,16777215,3,{vc:!0}),i=s.arrow(N.gold,.04,"sum"),r=0;return{update(a){let o=a.n,l=0,c=0,d=[3.4,-.6,0],h=[],u=[],f=1,p=[];for(let m=0;m<161;m++){if(m>=o){t[m].visible=!1;continue}let _=(m/(o-1)*2-1)*a.w,b=(4+_*_)/2+(4+_*_)/2-4,v=b/a.h,M=za(v);t[m].set([[-4.5,0,0],[-1.65,_*.9,0],[1.2,0,0]]),t[m].material.color.copy(M),t[m].material.opacity=.25+.5*Math.exp(-_*_/(2*a.h)),p.push([Math.cos(v),Math.sin(v),M.r,M.g,M.b])}{let m=0,_=0,b=.1;for(let v of p)m+=v[0],_+=v[1],b=Math.max(b,Math.hypot(m,_));f=Math.min(2.6/b,30/o)}let y=3.4,g=-.6;u.push(y,g,0);for(let m of p)y+=m[0]*f,g+=m[1]*f,l+=m[0],c+=m[1],u.push(y,g,0),h.push(m[2],m[3],m[4]);h.unshift(...h.slice(0,3)),n.set(u,h),i.to([3.4,-.6,0],[y,g,0]),r=Math.hypot(l,c)/o},read(a){return[[["Length of the sum / all aligned","Toplam\u0131n boyu / hepsi ayn\u0131 y\xF6nde olsayd\u0131"],be(r*100,1)+"%"],[["Ways that count reach aside about","Say\u0131lan yollar\u0131n yana uzakl\u0131\u011F\u0131, yakla\u015F\u0131k"],be(Math.sqrt(a.h*Vn/1))]]}}}});globalThis.QZLAB={mount:_p,setLang:ny,webgl:nd,L:dt,order:yp,info:s=>gr[s]&&{id:s,title:gr[s].title,intro:gr[s].intro,predict:gr[s].predict||[]}};})();
