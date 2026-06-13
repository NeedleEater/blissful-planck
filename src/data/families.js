export const familiesData = [
  {
    id: "lowe",
    familyName: "Lowe Family",
    location: "Elk Ridge, Utah",
    lat: 40.0163,
    lng: -111.6841,
    members: ["Spencer", "Amanda", "Thomas", "Collin"],
    color: "#ff6b6b", // Playful Coral Red
    emoji: "⛰️",
    description: "Nestled right by the gorgeous Rocky Mountains, the Lowe family loves high-altitude adventures, crisp mountain air, and hiking together!",
    synopsis: "Elk Ridge is a cozy city in Utah perched high on the hills. It is famous for its stunning views of Utah Valley, wildlife visitors like deer, and cold, snowy winters perfect for building snowmen!",
    favorites: [
      { text: "Hiking the scenic trails around Mount Nebo", icon: "🥾" },
      { text: "Eating sweet, fresh Utah peaches in the summer", icon: "🍑" },
      { text: "Sledding down the steep snowy hills in winter", icon: "🛷" }
    ]
  },
  {
    id: "hopkins",
    familyName: "Hopkins Family",
    location: "Post Falls, Idaho",
    lat: 47.7121,
    lng: -116.9482,
    members: ["Grandpa", "Grandma"],
    color: "#4dadf7", // Soft Blue
    emoji: "🌲",
    description: "Grandpa and Grandma live in the beautiful, tall green pine trees of Idaho, where they love gardening and welcoming family visitors!",
    synopsis: "Post Falls is located near the spectacular Spokane River and is surrounded by forests and lakes. It is a wonderland for outdoor activities, with giant waterfalls and beautiful parks.",
    favorites: [
      { text: "Growing beautiful flowers in the garden", icon: "🌸" },
      { text: "Boating and fishing on Lake Coeur d'Alene", icon: "🛶" },
      { text: "Baking and eating delicious wild huckleberry pie", icon: "🥧" }
    ]
  },
  {
    id: "cheyney",
    familyName: "Cheyney Family",
    location: "Santa Rita, Guam",
    lat: 13.3861,
    lng: 144.6723,
    members: ["Stephen", "Rena", "Leo", "Mira"],
    color: "#ff8787", // Pastel Red/Pink
    emoji: "🏝️",
    description: "Living on a sunny tropical island, the Cheyney family enjoys warm ocean breezes, building sandcastles, and swimming in crystal clear waters!",
    synopsis: "Santa Rita is a beautiful, peaceful village in southwestern Guam. It is famous for being near Mount Lamlam—the tallest mountain in the world when measured from the deep ocean floor!—and scenic waterfalls.",
    favorites: [
      { text: "Hiking up Mount Lamlam for breathtaking 360-degree island views", icon: "🥾" },
      { text: "Splashing and cooling off at the beautiful Namo Falls", icon: "🌊" },
      { text: "Eating yummy coconut candy and Chamorro BBQ at village fiestas", icon: "🥥" }
    ]
  },
  {
    id: "ray",
    familyName: "Ray Family",
    location: "Helena, Montana",
    lat: 46.5891,
    lng: -112.0391,
    members: ["Josh", "Elisha", "Logan", "Charles", "Hazel"],
    color: "#51cf66", // Bubbly Green
    emoji: "🤠",
    description: "The Ray family lives in the historical gold-rush country of Montana, surrounded by grand wilderness and wildlife!",
    synopsis: "Helena is the capital city of Montana, surrounded by rolling hills and ancient gold mines. It features the massive Mount Helena right in the city's backyard!",
    favorites: [
      { text: "Hiking up to the peak of Mount Helena", icon: "⛰️" },
      { text: "Cooling off with sweet treats from local ice cream parlors", icon: "🍦" },
      { text: "Spotting wild elk and deer wandering through the forests", icon: "🦌" }
    ]
  },
  {
    id: "jordan-hopkins",
    familyName: "Jordan Hopkins Family",
    location: "Post Falls, Idaho",
    // Slightly offset the latitude/longitude from Grandpa & Grandma (47.7121, -116.9482)
    // so that the markers on the globe don't directly overlap, allowing kids to click both!
    lat: 47.7240,
    lng: -116.9320,
    members: ["Jordan"],
    color: "#fcc419", // Warm Gold
    emoji: "🚴",
    description: "Jordan lives in the gorgeous state of Idaho, enjoying the scenic mountain views, rivers, and bike paths!",
    synopsis: "Post Falls sits between Coeur d'Alene and Spokane, making it a perfect spot for adventuring. It features the Q'emiln Park, a favorite spot for hiking and climbing.",
    favorites: [
      { text: "Biking down the long Centennial Trail by the river", icon: "🚴" },
      { text: "Climbing rock faces and hiking at Q'emiln Park", icon: "🧗" },
      { text: "Eating yummy burgers at local favorite spots", icon: "🍔" }
    ]
  }
];
