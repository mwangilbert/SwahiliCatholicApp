// Data Registry for the 20 Mysteries
export const rosaryDataset = {
    furaha: [
        { title: "1. Malaika Gabrieli anampasha habari Maria", desc: "Maria anapashwa habari kuwa atakuwa Mama wa Mungu.", fruit: "Unyenyekevu." },
        { title: "2. Maria Mtakatifu anakwenda kumtembelea Elizabeti", desc: "Maria anakwenda kumsaidia binamu yake.", fruit: "Mapendo ya jirani." },
        { title: "3. Yesu anazaliwa Betlehemu", desc: "Mwokozi anazaliwa katika hori la kulia wanyama.", fruit: "Moyo wa ufukara / Kujinyima." },
        { title: "4. Yesu anatolewa Hekaluni", desc: "Maria na Yosefu wanamtoa mtoto kwa Mungu kama sheria inavyoagiza.", fruit: "Usafi wa moyo na utii." },
        { title: "5. Maria anamkuta Yesu Hekaluni", desc: "Baada ya kumtafuta kwa siku tatu, wanamkuta akifundisha wazee.", fruit: "Kuwatii wakubwa wetu na kumtafuta Yesu daima." }
    ],
    mwanga: [
        { title: "1. Yesu anbatizwa mto Yordani", desc: "Roho Mtakatifu anamshukia na sauti ya Baba inasikika.", fruit: "Uaminifu kwa ahadi za Ubatizo." },
        { title: "2. Yesu anajidhihirisha kwenye arusi ya Kana", desc: "Anageuza maji kuwa divai baada ya ombi la Mama yake.", fruit: "Kuukoleza ulimwengu kwa chachu ya Injili." },
        { title: "3. Yesu antangaza Ufalme wa Mungu na kutoa mwito wa toba", desc: "Anawaalika wote kuacha dhambi na kuamini Habari Njema.", fruit: "Kupokea ufalme wake kwa toba ya kweli." },
        { title: "4. Yesu anageuka sura mlimani (Thabor)", desc: "Anawaonyesha mitume watatu utukufu wake wa kimungu.", fruit: "Neema ya kuung'arisha ulimwengu kwa uso wa Yesu." },
        { title: "5. Yesu anaweka Sakramenti ya Ekaristia Takatifu", desc: "Anajitoa mwenyewe kama chakula chi kiroho wakati wa Karamu ya Mwisho.", fruit: "Neema ya kujitoa sadaka kwa ajili ya wengine." }
    ],
    uchungu: [
        { title: "1. Yesu anatoka jasho la damu bustanini", desc: "Anasali kwa uchungu mkubwa katika bustani ya Getsemane.", fruit: "Sikitiko la dhambi." },
        { title: "2. Yesu anapigwa mijeledi nguzo", desc: "Anateswa mwili mzima kwa ajili ya dhambi zetu za mwili.", fruit: "Kuacha dhambi za uchafu na kuzuia tamaa mbaya." },
        { title: "3. Yesu anatiwa miiba kichwani", desc: "Anadhulumiwa na kufanyiwa dhihaka kama mfalme wa uongo.", fruit: "Kushinda kiburi na unyenyekevu wa mawazo." },
        { title: "4. Yesu anachukua Msalaba mzito", desc: "Anauvuta msalaba kuelekea mlima Kalvari huku akianguka mara nyingi.", fruit: "Kuvumilia taabu na misalaba ya maisha." },
        { title: "5. Yesu anakufa Msalabani", desc: "Anajitoa mhanga na kukata roho baada ya mateso ya saa tatu kwa ukombozi wetu.", fruit: "Kuwapenda Yesu na Maria na kusamehe adui zetu." }
    ],
    utukufu: [
        { title: "1. Yesu anafufuka katika wafu", desc: "Anashinda mauti siku ya tatu asubuhi na kutupa uzima mpya.", fruit: "Kugeuka watakatifu na kuongezewa Imani." },
        { title: "2. Yesu anapaa Mbinguni", desc: "Anarudi kwa Baba yake baada ya kukamilisha kazi yake duniani.", fruit: "Kutamani kwenda mbinguni (Matumaini)." },
        { title: "3. Roho Mtakatifu anawashukia Mitume", desc: "Anawashukia Bikira Maria na Mitume katika chumba cha juu siku ya Pentekoste.", fruit: "Bidii katika dini yetu na mapendo ya kimungu." },
        { title: "4. Bikira Maria anapalizwa Mbinguni", desc: "Baada ya maisha yake duniani, anachukuliwa mwili na roho mbinguni na malaika.", fruit: "Kufa vizuri na ulinzi wa Mama Maria." },
        { title: "5. Bikira Maria anawekwa Malkia wa Mbingu na Dunia", desc: "Anatunukiwa taji ya utukufu na Utatu Mtakatifu kama Malkia wa watakatifu wote.", fruit: "Kudumu katika njia njema na kimbilio salama." }
    ]
};

// This function controls rendering sub-tabs inside the module
export function initRosaryTabs(catName = 'furaha') {
    const categories = ['furaha', 'mwanga', 'uchungu', 'utukufu'];
    
    categories.forEach(cat => {
        const btn = document.getElementById(`rosary-btn-${cat}`);
        if (!btn) return;
        if (cat === catName) {
            btn.className = "py-2.5 px-1 rounded-md transition duration-150 bg-amber-500 text-stone-950 shadow-sm";
        } else {
            btn.className = "py-2.5 px-1 rounded-md transition duration-150 text-stone-600 hover:bg-stone-50";
        }
    });

    const container = document.getElementById('rosary-mysteries-container');
    if (!container) return;
    container.innerHTML = '';

    rosaryDataset[catName].forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = "border-b border-stone-100 pb-3 last:border-0";
        itemDiv.innerHTML = `
            <h4 class="text-xs font-bold text-stone-800">${item.title}</h4>
            <p class="text-xs text-stone-600 mt-1 leading-relaxed">${item.desc}</p>
            <div class="text-[10px] text-red-800 font-semibold italic mt-1">Tunda la fumbo: ${item.fruit}</div>
        `;
        container.appendChild(itemDiv);
    });
}

// Bind function globally so inline HTML onclick handlers don't crash
window.switchRosaryCategory = (catName) => {
    initRosaryTabs(catName);
};