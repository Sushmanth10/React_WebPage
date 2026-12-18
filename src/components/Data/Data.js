import SeaSaltLatte from '../images/products/Coastal Cappuccino.png'
import SunsetColdBrew from '../images/products/Sunset Cold Brew.png'
import CoconutMocha from '../images/products/Coconut Mocha.png'
import CoastalCappuccino from '../images/products/Coastal Cappuccino.png'
import ButterCroissant from '../images/products/Butter Croissant.png'
import CheeseDanish from '../images/products/Cheese Danish.png'
import AppleTurnover from '../images/products/Apple Turnover.png'
import ChocolateEclairs from '../images/products/Chocolate Éclairs.png'
import MorningCroissant from '../images/products/Morning Croissant.png'
import VegPuff from '../images/products/Veg Puff.png'
import ChickenPuff from '../images/products/Chicken Puff.png'
import GarlicBreadsticks from '../images/products/Garlic Breadsticks.png'
import CheeseSandwich from '../images/products/Cheese Sandwich.png'
import CoastalVegPuff from '../images/products/Coastal Veg Puff.png'
import HerbedChickenPuff from '../images/products/Herbed Chicken Puff.png'
import GarlicButterBreadsticks from '../images/products/Garlic Butter Breadsticks.png'
import CheeseAndHerbSandwich from '../images/products/Cheese & Herb Sandwich.png'
import ClassicBelgianWaffle from '../images/products/Classic Belgian Waffle.png'
import ChocolateWaffle from '../images/products/Chocolate Waffle.png'
import StrawberryWaffle from '../images/products/Strawberry Waffle.png'
import SourdoughLoaf from '../images/products/Sourdough Loaf.png'
import Baguette from '../images/products/Baguette.png'
import WholeWheatBread from '../images/products/Whole Wheat Bread.png'
import SeaSaltFocaccia from '../images/products/Sea Salt Focaccia.png'
import CoastalSourdoughLoaf from '../images/products/Coastal Sourdough Loaf.png'
import MultigrainBaguette from '../images/products/Multigrain Baguette.png'
import ChocolateBrownieCake from '../images/products/Chocolate Brownie Cake.png'
import RedVelvetCupcake from '../images/products/Red Velvet Cupcake.png'
import OceanBlueVelvetCake from '../images/products/Ocean Blue Velvet Cake.png'
import BlueberryCheesecake from '../images/products/Blueberry Cheesecake.png'
import ChocolateTideCake from '../images/products/Chocolate Tide Cake.png'
import ChocolateChipCookie from '../images/products/Chocolate Chip Cookie.png'
import ButterBiscuit from '../images/products/Butter Biscuit.png'
import BlueberryMuffin from '../images/products/Blueberry Muffin.png'
import GlazedDonut from '../images/products/Glazed Donut.png'

