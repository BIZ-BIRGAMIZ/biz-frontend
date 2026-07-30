(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))l(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&l(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function l(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const u={USD:1,UZS:12800,EUR:.92,RUB:88.5},c=[{id:"edu_1",title:"IELTS 8.0+ & Zamonaviy IT Dasturlash Akademiyasi",district:"Yunusobod",region:"Toshkent shahri",category:"Ta'lim",rooms:0,area:"O'quv Markaz",priceUsd:40,dealType:"xizmat",isTop:!0,image:"https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600",images:["https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600"],description:"Intensiv IELTS, Ingliz tili hamda Fullstack Web dasturlash kurslari. Bepul tajriba darsi va sertifikat beriladi.",date:"27 Iyul 2026",phone:"+998 90 999 11 22",seller:"Cambridge Academy",lat:41.35,lng:69.29},{id:"it_1",title:"Veb-Sayt, Telegram Bot va Mobil Ilovalar Yaratish (IT Frilans)",district:"Chilonzor",region:"Toshkent shahri",category:"Kompyuter",rooms:0,area:"Frilans",priceUsd:150,dealType:"xizmat",isTop:!0,image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",images:["https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"],description:"Biznesingiz uchun sifatli veb-saytlar, internet do'konlar va avtomatlashtirilgan Telegram botlar yaratib beramiz.",date:"27 Iyul 2026",phone:"+998 88 979 98 89",seller:"BIZ IT Solutions",lat:41.285,lng:69.205},{id:"service_1",title:"Malakali Elektrik va Santehnik Usta Xizmati",district:"Yunusobod",region:"Toshkent shahri",category:"Ustalar",rooms:0,area:"Kafolatli",priceUsd:15,dealType:"xizmat",isTop:!0,image:"https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600",images:["https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600"],description:"Barcha turdagi elektrik va santehnika ishlarini kafolatli bajaraman. Uy, office va binolar simlarini tortish, shit yig'ish, krantlar o'rnatish. 10 yillik tajriba.",date:"26 Iyul 2026",phone:"+998 88 979 98 89",seller:"Dilmurod Usta",lat:41.3654,lng:69.2891},{id:"work_1",title:"Kunlik Qurilish va Xo'jalik Ishchilari (Mardikor Usta)",district:"Samarqand shahri",region:"Samarqand viloyati",category:"Ish",rooms:0,area:"4 kishi",priceUsd:20,dealType:"ish",isTop:!0,image:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600",images:["https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600"],description:"Kunlik va haftalik qurilish ishchilari. G'isht terish, beton quyish, yer qazish va yuk tushirish xizmatlari. Halol va chaqqon ishchilar.",date:"26 Iyul 2026",phone:"+998 90 123 45 67",seller:"Samarqand Ishchilar Jamoasi",lat:39.6542,lng:66.9597},{id:"property_1",title:"Marg'ilon Markazida 4 Xonali Shinam Hovli Uy Sotiladi",district:"Marg'ilon shahri",region:"Farg'ona viloyati",category:"Ko'chmas Mulk",rooms:4,area:"6 sotix",priceUsd:45e3,dealType:"sotish",isTop:!0,image:"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600",images:["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600"],description:"Farg'ona Marg'ilon markazida joylashgan 4 xonali shinam hovli sotiladi. Gaz, suv, svet uzluksiz. Hujjatlari to'liq.",date:"26 Iyul 2026",phone:"+998 93 456 78 90",seller:"Ahmadjon",lat:40.4721,lng:71.7245},{id:"market_1",title:"Andijon Saralangan Oltin Olma va Kartoshka Ulgurji Sotuvi",district:"Asaka tumani",region:"Andijon viloyati",category:"Dehqonchilik",rooms:0,area:"Tonnalab",priceUsd:8,dealType:"sotish",isTop:!1,image:"https://images.unsplash.com/photo-1587049352847-4a222e784d38?w=600",images:["https://images.unsplash.com/photo-1587049352847-4a222e784d38?w=600"],description:"Andijon bog'larining toza saralangan shirin olmalari, kartoshka va piyoz qishloq xo'jalik mahsulotlari ulgurji sotiladi.",date:"26 Iyul 2026",phone:"+998 91 234 56 78",seller:"Dehqon Bozor",lat:40.6412,lng:72.2391},{id:"agri_1",title:"Traktor va Kombayn Xizmati — Yer Shudgorlash va O'rish",district:"Chust tumani",region:"Namangan viloyati",category:"Traktor",rooms:0,area:"Gektariga",priceUsd:35,dealType:"xizmat",isTop:!0,image:"https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=600",images:["https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=600"],description:"Zamonaviy traktorlar va yer ishlovchi kombaynlar bilan yerlarni shudgor qilish, tekislash hamda ekin ekish xizmati.",date:"26 Iyul 2026",phone:"+998 94 567 89 01",seller:"Namangan Agro Texnika",lat:41.0011,lng:71.2312},{id:"livestock_1",title:"Zotdor Qorako'l Qo'ylar va Sifatli Yonchqa Yem Sotiladi",district:"G'ijduvon tumani",region:"Buxoro viloyati",category:"Chorva",rooms:0,area:"Chorva",priceUsd:180,dealType:"sotish",isTop:!0,image:"https://images.unsplash.com/photo-1484557052118-f32bd25b45b5?w=600",images:["https://images.unsplash.com/photo-1484557052118-f32bd25b45b5?w=600"],description:"Buxoro G'ijduvondan toza zotdor qo'ylar, so'yimga bop mallalar hamda bog'langan pres yonchqalar arzon sotiladi.",date:"26 Iyul 2026",phone:"+998 97 654 32 10",seller:"G'ijduvon Chorvador",lat:40.1015,lng:64.6754},{id:"transport_1",title:"Isuzu va Labo Yuk Tashish Xizmati (O'zbekiston Bo'ylab)",district:"Urganch shahri",region:"Xorazm viloyati",category:"Yuk Tashish",rooms:0,area:"5 Tonna",priceUsd:30,dealType:"xizmat",isTop:!1,image:"https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600",images:["https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600"],description:"Xorazmdan barcha viloyatlarga hamda Toshkentga yuk tashish, mebel va qurilish mollarini elitib berish xizmati.",date:"26 Iyul 2026",phone:"+998 99 876 54 32",seller:"Urganch Ekspress Logistika",lat:41.5561,lng:60.6314},{id:"machinery_1",title:"Payvandlash (Svarshik) Apparatlari va Beton Smeshitel Ijarasi",district:"Qarshi shahri",region:"Qashqadaryo viloyati",category:"Elektronika",rooms:0,area:"Kunlik Ijara",priceUsd:12,dealType:"xizmat",isTop:!0,image:"https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600",images:["https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600"],description:"Qashqadaryo Qarshida qurilish uchun svarshik apparatlari, generatorlar, betonomeshalka va perfaratorlar ijaraga beriladi.",date:"26 Iyul 2026",phone:"+998 95 111 22 33",seller:"Qarshi Texnika Ijara",lat:38.8606,lng:65.7891}];let n=[{id:"vid_1",title:"⚡ Malakali Elektrik va Santehnik Usta Xizmatlari Obzori! Barcha ishlar kafolatli bajariladi. #usta #toshkent #biz_reels",location:"Yunusobod tumani",priceUsd:15,phone:"+998 88 979 98 89",seller:"Dilmurod Usta",sellerAvatar:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",image:"https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800",likesCount:1420,isLiked:!1,isFollowing:!1,isSaved:!1,musicTrack:"🎵 Dilmurod Usta - Original Audio",comments:[{user:"Jasur",text:"Juda tez yetib kelishdi, usta tavsiya etaman! 👍"},{user:"Shaxnoza",text:"Narxlari hamyonbop ekan!"}]},{id:"vid_2",title:"🚜 Yer Haydash, Shudgorlash va Ekin Maydonlarini Tayyorlash Xizmati! #traktor #qishloq #biz_reels",location:"Qibray tumani",priceUsd:40,phone:"+998 88 979 98 89",seller:"Qishloq Texnika Jamoasi",sellerAvatar:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",image:"https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=800",likesCount:890,isLiked:!1,isFollowing:!0,isSaved:!1,musicTrack:"🎵 Agro BIZ Sound - Qishloq Avazi",comments:[{user:"Otabek",text:"1 gektar yer bor edi, bugun kelisha olasizmi?"}]},{id:"vid_3",title:"🏡 Samarqand Markazida 4 Xonali Hovli Sotiladi! Barcha qulayliklar va Yevro ta'mir! #uybozor #samarqand",location:"Samarqand shahri",priceUsd:85e3,phone:"+998 90 123 45 67",seller:"Samarqand Real Estate",sellerAvatar:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",image:"https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800",likesCount:2350,isLiked:!0,isFollowing:!1,isSaved:!0,musicTrack:"🎵 Luxury Homes - BIZ Real Estate Track",comments:[{user:"Farrux",text:"Ipateka bor shakllanganmi?"},{user:"Gulnora",text:"Hovli judayam chiroyli chiqibdi!"}]},{id:"vid_4",title:"📦 Toshkent bo'ylab Tezkor Yuk Tashish va Labo Kirakashlik xizmati 24/7! #labo #yuktashish",location:"Chilonzor tumani",priceUsd:12,phone:"+998 93 987 65 43",seller:"Alisher Labo",sellerAvatar:"https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150",image:"https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800",likesCount:640,isLiked:!1,isFollowing:!1,isSaved:!1,musicTrack:"🎵 Drive Fast - BIZ Cargo Sound",comments:[{user:"Bobur",text:"Mebel ko'chirishga ham borasizlarmi?"}]}],m="UZS",p=JSON.parse(localStorage.getItem("biz_liked")||"[]");document.addEventListener("DOMContentLoaded",()=>{b(),v(),y(),f()});function g(e){const a=u[m];return Math.round(e*a).toLocaleString("uz-UZ")+" so'm"}function b(){document.getElementById("likedCount").innerText=p.length}function v(){const e=document.getElementById("topListingsGrid"),a=c.filter(t=>t.isTop).slice(0,4);e.innerHTML=a.map(t=>h(t)).join(""),lucide.createIcons()}function y(){const e=document.getElementById("utvVideoGrid");e&&(e.innerHTML=n.map((a,t)=>`
        <div class="utv-card" onclick="openUtvReelsModal(${t})" style="position: relative; border-radius: 16px; overflow: hidden; height: 280px; cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,0.2); transition: transform 0.3s ease, box-shadow 0.3s ease;">
            <img src="${a.image}" alt="${a.title}" style="width: 100%; height: 100%; object-fit: cover;">
            <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%); padding: 14px; display: flex; flex-direction: column; justify-content: space-between; color: #fff;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 11px; background: linear-gradient(135deg, #e1306c, #fd1d1d); color: #fff; padding: 3px 8px; border-radius: 12px; font-weight: 800;">🎬 REEL</span>
                    <span style="font-size: 11px; background: rgba(0,0,0,0.6); padding: 3px 8px; border-radius: 12px; backdrop-filter: blur(4px);">📍 ${a.location}</span>
                </div>
                <div style="text-align: center;">
                    <div style="width: 46px; height: 46px; border-radius: 50%; background: rgba(255,255,255,0.25); backdrop-filter: blur(8px); margin: 0 auto; display: flex; align-items: center; justify-content: center; font-size: 22px; box-shadow: 0 4px 12px rgba(0,0,0,0.4);">
                        ▶️
                    </div>
                </div>
                <div>
                    <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px;">
                        <img src="${a.sellerAvatar}" style="width: 22px; height: 22px; border-radius: 50%; object-fit: cover; border: 1px solid #e1306c;">
                        <span style="font-size: 12px; font-weight: 800;">${a.seller}</span>
                    </div>
                    <h4 style="font-size: 13px; font-weight: 700; line-height: 1.3; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; margin-bottom: 6px;">${a.title}</h4>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="color: var(--primary-gold); font-weight: 900; font-size: 15px;">$${a.priceUsd.toLocaleString()}</span>
                        <span style="font-size: 11px; color: rgba(255,255,255,0.9); font-weight: 700;">❤️ ${a.likesCount}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join(""),lucide.createIcons())}function f(){k(c)}function k(e){const a=document.getElementById("allListingsGrid"),t=document.getElementById("totalListingsCount");t&&(t.innerText=e.length),e.length===0?a.innerHTML=`
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
                <div style="font-size: 48px; margin-bottom: 12px;">🔍</div>
                <div style="font-size: 17px; font-weight: 700; color: var(--text-dark); margin-bottom: 6px;">Mos e'lon topilmadi</div>
                <div style="font-size: 13px;">Boshqa so'z yoki kategoriya bilan qayta urining</div>
            </div>`:a.innerHTML=e.map(l=>h(l)).join(""),lucide.createIcons()}function h(e){const a=p.includes(e.id);return`
        <div class="listing-card" onclick="openDetailModal('${e.id}')">
            <div class="card-image-wrap">
                <img src="${e.image}" alt="${e.title}" loading="lazy">
                ${e.isTop?'<div class="top-ribbon">BIZ VIP</div>':""}
                <button class="btn-bookmark ${a?"liked":""}" onclick="toggleLike('${e.id}', event)" title="Saqlash">
                    <i data-lucide="heart" style="width: 16px; height: 16px;"></i>
                </button>
            </div>
            <div class="card-content">
                <div class="card-loc-text"><i data-lucide="map-pin" style="width: 12px; height: 12px;"></i> ${e.region}, ${e.district} tumani</div>
                <h3 class="card-title-text">${e.title}</h3>
                <div style="font-size: 12px; color: var(--text-muted); display: flex; gap: 10px; margin-top: 4px;">
                    <span>${e.category}</span> • <span>${e.date}</span>
                </div>
                <div class="card-price-tag">${g(e.priceUsd)}</div>
            </div>
        </div>
    `}JSON.parse(localStorage.getItem("biz_tg_convs")||"[]");let o=0;function x(){const e=n[o];if(!e)return;const a=document.getElementById("reelsPlayerCard");if(!a)return;const t=!!e.videoUrl;a.innerHTML=`
        <div class="reels-card-frame">
            <div class="reels-media-container" ondblclick="handleReelDoubleTap(${o})">
                ${t?`
                    <video src="${e.videoUrl}" id="reelActiveVideo" autoplay loop muted playsinline class="reels-media-bg" style="width: 100%; height: 100%; object-fit: cover;"></video>
                `:`
                    <img src="${e.image}" class="reels-media-bg" alt="${e.title}">
                `}
                <div class="reels-gradient-overlay"></div>

                <!-- RIGHT ACTION SIDEBAR (INSTAGRAM REELS) -->
                <div class="reels-actions-sidebar">
                    <button type="button" class="reels-action-item ${e.isLiked?"liked":""}" onclick="toggleReelLike(${o})">
                        <div class="reels-action-btn">
                            ${e.isLiked?"❤️":"🤍"}
                        </div>
                        <span class="reels-action-count">${e.likesCount.toLocaleString()}</span>
                    </button>

                    <button type="button" class="reels-action-item" onclick="openReelComments(${o})">
                        <div class="reels-action-btn">
                            💬
                        </div>
                        <span class="reels-action-count">${e.comments?e.comments.length:0}</span>
                    </button>

                    ${t?`
                    <button type="button" class="reels-action-item" onclick="toggleReelSound()" title="Ovozni yoqish/o'chirish">
                        <div class="reels-action-btn" id="reelSoundBtn">
                            🔇
                        </div>
                        <span class="reels-action-count" id="reelSoundText">Ovoz</span>
                    </button>
                    `:""}

                    <button type="button" class="reels-action-item" onclick="shareReel(${o})">
                        <div class="reels-action-btn">
                            🚀
                        </div>
                        <span class="reels-action-count">Ulashish</span>
                    </button>

                    <button type="button" class="reels-action-item" onclick="toggleReelSave(${o})">
                        <div class="reels-action-btn">
                            ${e.isSaved?"🔖":"📑"}
                        </div>
                        <span class="reels-action-count">${e.isSaved?"Saqlandi":"Saqlash"}</span>
                    </button>

                    <button type="button" class="reels-action-item" onclick="window.location.href='tel:${e.phone}'">
                        <div class="reels-action-btn" style="background: linear-gradient(135deg, var(--primary-emerald), #059669);">
                            📞
                        </div>
                        <span class="reels-action-count">Qo'ng'iroq</span>
                    </button>
                </div>

                <!-- BOTTOM CREATOR & CAPTION OVERLAY -->
                <div class="reels-bottom-meta">
                    <div class="reels-creator-row">
                        <img src="${e.sellerAvatar}" class="reels-avatar" alt="${e.seller}">
                        <span class="reels-username">${e.seller}</span>
                        <button type="button" class="reels-btn-follow ${e.isFollowing?"following":""}" onclick="toggleReelFollow(${o})">
                            ${e.isFollowing?"Obuna bo'lingan ✓":"+ Obuna bo'lish"}
                        </button>
                    </div>

                    <div class="reels-caption">${e.title}</div>
                    
                    <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 4px;">
                        <span class="reels-price-badge">💰 $${e.priceUsd.toLocaleString()}</span>
                        ${e.location?`
                            <span onclick="openReelMapModal(${o})" title="Xaritada ko'rish" style="cursor: pointer; font-size: 12px; background: rgba(0,0,0,0.65); padding: 4px 10px; border-radius: 12px; backdrop-filter: blur(4px); border: 1px solid rgba(255,255,255,0.3); font-weight: 700; color: #fff; transition: transform 0.2s ease;">
                                📍 ${e.location} (Xaritada)
                            </span>
                        `:""}
                    </div>

                    <div class="reels-music-ticker">
                        <div class="disc-icon"></div>
                        <span>${e.musicTrack||"🎵 Original Audio - BIZ Reels"}</span>
                    </div>
                </div>

                <!-- FLOATING NAV CONTROLS -->
                <div class="reels-nav-controls">
                    <button type="button" class="reels-nav-btn" onclick="navigateReel(-1)" title="Oldingi Reel">⬆️</button>
                    <button type="button" class="reels-nav-btn" onclick="navigateReel(1)" title="Keyingi Reel">⬇️</button>
                </div>
            </div>
        </div>
    `,lucide.createIcons()}function d(e){const a=o+e;a>=0&&a<n.length?(o=a,x()):alert(e>0?"🎉 Barcha Reel videolarni ko'rib bo'ldingiz!":"Ushbu video birinchi Reel hisoblanadi.")}document.addEventListener("keydown",e=>{const a=document.getElementById("utvReelsModal");a&&a.classList.contains("active")&&(e.key==="ArrowDown"?(e.preventDefault(),d(1)):e.key==="ArrowUp"&&(e.preventDefault(),d(-1)))});
