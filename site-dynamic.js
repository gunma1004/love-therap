(() => {
  const SITE = {
    brand: "사랑테라피",
    titlePrefix: "서울 전지역 마사지·타이 올리는 하루에 ◬ 전화 연결 ◬ 사랑테라피",
    baseDesc: "서울 남녀 누구나 출장마사지·홈타이 안내. 서서히 올리는 어깨와 기대 온 다리까지 풀어 드립니다. 밤에도 같은 금액입니다.",
    origin: "https://love-therapy.pages.dev",
    ogImage: "https://love-therapy.pages.dev/img/og.png",
    priceRange: "120000-200000"
  };

  const PARTNERS = [
    { name: "퀸즈홈테라피", tel: "0507-1280-3296", focus: "강남·서초·송파 중심 밤에도 동일 요금 안내" },
    { name: "한국미인테라피", tel: "0507-1280-3140", focus: "어깨·목 상체 집중 케어 및 정시 방문" },
    { name: "오늘밤테라피", tel: "0507-1280-3199", focus: "야간·심야 시간대 동일 금액 출장 연결" },
    { name: "주주테라피", tel: "0507-1280-3197", focus: "하체·다리 부종 및 골반 주변 밸런스 관리" },
    { name: "기쁨테라피", tel: "0507-1280-3183", focus: "아로마·스웨디시 릴랙싱 코스 중심" },
    { name: "미인클럽테라피", tel: "0507-1280-3180", focus: "타이·딥티슈 근육 이완 코스 안내" }
  ];

  const SEOUL_GU = {
    "강남구": {
      dongs: ["역삼동", "논현동", "삼성동", "청담동", "대치동", "신사동", "압구정동", "도곡동"],
      feature: "업무 빌딩과 주거 단지가 밀집해 퇴근 후 어깨·목 뭉침과 장시간 앉은 자세로 무거워진 다리 피로 문의가 많은 권역입니다.",
      reviews: [
        { author: "역삼동 직장인 K님", course: "스웨디시 90분", text: "밤늦게 불렀는데도 금액 변동 없이 안내받았고, 어깨와 종아리 위주로 천천히 풀어줘서 다음 날 출근길이 한결 가벼웠습니다." },
        { author: "논현동 거주 L님", course: "타이 60분", text: "문자 안내로 도착 시간과 성함을 미리 알려줘 안심됐고, 허리와 골반 주변을 무리 없이 늘려 주어 만족스러웠습니다." }
      ]
    },
    "서초구": {
      dongs: ["서초동", "반포동", "잠원동", "방배동", "양재동", "내곡동"],
      feature: "아파트 단지와 주거지가 어우러져 조용한 홈타이·방문 관리 수요가 꾸준하며 밤 시간대에도 동일한 금액으로 운영됩니다.",
      reviews: [
        { author: "반포동 이용자 P님", course: "아로마 90분", text: "서서히 올라온 어깨 긴장과 다리 묵직함을 차근차근 풀어 주셨고, 시간대 추가 부담 없이 깔끔하게 진행됐습니다." }
      ]
    },
    "송파구": {
      dongs: ["잠실동", "가락동", "문정동", "방이동", "석촌동", "삼전동", "오금동"],
      feature: "대단지 주거지와 잠실·문정 생활권이 넓어 동네별 빠른 배정이 중요하며, 저녁 이후에도 같은 요금표가 적용됩니다.",
      reviews: [
        { author: "잠실동 이용자 H님", course: "스웨디시 60분", text: "늦은 저녁에 요청했는데 밤에도 같은 금액이라는 점이 명확했고, 다리 피로 위주로 정성스럽게 관리받았습니다." }
      ]
    },
    "영등포구": {
      dongs: ["여의도동", "영등포동", "당산동", "문래동", "대림동", "신길동"],
      feature: "여의도 업무지구와 당산·문래 생활권이 인접해 퇴근 후 피로 회복이나 홈케어 요청이 잦은 지역입니다.",
      reviews: [
        { author: "여의도 근무자 C님", course: "타이 90분", text: "하루 종일 앉아서 굳은 어깨와 기대 온 다리를 함께 풀어 주어 밤에 잠들기 편했습니다." }
      ]
    }
  };

  const ALL_GU_NAMES = [
    "강남구", "강동구", "강북구", "강서구", "관악구", "광진구", "구로구", "금천구",
    "노원구", "도봉구", "동대문구", "동작구", "마포구", "서대문구", "서초구", "성동구",
    "성북구", "송파구", "양천구", "영등포구", "용산구", "은평구", "종로구", "중구", "중랑구"
  ];

  function getGuData(guName) {
    if (SEOUL_GU[guName]) return SEOUL_GU[guName];
    return {
      dongs: [`${guName.replace(/구$/, "")}1동`, `${guName.replace(/구$/, "")}2동`, "중앙동", "역세권 일대"],
      feature: `${guName} 전 지역 주거지 및 역세권 주변으로 방문 안내가 가능하며, 서서히 올라온 어깨 긴장과 다리 피로를 밤에도 같은 금액으로 풀어 드립니다.`,
      reviews: [
        {
          author: `${guName} 이용자님`,
          course: "스웨디시 90분",
          text: `${guName} 동네 기준으로 안내를 받았고, 도착 전 문자 안내와 일정한 요금 안내 덕분에 편하게 이용했습니다.`
        }
      ]
    };
  }

  function decodePathSegments() {
    return window.location.pathname
      .split("/")
      .filter(Boolean)
      .map((s) => decodeURIComponent(s));
  }

  function buildPageContext() {
    const segs = decodePathSegments();
    const normalizedPath = window.location.pathname.endsWith("/")
      ? window.location.pathname
      : `${window.location.pathname}/`;
    const fullUrl = normalizedPath === "//" ? `${SITE.origin}/` : `${SITE.origin}${normalizedPath}`;

    if (segs[0] === "서울" && segs[1]) {
      const gu = segs[1];
      const dong = segs[2] || "";
      const areaLabel = dong ? `${gu} ${dong}` : gu;
      const gData = getGuData(gu);
      return {
        mode: "region",
        areaLabel,
        gu,
        dong,
        gData,
        title: `${areaLabel} 마사지·타이 올리는 하루에 ◬ 전화 연결 ◬ 사랑테라피`,
        desc: `${areaLabel} 남녀 누구나 출장마사지·홈타이 안내. 서서히 올리는 어깨와 기대 온 다리까지 풀어 드립니다. 밤에도 같은 금액입니다.`,
        h1: `${areaLabel} 서서히 올리는 어깨와 기대 온 다리까지 푸는 <em>남녀 누구나</em><br>출장마사지·홈타이`,
        url: fullUrl
      };
    }

    if (segs[0] === "지하철" && segs[1]) {
      const line = segs[1];
      const station = segs[2] ? ` ${segs[2]}` : "";
      const label = `${line}${station}`;
      return {
        mode: "subway",
        areaLabel: label,
        gu: "서울",
        dong: label,
        gData: getGuData("서울"),
        title: `${label} 마사지·타이 올리는 하루에 ◬ 전화 연결 ◬ 사랑테라피`,
        desc: `${label} 주변 남녀 누구나 출장마사지·홈타이 안내. 서서히 올리는 어깨와 기대 온 다리까지 풀어 드립니다. 밤에도 같은 금액입니다.`,
        h1: `${label} 주변 서서히 올리는 어깨와 기대 온 다리까지 푸는 <em>남녀 누구나</em><br>출장마사지·홈타이`,
        url: fullUrl
      };
    }

    if (segs[0] === "메뉴" && segs[1]) {
      const course = segs[1];
      return {
        mode: "course",
        areaLabel: `서울 ${course}`,
        gu: "서울",
        dong: course,
        gData: getGuData("서울"),
        title: `서울 ${course} 마사지 올리는 하루에 ◬ 전화 연결 ◬ 사랑테라피`,
        desc: `서울 남녀 누구나 ${course} 출장마사지·홈타이 안내. 서서히 올리는 어깨와 기대 온 다리까지 풀어 드립니다. 밤에도 같은 금액입니다.`,
        h1: `서울 ${course} 코스 · 서서히 올리는 어깨와 기대 온 다리까지 푸는 <em>남녀 누구나</em>`,
        url: fullUrl
      };
    }

    return {
      mode: "home",
      areaLabel: "서울 전지역",
      gu: "서울",
      dong: "",
      gData: getGuData("서울"),
      title: SITE.titlePrefix,
      desc: SITE.baseDesc,
      h1: `서서히 올리는 어깨와 기대 온 다리까지 푸는 <em>남녀 누구나</em><br>출장마사지·홈타이`,
      url: `${SITE.origin}/`
    };
  }

  function setMeta(selector, attr, value) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  function updateHeadAndJsonLd(ctx) {
    document.title = ctx.title;
    setMeta('meta[name="description"]', "content", ctx.desc);
    setMeta('link[rel="canonical"]', "href", ctx.url);
    setMeta('meta[property="og:title"]', "content", ctx.title);
    setMeta('meta[property="og:description"]', "content", ctx.desc);
    setMeta('meta[property="og:url"]', "content", ctx.url);
    setMeta('meta[name="twitter:title"]', "content", ctx.title);
    setMeta('meta[name="twitter:description"]', "content", ctx.desc);

    const primaryTel = PARTNERS[0].tel;

    const webpageLd = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": `${SITE.brand} - ${ctx.areaLabel}`,
      "description": ctx.desc,
      "url": ctx.url,
      "inLanguage": "ko",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": ["#page-h1", "#page-lead", ".region-reviews"]
      },
      "isPartOf": {
        "@type": "WebSite",
        "name": SITE.brand,
        "url": SITE.origin
      }
    };

    const orgLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "name": SITE.brand,
          "url": SITE.origin,
          "inLanguage": "ko",
          "description": ctx.desc,
          "publisher": {
            "@type": "Organization",
            "name": SITE.brand,
            "url": SITE.origin
          }
        },
        {
          "@type": "Organization",
          "name": SITE.brand,
          "url": SITE.origin,
          "logo": SITE.ogImage,
          "telephone": primaryTel,
          "areaServed": ctx.areaLabel,
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": primaryTel,
            "contactType": "customer service",
            "areaServed": "KR",
            "availableLanguage": "Korean"
          }
        }
      ]
    };

    const businessLd = {
      "@context": "https://schema.org",
      "@type": "HealthAndBeautyBusiness",
      "name": `${SITE.brand} (${ctx.areaLabel})`,
      "url": ctx.url,
      "telephone": primaryTel,
      "priceRange": SITE.priceRange,
      "image": SITE.ogImage,
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "KR",
        "addressRegion": "서울",
        "addressLocality": ctx.areaLabel
      },
      "areaServed": ctx.areaLabel,
      "openingHours": "Mo-Su 00:00-24:00",
      "department": PARTNERS.map((p) => ({
        "@type": "HealthAndBeautyBusiness",
        "name": p.name,
        "telephone": p.tel,
        "areaServed": ctx.areaLabel
      }))
    };

    const serviceLd = {
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": `${ctx.areaLabel} 남녀 누구나 출장 마사지·타이`,
      "provider": {
        "@type": "HealthAndBeautyBusiness",
        "name": SITE.brand,
        "url": SITE.origin,
        "telephone": primaryTel
      },
      "areaServed": {
        "@type": "Place",
        "name": ctx.areaLabel
      },
      "offers": [
        { "@type": "Offer", "name": "스웨디시 60분", "price": "120000", "priceCurrency": "KRW" },
        { "@type": "Offer", "name": "아로마 90분", "price": "150000", "priceCurrency": "KRW" },
        { "@type": "Offer", "name": "아로마+딥티슈 120분", "price": "180000", "priceCurrency": "KRW" }
      ]
    };

    const itemListElements = (ctx.mode === "region" && ctx.gData.dongs.length
      ? ctx.gData.dongs.map((d, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "name": `${ctx.gu} ${d}`,
          "url": `${SITE.origin}/서울/${encodeURIComponent(ctx.gu)}/${encodeURIComponent(d)}/`,
          "image": SITE.ogImage
        }))
      : ALL_GU_NAMES.map((g, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "name": g,
          "url": `${SITE.origin}/서울/${encodeURIComponent(g)}/`,
          "image": SITE.ogImage
        }))
    );

    const itemListLd = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": `${ctx.areaLabel} 세부 안내 목록`,
      "numberOfItems": itemListElements.length,
      "itemListElement": itemListElements
    };

    const faqLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": `${ctx.areaLabel} 타이는 누가 받을 수 있나요?`,
          "acceptedAnswer": { "@type": "Answer", "text": `${ctx.areaLabel} 남녀 구분 없이 이용하실 수 있습니다.` }
        },
        {
          "@type": "Question",
          "name": `${ctx.areaLabel}에서 방문 전에 무엇을 확인하면 되나요?`,
          "acceptedAnswer": { "@type": "Answer", "text": "일정이 잡히면 방문 성함과 예정 시각을 문자로 먼저 안내해 드리며, 밤에도 같은 금액으로 진행됩니다." }
        },
        {
          "@type": "Question",
          "name": `${ctx.areaLabel} 이용 요금은 밤에 달라지나요?`,
          "acceptedAnswer": { "@type": "Answer", "text": "60분 120,000원 · 90분 150,000원 · 120분 180,000원 기준으로 밤에도 같은 금액으로 안내합니다." }
        }
      ]
    };

    const map = {
      "ld-webpage": webpageLd,
      "ld-site-org": orgLd,
      "ld-business": businessLd,
      "ld-service": serviceLd,
      "ld-itemlist": itemListLd,
      "ld-faq": faqLd
    };

    Object.entries(map).forEach(([id, payload]) => {
      const node = document.getElementById(id);
      if (node) node.textContent = JSON.stringify(payload);
    });
  }

  function renderUI(ctx) {
    const h1 = document.getElementById("page-h1");
    if (h1) h1.innerHTML = ctx.h1;

    const guGrid = document.getElementById("gu-grid");
    if (guGrid) {
      guGrid.innerHTML = ALL_GU_NAMES.map((g) =>
        `<a href="/서울/${encodeURIComponent(g)}/">${g}</a>`
      ).join("");
    }

    const mount = document.getElementById("region-detail-mount");
    if (mount) {
      const targetGu = ctx.mode === "region" ? ctx.gu : "강남구";
      const targetData = getGuData(targetGu);
      const dongChips = targetData.dongs
        .map((d) => `<a href="/서울/${encodeURIComponent(targetGu)}/${encodeURIComponent(d)}/">${targetGu} ${d}</a>`)
        .join("");

      const reviewHtml = targetData.reviews
        .map((r) => `
          <article class="rv-card" style="padding:14px;border:1px solid rgba(23,72,59,.16);border-radius:10px;margin-bottom:10px;">
            <strong>${r.author}</strong> · <span>${r.course}</span>
            <p style="margin:6px 0 0;">${r.text}</p>
          </article>
        `)
        .join("");

      const partnerHtml = PARTNERS
        .map((p) => `
          <li style="padding:10px 12px;border:1px solid rgba(23,72,59,.14);border-radius:8px;margin-bottom:8px;list-style:none;">
            <b>${p.name}</b> — <a href="tel:${p.tel.replace(/-/g, "")}">${p.tel}</a>
            <div style="font-size:13px;opacity:.82;margin-top:2px;">${p.focus} (${ctx.areaLabel} 안내)</div>
          </li>
        `)
        .join("");

      mount.innerHTML = `
        <div class="hd">
          <h2><em>${ctx.areaLabel}</em> 특징과 이용 후기</h2>
          <p>${targetData.feature}</p>
        </div>
        <div class="cr" style="margin-bottom:16px;">${dongChips}</div>
        <div class="region-reviews" style="margin-bottom:18px;">
          <h3>${targetGu} 주변 실제 방문 후기</h3>
          ${reviewHtml}
        </div>
        <div class="partner-list">
          <h3>안내 연결 업체 (${ctx.areaLabel})</h3>
          <ul style="padding:0;margin:8px 0 0;">${partnerHtml}</ul>
        </div>
      `;
    }

    const f1 = document.getElementById("f1");
    const f2 = document.getElementById("f2");
    const fg = document.getElementById("fg");
    if (f1 && f2 && fg) {
      f1.addEventListener("change", () => {
        if (f1.value === "서울") {
          f2.disabled = false;
          f2.innerHTML = `<option value="">구 선택</option>` + ALL_GU_NAMES.map((g) => `<option value="${g}">${g}</option>`).join("");
        } else {
          f2.disabled = true;
          f2.innerHTML = `<option value="">구·시·군</option>`;
          fg.disabled = true;
        }
      });
      f2.addEventListener("change", () => {
        fg.disabled = !f2.value;
      });
      fg.addEventListener("click", () => {
        if (f1.value === "서울" && f2.value) {
          window.location.href = `/서울/${encodeURIComponent(f2.value)}/`;
        }
      });
    }
  }

  const ctx = buildPageContext();
  updateHeadAndJsonLd(ctx);
  renderUI(ctx);
})();