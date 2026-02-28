import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingSidebar from "@/components/BookingSidebar";
import VenueMapWrapper from "@/components/VenueMapWrapper";
import { getVenueById, getVenueReviews, venues } from "@/lib/data";

export function generateStaticParams() {
  return venues.map((v) => ({ id: v.id }));
}

export default async function VenueDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const venue = getVenueById(id);
  if (!venue) notFound();

  const venueReviews = getVenueReviews(id);

  // Helpers for rendering boolean features
  const check = (val: boolean) => (val ? "check_circle" : null);
  const cap = venue.capacity;
  const fd = venue.foodAndDrink;
  const tech = venue.technology;
  const feat = venue.features;
  const equip = venue.equipment;
  const pr = venue.pricing;

  const capacityItems = [
    { icon: "group", label: "Standing", value: cap.standing },
    { icon: "chair", label: "Sitting", value: cap.sitting },
    { icon: "school", label: "Classroom", value: cap.classroom },
    { icon: "theaters", label: "Theater", value: cap.theater },
    { icon: "restaurant", label: "Banquet", value: cap.banquet },
    { icon: "meeting_room", label: "Conference", value: cap.conference },
    { icon: "crop_square", label: "U-Shape", value: cap.uShape },
    {
      icon: "square_foot",
      label: "Floor area",
      value: cap.floorArea,
      suffix: "m²",
    },
  ].filter((c) => c.value !== null);

  const foodDrinkItems = [
    {
      icon: "lunch_dining",
      label: "Own food allowed",
      active: fd.ownFoodAllowed,
    },
    {
      icon: "local_bar",
      label: "Own drinks allowed",
      active: fd.ownDrinksAllowed,
    },
    {
      icon: "room_service",
      label: "Catering available",
      active: fd.cateringAvailable,
    },
    {
      icon: "countertops",
      label: "In-house kitchen",
      active: fd.inHouseKitchen,
    },
  ];

  const techItems = [
    { icon: "wifi", label: "Wi-Fi", active: tech.wifi },
    { icon: "videocam", label: "Projector", active: tech.projector },
    { icon: "tv", label: "Screen", active: tech.screen },
    { icon: "speaker", label: "Speakers", active: tech.speakers },
    { icon: "mic", label: "Microphone", active: tech.microphone },
    { icon: "graphic_eq", label: "Sound system", active: tech.soundSystem },
    {
      icon: "lightbulb",
      label: "Lighting system",
      active: tech.lightingSystem,
    },
    { icon: "live_tv", label: "Livestreaming", active: tech.livestreaming },
    {
      icon: "video_call",
      label: "Video conferencing",
      active: tech.videoConferencing,
    },
  ].filter((t) => t.active);

  const venueFeatureItems = [
    {
      icon: "nightlife",
      label: `Late events (until ${feat.latestEndTime})`,
      active: feat.lateEventsAllowed,
    },
    {
      icon: "music_note",
      label: `Own music (until ${feat.musicEndTime})`,
      active: feat.ownMusicAllowed && feat.musicEndTime !== null,
    },
    { icon: "lock", label: "Exclusive access", active: feat.exclusiveAccess },
    { icon: "park", label: "Outdoor area", active: feat.outdoorArea },
    {
      icon: "accessible",
      label: "Wheelchair accessible",
      active: feat.wheelchairAccessible,
    },
    {
      icon: "piano",
      label: "Band / live music possible",
      active: feat.bandPossibilities,
    },
    {
      icon: "local_parking",
      label: feat.parkingSpaces
        ? `Parking (${feat.parkingSpaces} spaces)`
        : "Parking",
      active: feat.parking,
    },
    {
      icon: "directions_car",
      label: "Valet parking",
      active: feat.valetParking,
    },
    { icon: "checkroom", label: "Coat check", active: feat.coatCheck },
    { icon: "smoking_rooms", label: "Smoking area", active: feat.smokingArea },
    { icon: "pets", label: "Pet friendly", active: feat.petFriendly },
    { icon: "child_care", label: "Child friendly", active: feat.childFriendly },
  ].filter((f) => f.active);

  const equipmentItems = [
    {
      icon: "table_restaurant",
      label: "Furniture (tables & chairs)",
      active: equip.furniture,
    },
    {
      icon: "flatware",
      label: "Tableware (plates, cutlery, glasses)",
      active: equip.tableware,
    },
    {
      icon: "countertops",
      label: "Kitchen for guest use",
      active: equip.kitchenForGuests,
    },
    {
      icon: "format_color_fill",
      label: "Decorations",
      active: equip.decorations,
    },
    { icon: "dry_cleaning", label: "Tablecloths", active: equip.tablecloths },
    { icon: "receipt_long", label: "Napkins", active: equip.napkins },
    { icon: "local_fire_department", label: "Candles", active: equip.candles },
    { icon: "sports_esports", label: "Dance floor", active: equip.danceFloor },
    { icon: "stairs", label: "Stage", active: equip.stage },
    { icon: "podium", label: "Podium / lectern", active: equip.podium },
    { icon: "flip_to_front", label: "Flipchart", active: equip.flipchart },
    { icon: "edit_note", label: "Whiteboard", active: equip.whiteboard },
  ].filter((e) => e.active);

  void check; // suppress unused var warning

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* ── Breadcrumb ── */}
        <nav
          className="max-w-7xl mx-auto px-6 py-4 text-sm text-slate-500 dark:text-slate-400"
          aria-label="Breadcrumb">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/venues"
                className="hover:text-primary transition-colors">
                Venues
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-slate-900 dark:text-white font-medium">
              {venue.name}
            </li>
          </ol>
        </nav>

        {/* ── Map + Photo Gallery ── */}
        <section className="max-w-7xl mx-auto px-6 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-auto lg:h-[420px]">
            {/* Left: Map */}
            <div className="relative rounded-2xl overflow-hidden min-h-[280px] lg:min-h-0 border border-slate-200 dark:border-white/10">
              <div className="absolute inset-0 z-10">
                <VenueMapWrapper
                  lat={venue.lat}
                  lng={venue.lng}
                  name={venue.name}
                  address={venue.address}
                />
              </div>
              {/* Address overlay */}
              <div className="absolute bottom-4 left-4 right-4 z-20 pointer-events-none">
                <div className="inline-flex items-center gap-1.5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm px-4 py-2.5 rounded-xl shadow-lg pointer-events-auto">
                  <span className="material-symbols-outlined text-primary text-base" aria-hidden="true">location_on</span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{venue.address}</span>
                </div>
              </div>
            </div>

            {/* Right: Photos */}
            <div className="grid grid-cols-2 gap-3 rounded-2xl overflow-hidden min-h-[280px] lg:min-h-0">
              <div className="col-span-2 relative">
                <Image
                  src={venue.images[0]}
                  alt={venue.alt}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {venue.images.slice(1, 3).map((img, i) => (
                <div key={i} className="relative hidden md:block">
                  <Image
                    src={img}
                    alt={`${venue.name} photo ${i + 2}`}
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Content + Sidebar ── */}
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* ── Left content ── */}
            <div className="lg:col-span-2 space-y-10">
              {/* Title & meta */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {venue.type.map((t) => (
                    <span
                      key={t}
                      className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full capitalize">
                      {t}
                    </span>
                  ))}
                  {venue.venueType.map((vt) => (
                    <span
                      key={vt}
                      className="bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 text-xs font-bold px-3 py-1 rounded-full">
                      {vt}
                    </span>
                  ))}
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold mb-3">
                  {venue.name}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <span
                      className="material-symbols-outlined text-base"
                      aria-hidden="true">
                      location_on
                    </span>
                    {venue.address}
                  </span>
                  <span className="flex items-center gap-1">
                    <span
                      className="material-symbols-outlined text-base text-primary"
                      aria-hidden="true">
                      star
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {venue.rating}
                    </span>
                    <span>({venue.reviewCount} reviews)</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span
                      className="material-symbols-outlined text-base"
                      aria-hidden="true">
                      groups
                    </span>
                    {cap.sitting ?? cap.standing} sitting &bull;{" "}
                    {cap.standing ?? cap.sitting} standing
                  </span>
                  {fd.ownFoodAllowed && (
                    <span className="flex items-center gap-1 text-primary font-medium">
                      <span
                        className="material-symbols-outlined text-base"
                        aria-hidden="true">
                        lunch_dining
                      </span>
                      Own food allowed
                    </span>
                  )}
                  {fd.ownDrinksAllowed && (
                    <span className="flex items-center gap-1 text-primary font-medium">
                      <span
                        className="material-symbols-outlined text-base"
                        aria-hidden="true">
                        local_bar
                      </span>
                      Own drinks allowed
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <div>
                <h2 className="text-xl font-bold mb-4">About this space</h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {venue.description}
                </p>
                {venue.additionalDescription && (
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {venue.additionalDescription}
                  </p>
                )}
              </div>

              {/* ── Capacity ── */}
              <div>
                <h2 className="text-xl font-bold mb-4">Capacity</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {capacityItems.map((c) => (
                    <div
                      key={c.label}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/10 text-center">
                      <span
                        className="material-symbols-outlined text-2xl text-primary"
                        aria-hidden="true">
                        {c.icon}
                      </span>
                      <span className="text-2xl font-extrabold">
                        {c.value}
                        {c.suffix ?? ""}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        {c.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Food & Drink ── */}
              <div>
                <h2 className="text-xl font-bold mb-4">Food & Drink</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                  {foodDrinkItems.map((item) => (
                    <div
                      key={item.label}
                      className={`flex items-center gap-3 p-3 rounded-xl border ${item.active ? "bg-primary/5 dark:bg-primary/10 border-primary/20" : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-white/10 opacity-50"}`}>
                      <span
                        className={`material-symbols-outlined ${item.active ? "text-primary" : "text-slate-400"}`}
                        aria-hidden="true">
                        {item.icon}
                      </span>
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                  ))}
                </div>
                {fd.cateringPartners.length > 0 && (
                  <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/10 p-4 mb-3">
                    <h3 className="text-sm font-bold mb-2">
                      Catering partners
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {fd.cateringPartners.map((p) => (
                        <span
                          key={p}
                          className="bg-slate-100 dark:bg-white/10 text-xs font-medium px-3 py-1.5 rounded-lg">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {fd.menuOptions.length > 0 && (
                  <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/10 p-4">
                    <h3 className="text-sm font-bold mb-2">Menu options</h3>
                    <div className="flex flex-wrap gap-2">
                      {fd.menuOptions.map((m) => (
                        <span
                          key={m}
                          className="bg-primary/10 text-primary text-xs font-bold px-3 py-1.5 rounded-lg">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* ── Technology ── */}
              {techItems.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold mb-4">Technology</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {techItems.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/10">
                        <span
                          className="material-symbols-outlined text-primary"
                          aria-hidden="true">
                          {item.icon}
                        </span>
                        <span className="text-sm font-medium">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Venue Features ── */}
              {venueFeatureItems.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold mb-4">Venue Features</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {venueFeatureItems.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/10">
                        <span
                          className="material-symbols-outlined text-primary"
                          aria-hidden="true">
                          {item.icon}
                        </span>
                        <span className="text-sm font-medium">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Equipment ── */}
              {equipmentItems.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold mb-4">Equipment</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {equipmentItems.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/10">
                        <span
                          className="material-symbols-outlined text-primary"
                          aria-hidden="true">
                          {item.icon}
                        </span>
                        <span className="text-sm font-medium">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Pricing ── */}
              <div>
                <h2 className="text-xl font-bold mb-4">Pricing</h2>
                <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
                  <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-white/10">
                    {pr.weekdayRate && (
                      <div className="p-5 text-center">
                        <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold mb-1">
                          Weekday
                        </p>
                        <p className="text-2xl font-extrabold">
                          {pr.currency === "USD" ? "$" : pr.currency}{" "}
                          {pr.weekdayRate?.toLocaleString()}
                        </p>
                        <p className="text-xs text-slate-400">per day</p>
                      </div>
                    )}
                    {pr.fridaySaturdayRate && (
                      <div className="p-5 text-center">
                        <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold mb-1">
                          Fri – Sat
                        </p>
                        <p className="text-2xl font-extrabold">
                          {pr.currency === "USD" ? "$" : pr.currency}{" "}
                          {pr.fridaySaturdayRate?.toLocaleString()}
                        </p>
                        <p className="text-xs text-slate-400">per day</p>
                      </div>
                    )}
                    {pr.saturdaySundayRate && (
                      <div className="p-5 text-center">
                        <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold mb-1">
                          Sat – Sun
                        </p>
                        <p className="text-2xl font-extrabold">
                          {pr.currency === "USD" ? "$" : pr.currency}{" "}
                          {pr.saturdaySundayRate?.toLocaleString()}
                        </p>
                        <p className="text-xs text-slate-400">per day</p>
                      </div>
                    )}
                  </div>
                  {(pr.cleaningFee || pr.deposit || pr.additionalInfo) && (
                    <div className="border-t border-slate-200 dark:border-white/10 p-5 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                      {pr.cleaningFee ? (
                        <p>
                          <span className="font-bold text-slate-900 dark:text-white">
                            Cleaning fee:
                          </span>{" "}
                          {pr.currency === "USD" ? "$" : pr.currency}{" "}
                          {pr.cleaningFee.toLocaleString()}
                        </p>
                      ) : null}
                      {pr.deposit ? (
                        <p>
                          <span className="font-bold text-slate-900 dark:text-white">
                            Deposit:
                          </span>{" "}
                          {pr.currency === "USD" ? "$" : pr.currency}{" "}
                          {pr.deposit.toLocaleString()}
                        </p>
                      ) : null}
                      {pr.additionalInfo && <p>{pr.additionalInfo}</p>}
                    </div>
                  )}
                  {pr.cancellationPolicy && (
                    <div className="border-t border-slate-200 dark:border-white/10 p-5">
                      <h3 className="text-sm font-bold mb-1">
                        Cancellation policy
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {pr.cancellationPolicy}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* ── Host ── */}
              <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6">
                <h2 className="text-xl font-bold mb-4">Meet your host</h2>
                <div className="flex items-center gap-4">
                  <div className="relative size-16 rounded-full overflow-hidden shrink-0">
                    <Image
                      src={venue.hostImage}
                      alt={venue.hostName}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{venue.hostName}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Host since {venue.hostSince} &bull; Responds{" "}
                      {venue.responseTime}
                    </p>
                  </div>
                </div>
              </div>

              {/* ── Reviews ── */}
              <div>
                <h2 className="text-xl font-bold mb-6">
                  Reviews{" "}
                  <span className="text-sm font-normal text-slate-500 dark:text-slate-400 ml-2">
                    ({venue.reviewCount})
                  </span>
                </h2>
                {venueReviews.length > 0 ? (
                  <div className="space-y-6">
                    {venueReviews.map((review) => (
                      <div
                        key={review.id}
                        className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/10 p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="relative size-10 rounded-full overflow-hidden shrink-0">
                            <Image
                              src={review.avatar}
                              alt={review.author}
                              fill
                              className="object-cover"
                              sizes="40px"
                            />
                          </div>
                          <div>
                            <h4 className="font-bold text-sm">
                              {review.author}
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {review.date}
                            </p>
                          </div>
                          <div className="ml-auto flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <span
                                key={i}
                                className={`material-symbols-outlined text-sm ${i < review.rating ? "text-amber-400" : "text-slate-300 dark:text-slate-600"}`}
                                aria-hidden="true">
                                star
                              </span>
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {review.body}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 dark:text-slate-400 text-sm">
                    No reviews yet. Be the first to review this venue!
                  </p>
                )}
              </div>
            </div>

            {/* ── Booking Sidebar ── */}
            <div className="lg:col-span-1">
              <BookingSidebar
                venueId={venue.id}
                venueName={venue.name}
                venueImage={venue.images[0]}
                pricePerHour={venue.pricePerHour}
                maxGuests={venue.guests}
                sitting={cap.sitting}
                standing={cap.standing}
                responseTime={venue.responseTime}
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