const bakeryProducts = {
  // ---------- COFFEE ----------
  COFFEE: [
    {
      image: { SeaSaltLatte },
      id: 21,
      name: "Sea Salt Latte",
      category: "Coffee",
      type: "Latte",
      price: "249",
      inStock: true,
      description: "Silky espresso, steamed milk and a delicate sea-salt finish."
    },
    {
      image: {SunsetColdBrew},
      id: 22,
      name: "Sunset Cold Brew",
      category: "Coffee",
      type: "Cold Brew",
      price: "229",
      inStock: true,
      description: "Slow-steeped coffee with vanilla cream and orange zest."
    },
    {
      image: {CoconutMocha},
      id: 23,
      name: "Coconut Mocha",
      category: "Coffee",
      type: "Mocha",
      price: "249",
      inStock: true,
      description: "Rich chocolate and espresso softened with creamy coconut."
    },
    {
      image: {CoastalCappuccino},
      id: 24,
      name: "Coastal Cappuccino",
      category: "Coffee",
      type: "Cappuccino",
      price: "239",
      inStock: true,
      description: "A classic cappuccino with a light, airy foam and cocoa dust."
    }
  ],

  // ---------- PASTRIES ----------
  PASTRIES: [
    {
      image: {ButterCroissant},
      id: 1,
      name: "Butter Croissant",
      category: "Pastries",
      type: "Croissant",
      price: 275,
      inStock: true,
      description: "Flaky, golden layers made with real butter."
    },
    {
      image: {CheeseDanish},
      id: 2,
      name: "Cheese Danish",
      category: "Pastries",
      type: "Danish",
      price: 350,
      inStock: true,
      description: "Flaky pastry filled with creamy sweet cheese."
    },
    {
      image: {AppleTurnover},
      id: 3,
      name: "Apple Turnover",
      category: "Pastries",
      type: "Turnover",
      price: 325,
      inStock: true,
      description: "Spiced apple filling folded in crisp puff pastry."
    },
    {
      image: {ChocolateEclairs},
      id: 4,
      name: "Chocolate Éclair",
      category: "Pastries",
      type: "Choux",
      price: 315,
      inStock: true,
      description: "Choux pastry filled with cream and topped with chocolate."
    },
    {
      image: {MorningCroissant},
      id: 35,
      name: "Morning Croissant",
      category: "Pastries",
      type: "Croissant",
      price: 229,
      inStock: true,
      description: "Buttery, flaky and baked fresh every morning."
    }
  ],

  // ---------- SNACKS ----------
  SNACKS: [
    {
      image: {VegPuff},
      id: 5,
      name: "Veg Puff",
      category: "Snacks",
      type: "Puff",
      price: 125,
      inStock: true,
      description: "Spiced vegetable filling wrapped in flaky puff pastry."
    },
    {
      image: {ChickenPuff},
      id: 6,
      name: "Chicken Puff",
      category: "Snacks",
      type: "Puff",
      price: 151,
      inStock: true,
      description: "Savory chicken filling baked in golden puff pastry."
    },
    {
      image: {GarlicBreadsticks},
      id: 7,
      name: "Garlic Breadsticks",
      category: "Snacks",
      type: "Breadstick",
      price: 276,
      inStock: true,
      description: "Soft breadsticks brushed with garlic butter and herbs."
    },
    {
      image: {CheeseSandwich},
      id: 8,
      name: "Cheese Sandwich",
      category: "Snacks",
      type: "Sandwich",
      price: 285,
      inStock: true,
      description: "Grilled sandwich with melted cheese and herbs."
    },
    {
      image: {CoastalVegPuff},
      id: 31,
      name: "Coastal Veg Puff",
      category: "Snacks",
      type: "Puff",
      price: 119,
      inStock: true,
      description: "Spiced vegetables wrapped in crisp, golden puff pastry."
    },
    {
      image: {HerbedChickenPuff},
      id: 32,
      name: "Herbed Chicken Puff",
      category: "Snacks",
      type: "Puff",
      price: 219,
      inStock: true,
      description: "Tender chicken and herbs baked inside flaky puff pastry."
    },
    {
      image: {GarlicButterBreadsticks},
      id: 33,
      name: "Garlic Butter Breadsticks",
      category: "Snacks",
      type: "Breadstick",
      price: 279,
      inStock: true,
      description: "Soft breadsticks brushed with garlic butter and fresh herbs."
    },
    {
      image: {CheeseAndHerbSandwich},
      id: 34,
      name: "Cheese & Herb Sandwich",
      category: "Snacks",
      type: "Sandwich",
      price: 229,
      inStock: true,
      description: "Grilled sandwich with melted cheese, herbs, and a crisp finish."
    }
  ],

  // ---------- WAFFLES ----------
  WAFFLES: [
    {
      image: {ClassicBelgianWaffle},
      id: 9,
      name: "Classic Belgian Waffle",
      category: "Waffles",
      type: "Belgian",
      price: 219,
      inStock: true,
      description: "Crisp Belgian waffle served with maple syrup."
    },
    {
      image: {ChocolateWaffle},
      id: 10,
      name: "Chocolate Waffle",
      category: "Waffles",
      type: "Sweet",
      price: 225,
      inStock: true,
      description: "Waffle topped with chocolate sauce and whipped cream."
    },
    {
      image: {StrawberryWaffle},
      id: 11,
      name: "Strawberry Waffle",
      category: "Waffles",
      type: "Fruit",
      price: 329,
      inStock: true,
      description: "Waffle topped with fresh strawberries and cream."
    }
  ],

  // ---------- BREADS ----------
  BREADS: [
    {
      image: {SourdoughLoaf},
      id: 12,
      name: "Sourdough Loaf",
      category: "Breads",
      type: "Artisan",
      price: 350,
      inStock: true,
      description: "Crusty artisan bread with a tangy, chewy interior."
    },
    {
      image: {Baguette},
      id: 13,
      name: "Baguette",
      category: "Breads",
      type: "French",
      price: 210,
      inStock: true,
      description: "Classic French bread with a crisp crust and soft crumb."
    },
    {
      image: {WholeWheatBread},
      id: 14,
      name: "Whole Wheat Bread",
      category: "Breads",
      type: "Sandwich",
      price: 325,
      inStock: true,
      description: "Hearty sandwich loaf made with 100% whole wheat flour."
    },
    {
      image: {SeaSaltFocaccia},
      id: 25,
      name: "Sea Salt Focaccia",
      category: "Breads",
      type: "Focaccia",
      price: 199,
      inStock: true,
      description: "Soft rosemary focaccia finished with olive oil and sea salt."
    },
    {
      image: {CoastalSourdoughLoaf},
      id: 26,
      name: "Coastal Sourdough Loaf",
      category: "Breads",
      type: "Artisan",
      price: 349,
      inStock: true,
      description: "Crusty sourdough with a tangy, chewy crumb and a golden crust."
    },
    {
      image: {MultigrainBaguette},
      id: 27,
      name: "Multigrain Baguette",
      category: "Breads",
      type: "French",
      price: 249,
      inStock: true,
      description: "A wholesome baguette with a crisp crust and soft multigrain centre."
    }
  ],

  // ---------- CAKES & CUPCAKES ----------
  CAKESCUPCAKES: [
    {
      image: {ChocolateBrownieCake},
      id: 15,
      name: "Chocolate Brownie Cake",
      category: "Cakes & Cupcakes",
      type: "Cake",
      price: 1299,
      inStock: true,
      description: "Rich chocolate cake with a fudgy brownie base."
    },
    {
      image: {RedVelvetCupcake},
      id: 16,
      name: "Red Velvet Cupcake",
      category: "Cakes & Cupcakes",
      type: "Cupcake",
      price: 125,
      inStock: true,
      description: "Red velvet cake topped with cream cheese frosting."
    },
    {
      image: {OceanBlueVelvetCake},
      id: 28,
      name: "Ocean Blue Velvet Cake",
      category: "Cakes & Cupcakes",
      type: "Cake",
      price: 199,
      inStock: true,
      description: "A soft blue velvet sponge layered with cream cheese frosting."
    },
    {
      image: {BlueberryCheesecake},
      id: 29,
      name: "Blueberry Cheesecake",
      category: "Cakes & Cupcakes",
      type: "Cheesecake",
      price: 179,
      inStock: true,
      description: "Creamy baked cheesecake topped with fresh blueberry compote."
    },
    {
      image: {ChocolateTideCake},
      id: 30,
      name: "Chocolate Tide Cake",
      category: "Cakes & Cupcakes",
      type: "Cake",
      price: 249,
      inStock: true,
      description: "Rich chocolate cake with ganache waves and a fudgy centre."
    }
  ],

  // ---------- COOKIES & BISCUITS ----------
  COOKIESBISCUITS: [
    {
      image: {ChocolateChipCookie},
      id: 17,
      name: "Chocolate Chip Cookie",
      category: "Cookies & Biscuits",
      type: "Cookie",
      price: 125,
      inStock: true,
      description: "Soft-baked cookie loaded with chocolate chips."
    },
    {
      image: {ButterBiscuit},
      id: 18,
      name: "Butter Biscuit",
      category: "Cookies & Biscuits",
      type: "Biscuit",
      price: 195,
      inStock: true,
      description: "Crisp, buttery biscuit with a light sweetness."
    }
  ],

  // ---------- MUFFINS & DONUTS ----------
  MUFFINSDONUTS: [
    {
      image: {BlueberryMuffin},
      id: 19,
      name: "Blueberry Muffin",
      category: "Muffins & Donuts",
      type: "Muffin",
      price: 210,
      inStock: true,
      description: "Moist muffin packed with fresh blueberries."
    },
    {
      image: {GlazedDonut},
      id: 20,
      name: "Glazed Donut",
      category: "Muffins & Donuts",
      type: "Donut",
      price: 120,
      inStock: true,
      description: "Light yeast donut coated in a sweet sugar glaze."
    }
  ]
};

export default bakeryProducts;

// // ---------- COFFEE IMPORTS ----------
// import SeaSaltLatte from '../images/products/Coastal Cappuccino.png'
// import SunsetColdBrew from '../images/products/Sunset Cold Brew.png'
// import CoconutMocha from '../images/products/Coconut Mocha.png'
// import CoastalCappuccino from '../images/products/Coastal Cappuccino.png'
// import SaltedCaramelDriftLatte from '../images/products/Salted Caramel Drift Latte.png'
// import SeaBreezeIcedAmericano from '../images/products/Sea Breeze Iced Americano.png'
// import DriftwoodVanillaColdBrew from '../images/products/Driftwood Vanilla Cold Brew.png'
// import CoralRoseLatte from '../images/products/Coral Rose Latte.png'
// import AnchorEspressoShot from '../images/products/Anchor Espresso Shot.png'
// import TidepoolMatchaLatte from '../images/products/Tidepool Matcha Latte.png'
// import LighthouseHazelnutMacchiato from '../images/products/Lighthouse Hazelnut Macchiato.png'
// import HarborHoneyFlatWhite from '../images/products/Harbor Honey Flat White.png'

