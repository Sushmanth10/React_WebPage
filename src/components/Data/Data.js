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
      price: "₹399",
      inStock: true,
      description: "Silky espresso, steamed milk and a delicate sea-salt finish."
    },
    {
      image: {SunsetColdBrew},
      id: 22,
      name: "Sunset Cold Brew",
      category: "Coffee",
      type: "Cold Brew",
      price: "₹449",
      inStock: true,
      description: "Slow-steeped coffee with vanilla cream and orange zest."
    },
    {
      image: {CoconutMocha},
      id: 23,
      name: "Coconut Mocha",
      category: "Coffee",
      type: "Mocha",
      price: "₹349",
      inStock: true,
      description: "Rich chocolate and espresso softened with creamy coconut."
    },
    {
      image: {CoastalCappuccino},
      id: 24,
      name: "Coastal Cappuccino",
      category: "Coffee",
      type: "Cappuccino",
      price: "₹279",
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
      price: "375",
      inStock: true,
      description: "Flaky, golden layers made with real butter."
    },
    {
      image: {CheeseDanish},
      id: 2,
      name: "Cheese Danish",
      category: "Pastries",
      type: "Danish",
      price: 4.50,
      inStock: true,
      description: "Flaky pastry filled with creamy sweet cheese."
    },
    {
      image: {AppleTurnover},
      id: 3,
      name: "Apple Turnover",
      category: "Pastries",
      type: "Turnover",
      price: 4.25,
      inStock: true,
      description: "Spiced apple filling folded in crisp puff pastry."
    },
    {
      image: {ChocolateEclairs},
      id: 4,
      name: "Chocolate Éclair",
      category: "Pastries",
      type: "Choux",
      price: 4.95,
      inStock: true,
      description: "Choux pastry filled with cream and topped with chocolate."
    },
    {
      image: {MorningCroissant},
      id: 35,
      name: "Morning Croissant",
      category: "Pastries",
      type: "Croissant",
      price: "₹349",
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
      price: 2.95,
      inStock: true,
      description: "Spiced vegetable filling wrapped in flaky puff pastry."
    },
    {
      image: {ChickenPuff},
      id: 6,
      name: "Chicken Puff",
      category: "Snacks",
      type: "Puff",
      price: 3.50,
      inStock: true,
      description: "Savory chicken filling baked in golden puff pastry."
    },
    {
      image: {GarlicBreadsticks},
      id: 7,
      name: "Garlic Breadsticks",
      category: "Snacks",
      type: "Breadstick",
      price: 4.95,
      inStock: true,
      description: "Soft breadsticks brushed with garlic butter and herbs."
    },
    {
      image: {CheeseSandwich},
      id: 8,
      name: "Cheese Sandwich",
      category: "Snacks",
      type: "Sandwich",
      price: 5.25,
      inStock: true,
      description: "Grilled sandwich with melted cheese and herbs."
    },
    {
      image: {CoastalVegPuff},
      id: 31,
      name: "Coastal Veg Puff",
      category: "Snacks",
      type: "Puff",
      price: 149,
      inStock: true,
      description: "Spiced vegetables wrapped in crisp, golden puff pastry."
    },
    {
      image: {HerbedChickenPuff},
      id: 32,
      name: "Herbed Chicken Puff",
      category: "Snacks",
      type: "Puff",
      price: 189,
      inStock: true,
      description: "Tender chicken and herbs baked inside flaky puff pastry."
    },
    {
      image: {GarlicButterBreadsticks},
      id: 33,
      name: "Garlic Butter Breadsticks",
      category: "Snacks",
      type: "Breadstick",
      price: 199,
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
      price: 6.50,
      inStock: true,
      description: "Crisp Belgian waffle served with maple syrup."
    },
    {
      image: {ChocolateWaffle},
      id: 10,
      name: "Chocolate Waffle",
      category: "Waffles",
      type: "Sweet",
      price: 7.25,
      inStock: true,
      description: "Waffle topped with chocolate sauce and whipped cream."
    },
    {
      image: {StrawberryWaffle},
      id: 11,
      name: "Strawberry Waffle",
      category: "Waffles",
      type: "Fruit",
      price: 7.50,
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
      price: 6.50,
      inStock: true,
      description: "Crusty artisan bread with a tangy, chewy interior."
    },
    {
      image: {Baguette},
      id: 13,
      name: "Baguette",
      category: "Breads",
      type: "French",
      price: 4.00,
      inStock: true,
      description: "Classic French bread with a crisp crust and soft crumb."
    },
    {
      image: {WholeWheatBread},
      id: 14,
      name: "Whole Wheat Bread",
      category: "Breads",
      type: "Sandwich",
      price: 5.25,
      inStock: true,
      description: "Hearty sandwich loaf made with 100% whole wheat flour."
    },
    {
      image: {SeaSaltFocaccia},
      id: 25,
      name: "Sea Salt Focaccia",
      category: "Breads",
      type: "Focaccia",
      price: 299,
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
      price: 14.99,
      inStock: true,
      description: "Rich chocolate cake with a fudgy brownie base."
    },
    {
      image: {RedVelvetCupcake},
      id: 16,
      name: "Red Velvet Cupcake",
      category: "Cakes & Cupcakes",
      type: "Cupcake",
      price: 3.25,
      inStock: true,
      description: "Red velvet cake topped with cream cheese frosting."
    },
    {
      image: {OceanBlueVelvetCake},
      id: 28,
      name: "Ocean Blue Velvet Cake",
      category: "Cakes & Cupcakes",
      type: "Cake",
      price: 399,
      inStock: true,
      description: "A soft blue velvet sponge layered with cream cheese frosting."
    },
    {
      image: {BlueberryCheesecake},
      id: 29,
      name: "Blueberry Cheesecake",
      category: "Cakes & Cupcakes",
      type: "Cheesecake",
      price: 379,
      inStock: true,
      description: "Creamy baked cheesecake topped with fresh blueberry compote."
    },
    {
      image: {ChocolateTideCake},
      id: 30,
      name: "Chocolate Tide Cake",
      category: "Cakes & Cupcakes",
      type: "Cake",
      price: 349,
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
      price: 2.25,
      inStock: true,
      description: "Soft-baked cookie loaded with chocolate chips."
    },
    {
      image: {ButterBiscuit},
      id: 18,
      name: "Butter Biscuit",
      category: "Cookies & Biscuits",
      type: "Biscuit",
      price: 1.95,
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
      price: 3.50,
      inStock: true,
      description: "Moist muffin packed with fresh blueberries."
    },
    {
      image: {GlazedDonut},
      id: 20,
      name: "Glazed Donut",
      category: "Muffins & Donuts",
      type: "Donut",
      price: 2.50,
      inStock: true,
      description: "Light yeast donut coated in a sweet sugar glaze."
    }
  ]
};

export default bakeryProducts;