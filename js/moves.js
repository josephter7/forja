// Fichas de ejercicios: músculo, dibujo y claves de técnica.
// Cada dibujo es una pose descrita con ángulos (0 = derecha, 90 = abajo, -90 = arriba). La misma figura
// los dibuja todos, así comparten proporciones y estilo. El suelo está en y = 143.
//   v: 'f' de frente (sin v, de perfil mirando a la derecha)   h: cadera [x, y]   t: torso   hd: cabeza
//   a: [brazo, antebrazo, escala, escala]   l: [muslo, pantorrilla, escala, escala]   ft: pie   hn: mano
//   f: punto donde apoya el tobillo (calcula l)   b: brazo izquierdo de frente, si es distinto   su: hombros arriba
//   g: lo que cambia en la posición inicial (se dibuja atenuada)   p: qué punto traza la flecha
//   x: trazo extra del cuerpo (la otra pierna o el otro brazo)   lb: pierna izquierda de frente   r: boca abajo   nf: sin suelo
//   ar: flecha fija [x, y, x, y], para recorridos muy cortos
//   one: trabaja un solo brazo (1), o los dos con una sola polea (2)
//   m: músculos en dorado   k: lo que lleva la mano   c: polea [x, y]   pad: apoyos   q: resto de la máquina
const FIG={
pinc:{h:[104,112],t:-145,a:[-88,-90],l:[-4,86],g:{a:[28,-90]},m:'pec',k:'db',pad:'back seat',q:'M84 112V143M118 122V143'},
latp:{v:'f',h:[120,80],a:[-4,-4],b:[80,84],l:[84,88],g:{a:[82,100]},m:'delt',one:1,k:'cab',c:[62,137],q:'M62 143V20'},
pmaq:{h:[92,108],t:-94,a:[4,0],l:[2,88],g:{a:[112,-4]},m:'pec',k:'grip',pad:'back seat',q:'M80 118V143M106 118V143'},
gems:{h:[88,92],t:-90,a:[62,20],l:[-9,86],ft:48,g:{l:[7,89],ft:-14},m:'calf',ar:[96,134,96,116],pad:'seat knee',q:'M80 102V143M118 143V139H146V143'},
peck:{v:'f',h:[120,94],a:[62,196,.72,.88],l:[78,92,.45],g:{a:[-6,-8]},m:'pec',pad:'seat'},
tsob:{h:[122,80],t:-80,a:[-72,-68],l:[78,100],g:{a:[-72,-200]},m:'tri',k:'cab',c:[52,128],q:'M52 143V20'},
apin:{v:'f',h:[120,80],a:[14,206,.72,.92],l:[80,88],g:{a:[48,44]},m:'pecUp',k:'cab',c:[196,134],q:'M196 143V20M44 143V20'},
tcue:{h:[104,80],t:-80,a:[96,84],l:[82,98],g:{a:[96,-32]},m:'tri',k:'cab',c:[160,18],q:'M160 143V12'},
jal:{v:'f',h:[120,94],a:[58,-76],l:[74,92,.45],g:{a:[-62,-74]},m:'lat',k:'wide',c:[120,-4],pad:'seat'},
crm:{h:[96,108],t:-52,hd:-28,a:[52,-40],l:[2,88],g:{t:-92,hd:-92,a:[20,-62]},m:'abs',p:'neck',k:'grip',pad:'seat',q:'M84 118V143M110 118V143'},
rpa:{h:[84,86],t:-38,hd:-30,a:[172,92],l:[66,118],g:{a:[92,90]},m:'lat',k:'db',pad:'chest',q:'M112 80L126 143M96 143H142'},
enc:{v:'f',h:[120,80],su:5,a:[84,90],l:[84,88],g:{su:-3},m:'trap',k:'db',ar:[162,66,162,46]},
pull:{h:[92,82],t:-62,hd:-50,a:[98,84],l:[78,104],g:{a:[-34,-26]},m:'lat',k:'cab',c:[186,16],q:'M186 143V10'},
cinc:{h:[112,108],t:-122,a:[92,-34],l:[-2,86],g:{a:[94,88]},m:'bi',k:'db',pad:'back seat',q:'M96 116V143M126 118V143'},
rpol:{h:[82,112],t:-94,a:[122,2],l:[-16,20],ft:-70,g:{t:-84,a:[12,6]},m:'lat',k:'cab',c:[204,84],pad:'seat',q:'M204 143V50M72 122V143M100 122V143M146 122V98'},
cpre:{h:[86,106],t:-78,a:[48,-66],l:[2,88],g:{a:[48,40]},m:'bi',k:'bar',pad:'seat arm',q:'M76 116V143M122 96V143'},
phm:{v:'f',h:[120,94],a:[-72,-98],l:[74,92,.45],g:{a:[32,-92]},m:'delt',k:'grip',pad:'seat'},
pal:{v:'f',h:[112,80],a:[66,200,.75,.8],l:[80,88],m:'abs',one:2,k:'cab',c:[192,50],q:'M192 143V12'},
latm:{v:'f',h:[120,94],a:[-2,58,1,.6],l:[74,92,.45],g:{a:[78,58,1,.6]},m:'delt',p:'elbow',k:'elbow',pad:'seat'},
rod:{h:[112,82],t:-90,a:[84,0],l:[-12,84],g:{l:[88,96]},m:'abs',p:'knee',pad:'back',q:'M98 143V20M98 69H138'},
latd:{v:'f',h:[120,80],a:[-3,3],l:[84,88],g:{a:[80,86]},m:'delt',k:'db'},
crp:{h:[92,104],t:-22,hd:14,a:[62,-62],l:[88,180],ft:180,g:{t:-68,hd:-58,a:[24,-98]},m:'abs',p:'neck',k:'cab',c:[172,14],q:'M172 143V10'},
pinv:{v:'f',h:[120,94],a:[-4,-6],l:[78,92,.45],g:{a:[62,196,.72,.88]},m:'delt',k:'grip',pad:'seat'},
rext:{v:'f',h:[120,80],a:[86,-8],b:[80,86],l:[84,88],g:{a:[86,186]},m:'delt',one:1,k:'cab',c:[50,60],q:'M50 143V20'},
pre:{h:[92,116],t:-142,a:[52,20],f:[137,75],ft:-128,g:{f:[120,90]},m:'quad',p:'ankle',pad:'back seat',q:'M84 126V143M148 87L126 60M110 143L200 68'},
gemp:{h:[112,66],t:-90,a:[64,-66],l:[89,91],ft:52,g:{h:[112,78],ft:-16},m:'calf',ar:[92,134,92,116],pad:'shoulder',q:'M108 143V140H140V143M64 143V18L104 16'},
rdl:{h:[92,78],t:-20,hd:-14,a:[90,90],f:[112,133],g:{h:[108,72],t:-90,hd:-90},m:'ham glute',k:'db'},
ext:{h:[88,94],t:-98,a:[74,60],l:[2,4],g:{l:[2,100]},m:'quad',p:'ankle',pad:'back seat ankle',q:'M78 104V143M108 104V143'},
cfs:{h:[84,90],t:-98,a:[60,30],l:[2,112],g:{l:[2,6]},m:'ham',p:'ankle',pad:'back seat heel',q:'M74 100V143M104 100V143'},
hip:{h:[110,100],t:181,hd:196,a:[48,20],f:[139,133],g:{h:[102,122],t:212,hd:222},m:'glute',ar:[126,136,126,118],pad:'lap',q:'M52 110H78M65 110V143'},
hack:{h:[106,98],t:-116,a:[52,-30],f:[132,130],ft:-6,g:{h:[92,72]},m:'quad',p:'hip',pad:'back',q:'M124 137H158M60 26L112 132'},
adu:{v:'f',h:[120,82],a:[72,104],l:[70,90,.9],g:{l:[24,84,.9]},m:'add',p:'knee',pad:'seat knees'},
cez:{h:[112,80],t:-90,a:[88,-52],l:[86,94],g:{a:[90,82]},m:'bi',k:'bar'},
pcer:{h:[92,108],t:-94,a:[26,6],l:[2,88],g:{a:[124,-18]},m:'tri',k:'grip',pad:'back seat',q:'M80 118V143M106 118V143'},
cmar:{h:[112,80],t:-90,a:[88,-52],l:[86,94],g:{a:[90,82]},m:'bi fore',k:'ham'},
tsom:{h:[104,104],t:-92,a:[-80,-78],l:[2,88],g:{a:[-80,-206]},m:'tri',k:'db',pad:'back seat',q:'M92 114V143M118 114V143'},
cbay:{h:[124,80],t:-86,a:[112,-36],l:[74,98],g:{a:[118,108]},m:'bi',k:'cab',c:[50,132],q:'M50 143V20'},
tbv:{h:[104,80],t:-80,a:[96,84],l:[82,98],g:{a:[96,-32]},m:'tri',k:'cab ham',c:[160,18],q:'M160 143V12'},
cinv:{h:[112,80],t:-90,a:[88,-46],l:[86,94],g:{a:[90,82]},m:'foreX',k:'bar'},
cmun:{h:[86,102],t:-62,hd:-50,a:[62,-4],hn:-58,l:[2,88],g:{hn:62},m:'fore',ar:[164,102,164,82],k:'bar',pad:'seat',q:'M76 112V143M104 112V143'}
};