// // ---------- PASTRIES IMPORTS ----------
// import ButterCroissant from '../images/products/Butter Croissant.png'
// import CheeseDanish from '../images/products/Cheese Danish.png'
// import AppleTurnover from '../images/products/Apple Turnover.png'
// import ChocolateEclairs from '../images/products/Chocolate Éclairs.png'
// import MorningCroissant from '../images/products/Morning Croissant.png'
// import SeaShellPalmier from '../images/products/Sea Shell Palmier.png'
// import SaltedCaramelCruffin from '../images/products/Salted Caramel Cruffin.png'
// import LemonSeaBreezeTart from '../images/products/Lemon Sea Breeze Tart.png'
// import BlueberryWaveDanish from '../images/products/Blueberry Wave Danish.png'
// import CoconutCreamHorn from '../images/products/Coconut Cream Horn.png'
// import OceanSwirlCinnamonRoll from '../images/products/Ocean Swirl Cinnamon Roll.png'
// import PearlCustardPuff from '../images/products/Pearl Custard Puff.png'
// import DriftwoodAlmondCroissant from '../images/products/Driftwood Almond Croissant.png'
// import AnchorBerryStrudel from '../images/products/Anchor Berry Strudel.png'

// // ---------- SNACKS IMPORTS ----------
// import VegPuff from '../images/products/Veg Puff.png'
// import ChickenPuff from '../images/products/Chicken Puff.png'
// import GarlicBreadsticks from '../images/products/Garlic Breadsticks.png'
// import CheeseSandwich from '../images/products/Cheese Sandwich.png'
// import CoastalVegPuff from '../images/products/Coastal Veg Puff.png'
// import HerbedChickenPuff from '../images/products/Herbed Chicken Puff.png'
// import GarlicButterBreadsticks from '../images/products/Garlic Butter Breadsticks.png'
// import CheeseAndHerbSandwich from '../images/products/Cheese & Herb Sandwich.png'
// import SmokedSalmonBagel from '../images/products/Smoked Salmon Bagel.png'
// import TunaMeltCroissant from '../images/products/Tuna Melt Croissant.png'
// import ShrimpGarlicToast from '../images/products/Shrimp Garlic Toast.png'
// import CrabSaladTartlet from '../images/products/Crab Salad Tartlet.png'
// import SeaSaltPretzelTwist from '../images/products/Sea Salt Pretzel Twist.png'
// import KelpHerbCheeseStraws from '../images/products/Kelp Herb Cheese Straws.png'
// import FishermanFishPuff from '../images/products/Fisherman Fish Puff.png'
// import HarborPestoPanini from '../images/products/Harbor Pesto Panini.png'
// import OldBayFriesPocket from '../images/products/Old Bay Fries Pocket.png'
// import CoastalSpinachCornQuiche from '../images/products/Coastal Spinach Corn Quiche.png'

// // ---------- WAFFLES IMPORTS ----------
// import ClassicBelgianWaffle from '../images/products/Classic Belgian Waffle.png'
// import ChocolateWaffle from '../images/products/Chocolate Waffle.png'
// import StrawberryWaffle from '../images/products/Strawberry Waffle.png'
// import SaltedCaramelWaffle from '../images/products/Salted Caramel Waffle.png'
// import OceanBlueberryWaffle from '../images/products/Ocean Blueberry Waffle.png'
// import CoconutLagoonWaffle from '../images/products/Coconut Lagoon Waffle.png'
// import SeaSaltBrownieWaffle from '../images/products/Sea Salt Brownie Waffle.png'
// import SunsetMangoWaffle from '../images/products/Sunset Mango Waffle.png'
// import PearlWhiteChocWaffle from '../images/products/Pearl White Choc Waffle.png'
// import HarborHoneyButterWaffle from '../images/products/Harbor Honey Butter Waffle.png'

// // ---------- BREADS IMPORTS ----------
// import SourdoughLoaf from '../images/products/Sourdough Loaf.png'
// import Baguette from '../images/products/Baguette.png'
// import WholeWheatBread from '../images/products/Whole Wheat Bread.png'
// import SeaSaltFocaccia from '../images/products/Sea Salt Focaccia.png'
// import CoastalSourdoughLoaf from '../images/products/Coastal Sourdough Loaf.png'
// import MultigrainBaguette from '../images/products/Multigrain Baguette.png'
// import SeaweedSesameLoaf from '../images/products/Seaweed Sesame Loaf.png'
// import DriftwoodRyeBoule from '../images/products/Driftwood Rye Boule.png'
// import SailorsHardtackRoll from '../images/products/Sailors Hardtack Roll.png'
// import HarborOliveCiabatta from '../images/products/Harbor Olive Ciabatta.png'
// import SquidInkBrioche from '../images/products/Squid Ink Brioche.png'
// import CoconutSweetBread from '../images/products/Coconut Sweet Bread.png'
// import AnchorGarlicKnot from '../images/products/Anchor Garlic Knot.png'
// import TidewaterPretzelBun from '../images/products/Tidewater Pretzel Bun.png'

// // ---------- CAKES & CUPCAKES IMPORTS ----------
// import ChocolateBrownieCake from '../images/products/Chocolate Brownie Cake.png'
// import RedVelvetCupcake from '../images/products/Red Velvet Cupcake.png'
// import OceanBlueVelvetCake from '../images/products/Ocean Blue Velvet Cake.png'
// import BlueberryCheesecake from '../images/products/Blueberry Cheesecake.png'
// import ChocolateTideCake from '../images/products/Chocolate Tide Cake.png'
// import SeaGlassMacaronCake from '../images/products/Sea Glass Macaron Cake.png'
// import CoralReefStrawberryCake from '../images/products/Coral Reef Strawberry Cake.png'
// import SaltedCaramelDriftCake from '../images/products/Salted Caramel Drift Cake.png'
// import MermaidLagoonCupcake from '../images/products/Mermaid Lagoon Cupcake.png'
// import CoconutIslandCupcake from '../images/products/Coconut Island Cupcake.png'
// import SeaSaltChocoCupcake from '../images/products/Sea Salt Choco Cupcake.png'
// import KeyLimeWaveCheesecake from '../images/products/Key Lime Wave Cheesecake.png'
// import AnchorEspressoTorte from '../images/products/Anchor Espresso Torte.png'
// import PearlVanillaBeanCake from '../images/products/Pearl Vanilla Bean Cake.png'
// import SunsetCitrusPoundCake from '../images/products/Sunset Citrus Pound Cake.png'

// // ---------- COOKIES & BISCUITS IMPORTS ----------
// import ChocolateChipCookie from '../images/products/Chocolate Chip Cookie.png'
// import ButterBiscuit from '../images/products/Butter Biscuit.png'
// import SeaSaltChocoChunkCookie from '../images/products/Sea Salt Choco Chunk Cookie.png'
// import CoconutMacaroonCookie from '../images/products/Coconut Macaroon Cookie.png'
// import StarfishSugarCookie from '../images/products/Starfish Sugar Cookie.png'
// import SeashellShortbread from '../images/products/Seashell Shortbread.png'
// import AnchorGingerbreadBiscuit from '../images/products/Anchor Gingerbread Biscuit.png'
// import DriftwoodOatmealCookie from '../images/products/Driftwood Oatmeal Cookie.png'
// import SandDollarSnickerdoodle from '../images/products/Sand Dollar Snickerdoodle.png'
// import HarborAlmondBiscotti from '../images/products/Harbor Almond Biscotti.png'
// import SaltedCaramelThumbprint from '../images/products/Salted Caramel Thumbprint.png'
// import OceanSprinkleButterCookie from '../images/products/Ocean Sprinkle Butter Cookie.png'

