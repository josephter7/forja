// Alimentos, recetas y metas de la cocina.
// FD: por cada 100 g tal como se come. r = factor para pasar de cocido a crudo/seco al comprar;
// u = gramos por unidad (huevo, lata, rebanada); pk = [tamaño, singular, plural] del paquete.
// RC: recetas por comida [desayuno, almuerzo, merienda, cena, snack]: [id, nombre, [[alimento, gramos], ...]].
const KCATS=['Proteínas','Huevos y lácteos','Carbohidratos','Frutas y verduras','Grasas y frutos secos','Despensa'];
const FD={
pollo:{n:'Pechuga de pollo',s:'pechuga de pollo',cat:0,k:165,p:31,c:0,f:3.6,r:1.33},
res:{n:'Carne de res magra (solomo, lomito o bistec magro)',s:'carne de res magra',cat:0,k:170,p:29,c:0,f:6,r:1.33},
molida:{n:'Carne molida magra',s:'carne molida magra',cat:0,k:215,p:26,c:0,f:12,r:1.33},
pescado:{n:'Pescado blanco (merluza o filete)',s:'pescado blanco',cat:0,k:105,p:23,c:0,f:1.2,r:1.33},
atun:{n:'Atún al agua',s:'atún al agua',cat:0,k:116,p:26,c:0,f:1,u:120,un:['lata de atún al agua','latas de atún al agua']},
pavo:{n:'Jamón de pavo',s:'jamón de pavo',cat:0,k:105,p:18,c:3,f:2},
huevo:{n:'Huevos',s:'huevos',cat:1,k:143,p:12.6,c:.7,f:9.5,u:50,un:['huevo','huevos']},
clara:{n:'Claras',s:'claras',as:'huevo',k:52,p:11,c:.7,f:.2,u:33,un:['clara','claras']},
queso:{n:'Queso blanco',s:'queso blanco',cat:1,k:260,p:20,c:3,f:18},
yogur:{n:'Yogur griego natural descremado',s:'yogur griego descremado',cat:1,k:59,p:10,c:3.6,f:.4},
whey:{n:'Proteína whey',s:'proteína whey',cat:1,k:400,p:80,c:8,f:6,u:30,un:['medida de proteína whey','medidas de proteína whey'],bu:['medida','medidas']},
harina:{n:'Harina de maíz precocida',s:'harina precocida',cat:2,k:360,p:7.5,c:78,f:1.5,pk:[1000,'paquete de 1 kg','paquetes de 1 kg']},
arroz:{n:'Arroz',s:'arroz cocido',cat:2,k:130,p:2.7,c:28,f:.3,r:.36,pk:[1000,'paquete de 1 kg','paquetes de 1 kg']},
caraotas:{n:'Caraotas negras',s:'caraotas cocidas',cat:2,k:132,p:8.9,c:23.7,f:.5,r:.4,pk:[500,'paquete de 500 g','paquetes de 500 g']},
pasta:{n:'Pasta',s:'pasta cocida',cat:2,k:158,p:5.8,c:31,f:.9,r:.42,pk:[500,'paquete de 500 g','paquetes de 500 g']},
avena:{n:'Avena en hojuelas',s:'avena',cat:2,k:380,p:13,c:67,f:7,pk:[400,'bolsa de 400 g','bolsas de 400 g']},
pan:{n:'Pan integral de molde',s:'pan integral',cat:2,k:250,p:12,c:42,f:3.5,u:30,un:['rebanada de pan integral','rebanadas de pan integral'],bu:['rebanada','rebanadas'],pk:[18,'paquete de unas 18','paquetes de unas 18']},
papa:{n:'Papas',s:'papa cocida',cat:3,k:87,p:1.9,c:20,f:.1,r:1.05,rl:'peso con concha'},
yuca:{n:'Yuca',s:'yuca cocida',cat:3,k:150,p:1.2,c:36,f:.3,r:1.25,rl:'peso con concha'},
platano:{n:'Plátanos maduros',s:'plátano maduro horneado',cat:3,k:140,p:1.4,c:37,f:.4,u:200,bu:['plátano','plátanos'],g:1},
cambur:{n:'Cambures',s:'cambur',cat:3,k:89,p:1.1,c:23,f:.3,u:110,un:['cambur','cambures']},
fruta:{n:'Fruta de temporada (lechosa, piña o patilla)',s:'fruta',cat:3,k:45,p:.6,c:11,f:.2},
veg:{n:'Vegetales (lechuga, tomate, pepino, cebolla, pimentón)',s:'vegetales',cat:3,k:25,p:1.5,c:4.5,f:.2},
tomate:{n:'Salsa de tomate sin azúcar',s:'salsa de tomate',cat:5,k:40,p:1.5,c:7,f:.5},
aguacate:{n:'Aguacate',s:'aguacate',cat:4,k:160,p:2,c:8.5,f:14.7,r:1.4,rl:'peso entero, con concha y semilla'},
mani:{n:'Maní o almendras',s:'maní o almendras',cat:4,k:590,p:25,c:16,f:50},
aceite:{n:'Aceite de oliva',s:'aceite de oliva',cat:5,k:884,p:0,c:0,f:100,u:13.5,un:['cucharada de aceite de oliva','cucharadas de aceite de oliva'],bu:['cucharada','cucharadas']}};
const KSLOT=['Desayuno','Almuerzo','Merienda','Cena','Snack'];
const RC=[
[['d1','Arepas con huevos y queso',[['harina',80],['huevo',150],['clara',66],['queso',30]]],
 ['d2','Avena con proteína y cambur',[['avena',60],['whey',30],['yogur',100],['cambur',110],['mani',10]]],
 ['d3','Pan con huevos revueltos y fruta',[['pan',90],['huevo',150],['clara',66],['queso',30],['fruta',150]]],
 ['d4','Arepas de pollo con aguacate',[['harina',80],['pollo',100],['aguacate',50],['queso',30]]],
 ['d5','Perico con arepas',[['harina',80],['huevo',150],['clara',99],['veg',80],['queso',20]]]],
[['a1','Pollo con arroz y caraotas',[['pollo',180],['arroz',150],['caraotas',100],['veg',150],['aceite',13.5]]],
 ['a2','Pabellón ligero',[['res',170],['arroz',130],['caraotas',100],['platano',80],['veg',100]]],
 ['a3','Pescado con papas y ensalada',[['pescado',220],['papa',300],['veg',150],['aceite',13.5]]],
 ['a4','Pasta boloñesa ligera',[['molida',160],['pasta',180],['tomate',120],['veg',100],['queso',15]]],
 ['a5','Bowl de atún, arroz y aguacate',[['atun',240],['arroz',200],['aguacate',50],['veg',150]]]],
[['m1','Yogur con cambur y avena',[['yogur',200],['cambur',110],['avena',30]]],
 ['m2','Batido de proteína con cambur',[['whey',30],['cambur',110],['avena',30]]],
 ['m3','Sándwich de pavo y queso',[['pan',60],['pavo',80],['queso',20],['veg',40]]],
 ['m4','Yogur con fruta y maní',[['yogur',200],['fruta',150],['mani',15]]]],
[['c1','Carne con plátano y aguacate',[['res',150],['platano',120],['veg',150],['aguacate',50]]],
 ['c2','Pescado con yuca',[['pescado',180],['yuca',130],['veg',150],['aceite',6.75]]],
 ['c3','Arepa rellena de pollo',[['harina',60],['pollo',140],['aguacate',40],['veg',80]]],
 ['c4','Tortilla de huevos con vegetales',[['huevo',100],['clara',132],['veg',200],['queso',30],['pan',60]]],
 ['c5','Pollo a la plancha con papa',[['pollo',160],['papa',250],['veg',150],['aceite',6.75]]]],
[['s1','Maní o almendras',[['mani',15]]],['s2','Fruta',[['fruta',200]]],['s3','Yogur griego',[['yogur',150]]]]];
const TGT={k:2300,p:180,c:240,f:70};
function macOf(items){const o={k:0,p:0,c:0,f:0};items.forEach(([id,g])=>{const x=FD[id];o.k+=x.k*g/100;o.p+=x.p*g/100;o.c+=x.c*g/100;o.f+=x.f*g/100});return o}
const REC={};RC.forEach((list,sl)=>list.forEach(([id,n,it])=>{REC[id]={id,n,it,sl,m:macOf(it)}}));
// Qué se adelanta la noche anterior en desayunos y meriendas. Los almuerzos se sirven o se cocinan completos.
const NIGHT={d1:'Forma las arepas y guárdalas en la nevera',d2:'Deja la avena remojando con el yogur',d3:'Lava y corta la fruta',d4:'Forma las arepas y guárdalas en la nevera',d5:'Forma las arepas y pica los vegetales',
m1:'Sirve el yogur en un envase',m2:'Mide la proteína y la avena',m3:'Arma el sándwich',m4:'Sirve el yogur y la fruta en un envase'};
const half=n=>{const w=Math.floor(n),r=n-w;return Math.abs(r-.5)<.01?(w?w+' ½':'½'):fmt(n)};
const ingTxt=([id,g])=>{const x=FD[id];if(x.u&&x.un){const n=g/x.u;return half(n)+' '+(n<=1?x.un[0]:x.un[1])}return Math.round(g)+' g de '+x.s};
