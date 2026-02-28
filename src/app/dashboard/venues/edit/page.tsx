"use client";

import { useReducer, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { getVenueById, Venue } from "@/lib/data";

// ─── Toggle Chip ──────────────────────────────────────────────────────────────

function ToggleChip({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors border cursor-pointer ${
        checked
          ? "bg-primary/10 border-primary/30 text-primary"
          : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-white/10 text-slate-500"
      }`}>
      <span
        className="material-symbols-outlined text-sm mr-1 align-middle"
        aria-hidden="true">
        {checked ? "check_circle" : "circle"}
      </span>
      {label}
    </button>
  );
}

// ─── Section Wrapper ──────────────────────────────────────────────────────────

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6">
      <h3 className="flex items-center gap-2 text-lg font-extrabold mb-5">
        <span
          className="material-symbols-outlined text-primary text-xl"
          aria-hidden="true">
          {icon}
        </span>
        {title}
      </h3>
      {children}
    </div>
  );
}

// ─── Input Field ──────────────────────────────────────────────────────────────

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all";

// ─── Form State (Composition-2.1: useReducer over 40+ useState) ──────────────

interface FormState {
  name: string;
  address: string;
  city: string;
  description: string;
  additionalDescription: string;
  maxGuests: number;
  capacity: {
    standing: number;
    sitting: number;
    theater: number;
    banquet: number;
    classroom: number;
    conference: number;
    uShape: number;
    floorArea: number;
  };
  pricing: {
    perHour: number;
    perDay: number;
    weekdayRate: number;
    fridaySaturdayRate: number;
    saturdaySundayRate: number;
    cleaningFee: number;
    deposit: number;
    cancellationPolicy: string;
  };
  foodAndDrink: {
    ownFoodAllowed: boolean;
    ownDrinksAllowed: boolean;
    cateringAvailable: boolean;
    inHouseKitchen: boolean;
  };
  technology: {
    wifi: boolean;
    projector: boolean;
    screen: boolean;
    speakers: boolean;
    microphone: boolean;
    soundSystem: boolean;
    lightingSystem: boolean;
    livestreaming: boolean;
    videoConferencing: boolean;
  };
  features: {
    lateEventsAllowed: boolean;
    ownMusicAllowed: boolean;
    exclusiveAccess: boolean;
    outdoorArea: boolean;
    wheelchairAccessible: boolean;
    bandPossibilities: boolean;
    parking: boolean;
    valetParking: boolean;
    coatCheck: boolean;
    smokingArea: boolean;
    petFriendly: boolean;
    childFriendly: boolean;
  };
  equipment: {
    furniture: boolean;
    tableware: boolean;
    kitchenForGuests: boolean;
    decorations: boolean;
    danceFloor: boolean;
    stage: boolean;
    podium: boolean;
    flipchart: boolean;
    whiteboard: boolean;
  };
}

type FormAction =
  | { type: "SET_FIELD"; field: keyof FormState; value: string | number }
  | {
      type: "SET_NESTED";
      group:
        | "capacity"
        | "pricing"
        | "foodAndDrink"
        | "technology"
        | "features"
        | "equipment";
      field: string;
      value: string | number | boolean;
    };

function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case "SET_FIELD":
      return { ...state, [action.field]: action.value };
    case "SET_NESTED":
      return {
        ...state,
        [action.group]: {
          ...(state[action.group] as Record<string, unknown>),
          [action.field]: action.value,
        },
      };
    default:
      return state;
  }
}

function initFormState(venue: Venue | null): FormState {
  return {
    name: venue?.name ?? "",
    address: venue?.address ?? "",
    city: venue?.city ?? "",
    description: venue?.description ?? "",
    additionalDescription: venue?.additionalDescription ?? "",
    maxGuests: venue?.guests ?? 0,
    capacity: {
      standing: venue?.capacity.standing ?? 0,
      sitting: venue?.capacity.sitting ?? 0,
      theater: venue?.capacity.theater ?? 0,
      banquet: venue?.capacity.banquet ?? 0,
      classroom: venue?.capacity.classroom ?? 0,
      conference: venue?.capacity.conference ?? 0,
      uShape: venue?.capacity.uShape ?? 0,
      floorArea: venue?.capacity.floorArea ?? 0,
    },
    pricing: {
      perHour: venue?.pricing.perHour ?? 0,
      perDay: venue?.pricing.perDay ?? 0,
      weekdayRate: venue?.pricing.weekdayRate ?? 0,
      fridaySaturdayRate: venue?.pricing.fridaySaturdayRate ?? 0,
      saturdaySundayRate: venue?.pricing.saturdaySundayRate ?? 0,
      cleaningFee: venue?.pricing.cleaningFee ?? 0,
      deposit: venue?.pricing.deposit ?? 0,
      cancellationPolicy: venue?.pricing.cancellationPolicy ?? "",
    },
    foodAndDrink: {
      ownFoodAllowed: venue?.foodAndDrink.ownFoodAllowed ?? false,
      ownDrinksAllowed: venue?.foodAndDrink.ownDrinksAllowed ?? false,
      cateringAvailable: venue?.foodAndDrink.cateringAvailable ?? false,
      inHouseKitchen: venue?.foodAndDrink.inHouseKitchen ?? false,
    },
    technology: {
      wifi: venue?.technology.wifi ?? false,
      projector: venue?.technology.projector ?? false,
      screen: venue?.technology.screen ?? false,
      speakers: venue?.technology.speakers ?? false,
      microphone: venue?.technology.microphone ?? false,
      soundSystem: venue?.technology.soundSystem ?? false,
      lightingSystem: venue?.technology.lightingSystem ?? false,
      livestreaming: venue?.technology.livestreaming ?? false,
      videoConferencing: venue?.technology.videoConferencing ?? false,
    },
    features: {
      lateEventsAllowed: venue?.features.lateEventsAllowed ?? false,
      ownMusicAllowed: venue?.features.ownMusicAllowed ?? false,
      exclusiveAccess: venue?.features.exclusiveAccess ?? false,
      outdoorArea: venue?.features.outdoorArea ?? false,
      wheelchairAccessible: venue?.features.wheelchairAccessible ?? false,
      bandPossibilities: venue?.features.bandPossibilities ?? false,
      parking: venue?.features.parking ?? false,
      valetParking: venue?.features.valetParking ?? false,
      coatCheck: venue?.features.coatCheck ?? false,
      smokingArea: venue?.features.smokingArea ?? false,
      petFriendly: venue?.features.petFriendly ?? false,
      childFriendly: venue?.features.childFriendly ?? false,
    },
    equipment: {
      furniture: venue?.equipment.furniture ?? false,
      tableware: venue?.equipment.tableware ?? false,
      kitchenForGuests: venue?.equipment.kitchenForGuests ?? false,
      decorations: venue?.equipment.decorations ?? false,
      danceFloor: venue?.equipment.danceFloor ?? false,
      stage: venue?.equipment.stage ?? false,
      podium: venue?.equipment.podium ?? false,
      flipchart: venue?.equipment.flipchart ?? false,
      whiteboard: venue?.equipment.whiteboard ?? false,
    },
  };
}

export default function EditVenuePage() {
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const venueId = searchParams.get("id");

  const venue = venueId ? getVenueById(venueId) : null;

  const [form, dispatch] = useReducer(
    formReducer,
    venue ?? null,
    initFormState,
  );
  const [saved, setSaved] = useState(false);

  if (!user || !venue) {
    return (
      <div className="text-center py-24 text-slate-500 dark:text-slate-400">
        <span
          className="material-symbols-outlined text-5xl block mb-4"
          aria-hidden="true">
          error
        </span>
        <p className="font-bold text-lg">Venue not found</p>
        <Link
          href="/dashboard/venues"
          className="text-primary font-semibold mt-2 inline-block">
          Back to venues
        </Link>
      </div>
    );
  }

  // Helper dispatch shortcuts
  const setField = (field: keyof FormState, value: string | number) =>
    dispatch({ type: "SET_FIELD", field, value });
  const setNested = (
    group:
      | "capacity"
      | "pricing"
      | "foodAndDrink"
      | "technology"
      | "features"
      | "equipment",
    field: string,
    value: string | number | boolean,
  ) => dispatch({ type: "SET_NESTED", group, field, value });

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!venue) return;
    // Write back to the venue object for demo persistence
    Object.assign(venue, {
      name: form.name,
      address: form.address,
      city: form.city,
      location: `${form.city}, Sweden`,
      description: form.description,
      additionalDescription: form.additionalDescription,
      guests: form.maxGuests,
      pricePerHour: form.pricing.perHour,
      capacity: { ...form.capacity },
      pricing: { ...venue.pricing, ...form.pricing },
      foodAndDrink: { ...venue.foodAndDrink, ...form.foodAndDrink },
      technology: { ...form.technology },
      features: { ...venue.features, ...form.features },
      equipment: { ...venue.equipment, ...form.equipment },
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="text-slate-900 dark:text-slate-100 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <Link
          href="/dashboard/venues"
          className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
          <span
            className="material-symbols-outlined text-xl"
            aria-hidden="true">
            arrow_back
          </span>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold">Edit Venue</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {venue.name}
          </p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 px-4 py-2 rounded-xl text-sm font-bold">
            <span
              className="material-symbols-outlined text-lg"
              aria-hidden="true">
              check_circle
            </span>
            Saved successfully
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* ── Basic Info ── */}
        <Section title="Basic Information" icon="info">
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Venue Name">
              <input
                type="text"
                className={inputClass}
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
                required
              />
            </Field>
            <Field label="City">
              <input
                type="text"
                className={inputClass}
                value={form.city}
                onChange={(e) => setField("city", e.target.value)}
                required
              />
            </Field>
          </div>
          <div className="mt-4">
            <Field label="Address">
              <input
                type="text"
                className={inputClass}
                value={form.address}
                onChange={(e) => setField("address", e.target.value)}
                required
              />
            </Field>
          </div>
          <div className="mt-4">
            <Field label="Description">
              <textarea
                className={`${inputClass} min-h-[100px] resize-y`}
                value={form.description}
                onChange={(e) => setField("description", e.target.value)}
                rows={4}
              />
            </Field>
          </div>
          <div className="mt-4">
            <Field label="Additional Details">
              <textarea
                className={`${inputClass} min-h-[80px] resize-y`}
                value={form.additionalDescription}
                onChange={(e) =>
                  setField("additionalDescription", e.target.value)
                }
                rows={3}
              />
            </Field>
          </div>
        </Section>

        {/* ── Capacity ── */}
        <Section title="Capacity" icon="groups">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Field label="Max Total Guests">
              <input
                type="number"
                className={inputClass}
                value={form.maxGuests}
                onChange={(e) => setField("maxGuests", +e.target.value)}
                min={0}
              />
            </Field>
            {(
              [
                "standing",
                "sitting",
                "theater",
                "banquet",
                "classroom",
                "conference",
                "uShape",
              ] as const
            ).map((f) => (
              <Field
                key={f}
                label={
                  f === "uShape"
                    ? "U-Shape"
                    : f.charAt(0).toUpperCase() + f.slice(1)
                }>
                <input
                  type="number"
                  className={inputClass}
                  value={form.capacity[f]}
                  onChange={(e) => setNested("capacity", f, +e.target.value)}
                  min={0}
                />
              </Field>
            ))}
            <Field label="Floor Area (m²)">
              <input
                type="number"
                className={inputClass}
                value={form.capacity.floorArea}
                onChange={(e) =>
                  setNested("capacity", "floorArea", +e.target.value)
                }
                min={0}
              />
            </Field>
          </div>
        </Section>

        {/* ── Pricing ── */}
        <Section title="Pricing" icon="payments">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {(
              [
                ["perHour", "Per Hour ($)"],
                ["perDay", "Per Day ($)"],
                ["weekdayRate", "Weekday Rate ($)"],
                ["fridaySaturdayRate", "Fri-Sat Rate ($)"],
                ["saturdaySundayRate", "Sat-Sun Rate ($)"],
                ["cleaningFee", "Cleaning Fee ($)"],
                ["deposit", "Deposit ($)"],
              ] as const
            ).map(([f, label]) => (
              <Field key={f} label={label}>
                <input
                  type="number"
                  className={inputClass}
                  value={form.pricing[f]}
                  onChange={(e) => setNested("pricing", f, +e.target.value)}
                  min={0}
                />
              </Field>
            ))}
          </div>
          <div className="mt-4">
            <Field label="Cancellation Policy">
              <textarea
                className={`${inputClass} min-h-[60px] resize-y`}
                value={form.pricing.cancellationPolicy}
                onChange={(e) =>
                  setNested("pricing", "cancellationPolicy", e.target.value)
                }
                rows={2}
              />
            </Field>
          </div>
        </Section>

        {/* ── Food & Drink ── */}
        <Section title="Food & Drink" icon="restaurant">
          <div className="flex flex-wrap gap-3">
            {(
              [
                ["ownFoodAllowed", "Own Food Allowed"],
                ["ownDrinksAllowed", "Own Drinks Allowed"],
                ["cateringAvailable", "Catering Available"],
                ["inHouseKitchen", "In-house Kitchen"],
              ] as const
            ).map(([f, label]) => (
              <ToggleChip
                key={f}
                label={label}
                checked={form.foodAndDrink[f]}
                onChange={(v) => setNested("foodAndDrink", f, v)}
              />
            ))}
          </div>
        </Section>

        {/* ── Technology ── */}
        <Section title="Technology" icon="settings_input_component">
          <div className="flex flex-wrap gap-3">
            {(
              [
                ["wifi", "Wi-Fi"],
                ["projector", "Projector"],
                ["screen", "Screen"],
                ["speakers", "Speakers"],
                ["microphone", "Microphone"],
                ["soundSystem", "Sound System"],
                ["lightingSystem", "Lighting System"],
                ["livestreaming", "Livestreaming"],
                ["videoConferencing", "Video Conferencing"],
              ] as const
            ).map(([f, label]) => (
              <ToggleChip
                key={f}
                label={label}
                checked={form.technology[f]}
                onChange={(v) => setNested("technology", f, v)}
              />
            ))}
          </div>
        </Section>

        {/* ── Venue Features ── */}
        <Section title="Venue Features" icon="star">
          <div className="flex flex-wrap gap-3">
            {(
              [
                ["lateEventsAllowed", "Late Events Allowed"],
                ["ownMusicAllowed", "Own Music Allowed"],
                ["exclusiveAccess", "Exclusive Access"],
                ["outdoorArea", "Outdoor Area"],
                ["wheelchairAccessible", "Wheelchair Accessible"],
                ["bandPossibilities", "Band / Live Music"],
                ["parking", "Parking"],
                ["valetParking", "Valet Parking"],
                ["coatCheck", "Coat Check"],
                ["smokingArea", "Smoking Area"],
                ["petFriendly", "Pet Friendly"],
                ["childFriendly", "Child Friendly"],
              ] as const
            ).map(([f, label]) => (
              <ToggleChip
                key={f}
                label={label}
                checked={form.features[f]}
                onChange={(v) => setNested("features", f, v)}
              />
            ))}
          </div>
        </Section>

        {/* ── Equipment ── */}
        <Section title="Equipment" icon="chair">
          <div className="flex flex-wrap gap-3">
            {(
              [
                ["furniture", "Furniture"],
                ["tableware", "Tableware"],
                ["kitchenForGuests", "Kitchen for Guests"],
                ["decorations", "Decorations"],
                ["danceFloor", "Dance Floor"],
                ["stage", "Stage"],
                ["podium", "Podium"],
                ["flipchart", "Flipchart"],
                ["whiteboard", "Whiteboard"],
              ] as const
            ).map(([f, label]) => (
              <ToggleChip
                key={f}
                label={label}
                checked={form.equipment[f]}
                onChange={(v) => setNested("equipment", f, v)}
              />
            ))}
          </div>
        </Section>

        {/* ── Actions ── */}
        <div className="flex items-center gap-4 pt-2 pb-8">
          <button
            type="submit"
            className="bg-primary text-white font-bold px-10 py-3.5 rounded-xl hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">
            Save Changes
          </button>
          <Link
            href="/dashboard/venues"
            className="text-sm font-semibold text-slate-500 hover:text-slate-700 transition-colors">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
