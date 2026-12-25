"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ArrowUpRight, Minus, Plus } from "lucide-react";
import { setScrollLocked } from "@/lib/lenis";

interface ReservationModalProps {
  isOpen: boolean;
  initialNote?: string;
  onClose: () => void;
}

const TIME_SLOTS = ["5:30 PM", "6:15 PM", "7:00 PM", "7:45 PM", "8:30 PM", "9:15 PM"];
const SEATING_AREAS = [
  "Main Dining Room",
  "Chef's Hearth Counter",
  "Private Wine Cellar",
] as const;
type SeatingArea = (typeof SEATING_AREAS)[number];

const MIN_PARTY = 1;
const MAX_PARTY = 12;
const BOOKING_WINDOW_DAYS = 30;

const pad = (n: number) => String(n).padStart(2, "0");

function toDateInput(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function addDays(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
}

function parseDate(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

function firstOpenDate() {
  // The restaurant is closed on Mondays.
  let d = addDays(1);
  while (d.getDay() === 1) d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  return toDateInput(d);
}

function humanDate(value: string) {
  return parseDate(value).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

/** Deterministic pseudo-availability so the same date + party always shows the same slots. */
function isSlotAvailable(date: string, slot: string, party: number) {
  let hash = 7;
  for (const ch of `${date}|${slot}`) hash = (hash * 31 + ch.charCodeAt(0)) % 997;
  const pressure = party >= 6 ? 2 : party >= 4 ? 1 : 0;
  return (hash + pressure * 3) % 5 !== 0;
}

function seatingFor(note: string): SeatingArea {
  if (note.includes("Chef's Hearth Counter")) return "Chef's Hearth Counter";
  if (note.includes("Private Wine Cellar")) return "Private Wine Cellar";
  return "Main Dining Room";
}

function buildIcs(opts: {
  code: string;
  date: string;
  time: string;
  party: number;
  room: string;
}) {
  const [timePart, meridiem] = opts.time.split(" ");
  const [rawH, minutes] = timePart.split(":").map(Number);
  const hours = (rawH % 12) + (meridiem === "PM" ? 12 : 0);
  const start = parseDate(opts.date);
  start.setHours(hours, minutes, 0, 0);
  const end = new Date(start.getTime() + 2.5 * 60 * 60 * 1000);
  const stamp = (d: Date) =>
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Aurelia//Reservations//EN",
    "BEGIN:VEVENT",
    `UID:${opts.code}@aurelia-nyc.com`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:Dinner at Aurelia (${opts.party} ${opts.party === 1 ? "guest" : "guests"})`,
    `DESCRIPTION:Reference ${opts.code}. ${opts.room}.`,
    "LOCATION:Aurelia\\, 142 Mercer Street\\, New York\\, NY 10012",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

type FieldErrors = Partial<Record<"name" | "email" | "phone" | "date", string>>;

const inputClass =
  "w-full px-3.5 py-2.5 bg-[#22201D] border border-[#F4F0E8]/20 text-sm text-[#F4F0E8] placeholder:text-[#8E867B] focus:outline-none focus:border-[#B59A6B] aria-[invalid=true]:border-[#D48A6A]";

export default function ReservationModal({
  isOpen,
  initialNote = "",
  onClose,
}: ReservationModalProps) {
  const uid = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const [party, setParty] = useState(2);
  const [date, setDate] = useState(firstOpenDate);
  const [time, setTime] = useState("7:45 PM");
  const [seating, setSeating] = useState<SeatingArea>(() => seatingFor(initialNote));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState(initialNote);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  const slots = useMemo(
    () => TIME_SLOTS.map((slot) => ({ slot, open: isSlotAvailable(date, slot, party) })),
    [date, party]
  );
  // If the chosen time is no longer open for this date/party, fall back to the first open one.
  const activeTime = slots.find((s) => s.slot === time && s.open)?.slot ?? slots.find((s) => s.open)?.slot ?? "";

  const counterOk = party <= 4;
  const cellarOk = party >= 6;
  const roomAllowed = (room: SeatingArea) =>
    room === "Chef's Hearth Counter" ? counterOk : room === "Private Wine Cellar" ? cellarOk : true;
  const activeSeating = roomAllowed(seating) ? seating : "Main Dining Room";

  // Focus management: remember the opener, lock page scroll, restore on close.
  useEffect(() => {
    if (!isOpen) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    setScrollLocked(true);
    const raf = requestAnimationFrame(() => {
      dialogRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    });
    return () => {
      cancelAnimationFrame(raf);
      setScrollLocked(false);
      openerRef.current?.focus?.();
    };
  }, [isOpen]);

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLElement>) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      handleResetAndClose();
      return;
    }
    if (e.key !== "Tab") return;
    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable || focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (name.trim().length < 2) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      next.email = "Enter a valid email address, e.g. name@example.com.";
    }
    if (phone.trim() && !/^[+()\d\s.-]{7,20}$/.test(phone.trim())) {
      next.phone = "Use digits, spaces, + or - only.";
    }
    const chosen = parseDate(date);
    if (Number.isNaN(chosen.getTime())) {
      next.date = "Choose a date.";
    } else if (chosen.getDay() === 1) {
      next.date = "We are closed on Mondays for cellar curation.";
    } else if (chosen > addDays(BOOKING_WINDOW_DAYS)) {
      next.date = `Reservations open ${BOOKING_WINDOW_DAYS} days ahead.`;
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    const firstInvalid = (["date", "name", "email", "phone"] as const).find((k) => found[k]);
    if (firstInvalid) {
      dialogRef.current?.querySelector<HTMLElement>(`[data-field="${firstInvalid}"]`)?.focus();
      return;
    }
    if (!activeTime) return;
    setSubmitting(true);
    setTimeout(() => {
      setConfirmationCode(`AUR-${Math.floor(1000 + Math.random() * 9000)}`);
      setSubmitting(false);
    }, 750);
  };

  const handleResetAndClose = () => {
    setConfirmationCode(null);
    setErrors({});
    setName("");
    setEmail("");
    setPhone("");
    setNotes("");
    onClose();
  };

  const downloadIcs = () => {
    if (!confirmationCode) return;
    const blob = new Blob(
      [buildIcs({ code: confirmationCode, date, time: activeTime, party, room: activeSeating })],
      { type: "text/calendar;charset=utf-8" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `aurelia-${confirmationCode}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const errorId = (field: string) => `${uid}-${field}-error`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleResetAndClose}
          className="fixed inset-0 z-50 bg-[#161513]/75 backdrop-blur-sm flex justify-end"
        >
          <motion.dialog
            ref={dialogRef}
            open
            aria-modal="true"
            aria-labelledby={`${uid}-title`}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            data-lenis-prevent
            className="relative m-0 p-0 ml-auto w-full max-w-xl h-full max-h-none bg-[#161513] text-[#F4F0E8] border-l border-[#F4F0E8]/15 overflow-y-auto flex flex-col"
          >
            <div className="flex items-center justify-between px-8 py-6 border-b border-[#F4F0E8]/12 shrink-0">
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#B59A6B]">
                  Aurelia Concierge
                </div>
                <h3
                  id={`${uid}-title`}
                  className="font-serif text-3xl font-light text-[#F4F0E8] mt-1"
                >
                  {confirmationCode ? "Reservation Pass" : "Reserve a Table"}
                </h3>
              </div>
              <button
                type="button"
                data-autofocus={confirmationCode ? undefined : "close"}
                onClick={handleResetAndClose}
                aria-label="Close reservation drawer"
                className="p-2.5 border border-[#F4F0E8]/20 text-[#F4F0E8] hover:border-[#B59A6B] hover:text-[#B59A6B] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              {confirmationCode ? (
                <motion.div
                  key="confirmed"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[0.28em] text-[#B59A6B]">
                      <span className="w-5 h-5 border border-[#B59A6B] flex items-center justify-center">
                        <Check className="w-3 h-3 text-[#B59A6B]" />
                      </span>
                      <span>Confirmed</span>
                    </div>

                    <h4 className="mt-4 font-serif text-3xl sm:text-4xl font-light leading-tight text-[#F4F0E8]">
                      We look forward to welcoming you,{" "}
                      <span className="italic text-[#C6AC7C]">{name.trim().split(" ")[0]}</span>.
                    </h4>
                    <p className="mt-2 text-sm text-[#8E867B] font-light">
                      A confirmation will be sent to{" "}
                      <span className="text-[#F4F0E8]">{email}</span>.
                    </p>

                    <div className="mt-6 border border-[#F4F0E8]/20 bg-[#22201D] p-5 sm:p-6 space-y-5">
                      <div className="flex items-baseline justify-between border-b border-[#F4F0E8]/12 pb-4">
                        <span className="text-[10px] uppercase tracking-[0.28em] text-[#8E867B]">
                          Reference
                        </span>
                        <span className="font-mono text-base tracking-[0.22em] text-[#C6AC7C]">
                          {confirmationCode}
                        </span>
                      </div>

                      <dl className="grid grid-cols-2 gap-y-5 gap-x-6 text-sm">
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.24em] text-[#8E867B]">Date</dt>
                          <dd className="mt-1 text-[#F4F0E8]">{humanDate(date)}</dd>
                        </div>
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.24em] text-[#8E867B]">Seating</dt>
                          <dd className="mt-1 text-[#F4F0E8] tabular-nums">{activeTime}</dd>
                        </div>
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.24em] text-[#8E867B]">Party</dt>
                          <dd className="mt-1 text-[#F4F0E8]">
                            {party} {party === 1 ? "guest" : "guests"}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.24em] text-[#8E867B]">Room</dt>
                          <dd className="mt-1 text-[#C6AC7C]">{activeSeating}</dd>
                        </div>
                      </dl>

                      {notes && (
                        <div className="border-t border-[#F4F0E8]/12 pt-4 text-xs text-[#F4F0E8]/80">
                          <span className="uppercase tracking-[0.22em] text-[#8E867B] block mb-1">
                            Notes
                          </span>
                          {notes}
                        </div>
                      )}

                      <div className="border-t border-[#F4F0E8]/12 pt-4 text-[10px] uppercase tracking-[0.24em] text-[#8E867B]">
                        142 Mercer Street · SoHo, New York, NY 10012
                      </div>
                    </div>

                    <button
                      type="button"
                      data-autofocus="calendar"
                      onClick={downloadIcs}
                      className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#F4F0E8] hover:text-[#C6AC7C] border-b border-[#F4F0E8]/30 hover:border-[#C6AC7C] pb-1 transition-colors cursor-pointer"
                    >
                      Add to calendar (.ics)
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="w-full py-4 bg-[#F4F0E8] text-[#161513] text-[11px] uppercase tracking-[0.26em] font-medium hover:bg-[#B59A6B] transition-colors cursor-pointer"
                  >
                    Return to Aurelia
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-8"
                >
                  <div className="space-y-6">
                    <fieldset>
                      <legend className="text-[10px] uppercase tracking-[0.28em] text-[#B59A6B] mb-3">
                        01 / Party size
                      </legend>
                      <div className="flex items-center justify-between border border-[#F4F0E8]/20 bg-[#22201D]">
                        <button
                          type="button"
                          aria-label="Fewer guests"
                          disabled={party <= MIN_PARTY}
                          onClick={() => setParty((p) => Math.max(MIN_PARTY, p - 1))}
                          className="p-3.5 text-[#F4F0E8] hover:text-[#B59A6B] disabled:opacity-30 disabled:hover:text-[#F4F0E8] cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span aria-live="polite" className="font-serif text-2xl font-light tabular-nums">
                          {party} {party === 1 ? "guest" : "guests"}
                        </span>
                        <button
                          type="button"
                          aria-label="More guests"
                          disabled={party >= MAX_PARTY}
                          onClick={() => setParty((p) => Math.min(MAX_PARTY, p + 1))}
                          className="p-3.5 text-[#F4F0E8] hover:text-[#B59A6B] disabled:opacity-30 disabled:hover:text-[#F4F0E8] cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </fieldset>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor={`${uid}-date`}
                          className="block text-[10px] uppercase tracking-[0.28em] text-[#B59A6B] mb-2"
                        >
                          02 / Date
                        </label>
                        <input
                          id={`${uid}-date`}
                          data-field="date"
                          type="date"
                          value={date}
                          min={toDateInput(addDays(1))}
                          max={toDateInput(addDays(BOOKING_WINDOW_DAYS))}
                          onChange={(e) => setDate(e.target.value)}
                          aria-invalid={Boolean(errors.date)}
                          aria-describedby={errors.date ? errorId("date") : undefined}
                          className={`${inputClass} [color-scheme:dark]`}
                        />
                        {errors.date && (
                          <p id={errorId("date")} className="mt-1.5 text-xs text-[#D48A6A]">
                            {errors.date}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor={`${uid}-room`}
                          className="block text-[10px] uppercase tracking-[0.28em] text-[#B59A6B] mb-2"
                        >
                          03 / Room
                        </label>
                        <select
                          id={`${uid}-room`}
                          value={activeSeating}
                          onChange={(e) => setSeating(e.target.value as SeatingArea)}
                          className={inputClass}
                        >
                          {SEATING_AREAS.map((area) => (
                            <option
                              key={area}
                              value={area}
                              disabled={!roomAllowed(area)}
                              className="bg-[#161513]"
                            >
                              {area}
                              {area === "Chef's Hearth Counter" && !counterOk ? " (up to 4)" : ""}
                              {area === "Private Wine Cellar" && !cellarOk ? " (6 or more)" : ""}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <fieldset>
                      <legend className="text-[10px] uppercase tracking-[0.28em] text-[#B59A6B] mb-3">
                        04 / Evening seating
                      </legend>
                      <div className="grid grid-cols-3 gap-2">
                        {slots.map(({ slot, open }) => (
                          <button
                            type="button"
                            key={slot}
                            disabled={!open}
                            aria-pressed={activeTime === slot}
                            onClick={() => setTime(slot)}
                            className={`py-2.5 text-xs tabular-nums border transition-colors ${
                              !open
                                ? "border-[#F4F0E8]/10 text-[#F4F0E8]/30 line-through cursor-not-allowed"
                                : activeTime === slot
                                  ? "bg-[#B59A6B] border-[#B59A6B] text-[#161513] font-medium cursor-pointer"
                                  : "border-[#F4F0E8]/20 text-[#F4F0E8]/85 hover:border-[#B59A6B] cursor-pointer"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                      {!activeTime && (
                        <p className="mt-2 text-xs text-[#D48A6A]">
                          This evening is fully booked. Please choose another date.
                        </p>
                      )}
                    </fieldset>

                    <div className="space-y-4 pt-5 border-t border-[#F4F0E8]/12">
                      <div className="text-[10px] uppercase tracking-[0.28em] text-[#B59A6B]">
                        05 / Guest details
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor={`${uid}-name`} className="sr-only">
                            Full name
                          </label>
                          <input
                            id={`${uid}-name`}
                            data-field="name"
                            type="text"
                            autoComplete="name"
                            placeholder="Full name *"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            aria-required="true"
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? errorId("name") : undefined}
                            className={inputClass}
                          />
                          {errors.name && (
                            <p id={errorId("name")} className="mt-1.5 text-xs text-[#D48A6A]">
                              {errors.name}
                            </p>
                          )}
                        </div>
                        <div>
                          <label htmlFor={`${uid}-email`} className="sr-only">
                            Email address
                          </label>
                          <input
                            id={`${uid}-email`}
                            data-field="email"
                            type="email"
                            autoComplete="email"
                            placeholder="Email address *"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            aria-required="true"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? errorId("email") : undefined}
                            className={inputClass}
                          />
                          {errors.email && (
                            <p id={errorId("email")} className="mt-1.5 text-xs text-[#D48A6A]">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>
                      <div>
                        <label htmlFor={`${uid}-phone`} className="sr-only">
                          Phone number (optional)
                        </label>
                        <input
                          id={`${uid}-phone`}
                          data-field="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="Phone number (optional)"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? errorId("phone") : undefined}
                          className={inputClass}
                        />
                        {errors.phone && (
                          <p id={errorId("phone")} className="mt-1.5 text-xs text-[#D48A6A]">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor={`${uid}-notes`} className="sr-only">
                          Occasion, dietary notes or wine preference
                        </label>
                        <input
                          id={`${uid}-notes`}
                          type="text"
                          placeholder="Occasion, dietary notes or wine preference"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#F4F0E8]/12">
                    <button
                      disabled={submitting || !activeTime}
                      type="submit"
                      className="group relative overflow-hidden w-full py-4 bg-[#F4F0E8] text-[#161513] text-[11px] uppercase tracking-[0.26em] font-medium flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <span className="absolute inset-0 bg-[#B59A6B] translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                      <span className="relative z-10">
                        {submitting ? "Confirming table…" : "Confirm reservation"}
                      </span>
                      {!submitting && <ArrowUpRight className="relative z-10 w-4 h-4" />}
                    </button>
                    <p className="mt-3 text-center text-[10px] uppercase tracking-[0.22em] text-[#8E867B]">
                      Closed Mondays · Reservations open 30 days ahead
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.dialog>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