// // ---------- MUFFINS & DONUTS IMPORTS ----------
// import BlueberryMuffin from '../images/products/Blueberry Muffin.png'
// import GlazedDonut from '../images/products/Glazed Donut.png'
// import SeaSaltCaramelDonut from '../images/products/Sea Salt Caramel Donut.png'
// import OceanGlazedDonut from '../images/products/Ocean Glazed Donut.png'
// import CoconutSnowDonut from '../images/products/Coconut Snow Donut.png'
// import SunsetOrangeMuffin from '../images/products/Sunset Orange Muffin.png'
// import CoastalChocoChipMuffin from '../images/products/Coastal Choco Chip Muffin.png'
// import KeyLimeGlazedDonut from '../images/products/Key Lime Glazed Donut.png'
// import BananaDriftMuffin from '../images/products/Banana Drift Muffin.png'
// import SaltedDarkChocoDonut from '../images/products/Salted Dark Choco Donut.png'
// import CoralBerryMuffin from '../images/products/Coral Berry Muffin.png'
// import PearlVanillaCreamDonut from '../images/products/Pearl Vanilla Cream Donut.png'


// const bakeryProducts = {
//   // ---------- COFFEE (12 items) ----------
//   COFFEE: [
//     {
//       image: { SeaSaltLatte },
//       id: 21,
//       name: "Sea Salt Latte",
//       category: "Coffee",
//       type: "Latte",
//       price: "249",
//       inStock: true,
//       description: "Silky espresso, steamed milk and a delicate sea-salt finish."
//     },
//     {
//       image: { SunsetColdBrew },
//       id: 22,
//       name: "Sunset Cold Brew",
//       category: "Coffee",
//       type: "Cold Brew",
//       price: "229",
//       inStock: true,
//       description: "Slow-steeped coffee with vanilla cream and orange zest."
//     },
//     {
//       image: { CoconutMocha },
//       id: 23,
//       name: "Coconut Mocha",
//       category: "Coffee",
//       type: "Mocha",
//       price: "249",
//       inStock: true,
//       description: "Rich chocolate and espresso softened with creamy coconut."
//     },
//     {
//       image: { CoastalCappuccino },
//       id: 24,
//       name: "Coastal Cappuccino",
//       category: "Coffee",
//       type: "Cappuccino",
//       price: "239",
//       inStock: true,
//       description: "A classic cappuccino with a light, airy foam and cocoa dust."
//     },
//     {
//       image: { SaltedCaramelDriftLatte },
//       id: 36,
//       name: "Salted Caramel Drift Latte",
//       category: "Coffee",
//       type: "Latte",
//       price: 269,
//       inStock: true,
//       description: "Velvety latte swirled with buttery caramel and flaky sea salt."
//     },
//     {
//       image: { SeaBreezeIcedAmericano },
//       id: 37,
//       name: "Sea Breeze Iced Americano",
//       category: "Coffee",
//       type: "Americano",
//       price: 199,
//       inStock: true,
//       description: "Crisp double espresso poured over ice with a hint of lemon peel."
//     },
//     {
//       image: { DriftwoodVanillaColdBrew },
//       id: 38,
//       name: "Driftwood Vanilla Cold Brew",
//       category: "Coffee",
//       type: "Cold Brew",
//       price: 245,
//       inStock: true,
//       description: "18-hour cold brew infused with smoked vanilla bean syrup."
//     },
//     {
//       image: { CoralRoseLatte },
//       id: 39,
//       name: "Coral Rose Latte",
//       category: "Coffee",
//       type: "Latte",
//       price: 279,
//       inStock: true,
//       description: "Light espresso blended with floral rose milk and pink salt."
//     },
//     {
//       image: { AnchorEspressoShot },
//       id: 40,
//       name: "Anchor Espresso Shot",
//       category: "Coffee",
//       type: "Espresso",
//       price: 159,
//       inStock: true,
//       description: "Bold, dark-roasted coastal blend espresso with rich crema."
//     },
//     {
//       image: { TidepoolMatchaLatte },
//       id: 41,
//       name: "Tidepool Matcha Latte",
//       category: "Coffee",
//       type: "Matcha",
//       price: 289,
//       inStock: true,
//       description: "Ceremonial green matcha whisked with creamy oat milk and honey."
//     },
//     {
//       image: { LighthouseHazelnutMacchiato },
//       id: 42,
//       name: "Lighthouse Hazelnut Macchiato",
//       category: "Coffee",
//       type: "Macchiato",
//       price: 265,
//       inStock: true,
//       description: "Layered espresso and roasted hazelnut topped with salted foam."
//     },
//     {
//       image: { HarborHoneyFlatWhite },
//       id: 43,
//       name: "Harbor Honey Flat White",
//       category: "Coffee",
//       type: "Flat White",
//       price: 249,
//       inStock: true,
//       description: "Ristretto shots with micro-foamed milk and wild coastal honey."
//     }
//   ],

