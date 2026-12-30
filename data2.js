/* nutrición (M micorrícica, S saprófita, P parásita), venta en España (F fresco, T tras tratamiento, N no comercializable, X no incluida), dificultad 1–3, etimología, curiosidad */
const X2={
boletus:["M","F",2,"«Edulis» significa comestible en latín. En Italia es el porcino, «el cerdito».","Forma micorrizas con más de 20 géneros de árboles. Un solo micelio puede vivir décadas y dar setas en el mismo sitio año tras año."],
caesarea:["M","F",3,"«Caesarea», de los césares: era la seta favorita de los emperadores romanos.","La tradición cuenta que el emperador Claudio fue envenenado con un plato de oronjas al que añadieron una seta mortal."],
phalloides:["M","N",3,"«Phalloides», con forma de falo, por el aspecto de la seta joven.","Causa la gran mayoría de las muertes por setas. Su toxina resiste la cocción, el secado y la congelación, y no avisa: dicen que su sabor es agradable."],
amuscaria:["M","N",2,"«Muscaria», de mosca: se usaba para atraer y matar moscas.","En ella se aisló por primera vez la muscarina, aunque su efecto principal se debe al ácido iboténico y el muscimol. Es la seta de los cuentos y de las felicitaciones navideñas."],
niscalo:["M","F",1,"«Lactarius», que da leche (látex). «Deliciosus», delicioso.","Las manchas verdes no indican que esté mala: son una oxidación normal del pigmento. En Cataluña, el «rovelló» es casi un símbolo del otoño."],
rebozuelo:["M","F",2,"«Cantharellus», del griego «kantharos», copa, por su forma.","Rara vez se agusana y aguanta días en la nevera. Es casi imposible de cultivar porque depende de sus árboles."],
omphalotus:["S","N",2,"«Omphalotus», con ombligo. «Olearius», del olivo.","Sus láminas brillan débilmente en la oscuridad (bioluminiscencia). Su toxina, la iludina, inspiró un fármaco experimental contra el cáncer."],
parasol:["S","F",2,"«Procera», alta o esbelta.","Puede superar los 40 cm de altura. El anillo doble se desliza por el pie como un anillo en un dedo: es su prueba clave."],
lepiota:["S","N",3,"«Lepiota», del griego «lepis», escama.","Es pequeña y discreta, y por eso pasa desapercibida en parques y jardines. Contiene las mismas toxinas que la oronja verde."],
cardo:["P","F",1,"«Pleurotus», oreja lateral. «Eryngii», del cardo Eryngium.","Es medio parásita: vive de las raíces del cardo corredor. Hoy se cultiva a gran escala y se vende como «seta de cardo» todo el año."],
ostra:["S","F",1,"«Ostreatus», en forma de ostra.","Es carnívora a su manera: su micelio atrapa y digiere pequeños gusanos del suelo (nematodos) para obtener nitrógeno."],
colmenilla:["S","T",2,"«Morchella», del alemán «Morchel». Se la llama colmenilla por su aspecto de panal.","Solo puede venderse en España desecada o tras un tratamiento, por su toxicidad en crudo. Abunda en zonas quemadas el año después del incendio."],
gyromitra:["S","N",2,"«Gyromitra», mitra con giros, por el sombrero retorcido.","Su toxina se transforma en monometilhidracina, un compuesto que también se usa como combustible de cohetes."],
agaricus:["S","F",1,"«Campestris», de los campos.","Es pariente cercano del champiñón cultivado (Agaricus bisporus), el hongo más consumido del mundo."],
perretxiko:["M","F",2,"«Perretxiko» significa simplemente «seta» en euskera. Se llama de San Jorge porque sale hacia el 23 de abril.","Forma corros en los prados que reaparecen cada primavera en el mismo sitio, creciendo hacia fuera cada año."],
inocybe:["M","N",3,"«Inocybe», cabeza fibrosa.","Hay cientos de especies de Inocybe, muy difíciles de distinguir, y casi todas son tóxicas. Por eso los micólogos las descartan todas."],
entoloma:["M","N",3,"«Entoloma», borde hacia dentro, por el margen del sombrero.","Es una de las causas más frecuentes de intoxicaciones digestivas en Europa, por su gran tamaño y su olor agradable a harina."],
negrilla:["M","F",2,"«Terreum», color tierra.","Se recogía tradicionalmente en grandes cantidades. Se recomienda moderación por la sospecha sobre otras Tricholoma."],
equestre:["M","N",2,"«Equestre», de los caballeros: en Francia se consideraba una seta noble.","Fue un comestible apreciado hasta que en 2001 se publicaron casos de destrucción muscular en Francia tras comerla varios días seguidos."],
barbuda:["S","F",1,"«Comatus», con melena.","Se autodigiere: las láminas se licúan en tinta negra para soltar las esporas. Por eso hay que cocinarla en pocas horas."],
lengua:["M","F",1,"«Hydnum», del griego «hydnon», tubérculo. «Repandum», con el borde ondulado.","Es de las mejores setas para empezar: sus pinchos bajo el sombrero no tienen gemelas peligrosas en Europa."],
trompeta:["M","F",1,"«Cornucopioides», cuerno de la abundancia.","Se llama «de los muertos» por su color oscuro y porque abunda hacia Todos los Santos. Seca, se convierte en una especia muy aromática."],
cyanoxantha:["M","F",2,"«Cyanoxantha», azul y amarilla, por sus colores variables.","Entre las Russula, sus láminas flexibles que no se rompen al rozarlas son una rareza que la delata."],
marzuelo:["M","F",2,"«Marzuolus», de marzo.","Crece bajo la nieve o recién fundida, a menudo sin llegar a asomar: hay que buscar los bultitos en la hojarasca."],
reishi:["S","X",1,"«Lucidum», brillante. En China es el lingzhi, «hongo de la inmortalidad».","Aparece en el arte chino desde hace más de dos mil años como símbolo de longevidad."],
trufa:["M","F",2,"«Melanosporum», de esporas negras.","Teruel es la mayor zona productora del mundo, sobre todo gracias a plantaciones de encinas truferas. Su aroma atrae a jabalíes, moscas y perros adiestrados."],
oreja:["S","F",1,"«Auricularia», con forma de oreja.","Su nombre viene de la leyenda que dice que Judas se ahorcó en un saúco, el árbol en el que más crece."],
cortinarius:["M","N",3,"«Cortinarius», por la cortina de fibras. «Orellanus», del que procede la orellanina.","La intoxicación se describió tras un brote en Polonia en los años 50: los síntomas tardaban tanto que nadie los relacionaba con las setas."],
aereus:["M","F",2,"«Aereus», de bronce, por su color.","Es la especie de boletus más termófila: busca zonas más cálidas que el boleto común."],
pinophilus:["M","F",2,"«Pinophilus», amigo de los pinos.","En algunas sierras da una tanda en primavera, además de la de otoño."],
sanguifluus:["M","F",1,"«Sanguifluus», que mana sangre, por su látex rojo.","En muchos mercados se paga más que el níscalo común."],
pantherina:["M","N",3,"«Pantherina», por las manchas, como una pantera.","Es más tóxica que la matamoscas y menos conocida, por eso causa más intoxicaciones."],
verna:["M","N",3,"«Verna», primaveral.","Es de las pocas Amanitas mortales que salen en primavera, justo en la época del perretxiko y del champiñón."],
xanthodermus:["S","N",2,"«Xanthodermus», piel amarilla.","Es el responsable de muchas intoxicaciones leves por «champiñones» de jardín."],
satanas:["M","N",2,"«Satanas», el diablo.","Su descubridor, en 1831, contó que se sintió mal solo con sus efluvios mientras lo estudiaba."],
felleus:["M","N",2,"«Felleus», de hiel, por su amargor.","Basta un solo ejemplar para amargar un guiso entero de boletus."],
atramentaria:["S","N",2,"«Atramentaria», de tinta: su licuado se usó como tinta para escribir.","Su coprina actúa como un medicamento contra el alcoholismo: bloquea la eliminación del alcohol."],
emetica:["M","N",2,"«Emetica», que provoca vómitos.","Su sabor es tan picante que quema la lengua al probarlo."],
torminosus:["M","N",2,"«Torminosus», que da cólicos.","En Finlandia y Rusia se come en salazón tras hervirlo, una tradición muy distinta a la nuestra."],
hygrophoropsis:["S","N",2,"«Hygrophoropsis», parecido a un Hygrophorus.","Es la causa más frecuente de decepción en la cesta: lo confunden con el rebozuelo."]
};
const NUTL={M:"Micorrícica: vive asociada a las raíces de árboles vivos",S:"Saprófita: se alimenta de materia muerta",P:"Parásita: se alimenta de un ser vivo"};
const LGL={F:["Comercializable en fresco","var(--exc)"],T:["Comercializable solo tras tratamiento","var(--pre)"],N:["No comercializable","var(--mor)"],X:["No es un alimento","var(--med)"]};
const DIF=["","Principiante","Intermedio","Experto"];
const SIND=[
{n:"Gastrointestinal",l:"corta",t:"30 min – 3 h",s:"Vómitos, diarrea y dolor de tripa. Es la intoxicación más frecuente; suele curar en uno o dos días.",sp:["omphalotus","entoloma","satanas","xanthodermus","emetica","torminosus"]},
{n:"Muscarínico (sudoriano)",l:"corta",t:"15 min – 2 h",s:"Sudor, salivación, lagrimeo, pupilas pequeñas y bajada del pulso.",sp:["inocybe"]},
{n:"Panterínico",l:"corta",t:"30 min – 3 h",s:"Confusión, agitación, alucinaciones y después sueño profundo.",sp:["amuscaria","pantherina"]},
{n:"Coprínico (con alcohol)",l:"corta",t:"Al beber alcohol, hasta 3 días después",s:"Sofocos, enrojecimiento de la cara, palpitaciones y náuseas.",sp:["atramentaria"]},
{n:"Faloidiano",l:"larga",t:"6 – 24 h",s:"Vómitos y diarrea muy intensos, falsa mejoría y después daño grave del hígado. Potencialmente mortal.",sp:["phalloides","verna","lepiota"]},
{n:"Giromitriano",l:"larga",t:"6 – 12 h",s:"Digestivo, después daño del hígado, de la sangre y convulsiones.",sp:["gyromitra"]},
{n:"Orellánico",l:"larga",t:"2 – 17 días",s:"Sed intensa, cansancio y fallo renal. Puede dejar daño permanente en el riñón.",sp:["cortinarius"]},
{n:"Rabdomiólisis",l:"larga",t:"1 – 3 días tras varias comidas",s:"Dolor y debilidad muscular, orina oscura. Grave por afectar al corazón y al riñón.",sp:["equestre"]}
];
/* rasgos para identificar sin IA: himenio (L láminas, P poros, A aguijones, G pliegues, O otra forma), anillo, volva, látex, colores del sombrero, sustrato (s suelo, m madera) */
const TR={
boletus:["P",0,0,"",["marron"],"s"],caesarea:["L",1,1,"",["naranja","rojo"],"s"],phalloides:["L",1,1,"",["verde","amarillo","blanco"],"s"],amuscaria:["L",1,1,"",["rojo","naranja"],"s"],
niscalo:["L",0,0,"naranja",["naranja"],"s"],rebozuelo:["G",0,0,"",["amarillo","naranja"],"s"],omphalotus:["L",0,0,"",["naranja"],"m"],parasol:["L",1,0,"",["marron","crema"],"s"],
lepiota:["L",1,0,"",["rosa","marron","blanco"],"s"],cardo:["L",0,0,"",["marron","gris"],"s"],ostra:["L",0,0,"",["gris","marron"],"m"],colmenilla:["O",0,0,"",["marron","crema"],"s"],
gyromitra:["O",0,0,"",["marron","rojo"],"s"],agaricus:["L",1,0,"",["blanco"],"s"],perretxiko:["L",0,0,"",["blanco","crema"],"s"],inocybe:["L",0,0,"",["blanco","crema"],"s"],
entoloma:["L",0,0,"",["gris","blanco"],"s"],negrilla:["L",0,0,"",["gris"],"s"],equestre:["L",0,0,"",["amarillo","verde"],"s"],barbuda:["L",1,0,"",["blanco"],"s"],
lengua:["A",0,0,"",["crema","naranja"],"s"],trompeta:["G",0,0,"",["negro","gris"],"s"],cyanoxantha:["L",0,0,"",["violeta","verde","gris"],"s"],marzuelo:["L",0,0,"",["gris","negro"],"s"],
reishi:["P",0,0,"",["rojo","marron"],"m"],trufa:["O",0,0,"",["negro"],"s"],oreja:["O",0,0,"",["marron"],"m"],cortinarius:["L",0,0,"",["naranja","marron"],"s"],
aereus:["P",0,0,"",["negro","marron"],"s"],pinophilus:["P",0,0,"",["rojo","marron"],"s"],sanguifluus:["L",0,0,"rojo",["naranja","rosa"],"s"],pantherina:["L",1,1,"",["marron"],"s"],
verna:["L",1,1,"",["blanco"],"s"],xanthodermus:["L",1,0,"",["blanco"],"s"],satanas:["P",0,0,"",["blanco","gris"],"s"],felleus:["P",0,0,"",["marron"],"s"],
atramentaria:["L",0,0,"",["gris"],"s"],emetica:["L",0,0,"",["rojo"],"s"],torminosus:["L",0,0,"blanco",["rosa"],"s"],hygrophoropsis:["L",0,0,"",["naranja"],"s"]
};
