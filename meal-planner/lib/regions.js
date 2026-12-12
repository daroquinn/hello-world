/* Region tags: guesses where a recipe comes from, from what's in it.
   Evidence, strongest first:
     - a dish name or cuisine word in the title or file name ("mapo tofu", "Filipino")   4 points
     - a single-cuisine source ("Dora's Table", "Pakistan Eats")                          3
     - signature ingredients ("gochujang", "berbere", "masa harina")                      1 each, different ones
     - cuisine words in the recipe text ("a classic Korean side dish")                    1 each, at most 2
   A cuisine is tagged when it reaches 3 points and at least 60% of the leader's score, so one
   ingredient alone (parmesan, soy sauce) is never enough. Up to 3 cuisines, plus the broader
   cuisine they belong to (Sichuan → Chinese) and their UN regional groups ("UN: Asia-Pacific").
   Nothing here leaves the computer. */
(function (root) {
  const W = 'Western European and Others', A = 'Asia-Pacific', E = 'Eastern European', L = 'Latin American and Caribbean', F = 'African';
  // cuisine → [UN groups, broader cuisines]
  const C = {
    'American': [[W]], 'American Southern': [[W]], 'Cajun/Creole': [[W], ['American Southern']], 'Gullah Geechee': [[W], ['American Southern']],
    'Tex-Mex': [[W, L]], 'New Mexican': [[W, L]], 'New England': [[W]], 'Hawaiian': [[W, A]], 'Californian': [[W]],
    'American Chinese': [[W, A]], 'Jewish American': [[W]], 'Ashkenazi Jewish': [[E, W]], 'Sephardic/Mizrahi Jewish': [[W, A]],
    'Italian': [[W]], 'French': [[W]], 'Spanish': [[W]], 'Portuguese': [[W]], 'Greek': [[W]], 'British': [[W]], 'Irish': [[W]],
    'German/Austrian': [[W]], 'Swiss': [[W]], 'Nordic': [[W]], 'Turkish': [[W]], 'Israeli': [[W]], 'Mediterranean': [[W]], 'Canadian': [[W]], 'Australian': [[W]],
    'Chinese': [[A]], 'Sichuan': [[A], ['Chinese']], 'Cantonese': [[A], ['Chinese']], 'Taiwanese': [[A], ['Chinese']], 'Hunan': [[A], ['Chinese']],
    'Shanghainese': [[A], ['Chinese']], 'Yunnan': [[A], ['Chinese']], 'Japanese': [[A]], 'Korean': [[A]], 'Vietnamese': [[A]], 'Thai': [[A]],
    'Filipino': [[A]], 'Indonesian': [[A]], 'Malaysian/Singaporean': [[A]], 'Burmese': [[A]], 'Indian': [[A]], 'South Indian': [[A], ['Indian']],
    'Punjabi': [[A]], 'Goan': [[A], ['Indian']], 'Pakistani': [[A]], 'Sri Lankan': [[A]], 'Nepali': [[A]], 'Bangladeshi': [[A]],
    'Persian': [[A]], 'Afghan': [[A]], 'Central Asian': [[A]], 'Levantine': [[A]], 'Lebanese': [[A], ['Levantine']], 'Iraqi': [[A]], 'Yemeni': [[A]],
    'Russian': [[E]], 'Ukrainian': [[E]], 'Polish': [[E]], 'Hungarian': [[E]], 'Georgian': [[E]], 'Armenian': [[E]], 'Baltic': [[E]],
    'Czech/Slovak': [[E]], 'Balkan': [[E]], 'Romanian': [[E]],
    'Mexican': [[L]], 'Caribbean': [[L]], 'Jamaican': [[L], ['Caribbean']], 'Cuban': [[L], ['Caribbean']], 'Puerto Rican': [[L], ['Caribbean']],
    'Dominican': [[L], ['Caribbean']], 'Haitian': [[L], ['Caribbean']], 'Trinidadian': [[L], ['Caribbean']], 'Brazilian': [[L]], 'Peruvian': [[L]],
    'Argentine': [[L]], 'Colombian': [[L]], 'Venezuelan': [[L]], 'Salvadoran': [[L]], 'Ecuadorian': [[L]], 'Chilean': [[L]],
    'West African': [[F]], 'Nigerian': [[F], ['West African']], 'Ghanaian': [[F], ['West African']], 'Senegalese': [[F], ['West African']],
    'Ethiopian': [[F]], 'Somali': [[F]], 'East African': [[F]], 'Ugandan': [[F], ['East African']], 'Kenyan': [[F], ['East African']],
    'North African': [[F]], 'Moroccan': [[F], ['North African']], 'Tunisian': [[F], ['North African']], 'Algerian': [[F], ['North African']],
    'Egyptian': [[F], ['North African']], 'Sudanese': [[F]], 'South African': [[F]], 'Mauritian': [[F]], 'Mozambican': [[F]],
  };

  // Dish names and cuisine words, matched in the title and file name.
  const TITLE = [
    [/\b(egg foo young|general tso|orange (chicken|tofu)|sesame chicken|chop suey|crab rangoon|lo mein|beef (and|&) broccoli|cashew chicken|sweet[- ]and[- ]sour|fortune cookies?|takeout|cold sesame noodles|american chinese)\b/, ['American Chinese']],
    [/\b(collards?|collard greens|black[- ]eyed peas?|okra)\b/, ['American Southern'], 2],
    [/\b(shrimp (and|&) grits|grits|biscuits?|hush ?pupp\w*|fried green tomato\w*|hoppin|cornbread|pimento cheese|banana pudding|cobbler|sweet tea|chess pie|pecan pie|chicken[- ]fried|chicken and dumplings|smothered|succotash|pralines?|benne|country ham|hot chicken|chow[- ]chow|boiled peanuts|soul food|key lime|southern|ussouthern)\b/, ['American Southern']],
    [/\b(gumbo|jambalaya|etouffee|po'? ?boy|beignets?|muffuletta|red beans (and|&) rice|maque choux|boudin|dirty rice|bananas foster|cajun|creole|new ?orleans|bourbon street)\b/, ['Cajun/Creole']],
    [/\b(gullah|geechee)\b/, ['Gullah Geechee']],
    [/\b(chili con carne|chile con queso|queso dip|fajitas?|nachos|chimichanga|frito pie|breakfast tacos?|migas|texas caviar|tex[- ]mex)\b/, ['Tex-Mex']],
    [/\b(green chile stew|hatch|navajo|sopaipillas?|calabacitas|carne adovada|new mexic\w*)\b/, ['New Mexican']],
    [/\b(chowder|clam ?bake|lobster roll|boston baked|new england|whoopie|johnnycakes?|indian pudding)\b/, ['New England']],
    [/\b(mac(aroni)? (and|&|n'?) cheese|meatloaf|pot roast|sloppy (joe|joes)|buffalo|casserole|tater tots?|brownies?|blondies?|snickerdoodles?|chocolate chip|banana bread|cheesecake|pot ?pies?|burgers?|hot dogs?|ranch|coleslaw|green bean casserole|thanksgiving|stuffing|sweet potato casserole|pumpkin pie|apple pie|s'?mores|dr\.? pepper|root beer|cobb salad|wedge salad|grilled cheese|bbq|barbecue|pulled pork|corn dogs?|cinnamon rolls?|cupcakes?|sheet cake|coffee cake|crumb cake|parker house|cloverleaf|home fries|milkshake)\b/, ['American']],
    [/\b(chili|chilli)\b/, ['American'], 3],
    [/\b(casserole|muffins?|(?<!sweet )potato salad|pancakes?|cookies)\b/, ['American'], 2],
    [/\b(poke|loco moco|spam musubi|huli huli|kalua|malasadas?|haupia|hawaiian)\b/, ['Hawaiian']],
    [/\b(california burrito|californian|green goddess)\b/, ['Californian']],
    [/\b(challah|babka|latkes?|matzo|matzah|kugel|rugelach|hamantaschen|knish(es)?|blintz(es)?|gefilte|kreplach|tzimmes|mandelbrot|holishkes|schav|cholent|haroset\w*|charoset\w*)\b/, ['Ashkenazi Jewish', 'Jewish American']],
    [/\b(borscht|borsch)\b/, ['Ashkenazi Jewish', 'Ukrainian']],
    [/\b(bagels?|reuben|pastrami|deli)\b/, ['Jewish American']],
    [/\b(bukhar\w*|sephardi\w*|mizrahi)\b/, ['Sephardic/Mizrahi Jewish']],
    [/\b(spaghetti|linguine|fettuccine|rigatoni|penne|orecchiette|bucatini|tagliatelle|pappardelle|lasagna|lasagne|ravioli|gnocchi|gnudi|risotto|polenta|pesto|carbonara|cacio e pepe|amatriciana|puttanesca|bolognese|ragu|minestrone|ribollita|focaccia|ciabatta|pizza|calzone|panzanella|caprese|bruschetta|crostini|frittata|arancini|piccata|marsala|cacciatore|parmigiana|tiramisu|panna cotta|biscotti|affogato|gelato|semifreddo|cannoli|farinata|caponata|scampi|arrabbiata|aglio|pasta e fagioli|stracciatella|italian|sicilian|tuscan|roman|neapolitan|marcella hazan|marcela hazan|primavera|orzo|frico|polpette|al forno|crostata|agrodolce)\b/, ['Italian']],
    [/\b(pasta|(eggplant|aubergine|cauliflower|chicken|tofu) parm(esan|igiana)?|stuffed shells|gorgonzola|marinara)\b/, ['Italian'], 3],
    [/\b(mediterranean)\b/, ['Mediterranean']],
    [/\b(tahini)\b/, ['Levantine'], 3],
    [/\b(salsa)\b/, ['Mexican'], 3],
    [/\b(ratatouille|gratin|souffle|coq au vin|bouillabaisse|cassoulet|quiche|crepes?|tarte|galette|clafoutis|nicoise|madeleines?|financiers?|croque|vichyssoise|pissaladiere|pistou|beurre blanc|blanquette|confit|en papillote|provencal|french|choux|eclairs?|profiteroles?|gougeres|pot[- ]de[- ]creme|tartiflette|aioli|remoulade|panade|pommes|amandine|julia child)\b/, ['French']],
    [/\b(paella|gazpacho|salmorejo|tortilla espanola|spanish tortilla|patatas|romesco|churros|tapas|pan con tomate|spanish|basque|crema catalana|albondigas|escalivada|pisto|huevos rotos|catalan)\b/, ['Spanish']],
    [/\b(portuguese|caldo verde|pasteis de nata|bacalhau)\b/, ['Portuguese']],
    [/\b(piri[- ]piri|peri[- ]peri|mozambi\w*)\b/, ['Mozambican', 'Portuguese']],
    [/\b(tzatziki|spanakopita|moussaka|souvlaki|gyros?|avgolemono|egg lemon soup|horiatiki|greek|pastitsio|dolmades|baklava|fasolakia|gigantes|briam|skordalia|tiropita|hortopita|loukoumades)\b/, ['Greek']],
    [/\b(shepherd'?s pie|cottage pie|bangers|toad in the hole|yorkshire|scones?|trifle|sticky toffee|bubble and squeak|ploughman|welsh rarebit|crumpets?|eton mess|fish (and|&) chips|piccalilli|treacle|victoria sponge|mince pies?|christmas pudding|kedgeree|banoffee|mushy peas|british|english)\b/, ['British']],
    [/\b(irish|soda bread|colcannon|boxty)\b/, ['Irish']],
    [/\b(schnitzel|spaetzle|spatzle|sauerbraten|strudel|pretzels?|stollen|lebkuchen|german|austrian|kaiserschmarrn|bratwurst|black forest)\b/, ['German/Austrian']],
    [/\b(swiss|rosti|fondue|raclette)\b/, ['Swiss']],
    [/\b(swedish|smorrebrod|gravlax|kanelbullar|cardamom buns?|danish|norwegian|finnish|scandinavian|nordic|lingonberr\w*|aebleskiver)\b/, ['Nordic']],
    [/\b(turkish|menemen|cilbir|borek|boreg|pide|lahmacun|kofte|imam bayildi|simit|manti|mercimek|cacik|kunefe|helva|kazandibi|gozleme)\b/, ['Turkish']],
    [/\b(israeli|sabich|jerusalem|schug|zhug|matbucha)\b/, ['Israeli']],
    [/\b(poutine|nanaimo|butter tarts?|tourtiere|canadian)\b/, ['Canadian']],
    [/\b(lamingtons?|pavlova|anzac|australian)\b/, ['Australian']],
    [/\b(mapo|dan ?dan|kung pao|sichuan|szechuan|chongqing|fish[- ]fragrant|yu ?xiang|twice[- ]cooked|mala|hot pot|dry[- ]fried|bang bang|chengdu)\b/, ['Sichuan']],
    [/\b(char siu|cantonese|dim sum|siu mai|shumai|har gow|cheung fun|congee|jook|chow fun|hor fun|lo bak go|turnip cake|egg tarts?|hong kong|claypot|xo sauce|zongzi|lap cheong|sook mei|mango pudding)\b/, ['Cantonese']],
    [/\b(taiwanese|beef noodle soup|lu rou fan|three[- ]cup|san bei|gua bao|pineapple cakes?|meefun|taiwan)\b/, ['Taiwanese']],
    [/\b(hunan|xiang)\b/, ['Hunan']],
    [/\b(shanghai\w*|xiao long bao|soup dumplings?|red[- ]braised|hong shao|lion'?s head|sheng jian)\b/, ['Shanghainese']],
    [/\b(yunnan)\b/, ['Yunnan']],
    [/\b(dumplings?)\b/, ['Chinese'], 2],
    [/\b(stir[- ]fr(y|ied|ies)|fried rice|bok choy|oyster sauce|chil[ei] oil|chil[ei] crisp|lo bak)\b/, ['Chinese'], 3],
    [/\b(chinese|potstickers?|jiaozi|baozi|bao buns?|wontons?|mantou|zha ?jiang|hoisin|tang ?yuan|nian ?gao|lo han|buddha'?s delight|(?<!roman )egg drop soup|hot and sour|scallion oil|scallion pancakes?|cumin lamb|xinjiang|liang ?ban|smashed cucumbers?|tomato (and|&) eggs?|tomato egg|youtiao|jianbing|biang|bing|jujube|red bean (soup|paste))\b/, ['Chinese']],
    [/\b(miso|ramen|udon|soba|teriyaki|tempura|katsu|tonkatsu|karaage|okonomiyaki|takoyaki|onigiri|sushi|maki|gyudon|oyakodon|donburi|yakitori|yakisoba|yaki udon|furikake|japanese|matcha|mochi|dorayaki|tamagoyaki|natto|ponzu|dashi|nikujaga|chawanmushi|agedashi|dengaku|gomaae|goma ?ae|sukiyaki|shabu|sando|wafu|hiyashi|zaru|kinpira|tsukemono|umeboshi|tsukudani|teppanyaki|mazemen|yamitsuki|shoyu)\b/, ['Japanese']],
    [/\b(kimchi|bibimbap|bulgogi|japchae|tteok\w*|gochujang|korean|galbi|kimbap|gimbap|banchan|jjigae|doenjang|sundubu|pajeon|jeon|dakgalbi|hotteok|bingsu|naengmyeon|ssam|kongguksu|mandu|budae|yangnyeom|muchim|namul)\b/, ['Korean']],
    [/\b(pho|banh mi|banh xeo|banh hoi|bun cha|bun bo|vietnamese|goi cuon|summer rolls?|nuoc cham|ca kho|thit kho|com tam|bo luc lac|che|saigon|hanoi)\b/, ['Vietnamese']],
    [/\b(pad thai|pad see ew|pad kra pao|pad kee mao|drunken noodles|pad woon sen|tom yum|tom kha|green curry|red curry|massaman|panang|larb|laab|som tam|papaya salad|khao soi|thai|mango sticky rice|khao man gai)\b/, ['Thai']],
    [/\b(adobo|sinigang|kare[- ]kare|lumpia\w*|pancit|lechon|sisig|tinola|arroz caldo|lugaw|champorado|ube|halo[- ]halo|bibingka|turon|filipino|ginataan|ginataang|bicol express|afritada|mechado|caldereta|longganisa|tocino|silog|tapsilog|biko|kutsinta|maja blanca|ensaymada|pandesal|monggo|munggo|laing|pinakbet|tortang talong|bistek|inasal|palabok|dinuguan|sinangag|ensaladang|mango royale|calamansi|chilimansi|pancit canton|batchoy|siopao|tokwa|nilaga|paksiw)\b/, ['Filipino']],
    [/\b(rendang|nasi goreng|gado[- ]gado|sambal|tempeh goreng|indonesian|mie goreng|soto ayam|opor|bakmi|satay)\b/, ['Indonesian']],
    [/\b(laksa|nasi lemak|char kway teow|hainanese|kaya|roti canai|malaysian|singapore\w*|chili crab|bak kut teh|mee goreng|rojak)\b/, ['Malaysian/Singaporean']],
    [/\b(burmese|mohinga|tea leaf salad|khao suey)\b/, ['Burmese']],
    [/\b(dal|daal|dhal|tadka|tarka|chana masala|chole|aloo|gobi|palak|saag|paneer|tikka|masala|biryani|pulao|pilau|khichdi|korma|vindaloo|tandoori|naan|paratha|puri|samosas?|pakoras?|chaat|raita|kheer|halwa|ladoo|laddu|gulab jamun|jalebi|lassi|chai|dosa|idli|upma|poha|uttapam|vada|indian|bhindi|baingan|bharta|keema|makhani|kofta|rajma|kadhi|achar|achaar|chutney|methi|matar|mattar|kulfi|shrikhand|dhokla|thepla|pav bhaji|vada pav|misal|bhaji|tikki|kachori|burfi|barfi|bombay|gujarati|gujrati|maharashtrian|bengali|kerala|madhur jaffrey|julie sahni|mulligatawny|kejriwal|diwali|sabudana|kaddu)\b/, ['Indian']],
    [/\b(dosa|idli|sambar|rasam|uttapam|kootu|thoran|avial|appam|kerala|chettinad|pongal|payasam|podi|tamil)\b/, ['South Indian']],
    [/\b(punjabi)\b/, ['Punjabi']],
    [/\b(bebinca|goan|xacuti|vindaloo)\b/, ['Goan']],
    [/\b(pakistani|nihari|haleem|karahi|seekh|chapli|shami|nimbu soda|tahri|lobia|pakistan)\b/, ['Pakistani']],
    [/\b(sri lankan|hoppers|kottu|pol sambol|kiri hodi|paripoo|palakai|serendib|mallung)\b/, ['Sri Lankan']],
    [/\b(momos?|nepali|tibetan|thukpa|himalayan)\b/, ['Nepali']],
    [/\b(bangladeshi|bhorta)\b/, ['Bangladeshi']],
    [/\b(persian|iranian|tahdig|ghormeh|fesenjan|kuku|ash[- ]e|sabzi polo|joojeh|shirazi|kashk|zereshk|torshi|faloodeh|sholeh|eshkeneh|dami|ghatogh|baghali|yasmin khan)\b/, ['Persian']],
    [/\b(hummus|falafel|tabbouleh|tabouli|fattoush|baba g\w*|mujadd?ara|shawarma|kibbeh|labneh|za'?atar|manakish|maqluba|musakhan|freekeh|fatteh|ful medames|syrian|palestinian|jordanian|levantine|muhammara|knafeh|ma'?amoul|shorbat|adas|pita)\b/, ['Levantine']],
    [/\b(lebanese|lebanon)\b/, ['Lebanese']],
    [/\b(iraqi)\b/, ['Iraqi']],
    [/\b(yemeni|hawaij)\b/, ['Yemeni']],
    [/\b(afghan|bolani|kabuli|aushak|ashak|qabuli|borani|saland)\b/, ['Afghan']],
    [/\b(plov|uzbek|lagman|samsa|kazakh|beshbarmak|tashkent|central asian)\b/, ['Central Asian']],
    [/\b(russian|pelmeni|blini|stroganoff|olivier|syrniki|kasha|shchi|solyanka|medovik|pirozhki|piroshki|vinegret)\b/, ['Russian']],
    [/\b(ukrainian|varenyky|holubtsi|golubtsi|deruny)\b/, ['Ukrainian']],
    [/\b(pierogi\w*|polish|kielbasa|bigos|golabki|placki|paczki|zurek)\b/, ['Polish']],
    [/\b(goulash|gulyas|paprikash|langos|hungarian|lecso|dobos)\b/, ['Hungarian']],
    [/\b(khachapuri|georgian|lobio|pkhali|badrijani|khinkali|satsivi|ajika|adjika|chakapuli)\b/, ['Georgian']],
    [/\b(armenian|lavash)\b/, ['Armenian']],
    [/\b(latvian|lithuanian|estonian|baltic|cepelinai|saltibarsciai|kugelis)\b/, ['Baltic']],
    [/\b(czech|slovak|kolach\w*|knedliky)\b/, ['Czech/Slovak']],
    [/\b(cevapi|burek|ajvar|sarma|shopska|banitsa|balkan|serbian|croatian|bosnian|bulgarian|macedonian|albanian|slovenian)\b/, ['Balkan']],
    [/\b(romanian|mamaliga|mici|sarmale|cozonac|mujdei)\b/, ['Romanian']],
    [/\b(tacos?|enchiladas?|enmoladas?|tamales?|mole|pozole|posole|chilaquiles|tostadas?|quesadillas?|elote|esquites|salsa verde|salsa roja|salsa molcajeteada|pico de gallo|guacamole|carnitas|barbacoa|birria|cochinita|al pastor|sopes?|gorditas?|huevos rancheros|huaraches?|tlayudas?|horchata|agua fresca|aguas? de|tres leches|mexican|mexicana|frijoles|refried|chiles? rellenos?|caldo de|caldo tlalpeno|tinga|rajas|nopal\w*|aguachile|atole|champurrado|pan dulce|conchas?|cajeta|picadillo|pipian|fideo|tepache|escabeche|oaxaca\w*|poblano|tomatillo|ranchero|burritos?|chile verde|jicama|arroz con|sopa de)\b/, ['Mexican']],
    [/\b(jerk|jamaican|ackee|callaloo|rice and peas|festival|bammy|escovitch|curry goat|jamaican patt(y|ies))\b/, ['Jamaican']],
    [/\b(cuban|cubana|ropa vieja|vaca frita|mojo|medianoche|cubano|congri|moros)\b/, ['Cuban']],
    [/\b(puerto rican|mofongo|pernil|arroz con gandules|pasteles|coquito|tostones|alcapurria|limber)\b/, ['Puerto Rican']],
    [/\b(dominican|mangu|sancocho|habichuelas)\b/, ['Dominican']],
    [/\b(haitian|griot|pikliz|diri)\b/, ['Haitian']],
    [/\b(trinidad\w*|doubles|pelau|buss up shut)\b/, ['Trinidadian']],
    [/\b(caribbean|maduros|palmito)\b/, ['Caribbean']],
    [/\b(plantains?)\b/, ['Caribbean'], 2],
    [/\b(brazilian|feijoada|pao de queijo|moqueca|brigadeiros?|farofa|coxinha|acai)\b/, ['Brazilian']],
    [/\b(peruvian|lomo saltado|aji amarillo|causa|pollo a la brasa|anticuchos|huancaina|ceviche)\b/, ['Peruvian']],
    [/\b(argentin\w*|chimichurri|alfajores|milanesa|provoleta)\b/, ['Argentine']],
    [/\b(colombian|bandeja|ajiaco|patacones)\b/, ['Colombian']],
    [/\b(arepas?|venezuelan|pabellon)\b/, ['Venezuelan', 'Colombian']],
    [/\b(pupusas?|salvadoran|curtido)\b/, ['Salvadoran']],
    [/\b(ecuador\w*|locro)\b/, ['Ecuadorian']],
    [/\b(chilean|pastel de choclo)\b/, ['Chilean']],
    [/\b(jollof|egusi|suya|puff[- ]puff|moin[- ]moin|nigerian|efo riro|ofada|chin chin|akara|ogbono|banga|zobo|gizdodo|asaro|kunun)\b/, ['Nigerian']],
    [/\b(ghanaian|ghana|kelewele|waakye|red red|shito|kenkey|banku|kontomire|omo tuo|tatale|tatali)\b/, ['Ghanaian']],
    [/\b(thieboudienne|ceebu|yassa|mafe|maafe|senegalese|thiakry|bissap)\b/, ['Senegalese']],
    [/\b(west african|peanut stew|groundnut (stew|soup)|attieke|alloco|fonio|fufu|jollof)\b/, ['West African']],
    [/\b(injera|berbere|misir|doro wat|shiro|gomen|goman|tibs|kitfo|ethiopian|eritrean|niter kibbeh|atakilt|mitmita)\b/, ['Ethiopian']],
    [/\b(somali|canjeero|anjero|suqaar|xawaash|basbaas)\b/, ['Somali']],
    [/\b(rolex|matoke|ugandan|luwombo)\b/, ['Ugandan']],
    [/\b(sukuma wiki|ugali|nyama choma|kenyan|mandazi|githeri)\b/, ['Kenyan']],
    [/\b(east african|swahili|pilipili|chapati)\b/, ['East African']],
    [/\b(tagine|tajine|couscous|harira|chermoula|ras el hanout|moroccan|zaalouk|b'?stilla|pastilla|msemen|preserved lemon)\b/, ['Moroccan']],
    [/\b(shakshuka|harissa|tunisian|lablabi|brik|merguez)\b/, ['Tunisian']],
    [/\b(algerian|chakhchoukha|rechta)\b/, ['Algerian']],
    [/\b(koshari|kushari|molokhia|mulukhiyah|egyptian|feteer|basbousa|om ali|ta'?ameya|ta'?mia|hawawshi|mahshi)\b/, ['Egyptian']],
    [/\b(north african|maghreb\w*)\b/, ['North African']],
    [/\b(sudanese|salatat|banzenjan|banjar)\b/, ['Sudanese']],
    [/\b(bobotie|chakalaka|bunny chow|south african|malva|sosaties|boerewors|koeksisters|bredie)\b/, ['South African']],
    [/\b(mauriti\w*|gateaux piments|dholl puri)\b/, ['Mauritian']],
  ];

  // Single-cuisine sources: blog or site names, and cookbook authors who write about one cuisine.
  const SOURCE = [
    [/dora'?s table|comida carnal/, 'Mexican'], [/pakistan eats|pakistani vegan/, 'Pakistani'], [/serendib kitchen/, 'Sri Lankan'],
    [/omnivore'?s cookbook|maggie zhu/, 'Chinese'], [/viet world kitchen|andrea nguyen/, 'Vietnamese'], 
    [/korean bapsang|maangchi/, 'Korean'], [/just one cookbook/, 'Japanese'], [/hot thai kitchen/, 'Thai'], [/panlasang pinoy|kawaling pinoy/, 'Filipino'],
    [/rick bayless/, 'Mexican'], [/zaitoun/, 'Levantine'], [/marcella hazan|marcela hazan/, 'Italian'],
  ];

  // Signature ingredients: each different one found adds a point. Generic ones (soy sauce, cumin, olive oil) are left out.
  const ING = [
    [/gochujang|gochugaru|doenjang|kimchi|korean (chili|red pepper)/, 'Korean'],
    [/\bmirin\b|\bdashi\b|\bkombu\b|bonito|\bnori\b|furikake|\bsake\b|shichimi|yuzu|umeboshi|\bmiso\b|shiso/, 'Japanese'],
    [/shaoxing|doubanjiang|sichuan pepper|szechuan pepper|chinkiang|black vinegar|fermented black bean|hoisin|five[- ]spice|xo sauce|oyster sauce|chili crisp|lao gan ma|wood ear|douchi|zha cai/, 'Chinese'],
    [/doubanjiang|sichuan pepper|szechuan pepper|chili bean paste/, 'Sichuan'],
    [/nuoc cham|rice paper|vietnamese (mint|coriander)|rau ram/, 'Vietnamese'],
    [/thai basil|galangal|kaffir|makrut|thai (red|green|yellow) curry paste|palm sugar/, 'Thai'],
    [/calamansi|banana ketchup|bagoong|\bube\b|\bpatis\b|annatto.*(coconut)|pandan/, 'Filipino'],
    [/kecap manis|sambal oelek|candlenut|\btempeh\b/, 'Indonesian'],
    [/garam masala|curry leaves|asafoetida|\bhing\b|amchur|\bghee\b|\bpaneer\b|kasuri methi|fenugreek|urad dal|chana dal|toor dal|moong dal|masoor|black salt|chaat masala|kashmiri|jaggery|nigella seeds|kalonji|panch phoron|cardamom pods/, 'Indian'],
    [/berbere|mitmita|niter kibbeh|injera|\bteff\b/, 'Ethiopian'],
    [/harissa|ras el hanout|preserved lemon/, 'North African'],
    [/za'?atar|sumac|pomegranate molasses|aleppo|urfa|labneh|freekeh|\btahini\b/, 'Levantine'],
    [/dried lime|limoo|barberr|advieh|kashk/, 'Persian'],
    [/\bmasa\b|masa harina|guajillo|ancho chil|pasilla|chipotle|epazote|cotija|queso fresco|tomatillo|poblano|hominy|mexican oregano|achiote|chile de arbol|morita|mulato/, 'Mexican'],
    [/scotch bonnet|jerk|pimento berr|allspice berr/, 'Caribbean'],
    [/aji amarillo|huacatay/, 'Peruvian'],
    [/suya|egusi|red palm oil|uziza|dawadawa|\biru\b|ogiri/, 'West African'],
    [/parmigiano|parmesan|pecorino|ricotta|mascarpone|guanciale|pancetta|prosciutto|burrata|arborio|cannellini|\bfarro\b|orecchiette|rigatoni|linguine|spaghetti|bucatini|fresh mozzarella|san marzano/, 'Italian'],
    [/gruy[eè]re|comt[eé]|cr[eè]me fra[iî]che|herbes de provence|cornichons|tarragon|dijon|chervil|fines herbes/, 'French'],
    [/piment[oó]n|manchego|sherry vinegar|piquillo|saffron/, 'Spanish'],
    [/\bfeta\b|kalamata|phyllo|\bfilo\b|kefalotyri|halloumi/, 'Greek'],
    [/\bgrits\b|collard|black[- ]eyed|\bokra\b|andouille|cajun season|creole season|old bay|pimento cheese|pecans|cornmeal.*buttermilk|buttermilk.*cornmeal/, 'American Southern'],
    [/gefilte|matzo|schmaltz/, 'Ashkenazi Jewish'],
    [/sauerkraut|caraway|kefir|buckwheat|farmer'?s cheese|tvorog|smetana/, 'Russian'],
    [/sweet paprika.*sour cream|hungarian paprika/, 'Hungarian'],
  ];

  // Cuisine words in the recipe text. Ingredient names that only borrow the word are removed first.
  const BORROWED = /\b(greek yog(h)?urt|italian (parsley|seasoning|sausage|bread ?crumbs?|dressing)|english (cucumber|muffins?|mustard|peas)|french (bread|fries|lentils|toast|onion dip|press|mustard|green beans)|thai (chil(e|i)s?|basil|bird)|japanese (eggplants?|sweet potato|cucumber|mayo\w*|rice)|chinese (cabbage|broccoli|eggplants?|five|sausage|celery|chives?|black vinegar|cooking wine)|mexican (oregano|cheese|chocolate)|spanish (onions?|paprika|chorizo)|dutch oven|swiss (chard|cheese)|brussels sprouts|turkish (bay|apricots?|figs?)|persian (cucumbers?|limes?)|korean (radish|chil(e|i)|pear)|indian (bay|grocer\w*|store)|kashmiri chil\w*|jamaican allspice|turkish|bulgarian feta|polish sausage|vietnamese cinnamon|ceylon|saigon cinnamon|asian (pear|grocer\w*|store|market)|pita chips|tortilla chips|thai chile|alison roman)\b/g;
  const DEMONYM = [
    [/\bkorean\b/, 'Korean'], [/\bjapanese\b/, 'Japanese'], [/\bchinese\b/, 'Chinese'], [/\bsichuan|szechuan\b/, 'Sichuan'], [/\bcantonese\b/, 'Cantonese'],
    [/\btaiwanese\b/, 'Taiwanese'], [/\bthai\b/, 'Thai'], [/\bvietnamese\b/, 'Vietnamese'], [/\bfilipino|philippine\w*\b/, 'Filipino'],
    [/\bindonesian\b/, 'Indonesian'], [/\bmalaysian\b/, 'Malaysian/Singaporean'], [/\bindian\b/, 'Indian'], [/\bpakistani\b/, 'Pakistani'],
    [/\bsri lankan\b/, 'Sri Lankan'], [/\bnepali\b/, 'Nepali'], [/\bpersian|iranian\b/, 'Persian'], [/\blebanese\b/, 'Lebanese'], [/\bpalestinian|syrian\b/, 'Levantine'],
    [/\bafghan\b/, 'Afghan'], [/\bturkish\b/, 'Turkish'], [/\bisraeli\b/, 'Israeli'], [/\bgreek\b/, 'Greek'], [/\bitalian\b/, 'Italian'], [/\bfrench\b/, 'French'],
    [/\bspanish\b/, 'Spanish'], [/\bportuguese\b/, 'Portuguese'], [/\bgerman\b/, 'German/Austrian'], [/\bbritish|english\b/, 'British'], [/\birish\b/, 'Irish'],
    [/\bswedish|danish|norwegian|nordic|scandinavian\b/, 'Nordic'], [/\brussian\b/, 'Russian'], [/\bukrainian\b/, 'Ukrainian'], [/\bpolish\b/, 'Polish'],
    [/\bhungarian\b/, 'Hungarian'], [/\bgeorgian\b/, 'Georgian'], [/\barmenian\b/, 'Armenian'], [/\bmexican\b/, 'Mexican'], [/\bjamaican\b/, 'Jamaican'],
    [/\bcuban\b/, 'Cuban'], [/\bpuerto rican\b/, 'Puerto Rican'], [/\bdominican\b/, 'Dominican'], [/\bhaitian\b/, 'Haitian'], [/\btrinidad\w*\b/, 'Trinidadian'],
    [/\bbrazilian\b/, 'Brazilian'], [/\bperuvian\b/, 'Peruvian'], [/\bargentin\w+\b/, 'Argentine'], [/\bcolombian\b/, 'Colombian'], [/\bsalvadoran\b/, 'Salvadoran'],
    [/\bnigerian\b/, 'Nigerian'], [/\bghanaian\b/, 'Ghanaian'], [/\bsenegalese\b/, 'Senegalese'], [/\bethiopian|eritrean\b/, 'Ethiopian'], [/\bsomali\b/, 'Somali'],
    [/\bugandan\b/, 'Ugandan'], [/\bkenyan\b/, 'Kenyan'], [/\bmoroccan\b/, 'Moroccan'], [/\btunisian\b/, 'Tunisian'], [/\begyptian\b/, 'Egyptian'],
    [/\bsudanese\b/, 'Sudanese'], [/\bsouth african\b/, 'South African'], [/\bcajun|creole|louisiana\b/, 'Cajun/Creole'], [/\bsouthern (cooking|food|kitchen|classic|staple|comfort|tradition\w*)|soul food\b/, 'American Southern'],
    [/\btex-mex\b/, 'Tex-Mex'], [/\bhawaiian\b/, 'Hawaiian'], [/\bjewish|ashkenazi|passover|hanukkah|rosh hashanah\b/, 'Jewish American'],
  ];

  function fold(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’‘]/g, "'"); }
  // CamelCase keyword lists in file names ("[USSouthern cake BJDennis]") read as separate words.
  const unCamel = (s) => String(s || '').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_\[\]]/g, ' ');

  function analyze(recipe) {
    const r = recipe || {};
    // Keyword lists in square brackets ("Pie[pie USSouthern AlisonRoman pecan]") mix ingredients, people and cuisines,
    // so they count like recipe text, except that a plain cuisine word there ("Sudanese", "USSouthern") counts in full.
    const names = [r.title, r.pdfTitle, r.filename].filter(Boolean).map((t) => String(t).replace(/\.(pdf|png|jpe?g|webp)$/i, ''));
    const keywords = fold(unCamel(names.map((t) => (t.match(/\[[^\]]*\]?/g) || []).join(' ')).join(' '))).replace(BORROWED, ' ');
    const title = fold(unCamel(names.map((t) => t.replace(/\[[^\]]*\]?/g, ' ')).join(' | '))).replace(BORROWED, ' ');
    const ingredients = (r.ingredients || []).filter((i) => !i.header && !i.removed).map((i) => fold(i.raw || i.name || ''));
    const ingText = ingredients.join(' | ');
    const text = fold(r.text || '').slice(0, 20000);
    const who = fold([r.author, r.filename, r.title, text.slice(0, 1500)].join(' | '));
    const score = new Map(), why = new Map();
    const add = (c, pts, reason) => {
      score.set(c, (score.get(c) || 0) + pts);
      if (!why.has(c)) why.set(c, []);
      if (!why.get(c).includes(reason)) why.get(c).push(reason);
    };
    for (const [re, cs, w] of TITLE) {
      const m = title.match(re);
      if (m) for (const c of cs) add(c, w || 4, `“${m[0]}” in the title`);
      else { const k = keywords.match(re); if (k) for (const c of cs) add(c, 1, `“${k[0]}” in the file name’s keywords`); }
    }
    for (const [re, c] of DEMONYM) { const k = keywords.match(re); if (k) add(c, 3, `“${k[0]}” in the file name’s keywords`); }
    { const k = keywords.match(/\b(us ?southern|new ?orleans|mauritian|sudanese)\b/); if (k) add({ 'new orleans': 'Cajun/Creole', neworleans: 'Cajun/Creole', mauritian: 'Mauritian', sudanese: 'Sudanese' }[k[1]] || 'American Southern', 3, `“${k[0]}” in the file name’s keywords`); }
    for (const [re, c] of SOURCE) { const m = who.match(re); if (m) add(c, 3, `from ${m[0].replace(/\b\w/g, (x) => x.toUpperCase())}`); }
    for (const [re, c] of ING) {
      const g = new RegExp(re.source, 'g'); const found = new Set();
      for (const line of ingredients) { const m = line.match(g); if (m) m.forEach((x) => found.add(x.trim())); }
      for (const f of found) add(c, 1, `${f} in the ingredients`);
    }
    const plain = (text + ' | ' + ingText).replace(BORROWED, ' ');
    for (const [re, c] of DEMONYM) {
      const n = (plain.match(new RegExp(re.source, 'g')) || []).length;
      if (n) add(c, Math.min(2, n), `the word “${(plain.match(re) || [''])[0]}” in the recipe text${n > 1 ? ` (${n}×)` : ''}`);
    }
    const ranked = [...score.entries()].sort((a, b) => b[1] - a[1]);
    const top = ranked.length ? ranked[0][1] : 0;
    const chosen = ranked.filter(([, s]) => s >= 3 && s >= top * 0.6).slice(0, 3).map(([c]) => c);
    const hints = ranked.filter(([c]) => !chosen.includes(c)).slice(0, 3).map(([c, s]) => ({ cuisine: c, score: s, why: why.get(c) }));
    if (!chosen.length) return { enough: false, cuisines: [], tags: [], groups: [], hints, reasons: [] };
    const cuisines = [];
    for (const c of chosen) { if (!cuisines.includes(c)) cuisines.push(c); for (const p of (C[c] && C[c][1]) || []) if (!cuisines.includes(p)) cuisines.push(p); }
    const groups = [...new Set(cuisines.flatMap((c) => (C[c] ? C[c][0] : [])))];
    return {
      enough: true, cuisines, groups,
      tags: [...cuisines, ...groups.map((g) => 'UN: ' + g)],
      reasons: chosen.map((c) => ({ cuisine: c, score: score.get(c), why: why.get(c) })),
      hints,
    };
  }

  const api = { analyze, CUISINES: C };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MP_REGIONS = api;
})(typeof window !== 'undefined' ? window : globalThis);
