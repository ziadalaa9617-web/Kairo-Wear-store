export const whatsappNumber = '201000000000';

export const categories = [
  { name: 'Tees', photo: 2027492 },
  { name: 'Hoodies', photo: 5696892 },
  { name: 'Bottoms', photo: 27940150 },
  { name: 'Accessories', photo: 7562957 },
];

const standardSizes = ['S', 'M', 'L', 'XL'];

export const products = [
  ['midnight-box-tee', 'Midnight Box Tee', 'Tees', 790, 'Washed black', 28758240, 'A roomy cotton jersey tee with dropped shoulders and a wide ribbed neck.'],
  ['asphalt-hoodie', 'Asphalt Hoodie', 'Hoodies', 1490, 'Black', 28701960, 'A brushed fleece pullover with a double-layer hood, ribbed cuffs and a front pouch.'],
  ['service-cargo', 'Service Cargo', 'Bottoms', 1390, 'Sand', 27940150, 'Straight-leg utility trousers with roomy side pockets and a relaxed fit through the thigh.'],
  ['signal-cap', 'Signal Cap', 'Accessories', 490, 'Sand', 8550900, 'A low-profile cotton cap with a curved brim and an adjustable back strap.'],
  ['off-white-crew', 'Off-White Crew Tee', 'Tees', 690, 'Off-white', 2027492, 'A midweight jersey crew neck with a straight hem for easy layering.'],
  ['side-street-tee', 'Side Street Tee', 'Tees', 850, 'Stone', 26892209, 'A relaxed tee with a dense jersey knit that holds its shape at the collar.'],
  ['studio-tee', 'Studio Tee', 'Tees', 750, 'Charcoal', 8187670, 'A clean crew neck with a broad shoulder and an easy fit through the body.'],
  ['tram-hoodie', 'Tram Hoodie', 'Hoodies', 1390, 'Heather grey', 5696892, 'A soft fleece hoodie with ribbed trims and room for a tee underneath.'],
  ['night-shift-hoodie', 'Night Shift Hoodie', 'Hoodies', 1550, 'Smoke grey', 37056544, 'A relaxed pullover with a generous hood and soft cuffs.'],
  ['tram-jogger', 'Tram Jogger', 'Bottoms', 1090, 'Heather grey', 5696892, 'Fleece joggers with an elastic waist, deep side pockets and tapered cuffs.'],
  ['night-shift-jogger', 'Night Shift Jogger', 'Bottoms', 1150, 'Smoke grey', 37056544, 'A straight-leg sweatpant with a drawstring waist and a soft brushed interior.'],
  ['mono-cap', 'Mono Cap', 'Accessories', 550, 'Charcoal', 38655380, 'A textured six-panel cap with a curved brim and an adjustable fit.'],
].map(([id, name, category, price, color, photo, description], index) => ({
  id, name, category, price, color, photo, description,
  sizes: category === 'Accessories' ? ['One size'] : standardSizes,
  isNew: index < 4,
  position: id.includes('jogger') ? '50% 92%' : undefined,
}));

export const photoUrl = (id) => '/images/' + id + '.jpg';
export const money = (price) => new Intl.NumberFormat('en-EG').format(price) + ' EGP';