//   // ---------- PASTRIES (14 items) ----------
//   PASTRIES: [
//     {
//       image: { ButterCroissant },
//       id: 1,
//       name: "Butter Croissant",
//       category: "Pastries",
//       type: "Croissant",
//       price: 275,
//       inStock: true,
//       description: "Flaky, golden layers made with real butter."
//     },
//     {
//       image: { CheeseDanish },
//       id: 2,
//       name: "Cheese Danish",
//       category: "Pastries",
//       type: "Danish",
//       price: 350,
//       inStock: true,
//       description: "Flaky pastry filled with creamy sweet cheese."
//     },
//     {
//       image: { AppleTurnover },
//       id: 3,
//       name: "Apple Turnover",
//       category: "Pastries",
//       type: "Turnover",
//       price: 325,
//       inStock: true,
//       description: "Spiced apple filling folded in crisp puff pastry."
//     },
//     {
//       image: { ChocolateEclairs },
//       id: 4,
//       name: "Chocolate Éclair",
//       category: "Pastries",
//       type: "Choux",
//       price: 315,
//       inStock: true,
//       description: "Choux pastry filled with cream and topped with chocolate."
//     },
//     {
//       image: { MorningCroissant },
//       id: 35,
//       name: "Morning Croissant",
//       category: "Pastries",
//       type: "Croissant",
//       price: 229,
//       inStock: true,
//       description: "Buttery, flaky and baked fresh every morning."
//     },
//     {
//       image: { SeaShellPalmier },
//       id: 44,
//       name: "Sea Shell Palmier",
//       category: "Pastries",
//       type: "Palmier",
//       price: 185,
//       inStock: true,
//       description: "Caramelized puff pastry folded into crisp seashell shapes."
//     },
//     {
//       image: { SaltedCaramelCruffin },
//       id: 45,
//       name: "Salted Caramel Cruffin",
//       category: "Pastries",
//       type: "Cruffin",
//       price: 295,
//       inStock: true,
//       description: "Croissant-muffin hybrid filled with warm sea-salted caramel."
//     },
//     {
//       image: { LemonSeaBreezeTart },
//       id: 46,
//       name: "Lemon Sea Breeze Tart",
//       category: "Pastries",
//       type: "Tart",
//       price: 279,
//       inStock: true,
//       description: "Zesty lemon curd in a buttery shell topped with torched meringue."
//     },
//     {
//       image: { BlueberryWaveDanish },
//       id: 47,
//       name: "Blueberry Wave Danish",
//       category: "Pastries",
//       type: "Danish",
//       price: 289,
//       inStock: true,
//       description: "Swirled puff pastry with vanilla cream cheese and blueberries."
//     },
//     {
//       image: { CoconutCreamHorn },
//       id: 48,
//       name: "Coconut Cream Horn",
//       category: "Pastries",
//       type: "Horn",
//       price: 265,
//       inStock: true,
//       description: "Crisp pastry cone piped with airy toasted coconut cream."
//     },
//     {
//       image: { OceanSwirlCinnamonRoll },
//       id: 49,
//       name: "Ocean Swirl Cinnamon Roll",
//       category: "Pastries",
//       type: "Roll",
//       price: 249,
//       inStock: true,
//       description: "Soft cinnamon spiral glazed with blue-tinted vanilla icing."
//     },
//     {
//       image: { PearlCustardPuff },
//       id: 50,
//       name: "Pearl Custard Puff",
//       category: "Pastries",
//       type: "Choux",
//       price: 235,
//       inStock: true,
//       description: "Golden choux shell filled with silky vanilla bean custard."
//     },
//     {
//       image: { DriftwoodAlmondCroissant },
//       id: 51,
//       name: "Driftwood Almond Croissant",
//       category: "Pastries",
//       type: "Croissant",
//       price: 310,
//       inStock: true,
//       description: "Twice-baked croissant filled with rich almond frangipane."
//     },
//     {
//       image: { AnchorBerryStrudel },
//       id: 52,
//       name: "Anchor Berry Strudel",
//       category: "Pastries",
//       type: "Strudel",
//       price: 299,
//       inStock: true,
//       description: "Flaky layered pastry packed with tart mixed coastal berries."
//     }
//   ],

//   // ---------- SNACKS (18 items) ----------
//   SNACKS: [
//     {
//       image: { VegPuff },
//       id: 5,
//       name: "Veg Puff",
//       category: "Snacks",
//       type: "Puff",
//       price: 125,
//       inStock: true,
//       description: "Spiced vegetable filling wrapped in flaky puff pastry."
//     },
//     {
//       image: { ChickenPuff },
//       id: 6,
//       name: "Chicken Puff",
//       category: "Snacks",
//       type: "Puff",
//       price: 151,
//       inStock: true,
//       description: "Savory chicken filling baked in golden puff pastry."
//     },
//     {
//       image: { GarlicBreadsticks },
//       id: 7,
//       name: "Garlic Breadsticks",
//       category: "Snacks",
//       type: "Breadstick",
//       price: 276,
//       inStock: true,
//       description: "Soft breadsticks brushed with garlic butter and herbs."
//     },
//     {
//       image: { CheeseSandwich },
//       id: 8,
//       name: "Cheese Sandwich",
//       category: "Snacks",
//       type: "Sandwich",
//       price: 285,
//       inStock: true,
//       description: "Grilled sandwich with melted cheese and herbs."
//     },
//     {
//       image: { CoastalVegPuff },
//       id: 31,
//       name: "Coastal Veg Puff",
//       category: "Snacks",
//       type: "Puff",
//       price: 119,
//       inStock: true,
//       description: "Spiced vegetables wrapped in crisp, golden puff pastry."
//     },
//     {
//       image: { HerbedChickenPuff },
//       id: 32,
//       name: "Herbed Chicken Puff",
//       category: "Snacks",
//       type: "Puff",
//       price: 219,
//       inStock: true,
//       description: "Tender chicken and herbs baked inside flaky puff pastry."
//     },
//     {
//       image: { GarlicButterBreadsticks },
//       id: 33,
//       name: "Garlic Butter Breadsticks",
//       category: "Snacks",
//       type: "Breadstick",
//       price: 279,
//       inStock: true,
//       description: "Soft breadsticks brushed with garlic butter and fresh herbs."
//     },
//     {
//       image: { CheeseAndHerbSandwich },
//       id: 34,
//       name: "Cheese & Herb Sandwich",
//       category: "Snacks",
//       type: "Sandwich",
//       price: 229,
//       inStock: true,
//       description: "Grilled sandwich with melted cheese, herbs, and a crisp finish."
//     },
//     {
//       image: { SmokedSalmonBagel },
//       id: 53,
//       name: "Smoked Salmon Bagel",
//       category: "Snacks",
//       type: "Bagel",
//       price: 389,
//       inStock: true,
//       description: "Toasted sesame bagel with smoked salmon, capers and dill cream cheese."
//     },
//     {
//       image: { TunaMeltCroissant },
//       id: 54,
//       name: "Tuna Melt Croissant",
//       category: "Snacks",
//       type: "Sandwich",
//       price: 349,
//       inStock: true,
//       description: "Flaky croissant filled with herbed tuna salad and melted cheddar."
//     },
//     {
//       image: { ShrimpGarlicToast },
//       id: 55,
//       name: "Shrimp Garlic Toast",
//       category: "Snacks",
//       type: "Toast",
//       price: 329,
//       inStock: true,
//       description: "Crisp sourdough slices topped with garlic butter prawns and parsley."
//     },
//     {
//       image: { CrabSaladTartlet },
//       id: 56,
//       name: "Crab Salad Tartlet",
//       category: "Snacks",
//       type: "Tartlet",
//       price: 359,
//       inStock: true,
//       description: "Savory mini pastry shells filled with creamy coastal crab salad."
//     },
//     {
//       image: { SeaSaltPretzelTwist },
//       id: 57,
//       name: "Sea Salt Pretzel Twist",
//       category: "Snacks",
//       type: "Pretzel",
//       price: 169,
//       inStock: true,
//       description: "Warm, chewy soft pretzel crusted with coarse flaky sea salt."
//     },
//     {
//       image: { KelpHerbCheeseStraws },
//       id: 58,
//       name: "Kelp & Herb Cheese Straws",
//       category: "Snacks",
//       type: "Breadstick",
//       price: 199,
//       inStock: true,
//       description: "Crispy puff pastry twists dusted with aged cheddar and sea herbs."
//     },
//     {
//       image: { FishermanFishPuff },
//       id: 59,
//       name: "Fisherman Fish Puff",
//       category: "Snacks",
//       type: "Puff",
//       price: 239,
//       inStock: true,
//       description: "Flaked spiced white fish and peppers baked in golden puff pastry."
//     },
//     {
//       image: { HarborPestoPanini },
//       id: 60,
//       name: "Harbor Pesto Panini",
//       category: "Snacks",
//       type: "Sandwich",
//       price: 299,
//       inStock: true,
//       description: "Pressed ciabatta with basil pesto, mozzarella and roasted tomatoes."
//     },
//     {
//       image: { OldBayFriesPocket },
//       id: 61,
//       name: "Old Bay Potato Pocket",
//       category: "Snacks",
//       type: "Puff",
//       price: 149,
//       inStock: true,
//       description: "Crisp turnover filled with coastal-spiced potatoes and sweet peas."
//     },
//     {
//       image: { CoastalSpinachCornQuiche },
//       id: 62,
//       name: "Coastal Spinach & Corn Quiche",
//       category: "Snacks",
//       type: "Quiche",
//       price: 265,
//       inStock: true,
//       description: "Savory custard tart with spinach, sweet corn and sea-salted crust."
//     }
//   ],

