// Comprehensive ISO 4217 world currency catalog with approximate rates relative to 1 INR.
// Note: Exchange rates are representative static values for planning preview.

export const POPULAR_CURRENCY_CODES = [
  'INR',
  'USD',
  'EUR',
  'GBP',
  'JPY',
  'AED',
  'SGD',
  'AUD',
  'CAD',
  'CHF',
];

export const CURRENCIES = [
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', rate: 1 },
  { code: 'USD', name: 'US Dollar', symbol: '$', rate: 0.0119 },
  { code: 'EUR', name: 'Euro', symbol: '€', rate: 0.011 },
  { code: 'GBP', name: 'British Pound', symbol: '£', rate: 0.0094 },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', rate: 1.82 },
  { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', rate: 0.0437 },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', rate: 0.016 },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', rate: 0.0183 },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', rate: 0.0165 },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', rate: 0.0105 },
  { code: 'AFN', name: 'Afghan Afghani', symbol: '؋', rate: 0.84 },
  { code: 'ALL', name: 'Albanian Lek', symbol: 'L', rate: 1.09 },
  { code: 'DZD', name: 'Algerian Dinar', symbol: 'د.ج', rate: 1.6 },
  { code: 'AOA', name: 'Angolan Kwanza', symbol: 'Kz', rate: 10.9 },
  { code: 'ARS', name: 'Argentine Peso', symbol: '$', rate: 11.9 },
  { code: 'AMD', name: 'Armenian Dram', symbol: '֏', rate: 4.62 },
  { code: 'AWG', name: 'Aruban Florin', symbol: 'ƒ', rate: 0.0213 },
  { code: 'AZN', name: 'Azerbaijani Manat', symbol: '₼', rate: 0.0202 },
  { code: 'BSD', name: 'Bahamian Dollar', symbol: 'B$', rate: 0.0119 },
  { code: 'BHD', name: 'Bahraini Dinar', symbol: '.د.ب', rate: 0.00449 },
  { code: 'BDT', name: 'Bangladeshi Taka', symbol: '৳', rate: 1.42 },
  { code: 'BBD', name: 'Barbadian Dollar', symbol: 'Bds$', rate: 0.0238 },
  { code: 'BYN', name: 'Belarusian Ruble', symbol: 'Br', rate: 0.039 },
  { code: 'BZD', name: 'Belize Dollar', symbol: 'BZ$', rate: 0.024 },
  { code: 'BMD', name: 'Bermudian Dollar', symbol: '$', rate: 0.0119 },
  { code: 'BTN', name: 'Bhutanese Ngultrum', symbol: 'Nu.', rate: 1 },
  { code: 'BOB', name: 'Bolivian Boliviano', symbol: 'Bs.', rate: 0.082 },
  { code: 'BAM', name: 'Bosnia-Herzegovina Mark', symbol: 'KM', rate: 0.0215 },
  { code: 'BWP', name: 'Botswana Pula', symbol: 'P', rate: 0.162 },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', rate: 0.068 },
  { code: 'BND', name: 'Brunei Dollar', symbol: 'B$', rate: 0.016 },
  { code: 'BGN', name: 'Bulgarian Lev', symbol: 'лв', rate: 0.0215 },
  { code: 'BIF', name: 'Burundian Franc', symbol: 'FBu', rate: 34.8 },
  { code: 'KHR', name: 'Cambodian Riel', symbol: '៛', rate: 48.2 },
  { code: 'CVE', name: 'Cape Verdean Escudo', symbol: '$', rate: 1.21 },
  { code: 'KYD', name: 'Cayman Islands Dollar', symbol: 'CI$', rate: 0.0099 },
  { code: 'XAF', name: 'Central African CFA Franc', symbol: 'FCFA', rate: 7.21 },
  { code: 'XPF', name: 'CFP Franc', symbol: '₣', rate: 1.31 },
  { code: 'CLP', name: 'Chilean Peso', symbol: '$', rate: 11.4 },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', rate: 0.086 },
  { code: 'COP', name: 'Colombian Peso', symbol: '$', rate: 51.5 },
  { code: 'KMF', name: 'Comorian Franc', symbol: 'CF', rate: 5.41 },
  { code: 'CDF', name: 'Congolese Franc', symbol: 'FC', rate: 33.8 },
  { code: 'CRC', name: 'Costa Rican Colón', symbol: '₡', rate: 6.12 },
  { code: 'CUP', name: 'Cuban Peso', symbol: '$', rate: 0.285 },
  { code: 'CZK', name: 'Czech Koruna', symbol: 'Kč', rate: 0.278 },
  { code: 'DKK', name: 'Danish Krone', symbol: 'kr', rate: 0.082 },
  { code: 'DJF', name: 'Djiboutian Franc', symbol: 'Fdj', rate: 2.11 },
  { code: 'DOP', name: 'Dominican Peso', symbol: 'RD$', rate: 0.715 },
  { code: 'XCD', name: 'East Caribbean Dollar', symbol: 'EC$', rate: 0.0321 },
  { code: 'EGP', name: 'Egyptian Pound', symbol: 'E£', rate: 0.585 },
  { code: 'ERN', name: 'Eritrean Nakfa', symbol: 'Nfk', rate: 0.178 },
  { code: 'ETB', name: 'Ethiopian Birr', symbol: 'Br', rate: 1.44 },
  { code: 'FJD', name: 'Fijian Dollar', symbol: 'FJ$', rate: 0.0268 },
  { code: 'GMD', name: 'Gambian Dalasi', symbol: 'D', rate: 0.84 },
  { code: 'GEL', name: 'Georgian Lari', symbol: '₾', rate: 0.0325 },
  { code: 'GHS', name: 'Ghanaian Cedi', symbol: 'GH₵', rate: 0.19 },
  { code: 'GIP', name: 'Gibraltar Pound', symbol: '£', rate: 0.0094 },
  { code: 'GTQ', name: 'Guatemalan Quetzal', symbol: 'Q', rate: 0.092 },
  { code: 'GNF', name: 'Guinean Franc', symbol: 'FG', rate: 102.5 },
  { code: 'GYD', name: 'Guyanese Dollar', symbol: 'G$', rate: 2.49 },
  { code: 'HTG', name: 'Haitian Gourde', symbol: 'G', rate: 1.56 },
  { code: 'HNL', name: 'Honduran Lempira', symbol: 'L', rate: 0.298 },
  { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$', rate: 0.0926 },
  { code: 'HUF', name: 'Hungarian Forint', symbol: 'Ft', rate: 4.46 },
  { code: 'ISK', name: 'Icelandic Króna', symbol: 'kr', rate: 1.64 },
  { code: 'IDR', name: 'Indonesian Rupiah', symbol: 'Rp', rate: 188 },
  { code: 'IRR', name: 'Iranian Rial', symbol: '﷼', rate: 500 },
  { code: 'IQD', name: 'Iraqi Dinar', symbol: 'ع.د', rate: 15.6 },
  { code: 'ILS', name: 'Israeli New Shekel', symbol: '₪', rate: 0.044 },
  { code: 'JMD', name: 'Jamaican Dollar', symbol: 'J$', rate: 1.87 },
  { code: 'JOD', name: 'Jordanian Dinar', symbol: 'JD', rate: 0.00844 },
  { code: 'KZT', name: 'Kazakhstani Tenge', symbol: '₸', rate: 5.85 },
  { code: 'KES', name: 'Kenyan Shilling', symbol: 'KSh', rate: 1.54 },
  { code: 'KWD', name: 'Kuwaiti Dinar', symbol: 'KD', rate: 0.00366 },
  { code: 'KGS', name: 'Kyrgyzstani Som', symbol: 'с', rate: 1.03 },
  { code: 'LAK', name: 'Lao Kip', symbol: '₭', rate: 261 },
  { code: 'LBP', name: 'Lebanese Pound', symbol: 'L£', rate: 1065 },
  { code: 'LSL', name: 'Lesotho Loti', symbol: 'L', rate: 0.214 },
  { code: 'LRD', name: 'Liberian Dollar', symbol: 'L$', rate: 2.28 },
  { code: 'LYD', name: 'Libyan Dinar', symbol: 'LD', rate: 0.058 },
  { code: 'MOP', name: 'Macanese Pataca', symbol: 'MOP$', rate: 0.0954 },
  { code: 'MGA', name: 'Malagasy Ariary', symbol: 'Ar', rate: 54.8 },
  { code: 'MWK', name: 'Malawian Kwacha', symbol: 'MK', rate: 20.6 },
  { code: 'MYR', name: 'Malaysian Ringgit', symbol: 'RM', rate: 0.0528 },
  { code: 'MVR', name: 'Maldivian Rufiyaa', symbol: 'Rf', rate: 0.184 },
  { code: 'MRU', name: 'Mauritanian Ouguiya', symbol: 'UM', rate: 0.47 },
  { code: 'MUR', name: 'Mauritian Rupee', symbol: '₨', rate: 0.55 },
  { code: 'MXN', name: 'Mexican Peso', symbol: 'MX$', rate: 0.238 },
  { code: 'MDL', name: 'Moldovan Leu', symbol: 'L', rate: 0.212 },
  { code: 'MNT', name: 'Mongolian Tögrög', symbol: '₮', rate: 40.5 },
  { code: 'MAD', name: 'Moroccan Dirham', symbol: 'MAD', rate: 0.118 },
  { code: 'MZN', name: 'Mozambican Metical', symbol: 'MT', rate: 0.76 },
  { code: 'MMK', name: 'Myanmar Kyat', symbol: 'K', rate: 25 },
  { code: 'NAD', name: 'Namibian Dollar', symbol: 'N$', rate: 0.214 },
  { code: 'NPR', name: 'Nepalese Rupee', symbol: 'रू', rate: 1.6 },
  { code: 'ANG', name: 'Netherlands Antillean Guilder', symbol: 'ƒ', rate: 0.0213 },
  { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$', rate: 0.0201 },
  { code: 'NIO', name: 'Nicaraguan Córdoba', symbol: 'C$', rate: 0.437 },
  { code: 'NGN', name: 'Nigerian Naira', symbol: '₦', rate: 19.6 },
  { code: 'MKD', name: 'North Macedonian Denar', symbol: 'ден', rate: 0.676 },
  { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr', rate: 0.13 },
  { code: 'OMR', name: 'Omani Rial', symbol: 'OMR', rate: 0.00458 },
  { code: 'PKR', name: 'Pakistani Rupee', symbol: '₨', rate: 3.31 },
  { code: 'PAB', name: 'Panamanian Balboa', symbol: 'B/.', rate: 0.0119 },
  { code: 'PGK', name: 'Papua New Guinean Kina', symbol: 'K', rate: 0.047 },
  { code: 'PYG', name: 'Paraguayan Guaraní', symbol: '₲', rate: 92.8 },
  { code: 'PEN', name: 'Peruvian Sol', symbol: 'S/', rate: 0.0445 },
  { code: 'PHP', name: 'Philippine Peso', symbol: '₱', rate: 0.698 },
  { code: 'PLN', name: 'Polish Złoty', symbol: 'zł', rate: 0.048 },
  { code: 'QAR', name: 'Qatari Riyal', symbol: 'QR', rate: 0.0433 },
  { code: 'RON', name: 'Romanian Leu', symbol: 'lei', rate: 0.0546 },
  { code: 'RUB', name: 'Russian Ruble', symbol: '₽', rate: 1.18 },
  { code: 'RWF', name: 'Rwandan Franc', symbol: 'FRw', rate: 16.3 },
  { code: 'WST', name: 'Samoan Tālā', symbol: 'WS$', rate: 0.0328 },
  { code: 'SAR', name: 'Saudi Riyal', symbol: 'SAR', rate: 0.0446 },
  { code: 'RSD', name: 'Serbian Dinar', symbol: 'дин', rate: 1.29 },
  { code: 'SCR', name: 'Seychellois Rupee', symbol: 'SR', rate: 0.163 },
  { code: 'SLE', name: 'Sierra Leonean Leone', symbol: 'Le', rate: 0.27 },
  { code: 'SBD', name: 'Solomon Islands Dollar', symbol: 'SI$', rate: 0.099 },
  { code: 'SOS', name: 'Somali Shilling', symbol: 'Sh', rate: 6.8 },
  { code: 'ZAR', name: 'South African Rand', symbol: 'R', rate: 0.214 },
  { code: 'KRW', name: 'South Korean Won', symbol: '₩', rate: 16.6 },
  { code: 'SSP', name: 'South Sudanese Pound', symbol: 'SSP', rate: 15.5 },
  { code: 'LKR', name: 'Sri Lankan Rupee', symbol: 'Rs', rate: 3.48 },
  { code: 'SDG', name: 'Sudanese Pound', symbol: 'SDG', rate: 7.15 },
  { code: 'SRD', name: 'Surinamese Dollar', symbol: '$', rate: 0.42 },
  { code: 'SZL', name: 'Swazi Lilangeni', symbol: 'E', rate: 0.214 },
  { code: 'SEK', name: 'Swedish Krona', symbol: 'kr', rate: 0.129 },
  { code: 'SYP', name: 'Syrian Pound', symbol: '£S', rate: 155 },
  { code: 'TWD', name: 'New Taiwan Dollar', symbol: 'NT$', rate: 0.386 },
  { code: 'TJS', name: 'Tajikistani Somoni', symbol: 'SM', rate: 0.127 },
  { code: 'TZS', name: 'Tanzanian Shilling', symbol: 'TSh', rate: 31.8 },
  { code: 'THB', name: 'Thai Baht', symbol: '฿', rate: 0.412 },
  { code: 'TOP', name: 'Tongan Paʻanga', symbol: 'T$', rate: 0.028 },
  { code: 'TTD', name: 'Trinidad & Tobago Dollar', symbol: 'TT$', rate: 0.0807 },
  { code: 'TND', name: 'Tunisian Dinar', symbol: 'DT', rate: 0.0372 },
  { code: 'TRY', name: 'Turkish Lira', symbol: '₺', rate: 0.41 },
  { code: 'TMT', name: 'Turkmenistani Manat', symbol: 'm', rate: 0.0417 },
  { code: 'UGX', name: 'Ugandan Shilling', symbol: 'USh', rate: 43.9 },
  { code: 'UAH', name: 'Ukrainian Hryvnia', symbol: '₴', rate: 0.495 },
  { code: 'UYU', name: 'Uruguayan Peso', symbol: '$U', rate: 0.505 },
  { code: 'UZS', name: 'Uzbekistani Som', symbol: 'soʻm', rate: 152 },
  { code: 'VUV', name: 'Vanuatu Vatu', symbol: 'VT', rate: 1.42 },
  { code: 'VES', name: 'Venezuelan Bolívar', symbol: 'Bs.S', rate: 0.55 },
  { code: 'VND', name: 'Vietnamese Đồng', symbol: '₫', rate: 302 },
  { code: 'XOF', name: 'West African CFA Franc', symbol: 'CFA', rate: 7.21 },
  { code: 'YER', name: 'Yemeni Rial', symbol: '﷼', rate: 2.98 },
  { code: 'ZMW', name: 'Zambian Kwacha', symbol: 'ZK', rate: 0.324 },
  { code: 'ZWG', name: 'Zimbabwe Gold', symbol: 'ZiG', rate: 0.31 },
];

export const CURRENCY_MAP = Object.fromEntries(CURRENCIES.map((c) => [c.code, c]));

// Optional live FX overlay (populated by Frankfurter API when online)
const LIVE_RATES = {};

export function applyLiveRates(ratesObj) {
  if (!ratesObj || typeof ratesObj !== 'object') return false;
  Object.entries(ratesObj).forEach(([code, rate]) => {
    if (typeof rate === 'number' && rate > 0) {
      LIVE_RATES[code] = rate;
    }
  });
  LIVE_RATES.INR = 1;
  return true;
}

export async function fetchLiveRates() {
  try {
    const res = await fetch('https://api.frankfurter.app/latest?from=INR');
    if (!res.ok) return null;
    const data = await res.json();
    if (data && data.rates) {
      applyLiveRates(data.rates);
      return data.date || 'live';
    }
  } catch {
    // Graceful fallback to static catalog rates when offline
  }
  return null;
}

export function getCurrency(code) {
  const base = CURRENCY_MAP[code] || CURRENCY_MAP.INR;
  const liveRate = LIVE_RATES[base.code];
  return liveRate ? { ...base, rate: liveRate, isLive: true } : base;
}

export function formatMoney(amountInINR, currencyCode = 'INR') {
  const cfg = getCurrency(currencyCode);
  const raw = amountInINR * cfg.rate;
  const rounded = raw < 10 && raw > 0 ? Number(raw.toFixed(2)) : Math.round(raw);
  const locale = currencyCode === 'INR' ? 'en-IN' : 'en-US';
  const formatted = rounded.toLocaleString(locale, {
    maximumFractionDigits: raw < 10 && raw > 0 ? 2 : 0,
  });
  return `${cfg.symbol}${formatted}`;
}
