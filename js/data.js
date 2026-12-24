// Rutina, plan de progresión y nombres de ejercicios.
// W: un día de la semana (0 = domingo … 6 = sábado) -> {n: nombre, ex: [[clave, ejercicio, alternativa, repeticiones], ...]}.
// Los ejercicios van en pares: [0,1] = circuito A, [2,3] = B, [4,5] = C, [6,7] = D.
const W={
1:{n:'Pecho y tríceps',ex:[['pinc','Press inclinado con mancuernas','Press inclinado en máquina o multipower','8–10'],['latp','Elevaciones laterales en polea','Elevaciones laterales con mancuernas','12–20'],['pmaq','Press de pecho en máquina','Press plano con mancuernas','8–12'],['gems','Gemelos sentado','Gemelos de pie a una pierna','12–20'],['peck','Aperturas en peck deck','Aperturas con mancuernas en banco plano','12–15'],['tsob','Extensión sobre la cabeza en polea','Extensión sobre la cabeza con mancuerna','10–12'],['apin','Aperturas en polea de abajo hacia arriba','Aperturas con mancuernas en banco inclinado','12–15'],['tcue','Extensión de tríceps con cuerda','Extensión de tríceps en máquina','10–15']]},
2:{n:'Espalda y bíceps',ex:[['jal','Jalón al pecho','Dominadas asistidas en máquina','8–12'],['crm','Crunch en máquina','Crunch en el suelo con disco','10–15'],['rpa','Remo con pecho apoyado','Remo con mancuerna a una mano','8–12'],['enc','Encogimientos con mancuernas','Encogimientos con barra o multipower','10–15'],['pull','Pullover en polea','Pullover con mancuerna en banco','12–15'],['cinc','Curl inclinado con mancuernas','Curl con mancuernas de pie','10–12'],['rpol','Remo en polea sentado','Remo sentado en máquina','10–12'],['cpre','Curl predicador en máquina','Curl predicador con barra EZ','10–15']]},
3:{n:'Hombros y abdomen',ex:[['phm','Press de hombros en máquina','Press de hombros con mancuernas','8–12'],['pal','Pallof press','Plancha lateral 20–40 s','10–12 por lado'],['latm','Elevaciones laterales en máquina','Laterales en polea a una mano','12–20'],['rod','Elevaciones de rodillas','Dead bug','10–15'],['latd','Elevaciones laterales con mancuernas','Laterales a una mano apoyado en un poste','15–20'],['crp','Crunch en polea','Crunch en máquina','12–15'],['pinv','Peck deck inverso','Pájaros con mancuernas','12–15'],['rext','Rotación externa en polea','Rotación externa con banda','12–15']]},
5:{n:'Piernas',ex:[['pre','Prensa de piernas','Sentadilla en multipower','8–12'],['gemp','Gemelos de pie','Gemelos en la prensa','10–15'],['rdl','Peso muerto rumano con mancuernas','Peso muerto rumano con barra','8–10'],['ext','Extensión de cuádriceps','Zancadas con mancuernas','12–15'],['cfs','Curl femoral sentado','Curl femoral acostado','10–15'],['hip','Hip thrust en máquina','Hip thrust con barra','10–12'],['hack','Sentadilla hack','Sentadilla búlgara con mancuernas','8–12'],['adu','Aductores o abductores (desde la semana 3)','Aductores o abductores en polea','12–20']]},
6:{n:'Brazos',ex:[['cez','Curl con barra EZ','Curl en polea baja con barra','8–12'],['pcer','Press cerrado en máquina','Fondos asistidos','8–12'],['cmar','Curl martillo','Curl martillo en polea con cuerda','10–12'],['tsom','Extensión sobre la cabeza con mancuerna','Extensión sobre la cabeza en polea','10–12'],['cbay','Curl en polea por detrás del cuerpo','Curl inclinado con mancuernas','12–15'],['tbv','Extensión con barra V','Extensión con cuerda','12–15'],['cinv','Curl invertido con barra EZ','Curl invertido en polea','12–15'],['cmun','Curl de muñeca','Curl de muñeca en polea','15–20']]}
};

const EXN={};for(const k in W)W[k].ex.forEach(e=>{EXN[e[0]]=e[1];EXN[e[0]+'~alt']=e[2]});
// Ejercicios sin peso, y ejercicios asistidos (ahí los kilos son ayuda: progresar es bajarlos).
const NOKG=new Set(['rod','rod~alt','pal~alt','rext~alt']),ASIST=new Set(['jal~alt','pcer~alt']);
const DN=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const MN=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];

// Semana del plan (1–9, luego se repite de la 3 a la 9) a partir de la fecha de inicio.
// PLAN0: lunes en que empieza el plan si no se eligió otra fecha en Ajustes.
const PLAN0='2027-01-04';
const startDate=()=>cfg.start||PLAN0;
const progWeek=s=>{let w=Math.floor(diff(startDate(),s)/7)+1;if(w<1)w=1;return w<=9?w:((w-10)%7)+3};
// plan(semana) -> [vueltas por circuito A-D, repeticiones en reserva]
const plan=w=>w<=2?[[2,2,2,1],'3–4']:w<=4?[[3,3,2,2],'2']:w<=8?[[3,3,3,2],'1–2']:[[2,2,1,1],'3–4, descarga'];
// Hay entrenamiento ese día. Antes del inicio del plan solo cuenta si ya se había registrado algo.
const isTrain=s=>!!W[parse(s).getDay()]&&(s>=startDate()||trained(s)||!!(days[s]&&days[s].done||[]).length);
// Horario del día: desayuno, almuerzo, merienda y cena; y hora de entrenar (o de cocinar y comprar).
const HRS=['07:30','12:30','16:30','20:00'],GYM='18:00';
const mealH=i=>cfg.hrs&&cfg.hrs.m&&cfg.hrs.m[i]||HRS[i],gymH=()=>cfg.hrs&&cfg.hrs.g||GYM;
// Hora de dejar listo el día siguiente (siempre por la tarde o la noche).
const nextH=()=>cfg.hrs&&cfg.hrs.n||'21:00';
// Número de semana desde el inicio (0, 1, 2…), para rotar el menú.
const weekIdx=m=>Math.max(0,Math.floor(diff(startDate(),m)/7));

// Mejor marca en kilos de un ejercicio antes del día s.
function prevBest(key,s){let b=null;for(const k in days){if(k>=s)continue;const l=days[k].lifts&&days[k].lifts[key];if(l&&l.kg>0&&(!b||l.kg>b.kg))b=l}return b}
