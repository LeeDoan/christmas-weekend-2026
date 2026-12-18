(() => {
  const DATA = window.ITINERARY_DATA;
  const STORAGE_KEY = "doan_xmas_2026_checklist_v1";

  const state = {
    activeDayId: "fri-25",
    activeTab: "days",
    selectedParticipant: null,
    expandedEvents: new Set(["sat-xmas"]),
    checklist: loadChecklist()
  };

  let nycMap = null;

  function loadChecklist() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (Array.isArray(saved) && saved.length === DATA.checklist.length) {
        return saved;
      }
    } catch (_) {}
    return DATA.checklist.map((item) => ({ ...item }));
  }

  function saveChecklist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.checklist));
    } catch (_) {}
  }

  function getParticipant(id) {
    return DATA.participants.find((p) => p.id === id);
  }

  function avatarContent(p) {
    return p.avatar
      ? `<img class="avatar-img" src="${p.avatar}" alt="${p.name}" loading="lazy" />`
      : p.initials;
  }

  function formatDuration(mins) {
    if (!mins) return "";
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h && m) return `${h}h ${m}m`;
    if (h) return `${h}h`;
    return `${m}m`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add("hidden"), 2000);
  }

  function renderAvatars() {
    const strip = document.getElementById("avatarStrip");
    strip.innerHTML = DATA.participants
      .map((p) => {
        const isActive = state.selectedParticipant === p.id;
        const isDimmed = state.selectedParticipant && !isActive;
        return `
          <button
            type="button"
            class="avatar-btn ${isActive ? "active" : ""} ${isDimmed ? "dimmed" : ""}"
            style="background:${p.color}"
            title="${p.name} (${p.role})"
            data-pid="${p.id}"
            aria-pressed="${isActive}"
          >${avatarContent(p)}</button>
        `;
      })
      .join("");

    strip.querySelectorAll(".avatar-btn").forEach((btn) => {
      btn.addEventListener("click", () => openCrewModal());
    });

    const banner = document.getElementById("filterBanner");
    const label = document.getElementById("filterLabel");
    if (state.selectedParticipant) {
      const person = getParticipant(state.selectedParticipant);
      label.textContent = `Showing events for ${person.name}`;
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }
  }

  function renderDateStrip() {
    const strip = document.getElementById("dateStrip");
    strip.classList.toggle("hidden", state.activeTab !== "days");
    strip.innerHTML = DATA.days
      .map((day) => {
        const isActive = day.id === state.activeDayId;
        return `
          <button
            type="button"
            class="date-pill ${isActive ? "active" : ""}"
            data-day="${day.id}"
            aria-current="${isActive ? "date" : "false"}"
          >
            <span class="dow">${day.dow}</span>
            <span class="num">${day.dayNum}</span>
          </button>
        `;
      })
      .join("");

    strip.querySelectorAll(".date-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeDayId = btn.dataset.day;
        renderAll();
      });
    });
  }

  function renderDays() {
    const container = document.getElementById("daysView");
    const day = DATA.days.find((d) => d.id === state.activeDayId) || DATA.days[0];

    const filteredEvents = state.selectedParticipant
      ? day.events.filter((ev) => ev.participants.includes(state.selectedParticipant))
      : day.events;

    const eventsHtml =
      filteredEvents.length > 0
        ? filteredEvents
            .map((ev) => {
              const isExpanded = state.expandedEvents.has(ev.id);
              const avatarsHtml = ev.participants
                .map((pid) => {
                  const p = getParticipant(pid);
                  return p
                    ? `<span class="mini-avatar" style="background:${p.color}" title="${p.name}">${avatarContent(p)}</span>`
                    : "";
                })
                .join("");

              const tipsHtml = (ev.tips || []).map((t) => `<li>${t}</li>`).join("");
              const mapLink = ev.mapsUrl
                ? `<a class="action-chip" href="${ev.mapsUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()">📍 Open Maps</a>`
                : "";
              const flightBtn = ev.flightId
                ? `<button type="button" class="action-chip open-flight-btn" data-fid="${ev.flightId}">✈ Flight Details</button>`
                : "";
              const copyBtn =
                ev.badge && (ev.badge === "GVVL23" || ev.badge === "GLSUGB" || ev.badge === "UWAQQK")
                  ? `<button type="button" class="action-chip copy-conf" data-code="${ev.badge}">📋 Copy ${ev.badge}</button>`
                  : "";

              const mins = ev.durationMins || 60;
              const minH = Math.max(215, Math.round(mins * 1.15) + 105);
              const durLabel = formatDuration(mins);
              const timeRange = ev.endTime ? `${ev.time} – ${ev.endTime}` : ev.time;
              const imgSrc = `assets/activities/${ev.id}.jpg`;

              const siteLink = ev.websiteUrl
                ? `<a class="tile-site-link" href="${ev.websiteUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()">↗ ${ev.websiteLabel || "Website"}</a>`
                : "";

              return `
                <article class="event-card ${isExpanded ? "expanded" : ""}" data-eid="${ev.id}" data-cat="${ev.category}" style="min-height:${minH}px">
                  <div>
                    <div class="event-banner">
                      <img class="event-banner-img" src="${imgSrc}" alt="${ev.title}" loading="lazy" />
                      <div class="event-banner-scrim"></div>
                    </div>
                    <div class="event-meta-row">
                      <span class="event-meta">${ev.meta}</span>
                      <div style="display:flex;align-items:center;gap:6px">
                        ${durLabel ? `<span class="duration-pill">${timeRange} · ${durLabel}</span>` : ""}
                        ${ev.badge ? `<span class="event-badge ${ev.flightId ? "open-flight-btn" : ""}" ${ev.flightId ? `data-fid="${ev.flightId}"` : ""}>${ev.badge}</span>` : ""}
                      </div>
                    </div>
                    <div class="event-title-row">
                      <h3 class="event-title">${ev.title}</h3>
                      <span class="expand-chevron" aria-hidden="true">▾</span>
                    </div>
                    <p class="event-desc">${ev.description}</p>
                  </div>
                  <div>
                    <div class="event-footer">
                      <div class="mini-avatars" data-eids="${ev.participants.join(",")}" title="Tap to see who's attending">${avatarsHtml}</div>
                      <div class="event-footer-right">
                        ${siteLink}
                        <span class="event-loc-pill">${ev.location}</span>
                      </div>
                    </div>
                    <div class="event-details">
                      ${tipsHtml ? `<ul class="tips-list">${tipsHtml}</ul>` : ""}
                      <div class="action-links">
                        ${flightBtn}
                        ${mapLink}
                        ${copyBtn}
                      </div>
                    </div>
                  </div>
                </article>
              `;
            })
            .join("")
        : `<div class="day-hero"><p class="day-summary">No scheduled events on ${day.fullDate} for this family member.</p></div>`;

    container.innerHTML = `
      <div class="day-hero">
        <div class="day-hero-top">
          <span class="day-kicker">${day.fullDate}</span>
          <span class="weather-chip">${day.weatherHint}</span>
        </div>
        <h2 class="day-theme">${day.theme}</h2>
        <p class="day-summary">${day.summary}</p>
        <div class="energy-row">
          <div class="energy-meta">
            <span class="energy-label">Energy</span>
            <span class="energy-sub">${day.sensoryLevel}</span>
          </div>
          <div class="energy-boxes" aria-label="Energy ${day.energyBoxes} of 5">
            ${Array.from({ length: 5 }, (_, i) => `<span class="energy-box ${i < (day.energyBoxes || 1) ? "filled" : ""}"></span>`).join("")}
          </div>
        </div>
      </div>
      <div class="timeline-list">${eventsHtml}</div>
    `;

    container.querySelectorAll(".event-card").forEach((card) => {
      card.addEventListener("click", () => {
        const eid = card.dataset.eid;
        if (state.expandedEvents.has(eid)) {
          state.expandedEvents.delete(eid);
        } else {
          state.expandedEvents.add(eid);
        }
        card.classList.toggle("expanded");
      });
    });

    container.querySelectorAll(".copy-conf").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const code = btn.dataset.code;
        navigator.clipboard?.writeText(code).catch(() => {});
        showToast(`Copied confirmation ${code}`);
      });
    });

    container.querySelectorAll(".open-flight-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openFlightModal(btn.dataset.fid);
      });
    });

    container.querySelectorAll(".mini-avatars").forEach((cluster) => {
      cluster.addEventListener("click", (e) => {
        e.stopPropagation();
        const ids = (cluster.dataset.eids || "").split(",").filter(Boolean);
        openCrewModal(ids);
      });
    });
  }

  function initNycMap() {
    const mapEl = document.getElementById("nycMap");
    if (!mapEl) return;

    if (typeof L === "undefined") {
      const cap = document.getElementById("routeCaption");
      if (cap) cap.textContent = "Interactive map requires an active connection to load map tiles.";
      return;
    }

    if (nycMap) {
      nycMap.remove();
      nycMap = null;
    }

    nycMap = L.map(mapEl, {
      zoomControl: false,
      attributionControl: true
    });

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19
    }).addTo(nycMap);

    const nodes = DATA.routeNodes || [];
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    const links = [
      ["lga", "home"],
      ["home", "park"],
      ["home", "rock"],
      ["home", "tsq"],
      ["tsq", "dimsum"],
      ["dimsum", "home"],
      ["home", "liz"],
      ["liz", "astor"],
      ["home", "jfk"],
      ["liz", "jfk"]
    ];

    links.forEach(([a, b]) => {
      const n1 = byId[a];
      const n2 = byId[b];
      if (!n1 || !n2) return;
      L.polyline(
        [
          [n1.lat, n1.lng],
          [n2.lat, n2.lng]
        ],
        {
          color: "#38bdf8",
          weight: 2,
          opacity: 0.5,
          dashArray: "5, 6"
        }
      ).addTo(nycMap);
    });

    nodes.forEach((n) => {
      const isAnchor = n.id === "home" || n.id === "liz";
      const marker = L.circleMarker([n.lat, n.lng], {
        radius: isAnchor ? 8 : 7,
        color: "#0e1525",
        weight: 2,
        fillColor: n.color || "#34d399",
        fillOpacity: 0.95
      }).addTo(nycMap);

      marker.bindPopup(
        `<div class="map-popup">
          <div class="map-popup-title">${n.label}</div>
          <div class="map-popup-sub">${n.sub}</div>
          <div class="map-popup-days">Active: ${n.days.join(" · ")}</div>
        </div>`
      );

      marker.on("click", () => {
        const cap = document.getElementById("routeCaption");
        if (cap) cap.textContent = `${n.label} (${n.sub}) · Active on ${n.days.join(", ")}`;
      });
    });

    const manhattanCoords = nodes.filter((n) => !n.airport).map((n) => [n.lat, n.lng]);
    const allCoords = nodes.map((n) => [n.lat, n.lng]);
    const manhattanBounds = L.latLngBounds(manhattanCoords.length ? manhattanCoords : allCoords);
    const allBounds = L.latLngBounds(allCoords);

    const fitScope = (scope) => {
      if (!nycMap) return;
      if (scope === "all") {
        nycMap.fitBounds(allBounds, { padding: [24, 24], maxZoom: 13 });
      } else {
        nycMap.fitBounds(manhattanBounds, { padding: [28, 28], maxZoom: 14 });
      }
    };

    nycMap._fitScope = fitScope;
    fitScope("manhattan");

    document.querySelectorAll(".map-zoom-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".map-zoom-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        fitScope(btn.dataset.zoom);
      });
    });
  }

  function renderTimeline() {
    const container = document.getElementById("timelineView");
    if (nycMap) {
      try {
        nycMap.remove();
      } catch (_) {}
      nycMap = null;
    }

    const dayBlocksHtml = DATA.days
      .map((day) => {
        const events = state.selectedParticipant
          ? day.events.filter((ev) => ev.participants.includes(state.selectedParticipant))
          : day.events;

        const milestonesHtml =
          events.length > 0
            ? events
                .map(
                  (ev) => `
              <li class="tl-milestone-row">
                <span class="tl-time">${ev.time}</span>
                <span>${ev.title}</span>
              </li>
            `
                )
                .join("")
            : `<li class="tl-milestone-row"><span class="tl-time">—</span><span>Free / no matching events</span></li>`;

        return `
          <article class="tl-day-block" data-day="${day.id}">
            <span class="tl-node-dot" aria-hidden="true"></span>
            <div class="tl-day-header">
              <span class="tl-day-date">${day.fullDate}</span>
              <span class="tl-day-jump">View Day →</span>
            </div>
            <h3 class="tl-day-title">${day.theme}</h3>
            <ul class="tl-milestones">${milestonesHtml}</ul>
          </article>
        `;
      })
      .join("");

    const flightsHtml = DATA.flights
      .map((f) => {
        const legsHtml = f.legs
          .map(
            (leg) => `
          <div class="flight-leg">
            <div class="leg-label">${leg.label}</div>
            <div class="leg-route">
              <div>
                <div class="airport-code">${leg.from}</div>
                <div class="airport-city">${leg.fromCity}</div>
              </div>
              <div class="flight-line">✈</div>
              <div style="text-align:right">
                <div class="airport-code">${leg.to}</div>
                <div class="airport-city">${leg.toCity}</div>
              </div>
            </div>
            <div class="leg-note">${leg.timeNote} · ${leg.status}</div>
          </div>
        `
          )
          .join("");

        return `
          <div class="flight-card">
            <div class="flight-top">
              <div>
                <div class="flight-traveler">${f.traveler}</div>
                <div class="flight-airline">${f.airline} · ${f.tripType}</div>
              </div>
              <button type="button" class="conf-btn" data-code="${f.confirmation}">
                ${f.confirmation} ⧉
              </button>
            </div>
            ${f.seats ? `<div class="leg-note" style="margin-top:0;margin-bottom:4px">Seats: ${f.seats}</div>` : ""}
            ${f.skymiles ? `<div class="leg-note" style="margin-top:0;margin-bottom:4px">SkyMiles: #${f.skymiles}</div>` : ""}
            ${legsHtml}
          </div>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="overview-stack">
        <div class="day-hero">
          <div class="day-hero-top">
            <span class="day-kicker">DEC 25 – DEC 28, 2026</span>
            <span class="weather-chip">4-Day Arc</span>
          </div>
          <h2 class="day-theme">Weekend Timeline</h2>
          <p class="day-summary">At-a-glance summary of each day. Tap any day block to jump straight into its full details.</p>
        </div>

        <div class="weekend-timeline">${dayBlocksHtml}</div>

        <div class="graphic-card">
          <div class="card-heading">
            <h2>Flight &amp; Boarding Cards</h2>
            <span class="card-tag">Verified Records</span>
          </div>
          ${flightsHtml}
        </div>

        <div class="graphic-card">
          <div class="card-heading">
            <h2>NYC Neighborhood Route</h2>
            <div class="map-zoom-pills" role="group" aria-label="Map zoom presets">
              <button type="button" class="map-zoom-btn active" data-zoom="manhattan">Manhattan</button>
              <button type="button" class="map-zoom-btn" data-zoom="all">All + Airports</button>
            </div>
          </div>
          <div id="nycMap" class="nyc-map" aria-label="Interactive NYC Weekend Route Map"></div>
          <p class="route-caption" id="routeCaption">Tap any stop for details &amp; active days.</p>
        </div>
      </div>
    `;

    container.querySelectorAll(".tl-day-block").forEach((block) => {
      block.addEventListener("click", () => {
        state.activeDayId = block.dataset.day;
        setTab("days");
      });
    });

    container.querySelectorAll(".conf-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.dataset.code;
        navigator.clipboard?.writeText(code).catch(() => {});
        showToast(`Copied confirmation ${code}`);
      });
    });

    initNycMap();
  }

  function renderChecklist() {
    const container = document.getElementById("checklistView");
    const doneCount = state.checklist.filter((c) => c.done).length;
    const total = state.checklist.length;
    const pct = Math.round((doneCount / total) * 100);

    document.getElementById("checklistBadge").textContent = `${doneCount}/${total}`;

    const itemsHtml = state.checklist
      .map(
        (item) => `
      <li class="check-item ${item.done ? "done" : ""}" data-cid="${item.id}">
        <span class="check-box">${item.done ? "✓" : ""}</span>
        <span class="check-text">${item.text}</span>
        <span class="check-cat">${item.cat}</span>
      </li>
    `
      )
      .join("");

    container.innerHTML = `
      <div class="day-hero">
        <div class="day-hero-top">
          <span class="day-kicker">THINGS TO DO</span>
          <span class="weather-chip">${doneCount} of ${total} done</span>
        </div>
        <h2 class="day-theme">Weekend Checklist</h2>
        <p class="day-summary">Tasks, bookings, and prep we still need to knock out before family arrives. Saved automatically on this device.</p>
        <div class="progress-track" style="margin-bottom:0">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>
      <ul class="checklist-list">${itemsHtml}</ul>
    `;

    container.querySelectorAll(".check-item").forEach((li) => {
      li.addEventListener("click", () => {
        const cid = li.dataset.cid;
        const target = state.checklist.find((c) => c.id === cid);
        if (target) {
          target.done = !target.done;
          saveChecklist();
          renderChecklist();
        }
      });
    });
  }

  function openFlightModal(flightId) {
    const f = DATA.flights.find((item) => item.id === flightId);
    if (!f) return;
    document.getElementById("flightModalKicker").textContent = f.airline.toUpperCase();
    document.getElementById("flightModalTitle").textContent = f.traveler;

    const legsHtml = f.legs
      .map(
        (leg) => `
      <div class="flight-leg">
        <div class="leg-label">${leg.label}</div>
        <div class="leg-route">
          <div>
            <div class="airport-code">${leg.from}</div>
            <div class="airport-city">${leg.fromCity}</div>
          </div>
          <div class="flight-line">✈</div>
          <div style="text-align:right">
            <div class="airport-code">${leg.to}</div>
            <div class="airport-city">${leg.toCity}</div>
          </div>
        </div>
        <div class="leg-note">${leg.timeNote} · ${leg.status}</div>
      </div>
    `
      )
      .join("");

    document.getElementById("flightModalBody").innerHTML = `
      <div class="modal-meta-grid">
        <div class="meta-tile">
          <div class="meta-tile-label">Confirmation</div>
          <div class="meta-tile-val">${f.confirmation}</div>
        </div>
        <div class="meta-tile">
          <div class="meta-tile-label">${f.seats ? "Seats" : "Trip Type"}</div>
          <div class="meta-tile-val">${f.seats || f.tripType}</div>
        </div>
        ${
          f.skymiles
            ? `<div class="meta-tile" style="grid-column:span 2"><div class="meta-tile-label">SkyMiles #</div><div class="meta-tile-val">${f.skymiles}</div></div>`
            : ""
        }
      </div>
      ${legsHtml}
      <div class="modal-actions">
        <button type="button" class="action-chip modal-copy-btn" data-code="${f.confirmation}">📋 Copy ${f.confirmation}</button>
        <a class="action-chip" href="https://www.delta.com/" target="_blank" rel="noopener">↗ Delta.com</a>
      </div>
    `;

    document.querySelector(".modal-copy-btn")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(f.confirmation).catch(() => {});
      showToast(`Copied confirmation ${f.confirmation}`);
    });

    document.getElementById("flightModalBackdrop").classList.remove("hidden");
  }

  function openCrewModal(subsetIds = null) {
    const listEl = document.getElementById("crewList");
    const titleEl = document.getElementById("crewModalTitle");
    const people =
      Array.isArray(subsetIds) && subsetIds.length > 0
        ? DATA.participants.filter((p) => subsetIds.includes(p.id))
        : DATA.participants;

    titleEl.textContent =
      Array.isArray(subsetIds) && subsetIds.length > 0
        ? `Attending (${people.length})`
        : `Weekend Crew (${people.length})`;

    listEl.innerHTML = people
      .map((p) => {
        const isActive = state.selectedParticipant === p.id;
        return `
          <li class="crew-row ${isActive ? "active" : ""}" data-pid="${p.id}">
            <span class="crew-avatar" style="background:${p.color}">${avatarContent(p)}</span>
            <div class="crew-info">
              <div class="crew-name">${p.name}</div>
              <div class="crew-role">${p.role}</div>
            </div>
            <span class="crew-filter-tag">${isActive ? "Filtering ✓" : "Filter"}</span>
          </li>
        `;
      })
      .join("");

    listEl.querySelectorAll(".crew-row").forEach((row) => {
      row.addEventListener("click", () => {
        const pid = row.dataset.pid;
        state.selectedParticipant = state.selectedParticipant === pid ? null : pid;
        document.getElementById("crewModalBackdrop").classList.add("hidden");
        renderAll();
      });
    });

    document.getElementById("crewModalBackdrop").classList.remove("hidden");
  }

  function setTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const isMatch = btn.dataset.tab === tabName;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
    document.getElementById("daysView").classList.toggle("hidden", tabName !== "days");
    document.getElementById("timelineView").classList.toggle("hidden", tabName !== "timeline");
    document.getElementById("checklistView").classList.toggle("hidden", tabName !== "checklist");
    renderDateStrip();
    if (tabName === "days") {
      renderDays();
    } else if (tabName === "timeline") {
      if (!nycMap) {
        initNycMap();
      }
      if (nycMap) {
        requestAnimationFrame(() => {
          nycMap.invalidateSize();
          const activeZoomBtn = document.querySelector(".map-zoom-btn.active");
          const scope = activeZoomBtn ? activeZoomBtn.dataset.zoom : "manhattan";
          if (typeof nycMap._fitScope === "function") {
            nycMap._fitScope(scope);
          }
        });
      }
    } else if (tabName === "checklist") {
      renderChecklist();
    }
    window.scrollTo({ top: 0, behavior: "auto" });
    syncStickyDateStrip();
  }

  function renderAll() {
    renderAvatars();
    renderDateStrip();
    renderDays();
    renderTimeline();
    renderChecklist();
  }

  // Bottom Task Bar Wiring
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => setTab(btn.dataset.tab));
  });

  document.getElementById("clearFilterBtn").addEventListener("click", () => {
    state.selectedParticipant = null;
    renderAll();
  });

  const flightModalBackdrop = document.getElementById("flightModalBackdrop");
  document.getElementById("closeFlightModalBtn").addEventListener("click", () => {
    flightModalBackdrop.classList.add("hidden");
  });
  flightModalBackdrop.addEventListener("click", (e) => {
    if (e.target === flightModalBackdrop) flightModalBackdrop.classList.add("hidden");
  });

  const crewModalBackdrop = document.getElementById("crewModalBackdrop");
  document.getElementById("closeCrewModalBtn").addEventListener("click", () => {
    crewModalBackdrop.classList.add("hidden");
  });
  document.getElementById("crewShowAllBtn").addEventListener("click", () => {
    state.selectedParticipant = null;
    crewModalBackdrop.classList.add("hidden");
    renderAll();
  });
  crewModalBackdrop.addEventListener("click", (e) => {
    if (e.target === crewModalBackdrop) crewModalBackdrop.classList.add("hidden");
  });

  // Swipe left / right between days on the main Days view
  const daysViewEl = document.getElementById("daysView");
  let touchStartX = 0;
  let touchStartY = 0;

  daysViewEl.addEventListener(
    "touchstart",
    (e) => {
      if (e.changedTouches.length !== 1) return;
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    },
    { passive: true }
  );

  daysViewEl.addEventListener(
    "touchend",
    (e) => {
      if (state.activeTab !== "days" || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.4) return;

      const idx = DATA.days.findIndex((d) => d.id === state.activeDayId);
      if (idx === -1) return;

      if (dx < 0 && idx < DATA.days.length - 1) {
        state.activeDayId = DATA.days[idx + 1].id;
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (dx > 0 && idx > 0) {
        state.activeDayId = DATA.days[idx - 1].id;
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    { passive: true }
  );

  // Sticky compact date pills on scroll
  const dateStripEl = document.getElementById("dateStrip");
  function syncStickyDateStrip() {
    dateStripEl.classList.toggle("compact", window.scrollY > 90);
  }
  window.addEventListener("scroll", syncStickyDateStrip, { passive: true });
  syncStickyDateStrip();

  function initSnowfall() {
    const canvas = document.getElementById("snowCanvas");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const flakes = Array.from({ length: 46 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.1 + Math.random() * 2.2,
      speed: 0.35 + Math.random() * 0.75,
      drift: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.5
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });

    let t = 0;
    function tick() {
      if (!document.hidden) {
        t += 0.015;
        ctx.clearRect(0, 0, width, height);
        for (const f of flakes) {
          f.y += f.speed / Math.max(height, 400);
          f.x += (Math.sin(t + f.phase) * 0.25 + f.drift) / Math.max(width, 400);
          if (f.y > 1.02) {
            f.y = -0.02;
            f.x = Math.random();
          }
          if (f.x > 1.02) f.x = -0.02;
          if (f.x < -0.02) f.x = 1.02;

          ctx.beginPath();
          ctx.arc(f.x * width, f.y * height, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(248, 250, 252, ${f.alpha})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  initSnowfall();
  renderAll();
})();