//   // ---------- WAFFLES (10 items) ----------
//   WAFFLES: [
//     {
//       image: { ClassicBelgianWaffle },
//       id: 9,
//       name: "Classic Belgian Waffle",
//       category: "Waffles",
//       type: "Belgian",
//       price: 219,
//       inStock: true,
//       description: "Crisp Belgian waffle served with maple syrup."
//     },
//     {
//       image: { ChocolateWaffle },
//       id: 10,
//       name: "Chocolate Waffle",
//       category: "Waffles",
//       type: "Sweet",
//       price: 225,
//       inStock: true,
//       description: "Waffle topped with chocolate sauce and whipped cream."
//     },
//     {
//       image: { StrawberryWaffle },
//       id: 11,
//       name: "Strawberry Waffle",
//       category: "Waffles",
//       type: "Fruit",
//       price: 329,
//       inStock: true,
//       description: "Waffle topped with fresh strawberries and cream."
//     },
//     {
//       image: { SaltedCaramelWaffle },
//       id: 63,
//       name: "Salted Caramel Drift Waffle",
//       category: "Waffles",
//       type: "Sweet",
//       price: 279,
//       inStock: true,
//       description: "Golden waffle drizzled with sea-salted caramel and whipped butter."
//     },
//     {
//       image: { OceanBlueberryWaffle },
//       id: 64,
//       name: "Ocean Blueberry Waffle",
//       category: "Waffles",
//       type: "Fruit",
//       price: 319,
//       inStock: true,
//       description: "Crisp waffle topped with blueberry compote and vanilla cream."
//     },
//     {
//       image: { CoconutLagoonWaffle },
//       id: 65,
//       name: "Coconut Lagoon Waffle",
//       category: "Waffles",
//       type: "Sweet",
//       price: 289,
//       inStock: true,
//       description: "Warm waffle with toasted coconut flakes and condensed milk drizzle."
//     },
//     {
//       image: { SeaSaltBrownieWaffle },
//       id: 66,
//       name: "Sea Salt Brownie Waffle",
//       category: "Waffles",
//       type: "Sweet",
//       price: 309,
//       inStock: true,
//       description: "Fudgy cocoa waffle topped with dark ganache and flaky sea salt."
//     },
//     {
//       image: { SunsetMangoWaffle },
//       id: 67,
//       name: "Sunset Mango Waffle",
//       category: "Waffles",
//       type: "Fruit",
//       price: 339,
//       inStock: true,
//       description: "Fresh coastal mango chunks over a crispy waffle with cream."
//     },
//     {
//       image: { PearlWhiteChocWaffle },
//       id: 68,
//       name: "Pearl White Chocolate Waffle",
//       category: "Waffles",
//       type: "Sweet",
//       price: 299,
//       inStock: true,
//       description: "Crisp waffle topped with white chocolate sauce and sugar pearls."
//     },
//     {
//       image: { HarborHoneyButterWaffle },
//       id: 69,
//       name: "Harbor Honey Butter Waffle",
//       category: "Waffles",
//       type: "Belgian",
//       price: 249,
//       inStock: true,
//       description: "Light Belgian waffle glazed with wildflower honey and salted butter."
//     }
//   ],

//   // ---------- BREADS (14 items) ----------
//   BREADS: [
//     {
//       image: { SourdoughLoaf },
//       id: 12,
//       name: "Sourdough Loaf",
//       category: "Breads",
//       type: "Artisan",
//       price: 350,
//       inStock: true,
//       description: "Crusty artisan bread with a tangy, chewy interior."
//     },
//     {
//       image: { Baguette },
//       id: 13,
//       name: "Baguette",
//       category: "Breads",
//       type: "French",
//       price: 210,
//       inStock: true,
//       description: "Classic French bread with a crisp crust and soft crumb."
//     },
//     {
//       image: { WholeWheatBread },
//       id: 14,
//       name: "Whole Wheat Bread",
//       category: "Breads",
//       type: "Sandwich",
//       price: 325,
//       inStock: true,
//       description: "Hearty sandwich loaf made with 100% whole wheat flour."
//     },
//     {
//       image: { SeaSaltFocaccia },
//       id: 25,
//       name: "Sea Salt Focaccia",
//       category: "Breads",
//       type: "Focaccia",
//       price: 199,
//       inStock: true,
//       description: "Soft rosemary focaccia finished with olive oil and sea salt."
//     },
//     {
//       image: { CoastalSourdoughLoaf },
//       id: 26,
//       name: "Coastal Sourdough Loaf",
//       category: "Breads",
//       type: "Artisan",
//       price: 349,
//       inStock: true,
//       description: "Crusty sourdough with a tangy, chewy crumb and a golden crust."
//     },
//     {
//       image: { MultigrainBaguette },
//       id: 27,
//       name: "Multigrain Baguette",
//       category: "Breads",
//       type: "French",
//       price: 249,
//       inStock: true,
//       description: "A wholesome baguette with a crisp crust and soft multigrain centre."
//     },
//     {
//       image: { SeaweedSesameLoaf },
//       id: 70,
//       name: "Seaweed Sesame Loaf",
//       category: "Breads",
//       type: "Artisan",
//       price: 329,
//       inStock: true,
//       description: "Savory loaf folded with toasted seaweed flakes and white sesame."
//     },
//     {
//       image: { DriftwoodRyeBoule },
//       id: 71,
//       name: "Driftwood Rye Boule",
//       category: "Breads",
//       type: "Artisan",
//       price: 339,
//       inStock: true,
//       description: "Deeply flavored dark rye bread with caraway seeds and crisp crust."
//     },
//     {
//       image: { SailorsHardtackRoll },
//       id: 72,
//       name: "Sailor's Sea-Salt Dinner Rolls",
//       category: "Breads",
//       type: "Roll",
//       price: 189,
//       inStock: true,
//       description: "Pack of four fluffy dinner rolls brushed with sea-salted butter."
//     },
//     {
//       image: { HarborOliveCiabatta },
//       id: 73,
//       name: "Harbor Olive Ciabatta",
//       category: "Breads",
//       type: "Ciabatta",
//       price: 259,
//       inStock: true,
//       description: "Open-crumbed Italian ciabatta studded with Mediterranean olives."
//     },
//     {
//       image: { SquidInkBrioche },
//       id: 74,
//       name: "Squid Ink Brioche Loaf",
//       category: "Breads",
//       type: "Brioche",
//       price: 369,
//       inStock: true,
//       description: "Rich, buttery brioche tinted deep black with natural squid ink."
//     },
//     {
//       image: { CoconutSweetBread },
//       id: 75,
//       name: "Coastal Coconut Sweet Bread",
//       category: "Breads",
//       type: "Sweet Bread",
//       price: 279,
//       inStock: true,
//       description: "Tender braided loaf infused with sweet coconut milk and vanilla."
//     },
//     {
//       image: { AnchorGarlicKnot },
//       id: 76,
//       name: "Anchor Garlic Knots",
//       category: "Breads",
//       type: "Roll",
//       price: 199,
//       inStock: true,
//       description: "Soft knotted dough tossed in garlic oil, parsley and flaky salt."
//     },
//     {
//       image: { TidewaterPretzelBun },
//       id: 77,
//       name: "Tidewater Pretzel Buns",
//       category: "Breads",
//       type: "Bun",
//       price: 229,
//       inStock: true,
//       description: "Dense, glossy pretzel buns perfect for coastal burgers or melts."
//     }
//   ],