// Alternativas. Un texto en vez de una pose significa «mismo dibujo que ese ejercicio».
Object.assign(FIG,{
'pinc~alt':{h:[104,112],t:-145,a:[-88,-90],l:[-4,86],g:{a:[40,-139]},m:'pec',k:'bar',pad:'back seat',q:'M84 112V143M118 122V143M69 143V4'},
'latp~alt':'latd',
'pmaq~alt':{h:[118,104],t:181,a:[-90,-90],l:[14,90],g:{a:[30,-90]},m:'pec',k:'db',pad:'back',q:'M80 113V143M112 113V143'},
'gems~alt':{h:[112,66],t:-90,a:[88,92],l:[89,91],ft:52,g:{h:[112,78],ft:-16},x:'M112 66L136 86L131 116L141 118',m:'calf',ar:[88,140,88,124],k:'db',q:'M108 143V140H140V143'},
'peck~alt':{v:'f',nf:1,h:[120,94],a:[62,196,.72,.88],l:[78,92,.45],g:{a:[-4,-6]},m:'pec',k:'db',q:'M97 12H143V102H97Z'},
'tsob~alt':'tsom',
'apin~alt':{v:'f',nf:1,h:[120,94],a:[40,206,.72,.92],l:[78,92,.45],g:{a:[-6,-10]},m:'pecUp',k:'db',q:'M97 12H143V102H97Z'},
'tcue~alt':{h:[86,106],t:-86,a:[46,34],l:[2,88],g:{a:[46,-84]},m:'tri',k:'grip',pad:'seat arm',q:'M76 116V143M122 98V143'},
'jal~alt':{v:'f',h:[120,66],a:[60,-70],l:[88,90,1,.15],g:{h:[120,103],a:[-55,-68]},m:'lat',ar:[182,84,182,48],q:'M70 21H170M98 116H142M120 116V143'},
'crm~alt':{h:[118,136],t:212,hd:222,a:[18,-112],f:[160,136],ft:0,g:{t:182,hd:182,a:[-12,-140]},m:'abs',p:'neck',k:'bar'},
'rpa~alt':{h:[82,84],t:-12,a:[178,92],l:[66,112],ft:0,g:{a:[90,90]},x:'M125 75L141 91L146 107',m:'lat',k:'db',q:'M130 111H196M142 111V143M186 111V143'},
'enc~alt':{v:'f',h:[120,80],su:5,a:[86,90],l:[84,88],g:{su:-3},m:'trap',k:'fbar',ar:[188,64,188,44]},
'pull~alt':{h:[124,104],t:181,a:[-92,-90],l:[14,90],g:{a:[-186,-176]},m:'lat',k:'db',pad:'back',q:'M86 113V143M118 113V143'},
'cinc~alt':{h:[112,80],t:-90,a:[88,-52],l:[86,94],g:{a:[90,86]},m:'bi',k:'db'},
'rpol~alt':{h:[84,108],t:-90,a:[134,-6],l:[2,88],g:{a:[4,0]},m:'lat',k:'grip',pad:'seat chest',q:'M74 118V143M100 118V143'},
'cpre~alt':'cpre',
'phm~alt':{v:'f',h:[120,94],a:[-72,-98],l:[74,92,.45],g:{a:[32,-92]},m:'delt',k:'db',pad:'seat'},
'pal~alt':{h:[103,126],t:191,hd:194,a:[90,0],l:[11,11],ft:-60,g:{h:[102,137],t:205,hd:196,l:[2,2]},m:'obl',ar:[126,116,126,98]},
'latm~alt':'latp',
'rod~alt':{h:[122,137],t:180,a:[-164,-170],l:[-12,-8],ft:-80,g:{a:[-90,-90],l:[-90,0]},x:'M78 137L80 114L80 92M122 137L124 106L155 106L156 94',m:'abs',p:'ankle'},
'latd~alt':{v:'f',h:[120,80],a:[-4,2],b:[-28,-8],l:[84,88],g:{a:[80,86]},m:'delt',one:1,k:'db',q:'M61 143V6'},
'crp~alt':'crm',
'pinv~alt':{h:[92,78],t:-20,hd:-14,a:[214,204],f:[108,133],g:{a:[90,90]},m:'delt',ar:[68,84,68,62],k:'db'},
'rext~alt':'rext',
'pre~alt':{h:[88,98],t:-65,hd:-72,a:[62,-118],f:[114,133],ft:0,g:{h:[106,72],t:-90,hd:-90},m:'quad glute',ar:[152,66,152,90],pad:'yoke',q:'M103 143V-4'},
'gemp~alt':{h:[92,116],t:-142,a:[52,20],l:[-44,-40],ft:-72,g:{ft:-134},m:'calf',ar:[158,60,172,47],pad:'back seat',q:'M84 126V143M151 74L131 52M110 143L200 68'},
'rdl~alt':{h:[92,78],t:-20,hd:-14,a:[90,90],f:[112,133],g:{h:[108,72],t:-90,hd:-90},m:'ham glute',k:'bar'},
'ext~alt':{h:[104,92],t:-90,a:[90,90],f:[132,133],ft:0,g:{h:[104,79]},x:'M104 92L94 121L65 132L70 142',m:'quad glute',ar:[152,76,152,98],k:'db'},
'cfs~alt':{r:1,h:[112,108],t:180,a:[98,168],l:[0,-78],ft:14,g:{l:[0,4],ft:92},m:'ham',p:'ankle',pad:'heel',q:'M54 117H146M68 117V143M132 117V143'},
'hip~alt':'hip',
'hack~alt':{h:[106,92],t:-82,a:[90,90],f:[128,133],ft:0,g:{h:[104,77]},x:'M106 92L91 119L63 106L53 108',m:'quad glute',ar:[152,76,152,98],k:'db',q:'M40 113H76M46 113V143M70 113V143'},
'adu~alt':{v:'f',h:[120,80],a:[82,88],l:[102,102],lb:[86,90],g:{l:[58,62]},m:'add',one:1,p:'knee',k:'cabf',c:[202,134],q:'M202 143V20'},
'cez~alt':{h:[104,80],t:-90,a:[88,-52],l:[86,94],g:{a:[88,64]},m:'bi',k:'cab ham',c:[176,134],q:'M176 143V20'},
'pcer~alt':{h:[104,72],t:-90,a:[79,84],l:[88,172],g:{h:[104,92],a:[130,18]},m:'tri',ar:[66,86,66,64],q:'M100 77H142V143M84 112H120M96 112V143'},
'cmar~alt':{h:[104,80],t:-90,a:[88,-52],l:[86,94],g:{a:[88,64]},m:'bi fore',k:'cab',c:[176,134],q:'M176 143V20'},
'tsom~alt':'tsob',
'cbay~alt':'cinc',
'tbv~alt':'tcue',
'cinv~alt':{h:[104,80],t:-90,a:[88,-46],l:[86,94],g:{a:[88,64]},m:'foreX',k:'cab ham',c:[176,134],q:'M176 143V20'},
'cmun~alt':{h:[80,102],t:-62,hd:-50,a:[62,-4],hn:-58,l:[2,88],g:{hn:62},m:'fore',ar:[150,84,150,64],k:'cab',c:[186,134],pad:'seat',q:'M70 112V143M98 112V143M186 143V60'}
});

