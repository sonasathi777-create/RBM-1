export type ProjectStory = {
  headline: string;
  intro: string;
  directionTitle: string;
  direction: string;
  statement: string;
  accent: string;
  craft: { title: string; text: string }[];
};

export const projectStories: Record<string, ProjectStory> = {
  "wow-ecom": {
    headline: "Big flavour. Ready for the digital shelf.",
    intro: "Wow Ecom brings together ecommerce artwork across the Wow! portfolio, from packaged momos and noodles to coconut products and Coco Charge. Product compositions, range features and promotional banners sit alongside hamper communication and tote bag mockups.",
    directionTitle: "Give every product a clear place to shine.",
    direction: "Signature yellow connects the collection, while green, red and flavour-specific backdrops distinguish the products. Prominent packs, ingredient details and bold typography carry the story across product panels, wide banners and vertical creatives.",
    statement: "Every pack. Every flavour. A little more wow.",
    accent: "#f9db24",
    craft: [
      { title: "The range at a glance", text: "Consistent pack placement and colourful backgrounds connect the products while giving each flavour its own identity." },
      { title: "Details that inform", text: "Ingredient imagery, serving suggestions and product features help tell the story around each pack." },
      { title: "Across the digital shelf", text: "Wide promotional banners, product panels and vertical layouts adapt the visual language to different ecommerce formats." },
    ],
  },
  "wow-momo": {
    headline: "A little craving. A whole lot of wow.",
    intro: "Wow! Momo Instant brings its packaged momos into a colourful world of snack breaks, festive moments and everyday cravings. This collection pairs product features with illustrated city scenes, playful cultural references and social campaigns across the range.",
    directionTitle: "Make every pack part of the moment.",
    direction: "Signature yellow, bold red and expressive headlines give the collection a shared visual language. Close views of momos and prominent packs sit alongside illustrated festivities, gaming moments and cosy meals at home, keeping the product at the heart of each story.",
    statement: "Big flavour. Everyday moments. Instant wow.",
    accent: "#f9db24",
    craft: [
      { title: "The range in focus", text: "Distinctive packs, plated momos and flavour-led layouts give each variety a clear place in the collection." },
      { title: "Culture in the creative", text: "Pujo illustrations, festive greetings and playful cultural references connect product stories with shared occasions." },
      { title: "Everyday appetite", text: "Work breaks, gaming sessions and meals at home bring familiar situations into the brand's social storytelling." },
    ],
  },
  "wow-noodles": {
    headline: "Big flavour. Whenever cravings call.",
    intro: "Wow! Noodles turns instant noodle cups into stories of late nights, busy workdays and journeys. This collection brings together product launches, flavour features and playful social creatives, with every cup at the centre of the frame.",
    directionTitle: "Give every craving a colourful story.",
    direction: "Bright yellow, punchy red and bold headlines connect the collection. Product compositions sit alongside illustrated scenes, travel moments and familiar everyday settings, giving each flavour a distinct personality within a shared visual world.",
    statement: "One cup. A world of cravings.",
    accent: "#f9db24",
    craft: [
      { title: "Flavour in the spotlight", text: "Prominent packs, noodle close-ups and expressive colour give the different flavours their own place in the collection." },
      { title: "Everyday stories", text: "Late-night work, cosy evenings and travel scenes connect the cups with familiar moments of hunger." },
      { title: "A playful launch", text: "Product reveals, illustrated characters and energetic headlines bring variety to the brand's social campaigns." },
    ],
  },
  zaranj: {
    headline: "Flavour, framed with warmth.",
    intro: "Zaranj's showcase brings food, cocktails and the dining experience into one warm visual story. Dish features and culinary storytelling sit alongside portraits of service, table settings and copper-toned interiors.",
    directionTitle: "Bring the whole table into the story.",
    direction: "Ochre, cream and deep green connect editorial food stories with atmospheric photography. Copper vessels, close views of preparation and moments from the dining room give the collection a sense of craft and hospitality.",
    statement: "From the kitchen to the table. A story to savour.",
    accent: "#cc9a4e",
    craft: [
      { title: "Food with a story", text: "Dish photography and editorial layouts connect individual plates with the culinary stories behind them." },
      { title: "Warmth in the details", text: "Copper vessels, rich food textures and warm light create a consistent visual thread across the collection." },
      { title: "Hospitality in focus", text: "Service portraits, dining moments and interior details bring the people and atmosphere into the brand's story." },
    ],
  },
  impakto: {
    headline: "Every step. A little more impact.",
    intro: "Impakto's collection brings footwear into a world of movement, colour and everyday style. Gravity product creatives and slides sit alongside sports-inspired fashion photography and two films, giving each pair its own moment in the frame.",
    directionTitle: "Put movement at the centre of the story.",
    direction: "Tennis rackets, scattered balls and athletic poses bring energy to the photographs. Saturated lighting and colourful sets give the shoes a bold stage, while focused product layouts reveal the shapes and details of the Gravity and slides collections.",
    statement: "Made to move. Styled to stand out.",
    accent: "#c9e86c",
    craft: [
      { title: "Product in focus", text: "Close framing and considered compositions give footwear silhouettes, textures and details room to stand out." },
      { title: "Energy in every frame", text: "Sports props, expressive poses and colourful lighting connect the shoes with movement and personal style." },
      { title: "The collection in motion", text: "Two films extend the collection beyond photography, bringing another dimension to the brand's visual story." },
    ],
  },
  "b-sirkar": {
    headline: "Gold in the details. Character in every frame.",
    intro: "B. Sirkar's collection brings intricate gold ornaments, gemstone accents and jewellery portraits into one visual story. Product photography sits alongside social creatives, showroom imagery and two reels, connecting the details of individual pieces with the experience around them.",
    directionTitle: "Let every detail catch the light.",
    direction: "Warm gold, rich red fabric and deep neutral backgrounds give the jewellery space to stand out. Close framing reveals ornamental detail, while portrait imagery and showroom photographs connect individual pieces with the wider world of the brand.",
    statement: "A closer look. A lasting impression.",
    accent: "#d8ba83",
    craft: [
      { title: "The piece in focus", text: "Close-up photography brings goldwork, gemstones and the fine details of each ornament into the foreground." },
      { title: "A consistent visual story", text: "Warm tones, rich backdrops and considered layouts connect jewellery portraits with product-led social creatives." },
      { title: "The collection in motion", text: "Two reels and showroom imagery extend the collection beyond still artwork, adding movement and a sense of place." },
    ],
  },
  caldera: {
    headline: "Calcutta spirit. Craft with character.",
    intro: "Caldera brings craft beer into a world of good company, city pride and playful conversation. This collection pairs product-led artwork with illustrated characters, social moments and a brand film, giving the beer a personality beyond the bottle.",
    directionTitle: "Give the craft a character of its own.",
    direction: "Golden yellow, bold black type and a sunglasses-wearing bear connect the collection. Playful beer-belly stories sit alongside Caldera Blue, Calcutta landmarks and scenes of friends gathering, moving between illustration and photography while keeping the product in focus.",
    statement: "A taste of Calcutta. A reason to gather.",
    accent: "#f2c52d",
    craft: [
      { title: "A playful personality", text: "An expressive bear and tongue-in-cheek headlines give the beer stories a distinctive, light-hearted voice." },
      { title: "Craft in the frame", text: "Bottles and signature glasses anchor the compositions, with golden yellow and blue keeping the products recognisable." },
      { title: "Made for good company", text: "City references, sunset scenes and game-night moments connect the beer with the occasions people share." },
    ],
  },
  "wow-kulfi": {
    headline: "A little nostalgia. A whole lot of summer.",
    intro: "Wow Kulfi’s collection brings summer treats and familiar memories into a bright, playful world. Flavour-led artwork sits alongside illustrated family moments, street scenes and a summer campaign reel, connecting the joy of kulfi with everyday occasions.",
    directionTitle: "Give every flavour a moment in the sun.",
    direction: "A signature pink backdrop connects colourful product compositions, playful headlines and illustrated stories. Mango, traditional flavours and seasonal moments each bring their own character, while shared colour and typography keep the collection recognisable.",
    statement: "Familiar flavours. Fresh memories. A little wow.",
    accent: "#f3a1cb",
    craft: [
      { title: "Flavour at the centre", text: "Kulfi, mango and traditional dessert flavours lead the layouts, with bright colour and generous product imagery." },
      { title: "Memories, illustrated", text: "Family moments and everyday scenes bring an affectionate, nostalgic voice to the brand’s social storytelling." },
      { title: "Summer in motion", text: "A seasonal campaign reel extends the playful visual world from still artwork into video." },
    ],
  },
  "1937": {
    headline: "Old Calcutta. A fresh place at the table.",
    intro: "1937 brings bakery, coffeehouse and cocktail bar stories together through the flavours and atmosphere of Calcutta. This collection pairs cabin classics, in-house desserts and coffee with the warmth of the dining room and films that bring its character to life.",
    directionTitle: "Give the city’s food memories a new expression.",
    direction: "Forest green, cream and terracotta connect editorial layouts with rich food photography. Stamp borders, newspaper-inspired compositions and expressive type carry stories of familiar dishes, while interior details and people give the collection a welcoming rhythm.",
    statement: "From Calcutta, with love. Made for a new generation.",
    accent: "#e8e1d5",
    craft: [
      { title: "Food with a story", text: "Cabin classics, pastries and coffee lead the imagery, connecting individual menu items with the wider story of the coffeehouse." },
      { title: "A familiar visual language", text: "Green, cream and terracotta unite vintage-inspired typography, stamp details and contemporary food compositions." },
      { title: "The coffeehouse in motion", text: "Films sit alongside dining-room details and social creatives, bringing people, atmosphere and food into the same collection." },
    ],
  },
  amber: {
    headline: "A legacy of flavour. A story in every frame.",
    intro: "Established in 1959, Amber brings food, cocktails and the art of gathering into one warm visual world. This collection moves from the atmosphere of its dining room to the detail of its dishes, drinks and the people behind them.",
    directionTitle: "Bring a familiar legacy into the feed.",
    direction: "Cream and gold meet rich food photography, expressive typography and the warmth of the restaurant. Menu stories, cocktail features and moments from the kitchen connect Amber’s heritage with an inviting social presence.",
    statement: "Where every plate carries the comfort of years.",
    accent: "#f2e7c8",
    craft: [
      { title: "Flavour in focus", text: "Close-ups of food and cocktails bring colour, texture and the details of each serving to the foreground." },
      { title: "Heritage in the details", text: "Amber’s established identity, warm palette and considered typography connect the creative across the collection." },
      { title: "The people behind the plate", text: "Kitchen portraits and dining moments give the menu a human story, alongside the dishes and drinks." },
    ],
  },
  "wow-china": {
    headline: "Big flavour. A world to explore.",
    intro: "Noodles, familiar favourites, and dishes from across Asia come together in this collection for Wow China. Bold food creatives sit alongside everyday dining moments and video stories.",
    directionTitle: "Give every craving a place in the feed.",
    direction: "A strong red palette connects playful headlines, food close-ups, and travel-inspired menu stories. Portraits of diners bring a different perspective, while video adds movement to the collection.",
    statement: "A little curiosity. A lot of flavour.", accent: "#e8453c",
    craft: [
      { title: "Food in focus", text: "Noodles, sides, and sharing plates lead the compositions, with texture and detail close to the camera." },
      { title: "A recognisable red", text: "Bold colour and expressive typography connect individual dishes with the wider brand." },
      { title: "Stories across Asia", text: "Postcards, landmarks, and menu features bring a sense of discovery to the food." },
    ],
  },
  anjohn: {
    headline: "Salon style. A signature of its own.",
    intro: "For A N John Salons & Academy, hair, beauty and education share one visual world. This collection brings together salon grids, academy stories, nail creatives and seasonal campaigns.",
    directionTitle: "Let the craft take centre stage.",
    direction: "Neutral tones and considered typography give hair and beauty imagery room to stand out. Editorial grids sit alongside playful reminders, while seasonal designs introduce softer colour and a more personal voice.",
    statement: "Every detail is part of the style.", accent: "#c9c3b9",
    craft: [
      { title: "Style across the grid", text: "Coordinated layouts connect salon imagery, products and everyday brand messages." },
      { title: "Beauty in the details", text: "Hair, nails and academy stories each have space within the wider brand identity." },
      { title: "Seasonal stories", text: "Occasion-led artwork brings a personal voice to the salon and academy brand." },
    ],
  },
  "flavours-of-india": {
    headline: "A feast for the eyes. A reason to stay.",
    intro: "Food has a story before the first bite. For Flavours of India, this collection brings dishes, drinks and festive moments into a visual world built around appetite and discovery.",
    directionTitle: "Let the food do the talking.",
    direction: "Rich close-ups, expressive typography and carefully layered compositions give each dish its own moment. Familiar flavours meet a fresh presentation, with seasonal stories sitting naturally alongside everyday menu favourites.",
    statement: "Before the first bite, there is a first look.", accent: "#e8dcc0",
    craft: [{ title: "Appetite in the frame", text: "Texture, colour and detail keep the food at the centre of each composition." }, { title: "A voice on the menu", text: "Headlines and layouts give individual dishes a personality of their own." }, { title: "Room for every occasion", text: "Seasonal creatives extend the same visual language across celebrations and everyday moments." }],
  },
  hideaway: {
    headline: "A little escape. A lot to come back for.",
    intro: "A café is as much about how it feels as what it serves. Hideaway’s creative collection moves between coffee, comfort food and the moments that make a place feel like yours.",
    directionTitle: "Bring the café feeling into the feed.",
    direction: "Warm tones, layered layouts and generous food imagery carry the atmosphere beyond the café. Menu stories and event creatives share a relaxed, welcoming character while giving each occasion a distinct expression.",
    statement: "More than a menu. A mood you can step into.", accent: "#f2e7c8",
    craft: [{ title: "Warmth by design", text: "Colour and composition create a comfortable backdrop for coffee and food stories." }, { title: "Everyday invitations", text: "Menu-led content gives small café moments a place in the brand’s communication." }, { title: "A changing rhythm", text: "Event announcements add a different tempo while keeping the brand recognisable." }],
  },
  kinkys: {
    headline: "Big flavour. Bigger personality.",
    intro: "Some food asks for a quiet introduction. Kinky’s calls for something louder. This collection pairs indulgent food imagery with an expressive visual voice that enjoys getting a little messy.",
    directionTitle: "Make room for a little attitude.",
    direction: "Bold colour, direct headlines and close-up food imagery set the tone. The layouts give each product space to be the hero, with playful details that carry the brand’s character from one creative to the next.",
    statement: "Good taste does not have to play it safe.", accent: "#ef4540",
    craft: [{ title: "Food up close", text: "Tight framing keeps texture and indulgence in full view." }, { title: "Words with bite", text: "Short, playful copy works with the imagery to express the brand’s personality." }, { title: "Unmissable colour", text: "A bold visual palette ties individual menu creatives into one recognisable world." }],
  },
  "the-paw-story": {
    headline: "Little paws. Plenty of personality.",
    intro: "The Paw Story’s world starts with the animals and the people who care for them. Portraits, grooming communication and playful details come together in a collection with affection at its centre.",
    directionTitle: "Put a little care into every detail.",
    direction: "Expressive pet photography leads the layouts, supported by approachable typography and light-hearted graphic elements. Care information and promotional messages stay clear without losing the warmth of the brand.",
    statement: "Every little face has a story of its own.", accent: "#f2b6ba",
    craft: [{ title: "Personality first", text: "Pet portraits give the creative its expression and emotional centre." }, { title: "Care, made clear", text: "Service information is organised into friendly, easy-to-read compositions." }, { title: "A playful thread", text: "Colour and illustration connect promotional messages with everyday brand content." }],
  },
  turtle: {
    headline: "Everyday style. A different point of view.",
    intro: "Clothing is part of how people move through the world. Turtle’s collection brings fashion imagery, collection stories and occasion-led communication into a cohesive visual presentation.",
    directionTitle: "Give the clothes space to speak.",
    direction: "The creative balances product detail with the wider feeling of a collection. Considered layouts, image-led storytelling and restrained typography let the fashion lead while keeping campaign and promotional information easy to follow.",
    statement: "Style lives in the details you choose to notice.", accent: "#cbd1c5",
    craft: [{ title: "The collection in focus", text: "Fashion imagery establishes the mood and keeps the clothing central." }, { title: "A consistent wardrobe", text: "Shared layout choices connect different looks and occasions." }, { title: "Clarity in the campaign", text: "Promotional details sit within the creative without overwhelming the visual story." }],
  },
  utsav: {
    headline: "A place to gather. A feeling to remember.",
    intro: "Hospitality brings together spaces, occasions and people. For Utsav Hotel & Banquet, the creative collection explores that connection through identity, festive communication and stories of celebration.",
    directionTitle: "Make every occasion feel considered.",
    direction: "Cultural cues, thoughtful typography and occasion-led compositions create a welcoming visual language. Identity explorations sit alongside festive creatives, connecting the character of the venue with the moments it hosts.",
    statement: "The best celebrations begin with a warm welcome.", accent: "#dbccac",
    craft: [{ title: "A sense of place", text: "Identity elements establish a visual foundation for the hotel and banquet experience." }, { title: "Culture in the details", text: "Festive themes connect the communication to the occasions being celebrated." }, { title: "An open invitation", text: "Clear, welcoming compositions bring venue stories and seasonal messages together." }],
  },
};
