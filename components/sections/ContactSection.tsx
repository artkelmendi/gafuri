"use client";

import { ArrowRight, ArrowUpRight, CalendarDays, Camera, Clock3, MapPin, Phone } from "lucide-react";
import { type KeyboardEvent, useRef, useState } from "react";

export type ContactView = {
  phoneDisplay: string;
  phoneHref: string;
  instagramUrl: string;
  locations: readonly { label: string; address: string; hours: string; days: string }[];
};

export function ContactSection({ contact }: { contact: ContactView }) {
  const [activeLocation, setActiveLocation] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const location = contact.locations[activeLocation];

  const selectWithKeyboard = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = contact.locations.length - 1;
    let next = index;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;

    event.preventDefault();
    setActiveLocation(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="contact section" id="kontakti" aria-labelledby="contact-title">
      <div className="shell contact-shell">
        <p className="eyebrow"><span>09</span> Kontakti</p>
        <h2 id="contact-title">Gati për<br /><em>transformim?</em></h2>
        <div className="contact-primary">
          <a href={contact.phoneHref}><Phone aria-hidden="true" /><span><small>Telefono</small>{contact.phoneDisplay}</span><ArrowUpRight aria-hidden="true" /></a>
          <a href={contact.instagramUrl} target="_blank" rel="noreferrer"><Camera aria-hidden="true" /><span><small>Instagram</small>@autodekorgafuri</span><ArrowUpRight aria-hidden="true" /></a>
        </div>

        {location && (
          <div className="location-stage">
            <header className="location-stage-head">
              <div>
                <p className="location-kicker">Dy lokacione · Pejë</p>
                <h3>Zgjidh lokacionin.</h3>
              </div>
              <p>Hënë–Shtunë · 08:00–18:00</p>
              <span className="location-count" aria-hidden="true">02 / PEJË</span>
            </header>

            <div className="location-layout">
              <div className="location-tabs" role="tablist" aria-label="Zgjidh lokacionin GAFURI">
                {contact.locations.map((item, index) => {
                  const selected = activeLocation === index;
                  return (
                    <button
                      key={item.address}
                      ref={(element) => { tabRefs.current[index] = element; }}
                      id={`location-tab-${index}`}
                      className={`location-tab${selected ? " is-active" : ""}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls="location-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveLocation(index)}
                      onKeyDown={(event) => selectWithKeyboard(event, index)}
                    >
                      <span className="location-tab-number">0{index + 1}</span>
                      <span className="location-tab-copy"><small>Pejë · Kosovë</small><strong>{item.label}</strong></span>
                      <ArrowRight aria-hidden="true" />
                    </button>
                  );
                })}
              </div>

              <div
                className="location-panel"
                id="location-panel"
                role="tabpanel"
                aria-labelledby={`location-tab-${activeLocation}`}
                tabIndex={0}
                key={location.address}
              >
                <span className="location-panel-index" aria-hidden="true">0{activeLocation + 1}</span>
                <p className="location-panel-label"><MapPin aria-hidden="true" /> Adresa</p>
                <h4>{location.address}</h4>
                <div className="location-facts">
                  <div><Clock3 aria-hidden="true" /><span><small>Intervali</small><strong>{location.hours}</strong></span></div>
                  <div><CalendarDays aria-hidden="true" /><span><small>Ditët e punës</small><strong>{location.days}</strong></span></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