// [músculo, clave, clave, clave]
const TIPS={
pinc:['Pecho, parte alta','Banco a unos 30 grados','Hombros atrás y abajo, pegados al banco','Baja lento hasta la altura del pecho'],
latp:['Hombro lateral','Sube con el codo, no con la mano','Detente a la altura del hombro','Baja despacio, sin soltar la tensión'],
pmaq:['Pecho','Asiento: agarres a mitad del pecho','Espalda pegada al respaldo','No despegues los hombros al empujar'],
gems:['Gemelos, sóleo','Baja el talón hasta sentir el estiramiento','Pausa un segundo arriba','Sin rebotes'],
peck:['Pecho','Codos un poco flexionados y fijos','Junta las manos apretando el pecho','Abre solo hasta donde el hombro esté cómodo'],
tsob:['Tríceps, cabeza larga','Codos quietos, apuntando al frente','Deja que las manos bajen tras la cabeza','Abdomen firme, sin arquear la espalda'],
apin:['Pecho, parte alta','Sube las manos hasta la altura de la cara','Codos un poco flexionados y fijos','No te impulses con el cuerpo'],
tcue:['Tríceps','Codos pegados al cuerpo','Abre la cuerda al final','Sube solo hasta los 90 grados'],
jal:['Espalda, dorsales','Lleva los codos hacia las costillas','Baja la barra a la parte alta del pecho','No te eches hacia atrás para bajarla'],
crm:['Abdomen','Acerca las costillas a la cadera','Tira con el abdomen, no con los brazos','Vuelve despacio'],
rpa:['Espalda','Pecho siempre apoyado','Lleva los codos hacia la cadera','Junta los omóplatos arriba'],
enc:['Trapecio','Sube los hombros hacia las orejas','Pausa un segundo arriba','No gires los hombros'],
pull:['Espalda, dorsales','Brazos casi rectos todo el tiempo','Lleva las manos hasta los muslos','Torso quieto, un poco inclinado'],
cinc:['Bíceps','Deja los brazos colgar detrás del torso','Codos quietos','Estira del todo abajo'],
rpol:['Espalda','Pecho alto y espalda recta','Lleva el agarre al ombligo','Estira los brazos sin redondear la espalda baja'],
cpre:['Bíceps','Axilas pegadas al apoyo','Baja casi hasta estirar el brazo','No despegues los codos'],
phm:['Hombros','Espalda pegada al respaldo','Baja las manos hasta la altura de la barbilla','No bloquees los codos con fuerza'],
pal:['Abdomen, oblicuos','Ponte de lado a la polea','Estira los brazos al frente sin girar','Aguanta un segundo y vuelve'],
latm:['Hombro lateral','Empuja con los codos, no con las manos','Hombros abajo, lejos de las orejas','Baja en dos o tres segundos'],
rod:['Abdomen','Sube la pelvis, no solo las piernas','Sin balanceo','Baja despacio'],
latd:['Hombro lateral','Codos un poco flexionados','Sube hasta la altura del hombro','Si te balanceas, baja el peso'],
crp:['Abdomen','Redondea la espalda al bajar','La cadera se queda quieta','Las manos solo sujetan la cuerda'],
pinv:['Hombro posterior','Pecho pegado al respaldo','Abre con los codos, no con las manos','No juntes los omóplatos con fuerza'],
rext:['Manguito rotador','Codo a 90 grados, pegado al cuerpo','Gira hacia fuera sin mover el codo','Poco peso y movimiento lento'],
pre:['Cuádriceps y glúteo','Pies al ancho de los hombros','Baja sin que se despegue la cadera','No bloquees las rodillas arriba'],
gemp:['Gemelos','Rodillas casi rectas','Baja el talón todo lo que puedas','Pausa un segundo arriba'],
rdl:['Isquios y glúteo','Lleva la cadera hacia atrás','Pesas cerca de las piernas, espalda recta','Baja hasta sentir el estiramiento'],
ext:['Cuádriceps','Rodilla alineada con el eje de la máquina','Pausa un segundo arriba','Baja lento'],
cfs:['Isquios','Muslos firmes contra el asiento','Lleva los talones hacia atrás','Vuelve despacio hasta estirar'],
hip:['Glúteo','Barbilla abajo y costillas cerradas','Arriba, las pantorrillas quedan verticales','Aprieta el glúteo sin arquear la espalda'],
hack:['Cuádriceps','Espalda y cadera pegadas al respaldo','Rodillas en la dirección de los pies','Baja tanto como puedas con control'],
adu:['Aductores','Espalda pegada al respaldo','Cierra apretando y pausa un segundo','Abre despacio, sin golpear las placas'],
cez:['Bíceps','Codos pegados al cuerpo','No te balancees','Baja hasta estirar el brazo'],
pcer:['Tríceps','Codos cerca del cuerpo','Estira los brazos del todo','Hombros abajo, pegados al respaldo'],
cmar:['Bíceps y antebrazo','Palmas mirándose','Codos quietos','Baja en dos o tres segundos'],
tsom:['Tríceps, cabeza larga','Codos apuntando arriba','Baja la mancuerna detrás de la cabeza','Costillas cerradas, sin arquear'],
cbay:['Bíceps','De espaldas a la polea, un paso adelante','El codo se queda detrás del cuerpo','Estira del todo al volver'],
tbv:['Tríceps','Codos pegados al cuerpo','Empuja hasta estirar el brazo','Muñecas rectas'],
cinv:['Antebrazo','Palmas hacia abajo','Muñecas rectas','Menos peso que en el curl normal'],
cmun:['Antebrazo','Antebrazos apoyados en los muslos','Mueve solo la muñeca','Recorrido completo y lento']
};