//   // ---------- CAKES & CUPCAKES (15 items) ----------
//   CAKESCUPCAKES: [
//     {
//       image: { ChocolateBrownieCake },
//       id: 15,
//       name: "Chocolate Brownie Cake",
//       category: "Cakes & Cupcakes",
//       type: "Cake",
//       price: 1299,
//       inStock: true,
//       description: "Rich chocolate cake with a fudgy brownie base."
//     },
//     {
//       image: { RedVelvetCupcake },
//       id: 16,
//       name: "Red Velvet Cupcake",
//       category: "Cakes & Cupcakes",
//       type: "Cupcake",
//       price: 125,
//       inStock: true,
//       description: "Red velvet cake topped with cream cheese frosting."
//     },
//     {
//       image: { OceanBlueVelvetCake },
//       id: 28,
//       name: "Ocean Blue Velvet Cake",
//       category: "Cakes & Cupcakes",
//       type: "Cake",
//       price: 199,
//       inStock: true,
//       description: "A soft blue velvet sponge layered with cream cheese frosting."
//     },
//     {
//       image: { BlueberryCheesecake },
//       id: 29,
//       name: "Blueberry Cheesecake",
//       category: "Cakes & Cupcakes",
//       type: "Cheesecake",
//       price: 179,
//       inStock: true,
//       description: "Creamy baked cheesecake topped with fresh blueberry compote."
//     },
//     {
//       image: { ChocolateTideCake },
//       id: 30,
//       name: "Chocolate Tide Cake",
//       category: "Cakes & Cupcakes",
//       type: "Cake",
//       price: 249,
//       inStock: true,
//       description: "Rich chocolate cake with ganache waves and a fudgy centre."
//     },
//     {
//       image: { SeaGlassMacaronCake },
//       id: 78,
//       name: "Sea Glass Macaron Cake",
//       category: "Cakes & Cupcakes",
//       type: "Cake",
//       price: 1199,
//       inStock: true,
//       description: "Vanilla sponge decorated with pastel aqua buttercream and sea glass candy."
//     },
//     {
//       image: { CoralReefStrawberryCake },
//       id: 79,
//       name: "Coral Reef Strawberry Cake",
//       category: "Cakes & Cupcakes",
//       type: "Cake",
//       price: 1099,
//       inStock: true,
//       description: "Light strawberry sponge layered with pink whipped cream frosting."
//     },
//     {
//       image: { SaltedCaramelDriftCake },
//       id: 80,
//       name: "Salted Caramel Drift Cake",
//       category: "Cakes & Cupcakes",
//       type: "Cake",
//       price: 1249,
//       inStock: true,
//       description: "Moist caramel sponge finished with salted caramel drip and crunch."
//     },
//     {
//       image: { MermaidLagoonCupcake },
//       id: 81,
//       name: "Mermaid Lagoon Cupcake",
//       category: "Cakes & Cupcakes",
//       type: "Cupcake",
//       price: 149,
//       inStock: true,
//       description: "Vanilla cupcake swirled with ocean-blue frosting and sugar pearls."
//     },
//     {
//       image: { CoconutIslandCupcake },
//       id: 82,
//       name: "Coconut Island Cupcake",
//       category: "Cakes & Cupcakes",
//       type: "Cupcake",
//       price: 139,
//       inStock: true,
//       description: "Fluffy coconut sponge topped with toasted coconut buttercream."
//     },
//     {
//       image: { SeaSaltChocoCupcake },
//       id: 83,
//       name: "Sea Salt Chocolate Cupcake",
//       category: "Cakes & Cupcakes",
//       type: "Cupcake",
//       price: 145,
//       inStock: true,
//       description: "Dark chocolate cupcake filled with fudge and salted ganache."
//     },
//     {
//       image: { KeyLimeWaveCheesecake },
//       id: 84,
//       name: "Key Lime Wave Cheesecake",
//       category: "Cakes & Cupcakes",
//       type: "Cheesecake",
//       price: 229,
//       inStock: true,
//       description: "Tangy coastal lime cheesecake on a buttery graham cracker crust."
//     },
//     {
//       image: { AnchorEspressoTorte },
//       id: 85,
//       name: "Anchor Espresso Torte",
//       category: "Cakes & Cupcakes",
//       type: "Cake",
//       price: 279,
//       inStock: true,
//       description: "Flourless chocolate-espresso slice topped with whipped sea-salt cream."
//     },
//     {
//       image: { PearlVanillaBeanCake },
//       id: 86,
//       name: "Pearl Vanilla Bean Cake",
//       category: "Cakes & Cupcakes",
//       type: "Cake",
//       price: 999,
//       inStock: true,
//       description: "Classic vanilla bean celebration cake dusted with edible shimmer."
//     },
//     {
//       image: { SunsetCitrusPoundCake },
//       id: 87,
//       name: "Sunset Citrus Pound Cake",
//       category: "Cakes & Cupcakes",
//       type: "Cake",
//       price: 219,
//       inStock: true,
//       description: "Dense orange-lemon pound cake glazed with bright citrus icing."
//     }
//   ],

