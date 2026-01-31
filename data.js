/* conditionData extracted from app.js for modular access */
export const conditionData = {
    none: {
        title: "Normaal Zicht",
        practical: "Geen visuele beperkingen.",
        course: "Niet van toepassing.",
        tips: "Bescherm je ogen tegen UV-straling en neem regelmatig pauze van schermen. PC: normale weergave, vergroot tekst indien gewenst. Smartphone: standaardweergave; pas helderheid aan voor comfort."
    },
    cataract: {
        title: "Cataract (Staar)",
        practical: "Beelden lijken wazig, kleuren zijn minder helder en felle lichten (zoals koplampen) kunnen verblindend zijn.",
        course: "Meestal een langzaam proces door veroudering. Zonder behandeling wordt het zicht steeds mistiger.",
        tips: "Goede verlichting, een leesloep (vergroting) en uiteindelijk een eenvoudige staaroperatie voor herstel. PC: verhoog contrast en schakel vergrootglas of vergrotingssoftware in; gebruik grotere lettertypes. Smartphone: zet 'display zoom' of grotere tekst aan, gebruik donkere of matte scherminstellingen en vermijd glanzende schermen."
    },
    glaucoma: {
        title: "Glaucoom",
        practical: "De buitenkant van het gezichtsveld valt weg (kokerzicht of tunnelvisie). Men kan makkelijk tegen dingen aanlopen.",
        course: "Vaak ongemerkt in het begin. Zonder behandeling (oogdruppels) kan het leiden tot volledige blindheid.",
        tips: "Gebruik van een taststok voor mobiliteit, scantechnieken bij het kijken en contrastverhogende filters. PC: gebruik hoge contrastmodi, grotere UI-elementen en vergrootglas; zet muisaanwijzer- en toetsenbordnavigatie in. Smartphone: activeer vergroting (zoom), vergroot lettergrootte en gebruik spraakfeedback/voorleesfuncties voor navigatie."
    },
    macular: {
        title: "Maculadegeneratie",
        practical: "Details in het midden vallen weg. Gezichten herkennen, lezen en TV kijken worden zeer moeilijk.",
        course: "Leeftijdsgebonden. Bij 'natte' MD kan de achteruitgang zeer snel gaan, bij 'droge' MD is het trager.",
        tips: "Spraaksoftware (text-to-speech), grote letters, loepen met verlichting en audio-ondersteuning. PC: activeer schermlezer en vergroot tekst/zoom; gebruik hoge contrastthema's. Smartphone: gebruik VoiceOver/TalkBack, zet tekstgrootte en schermzoom hoog en gebruik donkere thema's om contrast te verbeteren."
    },
    diabetic: {
        title: "Diabetische Retinopathie",
        practical: "Vlekken in het zicht, wisselende scherpte per dag en soms plotseling bloedverlies in het oog.",
        course: "Direct gekoppeld aan bloedsuikerspiegel. Kan leiden tot littekens en netvliesloslating.",
        tips: "Strikte glucosecontrole, braille voor als lezen te wisselvallig wordt, en contrastrijke interfaces. PC: vergroot tekst, activeer hoge-contrast weergave en vermijd kleine lettertypen; gebruik zoomfuncties. Smartphone: activeer grotere tekst en schermzoom, gebruik voorlees- en spraakopties wanneer zicht wisselt."
    },
    myopia: {
        title: "Bijziendheid",
        practical: "Alles op afstand is wazig. Dichtbij lezen gaat vaak prima zonder hulpmiddelen.",
        course: "Ontstaat vaak in de jeugd. Bij zeer hoge sterktes is er later meer risico op andere aandoeningen.",
        tips: "Bril, contactlenzen, of vergroting op afstand (monoculair). PC: gebruik grotere UI-elementen en vergroot foto's of video wanneer nodig. Smartphone: zet scherpte/zoom voor camera aan en gebruik grotere tekstinstellingen voor afstandscontent; vergroot kaart- of videoweergave."
    },
    lca: {
        title: "LCA (Leber)",
        practical: "Zeer beperkt zicht vanaf de geboorte, vaak met extreme lichtgevoeligheid en nystagmus.",
        course: "Meestal stabiel ernstig vanaf jonge leeftijd.",
        tips: "Braille, schermlezers (spraak), taststokken en vroege educatieve ondersteuning. PC: altijd schermlezer en full-zoom gebruiken, hoge contrastthema's en eenvoudige schermindelingen. Smartphone: VoiceOver/TalkBack, maximale tekstgrootte, contrastverhoging en donkere schermmodi; beperk felle achtergrondverlichting."
    },
    rp: {
        title: "Retinitis Pigmentosa",
        practical: "Nachtblindheid is vaak het eerste signaal, gevolgd door een steeds smaller wordende koker.",
        course: "Erfelijk en progressief. Het gezichtsveld krimpt langzaam tot een klein punt of volledige blindheid.",
        tips: "Sterke zaklampen voor 's avonds, taststok, contrastfilters en mobiliteitstraining. PC: gebruik grote lettertypen, zoom en hoge contrastinstellingen; organiseer vensters zodat belangrijke content centraal blijft. Smartphone: activeer schermzoom, grotere tekst en spraakopties; gebruik helderheidsaanpassing voor avondactiviteiten."
    },
    albinism: {
        title: "Albinisme",
        practical: "Hoge lichtgevoeligheid (fotofobie), verminderde gezichtsscherpte en trillende ogen (nystagmus).",
        course: "Stabiele aandoening die niet verergert met de tijd.",
        tips: "Filterbrillen (oranje/bruin), petjes tegen invallend licht, vergroting en extra tijd voor visuele taken. PC: zet schermhelderheid laag, gebruik matte schermfilters en hoge contrastinstellingen. Smartphone: gebruik donkere modus, verminder helderheid, zet grotere tekst aan en gebruik zonnebril/filters buitenshuis."
    },
    achromatopsia: {
        title: "Achromatopsie",
        practical: "Totaal gebrek aan kleur (zwart-wit), extreme lichtschuwheid en lage gezichtsscherpte.",
        course: "Aangeboren en stabiel.",
        tips: "Zeer donkere kappenbrillen, rode lenzen kunnen helpen bij lichtgevoeligheid, gebruik van braille of spraak. PC: hoge contrastmodus en krachtige vergroting; gebruik schermlezers voor alledaagse taken. Smartphone: maximale tekstgrootte, schermzoom en VoiceOver/TalkBack; donkere thema's en lage helderheid helpen lichtgevoeligheid."
    },
    conerod: {
        title: "Kegel-staaf Dystrofie",
        practical: "Eerst verlies van kleur en centraal zicht (details), later ook de buitenranden. Vaak erg verblind door licht.",
        course: "Progressief; het zicht neemt over de jaren langzaam af.",
        tips: "Goede zonbescherming, vergroting (loepen), en training in contrastgebruik. PC: activeer vergroting en hoge contrast, gebruik grotere lettertypes voor detailwerk. Smartphone: zet schermzoom en grotere tekst aan, gebruik spraak en filters tegen verblinding."
    },
    csnb: {
        title: "Congenitale Stationaire Nachtblindheid",
        practical: "Overdag redelijk zicht, maar 's nachts of in schemer bijna volledig blind. Vaak gepaard met bijziendheid.",
        course: "Stationair; het wordt niet erger met de tijd.",
        tips: "Sterke zaklampen, mobiliteitstraining voor de avond, goede verlichting binnenshuis. PC: werk met hoge helderheid en vergrootglas bij avondwerk; gebruik contrastrijke thema's. Smartphone: verhoog schermhelderheid en activeer nachtzorg/verlichtingsopties; gebruik voorleesfuncties in het donker."
    },
    choroideremia: {
        title: "Choroïderemie",
        practical: "Begint met nachtblindheid, gevolgd door een steeds smaller wordend gezichtsveld (tunnelvisie).",
        course: "Progressief erfelijk proces waarbij het netvlies en vaatvlies langzaam afsterven.",
        tips: "Gebruik van taststok, scantechnieken en contrastverhogende filters. PC: organiseer belangrijke werkbalken centraal en gebruik magnifier/zoom. Smartphone: activeer grote tekst en schermzoom; gebruik spraak en eenvoudige, gestandaardiseerde layouts."
    },
    stargardt: {
        title: "Stargardt-ziekte",
        practical: "Centrale vlek (scotoom) waardoor lezen en gezichtsherkenning moeilijk zijn. Kleuren vervagen.",
        course: "Begint vaak op jonge leeftijd en stabiliseert meestal rond een lage gezichtsscherpte.",
        tips: "Leeshulpmiddelen, spraaksoftware, contrastrijke omgevingen en extra verlichting. PC: gebruik schermlezer en vergrotingssoftware; zet lettergrootte en contrast hoog. Smartphone: activeer VoiceOver/TalkBack, grote tekst en schermzoom; gebruik tekst-naar-spraak voor langere teksten."
    },
    bbs: {
        title: "Bardet-Biedl Syndroom",
        practical: "Veroorzaakt netvliesafwijkingen vergelijkbaar met RP (nachtblindheid en tunnelvisie).",
        course: "Progressief verlies van zicht, vaak al op jonge leeftijd beginnend.",
        tips: "Mobiliteitstraining, vroege introductie van braille en digitale hulpmiddelen. PC: gebruik toegankelijkheidstools zoals screen readers en vergroting; houd interfaces eenvoudig. Smartphone: stel spraak en vergroting in, gebruik grote pictogrammen en gestandaardiseerde navigatie."
    },
    lhon: {
        title: "LOA / LHON (Leber)",
        practical: "Plotselinge, pijnloze daling van het centrale zicht aan beide ogen. Men ziet een grote wazige vlek in het midden.",
        course: "Snel verlies in een paar maanden tijd, daarna vaak stabiel ernstig slechtziend.",
        tips: "Intensieve revalidatie, spraaksoftware, vergroting en aanpassing van de werkplek. PC: schakel schermlezer en grote-tekst modi direct in; herstructureer vensters zodat belangrijke info buiten het centrale scotoom valt. Smartphone: activeer VoiceOver/TalkBack, schermzoom en grotere tekst; gebruik spraakgestuurde workflows."
    },
    agnosia: {
        title: "Visuele Agnosie",
        practical: "Men ziet de onderdelen wel, maar de hersenen herkennen het object of gezicht niet. Een 'puzzel' die niet klopt.",
        course: "Meestal het gevolg van hersenletsel; herstel varieert per persoon.",
        tips: "Focus op andere zintuigen (tasten, stemherkenning), structuur in huis en labelen van objecten. PC: gebruik duidelijke labels, consistente UI en spraakfeedback om herkenning te ondersteunen. Smartphone: zet spraakassistent en voorlezen aan, label foto's en gebruik grote, duidelijke pictogrammen."
    },
    hemianopsie: {
        title: "Hemianopsie",
        practical: "De helft van het gezichtsveld (links of rechts) is volledig weg. Men ziet de helft van een bord of kamer over het hoofd.",
        course: "Gevolg van hersenletsel (bijv. beroerte). Kan soms licht verbeteren door training.",
        tips: "Kijkstrategieën (scannen), prismabril, en obstakels aan de 'goede' kant plaatsen. PC: plaats belangrijke UI-elementen en vensters aan de zichtbare kant en gebruik vergroting. Smartphone: verplaats vaak gebruikte knoppen naar de zichtbare zijde waar mogelijk en activeer schermzoom/spraak."
    },
    neglect: {
        title: "Neglect",
        practical: "De hersenen negeren informatie van één zijde (meestal links). Men 'vergeet' dat die kant bestaat.",
        course: "Aandachtsprobleem na hersenletsel. Intensieve training kan helpen bij bewustwording.",
        tips: "Actief scannen stimuleren, visuele cues aan de aangedane zijde, hulp bij eten en wassen. PC: pas lay-out aan met cues aan de verwaarloosde zijde en gebruik spraakaanwijzingen. Smartphone: plaats visuele cues en belangrijke knoppen aan de aangedane zijde of gebruik spraakgestuurde navigatie."
    }
};