Object.assign(TIPS,{
'pinc~alt':['Pecho, parte alta','La barra baja a la parte alta del pecho','Hombros atrás y abajo, pegados al banco','Muñecas rectas sobre los codos'],
'latp~alt':'latd',
'pmaq~alt':['Pecho','Hombros atrás y abajo, pegados al banco','Baja hasta la altura del pecho','Pies firmes en el suelo'],
'gems~alt':['Gemelos','Apóyate con la mano libre','Baja el talón todo lo que puedas','Pausa un segundo arriba'],
'peck~alt':['Pecho','Codos un poco flexionados y fijos','Abre hasta sentir el estiramiento','Junta las manos sin chocar las pesas'],
'tsob~alt':'tsom',
'apin~alt':['Pecho, parte alta','Banco a unos 30 grados','Codos un poco flexionados y fijos','Abre hasta sentir el estiramiento'],
'tcue~alt':['Tríceps','Brazos apoyados en la almohadilla','Estira del todo sin golpear','Vuelve despacio'],
'jal~alt':['Espalda, dorsales','Lleva los codos hacia las costillas','Baja hasta estirar los brazos','Menos ayuda es más difícil'],
'crm~alt':['Abdomen','Disco sobre el pecho','Despega los omóplatos, no toda la espalda','No tires del cuello'],
'rpa~alt':['Espalda','Espalda recta y paralela al suelo','Lleva el codo hacia la cadera','No gires el torso'],
'enc~alt':['Trapecio','Sube los hombros hacia las orejas','Brazos rectos, solo sujetan','Pausa un segundo arriba'],
'pull~alt':['Espalda, dorsales','Baja la pesa detrás de la cabeza','Codos casi rectos y fijos','Costillas cerradas, sin arquear'],
'cinc~alt':['Bíceps','Codos pegados al cuerpo','Gira las palmas hacia arriba al subir','No te balancees'],
'rpol~alt':['Espalda','Pecho apoyado en la almohadilla','Lleva los codos hacia atrás','Junta los omóplatos al final'],
'cpre~alt':['Bíceps','Axilas pegadas al apoyo','Baja casi hasta estirar el brazo','No despegues los codos'],
'phm~alt':['Hombros','Espalda pegada al respaldo','Baja hasta la altura de las orejas','Antebrazos siempre verticales'],
'pal~alt':['Abdomen, oblicuos','Codo justo debajo del hombro','Cuerpo en línea recta','Sube la cadera y aguanta'],
'latm~alt':'latp',
'rod~alt':['Abdomen','Espalda baja pegada al suelo','Baja el brazo y la pierna contraria','Suelta el aire al estirar'],
'latd~alt':['Hombro lateral','Sujétate al poste con la otra mano','Sube con el codo hasta la altura del hombro','Baja en dos o tres segundos'],
'crp~alt':'crm',
'pinv~alt':['Hombro posterior','Torso inclinado y espalda recta','Abre los brazos con los codos','Poco peso y sin impulso'],
'rext~alt':['Manguito rotador','Ancla la banda a la altura del codo','Codo a 90 grados, pegado al cuerpo','Vuelve despacio'],
'pre~alt':['Cuádriceps y glúteo','Pies un poco por delante de la barra','Rodillas en la dirección de los pies','Baja tanto como puedas con control'],
'gemp~alt':['Gemelos','Apoya solo la punta de los pies','Rodillas casi rectas','Mueve solo los tobillos'],
'rdl~alt':['Isquios y glúteo','Lleva la cadera hacia atrás','La barra roza las piernas','Espalda recta todo el tiempo'],
'ext~alt':['Cuádriceps y glúteo','Da un paso largo','Baja recto, casi hasta tocar con la rodilla','Empuja con todo el pie delantero'],
'cfs~alt':['Isquios','Cadera pegada al banco','Lleva los talones hacia el glúteo','Baja despacio hasta estirar'],
'hip~alt':'hip',
'hack~alt':['Cuádriceps y glúteo','Empeine apoyado en el banco','Baja recto sobre la pierna delantera','Empuja con todo el pie'],
'adu~alt':['Aductores','Sujétate para no perder el equilibrio','Cruza la pierna por delante de la otra','Vuelve despacio'],
'cez~alt':['Bíceps','Codos pegados al cuerpo','No te eches hacia atrás','Estira del todo abajo'],
'pcer~alt':['Tríceps','Codos cerca del cuerpo','Baja hasta que el codo llegue a 90 grados','Menos ayuda es más difícil'],
'cmar~alt':['Bíceps y antebrazo','Palmas mirándose','Codos quietos','Baja en dos o tres segundos'],
'tsom~alt':'tsob',
'cbay~alt':'cinc',
'tbv~alt':'tcue',
'cinv~alt':['Antebrazo','Palmas hacia abajo','Muñecas rectas','Codos pegados al cuerpo'],
'cmun~alt':['Antebrazo','Antebrazos apoyados en los muslos','Mueve solo la muñeca','Recorrido completo y lento']
});
// Ficha de texto de un ejercicio, siguiendo las que apuntan a otro.
const tipsOf=k=>typeof TIPS[k]==='string'?TIPS[TIPS[k]]:TIPS[k];