//   // ---------- COOKIES & BISCUITS (12 items) ----------
//   COOKIESBISCUITS: [
//     {
//       image: { ChocolateChipCookie },
//       id: 17,
//       name: "Chocolate Chip Cookie",
//       category: "Cookies & Biscuits",
//       type: "Cookie",
//       price: 125,
//       inStock: true,
//       description: "Soft-baked cookie loaded with chocolate chips."
//     },
//     {
//       image: { ButterBiscuit },
//       id: 18,
//       name: "Butter Biscuit",
//       category: "Cookies & Biscuits",
//       type: "Biscuit",
//       price: 195,
//       inStock: true,
//       description: "Crisp, buttery biscuit with a light sweetness."
//     },
//     {
//       image: { SeaSaltChocoChunkCookie },
//       id: 88,
//       name: "Sea Salt Choco Chunk Cookie",
//       category: "Cookies & Biscuits",
//       type: "Cookie",
//       price: 145,
//       inStock: true,
//       description: "Gooey dark chocolate chunk cookie topped with flaky sea salt."
//     },
//     {
//       image: { CoconutMacaroonCookie },
//       id: 89,
//       name: "Coconut Macaroon",
//       category: "Cookies & Biscuits",
//       type: "Cookie",
//       price: 155,
//       inStock: true,
//       description: "Golden toasted coconut mounds dipped in rich dark chocolate."
//     },
//     {
//       image: { StarfishSugarCookie },
//       id: 90,
//       name: "Starfish Sugar Cookie",
//       category: "Cookies & Biscuits",
//       type: "Cookie",
//       price: 135,
//       inStock: true,
//       description: "Crisp starfish-shaped sugar cookie with pastel royal icing."
//     },
//     {
//       image: { SeashellShortbread },
//       id: 91,
//       name: "Seashell Shortbread",
//       category: "Cookies & Biscuits",
//       type: "Biscuit",
//       price: 175,
//       inStock: true,
//       description: "Melt-in-your-mouth butter shortbread stamped into shell molds."
//     },
//     {
//       image: { AnchorGingerbreadBiscuit },
//       id: 92,
//       name: "Anchor Gingerbread Biscuit",
//       category: "Cookies & Biscuits",
//       type: "Biscuit",
//       price: 140,
//       inStock: true,
//       description: "Spiced molasses and ginger biscuit cut into anchor shapes."
//     },
//     {
//       image: { DriftwoodOatmealCookie },
//       id: 93,
//       name: "Driftwood Oatmeal Cookie",
//       category: "Cookies & Biscuits",
//       type: "Cookie",
//       price: 130,
//       inStock: true,
//       description: "Chewy spiced oat cookie with raisins and brown sugar."
//     },
//     {
//       image: { SandDollarSnickerdoodle },
//       id: 94,
//       name: "Sand Dollar Snickerdoodle",
//       category: "Cookies & Biscuits",
//       type: "Cookie",
//       price: 139,
//       inStock: true,
//       description: "Soft cinnamon-sugar cookie with a delicate crisp edge."
//     },
//     {
//       image: { HarborAlmondBiscotti },
//       id: 95,
//       name: "Harbor Almond Biscotti",
//       category: "Cookies & Biscuits",
//       type: "Biscuit",
//       price: 165,
//       inStock: true,
//       description: "Twice-baked crunchy almond biscuit made for dipping in coffee."
//     },
//     {
//       image: { SaltedCaramelThumbprint },
//       id: 96,
//       name: "Salted Caramel Thumbprint",
//       category: "Cookies & Biscuits",
//       type: "Cookie",
//       price: 159,
//       inStock: true,
//       description: "Tender shortbread cookie filled with gooey sea-salted caramel."
//     },
//     {
//       image: { OceanSprinkleButterCookie },
//       id: 97,
//       name: "Ocean Sprinkle Butter Cookie",
//       category: "Cookies & Biscuits",
//       type: "Cookie",
//       price: 129,
//       inStock: true,
//       description: "Soft vanilla butter cookie rolled in blue and white pearl sprinkles."
//     }
//   ],

//   // ---------- MUFFINS & DONUTS (12 items) ----------
//   MUFFINSDONUTS: [
//     {
//       image: { BlueberryMuffin },
//       id: 19,
//       name: "Blueberry Muffin",
//       category: "Muffins & Donuts",
//       type: "Muffin",
//       price: 210,
//       inStock: true,
//       description: "Moist muffin packed with fresh blueberries."
//     },
//     {
//       image: { GlazedDonut },
//       id: 20,
//       name: "Glazed Donut",
//       category: "Muffins & Donuts",
//       type: "Donut",
//       price: 120,
//       inStock: true,
//       description: "Light yeast donut coated in a sweet sugar glaze."
//     },
//     {
//       image: { SeaSaltCaramelDonut },
//       id: 98,
//       name: "Sea Salt Caramel Donut",
//       category: "Muffins & Donuts",
//       type: "Donut",
//       price: 149,
//       inStock: true,
//       description: "Fluffy ring donut dipped in salted caramel glaze."
//     },
//     {
//       image: { OceanGlazedDonut },
//       id: 99,
//       name: "Ocean Wave Glazed Donut",
//       category: "Muffins & Donuts",
//       type: "Donut",
//       price: 139,
//       inStock: true,
//       description: "Airy yeast donut topped with swirled blue vanilla icing."
//     },
//     {
//       image: { CoconutSnowDonut },
//       id: 100,
//       name: "Coconut Snow Donut",
//       category: "Muffins & Donuts",
//       type: "Donut",
//       price: 145,
//       inStock: true,
//       description: "Glazed donut coated generously in fine toasted coconut."
//     },
//     {
//       image: { SunsetOrangeMuffin },
//       id: 101,
//       name: "Sunset Orange Muffin",
//       category: "Muffins & Donuts",
//       type: "Muffin",
//       price: 195,
//       inStock: true,
//       description: "Bright citrus muffin scented with fresh orange zest."
//     },
//     {
//       image: { CoastalChocoChipMuffin },
//       id: 102,
//       name: "Coastal Choco Chip Muffin",
//       category: "Muffins & Donuts",
//       type: "Muffin",
//       price: 205,
//       inStock: true,
//       description: "Tall bakery-style muffin loaded with dark chocolate chips."
//     },
//     {
//       image: { KeyLimeGlazedDonut },
//       id: 103,
//       name: "Key Lime Glazed Donut",
//       category: "Muffins & Donuts",
//       type: "Donut",
//       price: 155,
//       inStock: true,
//       description: "Tangy lime-glazed donut sprinkled with graham cracker crumbs."
//     },
//     {
//       image: { BananaDriftMuffin },
//       id: 104,
//       name: "Banana Drift Muffin",
//       category: "Muffins & Donuts",
//       type: "Muffin",
//       price: 189,
//       inStock: true,
//       description: "Moist banana walnut muffin topped with cinnamon streusel."
//     },
//     {
//       image: { SaltedDarkChocoDonut },
//       id: 105,
//       name: "Salted Dark Choco Donut",
//       category: "Muffins & Donuts",
//       type: "Donut",
//       price: 159,
//       inStock: true,
//       description: "Rich cocoa cake donut topped with dark ganache and sea salt."
//     },
//     {
//       image: { CoralBerryMuffin },
//       id: 106,
//       name: "Coral Berry Muffin",
//       category: "Muffins & Donuts",
//       type: "Muffin",
//       price: 215,
//       inStock: true,
//       description: "Tender buttermilk muffin bursting with raspberries and strawberries."
//     },
//     {
//       image: { PearlVanillaCreamDonut },
//       id: 107,
//       name: "Pearl Vanilla Cream Donut",
//       category: "Muffins & Donuts",
//       type: "Donut",
//       price: 169,
//       inStock: true,
//       description: "Pillowy brioche donut filled with silky vanilla bean cream."
//     }
//   ]
// };

// export default bakeryProducts;