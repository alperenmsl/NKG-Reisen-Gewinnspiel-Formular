import { useState, useRef } from "react";
import "./GiveawayForm.css";
import { FaCheck } from "react-icons/fa6";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { TRAVEL_INTERESTS, type InterestId } from "../interests";
import { useActiveGiveaway } from "../useActiveGiveaway";

interface FormData {
  vorname: string;
  nachname: string;
  email: string;
  telefon: string;
  interests: InterestId[];
  zustimmung: boolean;
}

const GiveawayForm = () => {
  const [formData, setFormData] = useState<FormData>({
    vorname: "",
    nachname: "",
    email: "",
    telefon: "",
    interests: [],
    zustimmung: false,
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string>("");
  const [modalContent, setModalContent] = useState<{
    title: string;
    text: React.ReactNode;
  } | null>(null);

  const startedAt = useRef(Date.now());
  const honeypotRef = useRef<HTMLInputElement>(null);
  const giveawayState = useActiveGiveaway();

  const openModal = (type: "agb" | "datenschutz") => {
    if (type === "agb") {
      setModalContent({
        title: "Allgemeine Geschäftsbedingungen",
        text: (
          <div className="modal-text">
            <p>
              <strong>1. Teilnahmeberechtigung</strong>
              <br />
              Teilnahmeberechtigt sind natürliche Personen, die das 18.
              Lebensjahr vollendet haben. Mitarbeiter der NKG Reisen sind von
              der Teilnahme ausgeschlossen.
            </p>
            <p>
              <strong>2. Durchführung des Gewinnspiels</strong>
              <br />
              Die Teilnahme erfolgt durch das vollständige Ausfüllen und
              Absenden des Online-Formulars. Jeder Teilnehmer darf nur einmal
              teilnehmen.
            </p>
            <p>
              <strong>3. Gewinnermittlung und Benachrichtigung</strong>
              <br />
              Die Gewinner werden nach Abschluss des Gewinnspiels per
              Zufallsprinzip ermittelt und per E-Mail benachrichtigt. Eine
              Barauszahlung des Gewinns ist nicht möglich.
            </p>
            <p>
              <strong>4. Vorzeitige Beendigung</strong>
              <br />
              NKG Reisen behält sich das Recht vor, das Gewinnspiel jederzeit
              ohne Vorankündigung zu beenden oder zu ändern, wenn technische
              oder rechtliche Gründe eine ordnungsgemäße Durchführung
              verhindern.
            </p>
            <p>
              <strong>5. Rechtsweg</strong>
              <br />
              Der Rechtsweg ist ausgeschlossen.
            </p>
          </div>
        ),
      });
    } else {
      setModalContent({
        title: "Datenschutzerklärung",
        text: (
          <div className="modal-text">
            <p>
              <strong>1. Verantwortliche Stelle</strong>
              <br />
              Verantwortlich für die Datenverarbeitung ist NKG Reisen.
            </p>
            <p>
              <strong>
                2. Erhebung und Speicherung personenbezogener Daten
              </strong>
              <br />
              Wir erheben Ihren Namen, E-Mail-Adresse, Telefonnummer und Ihre
              Reiseinteressen. Diese Daten werden ausschließlich für die
              Durchführung und Abwicklung des Gewinnspiels verwendet.
            </p>
            <p>
              <strong>3. Rechtsgrundlage</strong>
              <br />
              Die Verarbeitung erfolgt auf Grundlage Ihrer Einwilligung gemäß
              Art. 6 Abs. 1 lit. a DSGVO.
            </p>
            <p>
              <strong>4. Weitergabe an Dritte</strong>
              <br />
              Eine Weitergabe Ihrer Daten an Dritte erfolgt nicht, es sei denn,
              dies ist zur Abwicklung des Gewinns zwingend erforderlich.
            </p>
            <p>
              <strong>5. Ihre Rechte</strong>
              <br />
              Sie haben das Recht auf Auskunft, Berichtigung, Löschung und
              Widerruf Ihrer Einwilligung. Kontaktieren Sie uns hierzu bitte per
              E-Mail.
            </p>
          </div>
        ),
      });
    }
  };

  const closeModal = () => setModalContent(null);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.vorname.trim()) {
      newErrors.vorname = "Vorname ist erforderlich";
    }

    if (!formData.nachname.trim()) {
      newErrors.nachname = "Nachname ist erforderlich";
    }

    if (!formData.email.trim()) {
      newErrors.email = "E-Mail ist erforderlich";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "E-Mail ist ungültig";
    }

    if (formData.interests.length === 0) {
      newErrors.interests = "Bitte wählen Sie mindestens ein Reiseinteresse";
    }

    if (!formData.zustimmung) {
      newErrors.zustimmung = "Sie müssen den AGB und dem Datenschutz zustimmen";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    let processedValue = value;
    if (name === "telefon") {
      // Erlaube nur Zahlen, +, Leerzeichen und Bindestriche
      processedValue = value.replace(/[^\d+\s-]/g, "");
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : processedValue,
    }));

    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const toggleInterest = (id: InterestId) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(id)
        ? prev.interests.filter((i) => i !== id)
        : [...prev.interests, id],
    }));
    if (errors.interests) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.interests;
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    // Bot-Schutz: Honeypot ausgefüllt -> still "Erfolg" vortäuschen, nichts speichern
    if (honeypotRef.current?.value) {
      setIsSubmitted(true);
      return;
    }
    // Zu schnell abgeschickt (unter 3 Sekunden)
    if (Date.now() - startedAt.current < 3000) {
      setSubmitError(
        "Bitte warten Sie einen Moment und senden Sie das Formular erneut ab.",
      );
      return;
    }

    if (giveawayState.kind !== "ok") {
      setSubmitError("Die Teilnahme ist derzeit nicht möglich.");
      return;
    }
    const giveaway = giveawayState.giveaway;
    const nowMs = Date.now();
    if (nowMs < giveaway.start.getTime() || nowMs > giveaway.ende.getTime()) {
      setSubmitError("Das Gewinnspiel läuft derzeit nicht.");
      return;
    }

    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const uploadsRef = collection(db, "buses", "WEB_PORTAL", "uploads");

      await addDoc(uploadsRef, {
        uploadedAt: serverTimestamp(),
        giveawayId: giveaway.id,
        teilnehmer: [
          {
            vorname: formData.vorname.trim(),
            nachname: formData.nachname.trim(),
            // Kleinschreibung: hilft dem Portal beim Erkennen von Dubletten
            email: formData.email.trim().toLowerCase(),
            telefon: formData.telefon.trim(),
            reiseinteressen: formData.interests,
            zustimmung: formData.zustimmung,
          },
        ],
      });
      setIsSubmitting(false);
      setIsSubmitted(true);
    } catch (err) {
      console.error("Firestore Upload fehlgeschlagen:", err);
      setIsSubmitting(false);
      setSubmitError(
        "Speichern fehlgeschlagen. Bitte überprüfen Sie Ihre Internetverbindung und versuchen Sie es erneut.",
      );
    }
  };

  const handleReset = () => {
    startedAt.current = Date.now();
    setFormData({
      vorname: "",
      nachname: "",
      email: "",
      telefon: "",
      interests: [],
      zustimmung: false,
    });
    setErrors({});
    setSubmitError("");
    setIsSubmitted(false);
  };

  const now = Date.now();
  if (giveawayState.kind === "loading") {
    return (
      <div className="form-container">
        <p>Lade…</p>
      </div>
    );
  }
  if (
    giveawayState.kind !== "ok" ||
    now > giveawayState.giveaway.ende.getTime()
  ) {
    return (
      <div className="form-container">
        <div className="form-header">
          <h2>Gewinnspiel beendet</h2>
          <p>Aktuell läuft kein Gewinnspiel. Vielen Dank für Ihr Interesse!</p>
        </div>
      </div>
    );
  }
  if (now < giveawayState.giveaway.start.getTime()) {
    return (
      <div className="form-container">
        <div className="form-header">
          <h2>Bald geht es los</h2>
          <p>
            Das Gewinnspiel startet am{" "}
            {giveawayState.giveaway.start.toLocaleDateString("de-AT")}.
          </p>
        </div>
      </div>
    );
  }

  if (isSubmitting) {
    return (
      <div className="form-container submitting-container">
        <div className="submitting-card">
          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <h2>Teilnahme wird gespeichert...</h2>
        </div>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="success-container">
        <div className="success-card">
          <div className="success-icon">
            <div className="checkmark-circle">
              <FaCheck className="checkmark" />
            </div>
          </div>
          <h2>Vielen Dank!</h2>
          <p>Ihre Teilnahme am Gewinnspiel wurde erfolgreich gespeichert.</p>
          <button onClick={handleReset} className="reset-button">
            Nochmal teilnehmen
          </button>
        </div>
      </div>
    );
  }

  // Angaben zum aktuellen Gewinnspiel (Feldnamen werden tolerant gelesen,
  // falls dein Hook sie anders nennt, bitte hier anpassen)
  const g = giveawayState.giveaway as unknown as Record<string, unknown>;
  const pick = (...keys: string[]): string | undefined => {
    for (const k of keys) {
      const v = g[k];
      if (typeof v === "string" && v.trim()) return v.trim();
    }
    return undefined;
  };
  const giveawayTitle = pick("titel", "name", "title");
  const giveawayPrize = pick("preis", "prize", "beschreibung");
  const giveawayEnd = giveawayState.giveaway.ende.toLocaleDateString("de-AT", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  const selectedHints = TRAVEL_INTERESTS.filter(
    (i) => "hint" in i && formData.interests.includes(i.id),
  );

  return (
    <div className="form-container">
      <div className="form-header">
        <h2>Gewinnspiel Teilnahme</h2>
        <p>Füllen Sie das Formular aus und nehmen Sie am Gewinnspiel teil!</p>
      </div>

      <div className="giveaway-info">
        <span className="giveaway-info-label">Zu gewinnen</span>
        {giveawayTitle && (
          <strong className="giveaway-info-title">{giveawayTitle}</strong>
        )}
        {giveawayPrize && (
          <p className="giveaway-info-prize">{giveawayPrize}</p>
        )}
        <p className="giveaway-info-end">Teilnahme bis {giveawayEnd}</p>
      </div>

      <form onSubmit={handleSubmit} className="giveaway-form">
        <div
          style={{
            position: "absolute",
            left: "-9999px",
            height: 0,
            overflow: "hidden",
          }}
          aria-hidden="true"
        >
          <label htmlFor="website">Website</label>
          <input
            ref={honeypotRef}
            type="text"
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <div className="form-group">
          <label htmlFor="vorname">Vorname *</label>
          <input
            type="text"
            id="vorname"
            name="vorname"
            value={formData.vorname}
            onChange={handleChange}
            placeholder="Ihr Vorname"
            maxLength={80}
            autoComplete="given-name"
            className={errors.vorname ? "input-error" : ""}
          />
          {errors.vorname && (
            <span className="error-message">{errors.vorname}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="nachname">Nachname *</label>
          <input
            type="text"
            id="nachname"
            name="nachname"
            value={formData.nachname}
            onChange={handleChange}
            placeholder="Ihr Nachname"
            maxLength={80}
            autoComplete="family-name"
            className={errors.nachname ? "input-error" : ""}
          />
          {errors.nachname && (
            <span className="error-message">{errors.nachname}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">E-Mail *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="name@beispiel.at"
            maxLength={120}
            autoComplete="email"
            className={errors.email ? "input-error" : ""}
          />
          {errors.email && (
            <span className="error-message">{errors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="telefon">Telefonnummer (optional)</label>
          <input
            type="tel"
            id="telefon"
            name="telefon"
            value={formData.telefon}
            onChange={handleChange}
            placeholder="+43 664 1234567"
            maxLength={30}
            pattern="[0-9+\s-]*"
            inputMode="tel"
            autoComplete="tel"
          />
        </div>

        <div className="form-group">
          <label id="interests-label">
            Reiseinteressen *{" "}
            <span className="label-hint">(Mehrfachauswahl möglich)</span>
          </label>
          <div
            className={`interest-chips ${errors.interests ? "chips-error" : ""}`}
            role="group"
            aria-labelledby="interests-label"
          >
            {TRAVEL_INTERESTS.map(({ id, label }) => {
              const active = formData.interests.includes(id);
              return (
                <button
                  type="button"
                  key={id}
                  onClick={() => toggleInterest(id)}
                  aria-pressed={active}
                  className={`interest-chip ${active ? "active" : ""}`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          {selectedHints.map((i) => (
            <p key={i.id} className="interest-hint">
              {"hint" in i ? i.hint : ""}
            </p>
          ))}
          {errors.interests && (
            <span className="error-message">{errors.interests}</span>
          )}
        </div>

        <div className="form-group checkbox-group">
          <input
            type="checkbox"
            id="zustimmung"
            name="zustimmung"
            checked={formData.zustimmung}
            onChange={handleChange}
            className={errors.zustimmung ? "input-error" : ""}
          />
          <label htmlFor="zustimmung">
            Ich stimme den{" "}
            <span className="highlight" onClick={() => openModal("agb")}>
              AGB
            </span>{" "}
            und dem{" "}
            <span
              className="highlight"
              onClick={() => openModal("datenschutz")}
            >
              Datenschutz
            </span>{" "}
            zu *
          </label>
        </div>
        {errors.zustimmung && (
          <span className="error-message">{errors.zustimmung}</span>
        )}

        <button type="submit" className="submit-button">
          Teilnehmen
        </button>

        {submitError && <div className="form-error-banner">{submitError}</div>}
      </form>

      {modalContent && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{modalContent.title}</h3>
              <button className="close-icon" onClick={closeModal}>
                &times;
              </button>
            </div>
            <div className="modal-body">{modalContent.text}</div>
            <div className="modal-footer">
              <button className="modal-close-button" onClick={closeModal}>
                Schließen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GiveawayForm;
