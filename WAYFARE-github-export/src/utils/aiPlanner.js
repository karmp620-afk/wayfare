import { DESTINATIONS, formatMoney } from '../data/destinations';

/**
 * Smart local AI Travel Companion engine.
 * Parses natural-language travel requests (season, budget, vibe, days, destination names)
 * and crafts grounded, structured recommendations and itineraries from real app data.
 */
export function generateAIReply(query, currency = 'INR', activeDestId = null) {
  const q = query.toLowerCase();

  // Check if user asks about a specific destination
  const mentionedDest =
    DESTINATIONS.find((d) => q.includes(d.name.toLowerCase()) || q.includes(d.id) || q.includes(d.country.toLowerCase())) ||
    (activeDestId ? DESTINATIONS.find((d) => d.id === activeDestId) : null);

  // Detect season
  let season = null;
  if (q.includes('winter') || q.includes('dec') || q.includes('jan') || q.includes('feb') || q.includes('snow') || q.includes('aurora')) {
    season = 'winter';
  } else if (q.includes('spring') || q.includes('mar') || q.includes('apr') || q.includes('sakura') || q.includes('bloom')) {
    season = 'spring';
  } else if (q.includes('summer') || q.includes('jun') || q.includes('jul') || q.includes('aug')) {
    season = 'summer';
  } else if (q.includes('autumn') || q.includes('fall') || q.includes('sep') || q.includes('oct') || q.includes('nov') || q.includes('maple')) {
    season = 'autumn';
  }

  // Detect budget preference
  const wantsBudget = q.includes('budget') || q.includes('cheap') || q.includes('affordable') || q.includes('under') || q.includes('low cost') || q.includes('₹20') || q.includes('₹30') || q.includes('₹40') || q.includes('₹50') || q.includes('domestic') || q.includes('india');
  const wantsLuxury = q.includes('luxury') || q.includes('splurge') || q.includes('honeymoon') || q.includes('palace') || q.includes('spa');

  // Detect vibes
  const vibeKeywords = {
    Beaches: ['beach', 'sea', 'coast', 'ocean', 'sand', 'island'],
    Mountains: ['mountain', 'alps', 'hike', 'snow', 'peak', 'valley'],
    Culture: ['culture', 'temple', 'palace', 'heritage', 'history', 'museum', 'shrine'],
    Food: ['food', 'cafe', 'eat', 'pasta', 'ramen', 'seafood', 'dining'],
    Romance: ['romantic', 'couple', 'honeymoon', 'sunset', 'quiet'],
    Wellness: ['relax', 'calm', 'wellness', 'spa', 'yoga', 'peaceful', 'slow'],
    Nature: ['nature', 'waterfall', 'lake', 'aurora', 'forest', 'northern lights'],
  };

  const matchedVibes = Object.entries(vibeKeywords)
    .filter(([, words]) => words.some((w) => q.includes(w)))
    .map(([vibe]) => vibe);

  // If asking about itinerary / plan for a specific place
  if (mentionedDest && (q.includes('itinerary') || q.includes('plan') || q.includes('day') || q.includes('weather') || q.includes('spot') || q.includes('hotel') || q.includes('pack') || activeDestId)) {
    const spots = mentionedDest.nearbySpots;
    const budgetHotel = mentionedDest.hotels[0];
    const midHotel = mentionedDest.hotels[1];
    const topFlight = mentionedDest.flights[0];

    if (q.includes('weather') || q.includes('pack') || q.includes('season')) {
      return {
        text: `Here is the latest seasonal brief for **${mentionedDest.name}, ${mentionedDest.country}**:\n\n• **Weather right now:** ${mentionedDest.weather.tempC}°C — ${mentionedDest.weather.condition} (feels like ${mentionedDest.weather.feelsLike}°C, humidity ${mentionedDest.weather.humidity}, rain chance ${mentionedDest.weather.rainChance}).\n• **Best seasons:** ${mentionedDest.bestSeasons.map((s) => s[0].toUpperCase() + s.slice(1)).join(' & ')}.\n• **What to pack:**\n${mentionedDest.packingTips.map((t) => `  - ${t}`).join('\n')}`,
        destinations: [mentionedDest],
        suggestions: [`3-day itinerary for ${mentionedDest.name}`, `Best hotels in ${mentionedDest.name}`, `Flights to ${mentionedDest.airportCode}`],
      };
    }

    if (q.includes('hotel') || q.includes('stay') || q.includes('budget')) {
      return {
        text: `Top hotel picks in **${mentionedDest.name}** across budgets (per night):\n\n• **Budget:** ${budgetHotel.name} (${formatMoney(budgetHotel.priceINR, currency)}/night, ${budgetHotel.rating}★) — ${budgetHotel.highlight}\n• **Mid-range:** ${midHotel.name} (${formatMoney(midHotel.priceINR, currency)}/night, ${midHotel.rating}★) — ${midHotel.highlight}\n• **Luxury:** ${mentionedDest.hotels[2].name} (${formatMoney(mentionedDest.hotels[2].priceINR, currency)}/night, ${mentionedDest.hotels[2].rating}★) — ${mentionedDest.hotels[2].highlight}\n\nOpen the destination card below to adjust the live budget slider and read Google Maps-style traveler reviews.`,
        destinations: [mentionedDest],
        suggestions: [`Nearby spots in ${mentionedDest.name}`, `Packing tips for ${mentionedDest.name}`, `Compare another season`],
      };
    }

    return {
      text: `Here is a relaxed, practical plan for **${mentionedDest.name}** (${mentionedDest.idealDays}, avg ${formatMoney(mentionedDest.dailyBudgetINR, currency)}/day):\n\n• **Day 1 — Arrive & Ease In:** Land at ${mentionedDest.airportCode} (${topFlight.airline} from ~${formatMoney(topFlight.priceINR, currency)}). Check into **${midHotel.name}** or budget-friendly **${budgetHotel.name}**. Sunset stroll around ${spots[0]?.name}.\n• **Day 2 — Signature Spots:** Morning at **${spots[1]?.name}** (${spots[1]?.duration}), local lunch, then afternoon exploring **${spots[2]?.name}** (${spots[2]?.distance}).\n• **Day 3 — Slow Discovery:** Explore **${spots[3]?.name}** and unwind at local cafés.\n\n**Weather:** ${mentionedDest.weather.tempC}°C (${mentionedDest.weather.condition}). Click the card below to explore nearby spots, hotels, Google reviews & official airline redirects.`,
      destinations: [mentionedDest],
      suggestions: [`Hotels by budget in ${mentionedDest.name}`, `What to pack for ${mentionedDest.name}`, `Suggest a quieter alternative`],
    };
  }

  // Score destinations for general recommendation query
  const scored = DESTINATIONS.map((dest) => {
    let score = 0;
    if (season && dest.bestSeasons.includes(season)) score += 4;
    matchedVibes.forEach((v) => {
      if (dest.vibes.includes(v)) score += 2.5;
    });
    if (wantsBudget && dest.dailyBudgetINR <= 6000) score += 3.5;
    if (wantsLuxury && dest.dailyBudgetINR >= 12000) score += 2;
    if (q.includes('india') && dest.country === 'India') score += 4;
    if (q.includes('europe') && (dest.country === 'Switzerland' || dest.country === 'Italy' || dest.country === 'Iceland')) score += 4;
    if (q.includes('asia') && (dest.country === 'Japan' || dest.country === 'India')) score += 3;
    if (mentionedDest && dest.id === mentionedDest.id) score += 5;
    score += dest.rating * 0.3;
    return { dest, score };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.dest);

  const reasons = [];
  if (season) reasons.push(`ideal for **${season}**`);
  if (matchedVibes.length) reasons.push(`matches **${matchedVibes.slice(0, 2).join(' & ')}**`);
  if (wantsBudget) reasons.push('keeps daily costs **budget-friendly**');
  if (wantsLuxury) reasons.push('includes **refined luxury stays**');

  const lead = reasons.length
    ? `Based on what you asked (${reasons.join(', ')}), here are my top 3 personal picks:`
    : `Here are 3 thoughtfully curated destinations to explore right now — each comes with live-style weather, nearby spots, budget-filtered hotels, Google Maps reviews, and direct official airline booking links:`;

  return {
    text: `${lead}\n\n${scored
      .map(
        (d, i) =>
          `${i + 1}. **${d.name}, ${d.country}** — ${d.weather.tempC}°C (${d.weather.condition}) · Best in ${d.bestSeasons.join('/')} · ~${formatMoney(d.dailyBudgetINR, currency)}/day`
      )
      .join('\n')}\n\nTap any destination below to dive right into spots, hotels & tickets — or ask me for a day-by-day itinerary!`,
    destinations: scored,
    suggestions: [
      `Plan a 3-day trip to ${scored[0].name}`,
      `Best budget hotels in ${scored[0].name}`,
      `Compare weather & packing tips`,
    ],
  };
}

export const QUICK_PROMPTS = [
  { label: 'Best winter trips under budget', query: 'Recommend budget-friendly winter trips with calm weather' },
  { label: 'Romantic spring & autumn escape', query: 'Suggest a romantic autumn or spring destination with great food' },
  { label: '3-day Kyoto itinerary', query: 'Give me a 3-day itinerary for Kyoto with weather and hotel options' },
  { label: 'Calm beach & café getaway', query: 'Where can I go for calm beaches, wellness, and good cafes?' },
  { label: 'Mountains & scenic train rides', query: 'Recommend summer mountain destinations with scenic nature' },
];
