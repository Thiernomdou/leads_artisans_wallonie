export interface PrimesIsolation {
  toiture: number
  murs: number
  plancher: number
  ite: number
}

export interface Commune {
  nom: string
  slug: string
  province: string
  lat: number
  lng: number
  population: number
  codePostal: string
  prixAppt: number
  prixMaison: number
  loyerMoyen: number
  primesIsolation: PrimesIsolation
}

export const communes: Commune[] = [
  // ─── HAINAUT (25) ───────────────────────────────────────────────
  {
    nom: 'Mons', slug: 'mons', province: 'hainaut',
    lat: 50.4542, lng: 3.9520, population: 96000, codePostal: '7000',
    prixAppt: 1650, prixMaison: 1850, loyerMoyen: 780,
    primesIsolation: { toiture: 4200, murs: 3100, plancher: 2200, ite: 6500 },
  },
  {
    nom: 'Charleroi', slug: 'charleroi', province: 'hainaut',
    lat: 50.4108, lng: 4.4446, population: 200000, codePostal: '6000',
    prixAppt: 1450, prixMaison: 1600, loyerMoyen: 720,
    primesIsolation: { toiture: 4000, murs: 3000, plancher: 2000, ite: 6000 },
  },
  {
    nom: 'La Louvière', slug: 'la-louviere', province: 'hainaut',
    lat: 50.4783, lng: 4.1875, population: 80000, codePostal: '7100',
    prixAppt: 1400, prixMaison: 1550, loyerMoyen: 700,
    primesIsolation: { toiture: 3900, murs: 2900, plancher: 1900, ite: 5800 },
  },
  {
    nom: 'Tournai', slug: 'tournai', province: 'hainaut',
    lat: 50.6053, lng: 3.3882, population: 69000, codePostal: '7500',
    prixAppt: 1500, prixMaison: 1700, loyerMoyen: 740,
    primesIsolation: { toiture: 4100, murs: 3000, plancher: 2100, ite: 6200 },
  },
  {
    nom: 'Mouscron', slug: 'mouscron', province: 'hainaut',
    lat: 50.7454, lng: 3.2186, population: 58000, codePostal: '7700',
    prixAppt: 1550, prixMaison: 1750, loyerMoyen: 760,
    primesIsolation: { toiture: 4000, murs: 2950, plancher: 2000, ite: 6100 },
  },
  {
    nom: 'Binche', slug: 'binche', province: 'hainaut',
    lat: 50.4093, lng: 4.1664, population: 33000, codePostal: '7130',
    prixAppt: 1350, prixMaison: 1500, loyerMoyen: 680,
    primesIsolation: { toiture: 3800, murs: 2800, plancher: 1800, ite: 5600 },
  },
  {
    nom: 'Soignies', slug: 'soignies', province: 'hainaut',
    lat: 50.5761, lng: 4.0704, population: 26000, codePostal: '7060',
    prixAppt: 1380, prixMaison: 1520, loyerMoyen: 690,
    primesIsolation: { toiture: 3800, murs: 2800, plancher: 1800, ite: 5700 },
  },
  {
    nom: 'Thuin', slug: 'thuin', province: 'hainaut',
    lat: 50.3388, lng: 4.2902, population: 15000, codePostal: '6530',
    prixAppt: 1300, prixMaison: 1450, loyerMoyen: 660,
    primesIsolation: { toiture: 3700, murs: 2700, plancher: 1700, ite: 5400 },
  },
  {
    nom: 'Châtelet', slug: 'chatelet', province: 'hainaut',
    lat: 50.4016, lng: 4.5223, population: 36000, codePostal: '6200',
    prixAppt: 1380, prixMaison: 1530, loyerMoyen: 695,
    primesIsolation: { toiture: 3850, murs: 2850, plancher: 1850, ite: 5750 },
  },
  {
    nom: 'Fleurus', slug: 'fleurus', province: 'hainaut',
    lat: 50.4785, lng: 4.5462, population: 22000, codePostal: '6220',
    prixAppt: 1360, prixMaison: 1510, loyerMoyen: 685,
    primesIsolation: { toiture: 3800, murs: 2800, plancher: 1800, ite: 5700 },
  },
  {
    nom: 'Sambreville', slug: 'sambreville', province: 'hainaut',
    lat: 50.4373, lng: 4.5982, population: 28000, codePostal: '5060',
    prixAppt: 1370, prixMaison: 1520, loyerMoyen: 688,
    primesIsolation: { toiture: 3820, murs: 2820, plancher: 1820, ite: 5720 },
  },
  {
    nom: 'Ath', slug: 'ath', province: 'hainaut',
    lat: 50.6315, lng: 3.7776, population: 28000, codePostal: '7800',
    prixAppt: 1420, prixMaison: 1600, loyerMoyen: 710,
    primesIsolation: { toiture: 3900, murs: 2900, plancher: 1900, ite: 5900 },
  },
  {
    nom: 'Braine-le-Comte', slug: 'braine-le-comte', province: 'hainaut',
    lat: 50.6085, lng: 4.1367, population: 21000, codePostal: '7090',
    prixAppt: 1450, prixMaison: 1630, loyerMoyen: 720,
    primesIsolation: { toiture: 3950, murs: 2950, plancher: 1950, ite: 6000 },
  },
  {
    nom: 'Enghien', slug: 'enghien', province: 'hainaut',
    lat: 50.7015, lng: 4.0327, population: 13000, codePostal: '7850',
    prixAppt: 1500, prixMaison: 1700, loyerMoyen: 745,
    primesIsolation: { toiture: 4000, murs: 3000, plancher: 2000, ite: 6100 },
  },
  {
    nom: 'Lessines', slug: 'lessines', province: 'hainaut',
    lat: 50.7141, lng: 3.8323, population: 19000, codePostal: '7860',
    prixAppt: 1420, prixMaison: 1600, loyerMoyen: 710,
    primesIsolation: { toiture: 3900, murs: 2880, plancher: 1880, ite: 5900 },
  },
  {
    nom: 'Courcelles', slug: 'courcelles', province: 'hainaut',
    lat: 50.4691, lng: 4.3617, population: 30000, codePostal: '6180',
    prixAppt: 1360, prixMaison: 1510, loyerMoyen: 685,
    primesIsolation: { toiture: 3800, murs: 2800, plancher: 1800, ite: 5700 },
  },
  {
    nom: 'Manage', slug: 'manage', province: 'hainaut',
    lat: 50.5036, lng: 4.2384, population: 22000, codePostal: '7170',
    prixAppt: 1380, prixMaison: 1530, loyerMoyen: 692,
    primesIsolation: { toiture: 3830, murs: 2830, plancher: 1830, ite: 5750 },
  },
  {
    nom: 'Frameries', slug: 'frameries', province: 'hainaut',
    lat: 50.4078, lng: 3.9021, population: 21000, codePostal: '7080',
    prixAppt: 1340, prixMaison: 1490, loyerMoyen: 675,
    primesIsolation: { toiture: 3750, murs: 2750, plancher: 1750, ite: 5600 },
  },
  {
    nom: 'Saint-Ghislain', slug: 'saint-ghislain', province: 'hainaut',
    lat: 50.4546, lng: 3.8199, population: 23000, codePostal: '7330',
    prixAppt: 1360, prixMaison: 1510, loyerMoyen: 680,
    primesIsolation: { toiture: 3800, murs: 2800, plancher: 1800, ite: 5700 },
  },
  {
    nom: 'Chimay', slug: 'chimay', province: 'hainaut',
    lat: 50.0499, lng: 4.3120, population: 9800, codePostal: '6460',
    prixAppt: 1280, prixMaison: 1430, loyerMoyen: 650,
    primesIsolation: { toiture: 3600, murs: 2600, plancher: 1600, ite: 5300 },
  },
  {
    nom: 'Beaumont', slug: 'beaumont', province: 'hainaut',
    lat: 50.2367, lng: 4.2381, population: 7200, codePostal: '6500',
    prixAppt: 1270, prixMaison: 1410, loyerMoyen: 645,
    primesIsolation: { toiture: 3600, murs: 2600, plancher: 1600, ite: 5200 },
  },
  {
    nom: 'Boussu', slug: 'boussu', province: 'hainaut',
    lat: 50.4349, lng: 3.7983, population: 20000, codePostal: '7300',
    prixAppt: 1330, prixMaison: 1480, loyerMoyen: 670,
    primesIsolation: { toiture: 3750, murs: 2750, plancher: 1750, ite: 5550 },
  },
  {
    nom: 'Quaregnon', slug: 'quaregnon', province: 'hainaut',
    lat: 50.4408, lng: 3.8669, population: 19000, codePostal: '7390',
    prixAppt: 1320, prixMaison: 1470, loyerMoyen: 665,
    primesIsolation: { toiture: 3720, murs: 2720, plancher: 1720, ite: 5500 },
  },
  {
    nom: 'Dour', slug: 'dour', province: 'hainaut',
    lat: 50.3962, lng: 3.7779, population: 17000, codePostal: '7370',
    prixAppt: 1310, prixMaison: 1460, loyerMoyen: 660,
    primesIsolation: { toiture: 3700, murs: 2700, plancher: 1700, ite: 5450 },
  },
  {
    nom: 'Estinnes', slug: 'estinnes', province: 'hainaut',
    lat: 50.4051, lng: 4.1256, population: 7500, codePostal: '7120',
    prixAppt: 1280, prixMaison: 1430, loyerMoyen: 648,
    primesIsolation: { toiture: 3650, murs: 2650, plancher: 1650, ite: 5300 },
  },

  // ─── LIÈGE (20) ─────────────────────────────────────────────────
  {
    nom: 'Liège', slug: 'liege', province: 'liege',
    lat: 50.6326, lng: 5.5797, population: 195000, codePostal: '4000',
    prixAppt: 1700, prixMaison: 1900, loyerMoyen: 800,
    primesIsolation: { toiture: 4500, murs: 3300, plancher: 2300, ite: 7000 },
  },
  {
    nom: 'Seraing', slug: 'seraing', province: 'liege',
    lat: 50.5944, lng: 5.5040, population: 66000, codePostal: '4100',
    prixAppt: 1450, prixMaison: 1620, loyerMoyen: 730,
    primesIsolation: { toiture: 4000, murs: 3000, plancher: 2000, ite: 6100 },
  },
  {
    nom: 'Herstal', slug: 'herstal', province: 'liege',
    lat: 50.6668, lng: 5.6319, population: 39000, codePostal: '4040',
    prixAppt: 1480, prixMaison: 1650, loyerMoyen: 740,
    primesIsolation: { toiture: 4100, murs: 3050, plancher: 2050, ite: 6200 },
  },
  {
    nom: 'Verviers', slug: 'verviers', province: 'liege',
    lat: 50.5882, lng: 5.8645, population: 55000, codePostal: '4800',
    prixAppt: 1500, prixMaison: 1700, loyerMoyen: 750,
    primesIsolation: { toiture: 4200, murs: 3100, plancher: 2100, ite: 6400 },
  },
  {
    nom: 'Ans', slug: 'ans', province: 'liege',
    lat: 50.6641, lng: 5.5230, population: 29000, codePostal: '4430',
    prixAppt: 1550, prixMaison: 1750, loyerMoyen: 760,
    primesIsolation: { toiture: 4200, murs: 3100, plancher: 2100, ite: 6300 },
  },
  {
    nom: 'Flémalle', slug: 'flemalle', province: 'liege',
    lat: 50.5967, lng: 5.4544, population: 27000, codePostal: '4400',
    prixAppt: 1480, prixMaison: 1650, loyerMoyen: 740,
    primesIsolation: { toiture: 4000, murs: 3000, plancher: 2000, ite: 6100 },
  },
  {
    nom: 'Grâce-Hollogne', slug: 'grace-hollogne', province: 'liege',
    lat: 50.6322, lng: 5.4731, population: 24000, codePostal: '4460',
    prixAppt: 1500, prixMaison: 1680, loyerMoyen: 748,
    primesIsolation: { toiture: 4100, murs: 3050, plancher: 2050, ite: 6200 },
  },
  {
    nom: 'Saint-Nicolas', slug: 'saint-nicolas', province: 'liege',
    lat: 50.6379, lng: 5.5183, population: 25000, codePostal: '4420',
    prixAppt: 1490, prixMaison: 1660, loyerMoyen: 742,
    primesIsolation: { toiture: 4050, murs: 3020, plancher: 2020, ite: 6150 },
  },
  {
    nom: 'Visé', slug: 'vise', province: 'liege',
    lat: 50.7387, lng: 5.7013, population: 17000, codePostal: '4600',
    prixAppt: 1550, prixMaison: 1760, loyerMoyen: 762,
    primesIsolation: { toiture: 4150, murs: 3080, plancher: 2080, ite: 6300 },
  },
  {
    nom: 'Eupen', slug: 'eupen', province: 'liege',
    lat: 50.6295, lng: 6.0337, population: 19000, codePostal: '4700',
    prixAppt: 1600, prixMaison: 1820, loyerMoyen: 775,
    primesIsolation: { toiture: 4300, murs: 3150, plancher: 2150, ite: 6500 },
  },
  {
    nom: 'Spa', slug: 'spa', province: 'liege',
    lat: 50.4923, lng: 5.8636, population: 10500, codePostal: '4900',
    prixAppt: 1700, prixMaison: 1950, loyerMoyen: 820,
    primesIsolation: { toiture: 4500, murs: 3300, plancher: 2300, ite: 6800 },
  },
  {
    nom: 'Huy', slug: 'huy', province: 'liege',
    lat: 50.5187, lng: 5.2398, population: 21000, codePostal: '4500',
    prixAppt: 1520, prixMaison: 1700, loyerMoyen: 755,
    primesIsolation: { toiture: 4100, murs: 3050, plancher: 2050, ite: 6200 },
  },
  {
    nom: 'Waremme', slug: 'waremme', province: 'liege',
    lat: 50.6984, lng: 5.2528, population: 15000, codePostal: '4300',
    prixAppt: 1560, prixMaison: 1760, loyerMoyen: 765,
    primesIsolation: { toiture: 4200, murs: 3100, plancher: 2100, ite: 6350 },
  },
  {
    nom: 'Lierneux', slug: 'lierneux', province: 'liege',
    lat: 50.2894, lng: 5.7985, population: 3500, codePostal: '4990',
    prixAppt: 1350, prixMaison: 1550, loyerMoyen: 700,
    primesIsolation: { toiture: 4400, murs: 3200, plancher: 2200, ite: 6700 },
  },
  {
    nom: 'Stavelot', slug: 'stavelot', province: 'liege',
    lat: 50.3890, lng: 5.9339, population: 7000, codePostal: '4970',
    prixAppt: 1420, prixMaison: 1640, loyerMoyen: 720,
    primesIsolation: { toiture: 4350, murs: 3200, plancher: 2200, ite: 6600 },
  },
  {
    nom: 'Malmedy', slug: 'malmedy', province: 'liege',
    lat: 50.4282, lng: 6.0282, population: 12000, codePostal: '4960',
    prixAppt: 1480, prixMaison: 1700, loyerMoyen: 738,
    primesIsolation: { toiture: 4400, murs: 3250, plancher: 2250, ite: 6700 },
  },
  {
    nom: 'Welkenraedt', slug: 'welkenraedt', province: 'liege',
    lat: 50.6592, lng: 5.9696, population: 10000, codePostal: '4840',
    prixAppt: 1520, prixMaison: 1720, loyerMoyen: 752,
    primesIsolation: { toiture: 4200, murs: 3100, plancher: 2100, ite: 6400 },
  },
  {
    nom: 'Soumagne', slug: 'soumagne', province: 'liege',
    lat: 50.6132, lng: 5.7393, population: 16000, codePostal: '4630',
    prixAppt: 1570, prixMaison: 1780, loyerMoyen: 768,
    primesIsolation: { toiture: 4200, murs: 3100, plancher: 2100, ite: 6350 },
  },
  {
    nom: 'Beyne-Heusay', slug: 'beyne-heusay', province: 'liege',
    lat: 50.5977, lng: 5.6885, population: 12000, codePostal: '4610',
    prixAppt: 1530, prixMaison: 1730, loyerMoyen: 755,
    primesIsolation: { toiture: 4100, murs: 3050, plancher: 2050, ite: 6250 },
  },
  {
    nom: 'Fléron', slug: 'fleron', province: 'liege',
    lat: 50.6137, lng: 5.6891, population: 16000, codePostal: '4620',
    prixAppt: 1540, prixMaison: 1740, loyerMoyen: 758,
    primesIsolation: { toiture: 4150, murs: 3080, plancher: 2080, ite: 6300 },
  },

  // ─── LUXEMBOURG (13) ─────────────────────────────────────────────
  {
    nom: 'Arlon', slug: 'arlon', province: 'luxembourg',
    lat: 49.6833, lng: 5.8167, population: 29000, codePostal: '6700',
    prixAppt: 1800, prixMaison: 2100, loyerMoyen: 850,
    primesIsolation: { toiture: 4800, murs: 3500, plancher: 2500, ite: 7200 },
  },
  {
    nom: 'Bastogne', slug: 'bastogne', province: 'luxembourg',
    lat: 50.0043, lng: 5.7175, population: 16000, codePostal: '6600',
    prixAppt: 1550, prixMaison: 1800, loyerMoyen: 780,
    primesIsolation: { toiture: 4600, murs: 3400, plancher: 2400, ite: 7000 },
  },
  {
    nom: 'Marche-en-Famenne', slug: 'marche-en-famenne', province: 'luxembourg',
    lat: 50.2273, lng: 5.3452, population: 17000, codePostal: '6900',
    prixAppt: 1500, prixMaison: 1750, loyerMoyen: 760,
    primesIsolation: { toiture: 4500, murs: 3300, plancher: 2300, ite: 6900 },
  },
  {
    nom: 'Virton', slug: 'virton', province: 'luxembourg',
    lat: 49.5692, lng: 5.5308, population: 11000, codePostal: '6760',
    prixAppt: 1450, prixMaison: 1680, loyerMoyen: 740,
    primesIsolation: { toiture: 4400, murs: 3200, plancher: 2200, ite: 6700 },
  },
  {
    nom: 'Neufchâteau', slug: 'neufchateau', province: 'luxembourg',
    lat: 49.8414, lng: 5.4337, population: 7000, codePostal: '6840',
    prixAppt: 1380, prixMaison: 1600, loyerMoyen: 710,
    primesIsolation: { toiture: 4300, murs: 3150, plancher: 2150, ite: 6600 },
  },
  {
    nom: 'Libramont', slug: 'libramont', province: 'luxembourg',
    lat: 49.9209, lng: 5.3754, population: 10500, codePostal: '6800',
    prixAppt: 1420, prixMaison: 1640, loyerMoyen: 718,
    primesIsolation: { toiture: 4350, murs: 3200, plancher: 2200, ite: 6650 },
  },
  {
    nom: 'Florenville', slug: 'florenville', province: 'luxembourg',
    lat: 49.6980, lng: 5.3165, population: 5500, codePostal: '6820',
    prixAppt: 1350, prixMaison: 1580, loyerMoyen: 700,
    primesIsolation: { toiture: 4250, murs: 3100, plancher: 2100, ite: 6500 },
  },
  {
    nom: 'Aubange', slug: 'aubange', province: 'luxembourg',
    lat: 49.5697, lng: 5.7996, population: 16000, codePostal: '6791',
    prixAppt: 1700, prixMaison: 2000, loyerMoyen: 820,
    primesIsolation: { toiture: 4700, murs: 3450, plancher: 2450, ite: 7100 },
  },
  {
    nom: 'Messancy', slug: 'messancy', province: 'luxembourg',
    lat: 49.5913, lng: 5.8127, population: 8000, codePostal: '6780',
    prixAppt: 1650, prixMaison: 1920, loyerMoyen: 800,
    primesIsolation: { toiture: 4600, murs: 3380, plancher: 2380, ite: 7000 },
  },
  {
    nom: 'Durbuy', slug: 'durbuy', province: 'luxembourg',
    lat: 50.3564, lng: 5.4570, population: 12000, codePostal: '6940',
    prixAppt: 1750, prixMaison: 2050, loyerMoyen: 840,
    primesIsolation: { toiture: 4600, murs: 3380, plancher: 2380, ite: 7000 },
  },
  {
    nom: 'La Roche-en-Ardenne', slug: 'la-roche-en-ardenne', province: 'luxembourg',
    lat: 50.1838, lng: 5.5746, population: 4500, codePostal: '6980',
    prixAppt: 1650, prixMaison: 1950, loyerMoyen: 790,
    primesIsolation: { toiture: 4550, murs: 3350, plancher: 2350, ite: 6900 },
  },
  {
    nom: 'Vielsalm', slug: 'vielsalm', province: 'luxembourg',
    lat: 50.2885, lng: 5.9175, population: 8000, codePostal: '6690',
    prixAppt: 1420, prixMaison: 1660, loyerMoyen: 720,
    primesIsolation: { toiture: 4500, murs: 3300, plancher: 2300, ite: 6850 },
  },
  {
    nom: 'Saint-Hubert', slug: 'saint-hubert', province: 'luxembourg',
    lat: 50.0236, lng: 5.3793, population: 5800, codePostal: '6870',
    prixAppt: 1380, prixMaison: 1610, loyerMoyen: 705,
    primesIsolation: { toiture: 4350, murs: 3180, plancher: 2180, ite: 6620 },
  },

  // ─── NAMUR (12) ──────────────────────────────────────────────────
  {
    nom: 'Namur', slug: 'namur', province: 'namur',
    lat: 50.4669, lng: 4.8674, population: 112000, codePostal: '5000',
    prixAppt: 1700, prixMaison: 1950, loyerMoyen: 810,
    primesIsolation: { toiture: 4400, murs: 3200, plancher: 2200, ite: 6700 },
  },
  {
    nom: 'Andenne', slug: 'andenne', province: 'namur',
    lat: 50.4857, lng: 5.0973, population: 26000, codePostal: '5300',
    prixAppt: 1520, prixMaison: 1720, loyerMoyen: 755,
    primesIsolation: { toiture: 4100, murs: 3000, plancher: 2000, ite: 6200 },
  },
  {
    nom: 'Dinant', slug: 'dinant', province: 'namur',
    lat: 50.2612, lng: 4.9124, population: 13000, codePostal: '5500',
    prixAppt: 1600, prixMaison: 1850, loyerMoyen: 780,
    primesIsolation: { toiture: 4250, murs: 3100, plancher: 2100, ite: 6450 },
  },
  {
    nom: 'Philippeville', slug: 'philippeville', province: 'namur',
    lat: 50.1998, lng: 4.5543, population: 9000, codePostal: '5600',
    prixAppt: 1380, prixMaison: 1580, loyerMoyen: 700,
    primesIsolation: { toiture: 3900, murs: 2880, plancher: 1880, ite: 5950 },
  },
  {
    nom: 'Ciney', slug: 'ciney', province: 'namur',
    lat: 50.2978, lng: 5.0997, population: 16000, codePostal: '5590',
    prixAppt: 1450, prixMaison: 1680, loyerMoyen: 728,
    primesIsolation: { toiture: 4050, murs: 3000, plancher: 2000, ite: 6100 },
  },
  {
    nom: 'Gembloux', slug: 'gembloux', province: 'namur',
    lat: 50.5620, lng: 4.7035, population: 26000, codePostal: '5030',
    prixAppt: 1650, prixMaison: 1900, loyerMoyen: 800,
    primesIsolation: { toiture: 4300, murs: 3150, plancher: 2150, ite: 6550 },
  },
  {
    nom: 'Fosses-la-Ville', slug: 'fosses-la-ville', province: 'namur',
    lat: 50.3919, lng: 4.7017, population: 9000, codePostal: '5070',
    prixAppt: 1430, prixMaison: 1640, loyerMoyen: 718,
    primesIsolation: { toiture: 3980, murs: 2940, plancher: 1940, ite: 6050 },
  },
  {
    nom: 'Rochefort', slug: 'rochefort', province: 'namur',
    lat: 50.1596, lng: 5.2205, population: 12000, codePostal: '5580',
    prixAppt: 1500, prixMaison: 1740, loyerMoyen: 748,
    primesIsolation: { toiture: 4150, murs: 3050, plancher: 2050, ite: 6300 },
  },
  {
    nom: 'Anhée', slug: 'anhee', province: 'namur',
    lat: 50.3049, lng: 4.8824, population: 7500, codePostal: '5537',
    prixAppt: 1480, prixMaison: 1700, loyerMoyen: 740,
    primesIsolation: { toiture: 4100, murs: 3020, plancher: 2020, ite: 6200 },
  },
  {
    nom: 'Beauraing', slug: 'beauraing', province: 'namur',
    lat: 50.1143, lng: 4.9564, population: 9000, codePostal: '5570',
    prixAppt: 1380, prixMaison: 1590, loyerMoyen: 703,
    primesIsolation: { toiture: 3950, murs: 2900, plancher: 1900, ite: 5980 },
  },
  {
    nom: 'Couvin', slug: 'couvin', province: 'namur',
    lat: 50.0534, lng: 4.4886, population: 13000, codePostal: '5660',
    prixAppt: 1340, prixMaison: 1550, loyerMoyen: 685,
    primesIsolation: { toiture: 3850, murs: 2820, plancher: 1820, ite: 5800 },
  },
  {
    nom: 'Walcourt', slug: 'walcourt', province: 'namur',
    lat: 50.2541, lng: 4.4337, population: 18000, codePostal: '5650',
    prixAppt: 1420, prixMaison: 1630, loyerMoyen: 712,
    primesIsolation: { toiture: 3980, murs: 2930, plancher: 1930, ite: 6020 },
  },

  // ─── BRABANT WALLON (10) ─────────────────────────────────────────
  {
    nom: 'Wavre', slug: 'wavre', province: 'brabant-wallon',
    lat: 50.7167, lng: 4.6000, population: 33000, codePostal: '1300',
    prixAppt: 2200, prixMaison: 2600, loyerMoyen: 980,
    primesIsolation: { toiture: 4000, murs: 2900, plancher: 1900, ite: 6000 },
  },
  {
    nom: 'Ottignies', slug: 'ottignies', province: 'brabant-wallon',
    lat: 50.6682, lng: 4.5692, population: 32000, codePostal: '1340',
    prixAppt: 2400, prixMaison: 2900, loyerMoyen: 1050,
    primesIsolation: { toiture: 3950, murs: 2850, plancher: 1850, ite: 5900 },
  },
  {
    nom: "Braine-l'Alleud", slug: 'braine-lalleud', province: 'brabant-wallon',
    lat: 50.6831, lng: 4.3717, population: 40000, codePostal: '1420',
    prixAppt: 2350, prixMaison: 2800, loyerMoyen: 1020,
    primesIsolation: { toiture: 3900, murs: 2820, plancher: 1820, ite: 5850 },
  },
  {
    nom: 'Waterloo', slug: 'waterloo', province: 'brabant-wallon',
    lat: 50.7175, lng: 4.3997, population: 30000, codePostal: '1410',
    prixAppt: 2600, prixMaison: 3200, loyerMoyen: 1150,
    primesIsolation: { toiture: 3800, murs: 2750, plancher: 1750, ite: 5700 },
  },
  {
    nom: 'Nivelles', slug: 'nivelles', province: 'brabant-wallon',
    lat: 50.5981, lng: 4.3300, population: 28000, codePostal: '1400',
    prixAppt: 2150, prixMaison: 2550, loyerMoyen: 960,
    primesIsolation: { toiture: 3880, murs: 2800, plancher: 1800, ite: 5820 },
  },
  {
    nom: 'Jodoigne', slug: 'jodoigne', province: 'brabant-wallon',
    lat: 50.7138, lng: 4.8641, population: 14000, codePostal: '1370',
    prixAppt: 1950, prixMaison: 2300, loyerMoyen: 900,
    primesIsolation: { toiture: 3850, murs: 2780, plancher: 1780, ite: 5780 },
  },
  {
    nom: 'Tubize', slug: 'tubize', province: 'brabant-wallon',
    lat: 50.6883, lng: 4.2017, population: 26000, codePostal: '1480',
    prixAppt: 2100, prixMaison: 2480, loyerMoyen: 940,
    primesIsolation: { toiture: 3870, murs: 2790, plancher: 1790, ite: 5800 },
  },
  {
    nom: 'Genappe', slug: 'genappe', province: 'brabant-wallon',
    lat: 50.6102, lng: 4.4480, population: 14000, codePostal: '1470',
    prixAppt: 2050, prixMaison: 2420, loyerMoyen: 925,
    primesIsolation: { toiture: 3860, murs: 2780, plancher: 1780, ite: 5790 },
  },
  {
    nom: 'Chastre', slug: 'chastre', province: 'brabant-wallon',
    lat: 50.6021, lng: 4.6316, population: 7000, codePostal: '1450',
    prixAppt: 2000, prixMaison: 2380, loyerMoyen: 910,
    primesIsolation: { toiture: 3840, murs: 2770, plancher: 1770, ite: 5760 },
  },
  {
    nom: 'Lasne', slug: 'lasne', province: 'brabant-wallon',
    lat: 50.6506, lng: 4.4679, population: 14000, codePostal: '1380',
    prixAppt: 2700, prixMaison: 3400, loyerMoyen: 1200,
    primesIsolation: { toiture: 3800, murs: 2750, plancher: 1750, ite: 5700 },
  },
]

export function getCommuneBySlug(slug: string): Commune | undefined {
  return communes.find((c) => c.slug === slug)
}

export function getCommunesByProvince(provinceSlug: string): Commune[] {
  return communes.filter((c) => c.province === provinceSlug)
}

export function getAllCommuneSlugs(): { province: string; commune: string }[] {
  return communes.map((c) => ({ province: c.province, commune: c.slug }))
}