// Dibuja la figura de un ejercicio. Devuelve '' si no tiene dibujo.
function figSvg(key){const F=typeof FIG[key]==='string'?FIG[FIG[key]]:FIG[key];if(!F)return'';
const R=Math.PI/180,n=v=>Math.round(v*10)/10,pt=(p,a,l)=>[p[0]+l*Math.cos(a*R),p[1]+l*Math.sin(a*R)],P=a=>'M'+a.map(p=>n(p[0])+' '+n(p[1])).join('L');
const cx=F.h[0],mir=p=>[2*cx-p[0],p[1]],far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const ring=(p,r)=>'<circle cx="'+n(p[0])+'" cy="'+n(p[1])+'" r="'+r+'"/>';
// Articulaciones de una pose.
const joints=o=>{const j={H:o.h},fr=F.v==='f',t=o.t===undefined?-90:o.t;j.N=pt(o.h,t,44);j.C=pt(j.N,o.hd===undefined?t:o.hd,fr?18:16);
const su=o.su||0;j.S=fr?[j.N[0]+16,j.N[1]-su]:j.N;j.hp=fr?[o.h[0]+9,o.h[1]]:o.h;
const arm=(s,a)=>{const e=pt(s,a[0],23*(a[2]||1)),w=pt(e,a[1],22*(a[3]||1));return[s,e,w]};
j.arm=arm(j.S,o.a);if(o.hn!==undefined)j.arm.push(pt(j.arm[2],o.hn,9));if(fr)j.armL=arm(j.S,o.b||o.a).map(mir);
let l=o.l;if(o.f){const d=Math.min(61.9,far(o.h,o.f)),base=Math.atan2(o.f[1]-o.h[1],o.f[0]-o.h[0])/R,q=Math.acos(d/62)/R;l=[base-q,base+q]}
const k=pt(j.hp,l[0],31*(l[2]||1)),a=pt(k,l[1],31*(l[3]||1));j.leg=[j.hp,k,a,pt(a,fr?35:o.ft===undefined?l[1]-88:o.ft,fr?6:12)];if(fr)j.legL=(o.lb?(()=>{const k=pt(j.hp,o.lb[0],31),a=pt(k,o.lb[1],31);return[j.hp,k,a,pt(a,35,6)]})():j.leg).map(mir);
j.l=l;j.t=t;j.a=o.a;return j};
const E=joints(F),G=F.g?joints({...F,...F.g}):null;
const parts=j=>{const o=[j.arm,j.leg];if(j.armL)o.push(j.armL,j.legL,[j.S,mir(j.S),mir(j.hp),j.hp,j.S]);else o.push([j.N,j.H]);return o};
const neck=j=>[pt(j.C,Math.atan2(j.N[1]-j.C[1],j.N[0]-j.C[0])/R,9),j.N];
// Posición inicial: solo lo que se mueve.
let gh='';if(G){const e=parts(E);parts(G).forEach((s,i)=>{if(s.some((p,x)=>far(p,e[i][x])>1))gh+='<path d="'+P(s)+'"/>'});if(far(G.C,E.C)>1)gh+=ring(G.C,9)}
// Músculos: un trazo junto al hueso, con el mismo grosor que la figura.
const by=(A,B,u,v,side,o,c)=>{const f=x=>[A[0]+(B[0]-A[0])*x,A[1]+(B[1]-A[1])*x];return[pt(f(u),side,o||6),pt(f((u+v)/2),side,c||12),pt(f(v),side,o||6)]};
const Q=a=>'M'+n(a[0][0])+' '+n(a[0][1])+'Q'+n(a[1][0])+' '+n(a[1][1])+' '+n(a[2][0])+' '+n(a[2][1]);
const [s,el,w]=E.arm,[hp,k,a]=E.leg,fr=F.v==='f',y=E.N[1],z=F.r?-1:1;
const MU=fr?{delt:()=>by(s,el,0,.7,F.a[0]-90),pec:()=>[[cx+13,y+8],[cx+11,y+20],[cx+2.5,y+16]],pecUp:()=>[[cx+13,y+13],[cx+8,y+8],[cx+2.5,y+7]],lat:()=>[[cx+10,y+9],[cx+10,y+22],[cx+4,y+33]],
trap:()=>[[cx+10,y-7-F.su],[cx+14,y-9-F.su],[cx+19,y-6-F.su]],abs:()=>[[cx+7,y+22],[cx+8.5,y+30],[cx+5.5,y+38]],add:()=>by(hp,k,.15,.85,E.l[0]+90,6,9)}
:{delt:()=>by(s,el,0,.7,F.a[0]+90),obl:()=>by(E.N,E.H,.4,.95,E.t-90,6,9),pec:()=>by(E.N,E.H,.12,.5,E.t+90*z),lat:()=>by(E.N,E.H,.15,.7,E.t-90*z),abs:()=>by(E.N,E.H,.45,.95,E.t+90*z,6,9),quad:()=>by(hp,k,.2,.9,E.l[0]-90*z),ham:()=>by(hp,k,.3,.92,E.l[0]+90*z),
glute:()=>[pt(pt(E.H,E.t,8),E.t-90,6),pt(E.H,(E.t-90+E.l[0]+90+(E.t-90-E.l[0]-90>180?360:E.t-90-E.l[0]-90<-180?-360:0))/2,17),pt(pt(E.H,E.l[0],9),E.l[0]+90,6)],
calf:()=>by(k,a,.08,.7,E.l[1]+90*z),bi:()=>by(s,el,.2,.95,F.a[0]-90),tri:()=>by(s,el,.1,.9,F.a[0]+90),fore:()=>by(el,w,.08,.75,F.a[1]-90,6,10),foreX:()=>by(el,w,.08,.75,F.a[1]+90,6,10)};
let mu='';F.m.split(' ').forEach(m=>{const g=MU[m]();mu+='<path d="'+Q(g)+'"/>';if(fr&&F.one!==1)mu+='<path d="'+Q(g.map(mir))+'"/>'});
// Máquina, apoyos y agarres.
const hand=E.arm[E.arm.length-1],hands=fr&&!F.one?[hand,mir(hand)]:[hand];const has=k=>(F.k||'').split(' ').includes(k);let eq=F.q?'<path d="'+F.q+'"/>':'',top='';
const off=(A,B,u,v,side,o)=>{const L=by(A,B,u,v,side,o,o);eq+='<path d="'+P([L[0],L[2]])+'"/>'};
(F.pad||'').split(' ').forEach(p=>{if(p==='back')off(E.H,E.N,-.05,1.15,E.t-90,9);if(p==='chest')off(E.H,E.N,.25,1,E.t+90,9);
if(p==='seat')fr?eq+='<path d="M'+(cx-20)+' '+(F.h[1]+7)+'H'+(cx+20)+'M'+cx+' '+(F.h[1]+7)+'V143"/>':off(hp,k,-.35,.75,90,10);
if(p==='arm')off(s,el,.35,1.15,F.a[0]+90,8);if(p==='knee')top+=ring(pt(pt(hp,E.l[0],26),E.l[0]-90,9),4.5);if(p==='knees')[k,mir(k)].forEach((q,i)=>{top+=ring([q[0]+(i?9:-9),q[1]],4.5)});
if(p==='ankle')top+=ring(pt(pt(k,E.l[1],27),E.l[1]-90,8),4.5);if(p==='heel')top+=ring(pt(pt(k,E.l[1],27),E.l[1]+90*z,8),4.5);if(p==='yoke')top+=ring([E.N[0]-7,E.N[1]+2],6);if(p==='shoulder')top+=ring([E.N[0]-6,E.N[1]-6],4.5);if(p==='lap')top+=ring(pt(pt(E.H,E.l[0],7),E.l[0]-90,11),6)});
if(has('cab'))hands.forEach((q,i)=>{const c=i?mir(F.c):F.c;eq+='<path d="'+P([q,c])+'"/>';top+=ring(c,4)});
if(has('cabf')){eq+='<path d="'+P([a,F.c])+'"/>';top+=ring(F.c,4)}
if(has('fbar')){const b=hand[0]-cx+22,h=n(hand[1]);top+='<path d="M'+n(cx-b)+' '+h+'H'+n(cx+b)+'M'+n(cx-b+4)+' '+n(hand[1]-10)+'v20M'+n(cx+b-4)+' '+n(hand[1]-10)+'v20"/>'}
if(has('wide')){const b=hand[0]-cx+7;eq+='<path d="M'+n(cx-b)+' '+n(hand[1])+'H'+n(cx+b)+'M'+cx+' '+n(hand[1])+'V'+F.c[1]+'"/>';top+=ring(F.c,4)}
if(has('db'))hands.forEach(q=>{top+=ring(q,5)});if(has('bar'))top+=ring(hand,8);
if(has('grip'))hands.forEach((q,i)=>{const g=fr?-90:F.a[1]-90;eq+='<path d="'+P([pt(q,g,8),pt(q,g+180,8)])+'"/>'});
if(has('ham'))top+='<path d="'+P([pt(hand,F.a[1]-90,8),pt(hand,F.a[1]+90,8)])+'"/>';
if(has('elbow'))[el,mir(el)].forEach(q=>{top+=ring([q[0],q[1]-8],4.5)});
// Flecha: recorrido real del punto que se mueve, entre las dos posiciones.
let ar='';const head=(z,b)=>{const an=Math.atan2(z[1]-b[1],z[0]-b[0])/R;return[pt(z,an+145,7),z,pt(z,an-145,7)]},one=L=>'<path d="'+P(L)+'"/>';
if(F.ar){const A=F.ar.slice(0,2),B=F.ar.slice(2);ar=one([A,B])+one(head(B,A))}else if(G){const mix=(x,z,u)=>Array.isArray(x)?x.map((q,i)=>mix(q,z[i]===undefined?q:z[i],u)):x+(z-x)*u,p=F.p||'hand';
const at=u=>{const o={...F};for(const q in F.g)o[q]=mix(F.g[q],F[q]===undefined?(q==='hd'||q==='t'?-90:0):F[q],u);const j=joints(o);return p==='hand'?(j.arm[3]||j.arm[2]):p==='elbow'?j.arm[1]:p==='knee'?j.leg[1]:p==='ankle'?j.leg[2]:p==='hip'?j.H:j.C};
const L=[];for(let u=.22;u<=.741;u+=.065)L.push(at(u));const z=L[L.length-1],hd=head(z,L[L.length-2]);
ar=one(L)+one(hd);if(fr&&!F.one)ar+=one(L.map(mir))+one(hd.map(mir))}
return'<svg class="fig" viewBox="30 -14 180 162" aria-hidden="true">'+(F.nf?'':'<path class="fl" d="M36 145H204"/>')+'<g class="fq">'+eq+'</g><g class="fg">'+gh+'</g><g class="fb">'+parts(E).map(s=>'<path d="'+P(s)+'"/>').join('')+(F.x?'<path d="'+F.x+'"/>':'')+'<path d="'+P(neck(E))+'"/>'+ring(E.C,9)+'</g><g class="fq">'+top+'</g><g class="fm">'+mu+'</g><g class="fa">'+ar+'</g></svg>'}

// Últimas 5 marcas de un ejercicio (la mejor serie de cada día), de la más reciente a la más antigua.
const lastMarks=key=>Object.keys(days).filter(s=>{const l=s<=today()&&days[s].lifts&&days[s].lifts[key];return l&&(l.kg>0||l.reps>0)}).sort().reverse().slice(0,5).map(s=>({s,...days[s].lifts[key]}));

// Ficha: una hoja sobre la pantalla. No toca el entrenamiento en vivo, que sigue corriendo debajo.
// Nombre que abre la ficha: la flecha va unida a la última palabra para que no quede sola en otra línea.
const exName=n=>{const i=n.lastIndexOf(' ')+1;return n.slice(0,i)+'<span class="nw">'+n.slice(i)+IC.r.replace('<svg','<svg class="go" aria-hidden="true"')+'</span>'};
let shFrom=null;
function openFicha(key){if(!EXN[key])return;const a=document.activeElement;if(a&&a.tagName==='INPUT')a.blur();
const tip=tipsOf(key),ms=lastMarks(key);shFrom=a;
$('sheetIn').innerHTML='<div class="shtop"><div><h2 id="shT">'+EXN[key]+'</h2><p>'+(tip?tip[0]:'Alternativa')+'</p></div><button class="ib" data-sh="x" aria-label="Cerrar">'+IC.x+'</button></div><p class="shrest num" id="shRest" hidden></p>'+figSvg(key)+
(tip?'<ul class="tips">'+tip.slice(1).map(t=>'<li>'+t+'</li>').join('')+'</ul>':'')+
'<h3>Últimas marcas</h3>'+(ms.length?'<ul class="marks">'+ms.map(m=>'<li><span>'+nice(m.s)+'</span><b class="num">'+(m.kg>0?fmt(m.kg)+' kg'+(m.reps>0?' × '+m.reps:''):m.reps+' reps')+'</b></li>').join('')+'</ul>':'<p>Aparecerán cuando registres una serie.</p>');
$('sheet').hidden=false;$('sheetIn').scrollTop=0;document.querySelectorAll('.app,.tabs,#live').forEach(e=>{e.inert=true});document.body.style.overflow='hidden';sheetTick();
$('sheetIn').querySelector('[data-sh]').focus({preventScroll:true})}
function closeFicha(){if($('sheet').hidden)return;$('sheet').hidden=true;document.querySelectorAll('.app,.tabs,#live').forEach(e=>{e.inert=false});
if($('live').hidden)document.body.style.overflow='';if(shFrom&&shFrom.isConnected)shFrom.focus({preventScroll:true});shFrom=null}
// Descanso que queda, visible también con la ficha abierta. Lo llama el reloj del modo en vivo.
function sheetTick(){const el=$('shRest');if(!el||$('sheet').hidden)return;const on=!$('live').hidden&&LV&&LV.ph==='rest';
if(on){el.hidden=false;el.textContent='Descanso '+mmss(Math.max(0,LV.until-Date.now()))}else if(!el.hidden)el.textContent='Descanso terminado'}
document.addEventListener('click',ev=>{const f=ev.target.closest('[data-ficha]');if(f)return openFicha(f.dataset.ficha);if(ev.target.id==='sheet'||ev.target.closest('[data-sh]'))closeFicha()});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')closeFicha()});
