const fortyNiners = {
  name: "San Francisco 49ers",
  subtitle: "2025 regular season",
  stats: [
    ["Record", "12-5"],
    ["Points per game", "25.7"],
    ["Opponent points per game", "21.8"],
    ["Rushing yards per game", "106.9"],
    ["Passing yards per game", "254.0"],
    ["Third-down rate", "49.8%"],
    ["Sacks", "27"],
    ["Turnover ratio", "-6"],
  ],
  players: [
    {
      name: "Brock Purdy",
      position: "QB",
      games: "9",
      stats: "2,167 pass yds · 20 TD · 10 INT · 100.5 rating",
    },
    {
      name: "Christian McCaffrey",
      position: "RB",
      games: "17",
      stats: "1,202 rush yds · 924 rec yds · 17 total TD",
    },
    {
      name: "George Kittle",
      position: "TE",
      games: "11",
      stats: "57 rec · 628 yds · 7 TD",
    },
    {
      name: "Jauan Jennings",
      position: "WR",
      games: "15",
      stats: "55 rec · 643 yds · 9 TD",
    },
    {
      name: "Ricky Pearsall",
      position: "WR",
      games: "9",
      stats: "36 rec · 528 yds · 0 TD",
    },
    {
      name: "Fred Warner",
      position: "LB",
      games: "6",
      stats: "51 tackles · 2 FF",
    },
    {
      name: "Nick Bosa",
      position: "EDGE",
      games: "3",
      stats: "17 tackles · 2 sacks · 2 FF",
    },
    {
      name: "Deommodore Lenoir",
      position: "CB",
      games: "17",
      stats: "61 tackles · 5 PD · 2 INT",
    },
  ],
};

const archetypes = {
  balance: {
    summary:
      "This team profile wins with balanced offense, complementary defense, and fewer self-inflicted mistakes than the 49ers showed in 2025.",
    analysis: [
      {
        title: "Balance keeps the offense on script",
        body:
          "Compared with the 49ers, this style puts less weekly stress on the quarterback by keeping the run game and pass game in healthier balance.",
      },
      {
        title: "Defense helps create cleaner possessions",
        body:
          "The 49ers often had to drive the length of the field. This profile typically creates shorter fields through stops, pressure, and better field-position play.",
      },
      {
        title: "Role players are easier to deploy",
        body:
          "This kind of team structure gets more efficient production from secondary targets and rotational defenders than San Francisco did in 2025.",
      },
      {
        title: "The style is more stable week to week",
        body:
          "When one star has an off day, the framework still works. That was not always true for the 49ers.",
      },
    ],
    concepts: [
      {
        tag: "Offense",
        title: "Condensed play-action shots",
        body:
          "Use tighter formations to create clearer throwing windows and easier leverage for intermediate and deep routes.",
        adapt: "Yankee, Sail, Flood off split-zone action",
      },
      {
        tag: "Offense",
        title: "Motion-based run menu",
        body:
          "Rebuild efficiency in the run game with more motion, pin-pull, and stress on overhang defenders.",
        adapt: "Outside zone with jet motion, toss crack, pin-pull sweep",
      },
      {
        tag: "Defense",
        title: "Simulated pressure package",
        body:
          "Create pressure without exposing the secondary by presenting five or six at the line but rushing four.",
        adapt: "Nickel creeper, mugged A-gap sim pressure, tackle-end stunts",
      },
    ],
    actions: [
      "Restore offensive balance so the 49ers are not overly dependent on dropback efficiency.",
      "Build a pressure plan that creates easier possessions for the offense.",
      "Use more role-flexible formations for complementary receivers.",
    ],
  },
  power: {
    summary:
      "This team profile is more physical than the 49ers at the line of scrimmage and stresses defenses with force before finesse.",
    analysis: [
      {
        title: "Power football changes the math",
        body:
          "Compared with the 49ers, this style forces heavier boxes and more direct run fits, which opens later play-action windows.",
      },
      {
        title: "Short-yardage identity is firmer",
        body:
          "The 49ers can be creative, but power teams are often more inevitable in third-and-short and goal-line football.",
      },
      {
        title: "Explosives come after physical commitment",
        body:
          "The deep ball often becomes available only after the defense spends a full game respecting downhill action.",
      },
      {
        title: "Front depth matters more",
        body:
          "To match this profile, the 49ers need fresher linemen and more rotation on both sides of the ball.",
      },
    ],
    concepts: [
      {
        tag: "Offense",
        title: "Gap-scheme changeups",
        body:
          "Add more power answers when defenses overplay outside zone structure.",
        adapt: "Duo, counter, GT counter, split-flow insert",
      },
      {
        tag: "Offense",
        title: "Short-yardage package",
        body:
          "Create a more dependable identity in 3rd-and-1 and goal-line situations.",
        adapt: "QB sneak variation, tackle-over, duo from condensed sets",
      },
      {
        tag: "Defense",
        title: "Heavy red-zone fronts",
        body:
          "Use bigger bodies and firmer leverage rules near the goal line to match physical teams.",
        adapt: "Goal-line bear front, bracket on point receivers, inside-out leverage",
      },
    ],
    actions: [
      "Add more power-run complements to outside zone.",
      "Create a true short-yardage package.",
      "Build deeper front rotation to survive physical games.",
    ],
  },
  spacing: {
    summary:
      "This team profile wins more through spacing, answer-based playcalling, and drive sustainability than the 49ers did in 2025.",
    analysis: [
      {
        title: "Easy completions arrive faster",
        body:
          "Compared with the 49ers, this style uses more motion, stack alignment, and quick answers to manufacture early separation.",
      },
      {
        title: "The offense adjusts mid-drive",
        body:
          "When the defense takes away the first plan, this profile pivots faster than San Francisco usually did.",
      },
      {
        title: "Protection answers are cleaner",
        body:
          "The quarterback is asked to solve fewer impossible downs because the structure includes clearer hot and sight-adjustment answers.",
      },
      {
        title: "Situational football stays sharp",
        body:
          "Third down, red zone, and late-game management are central strengths of this profile.",
      },
    ],
    concepts: [
      {
        tag: "Offense",
        title: "Quick-game answer menu",
        body:
          "Install more fast answers for pressure and soft zone to keep the quarterback on time.",
        adapt: "Stick, spacing, snag, choice routes",
      },
      {
        tag: "Offense",
        title: "Pre-snap access creation",
        body:
          "Use stacks, bunches, and motions to create separation before the snap instead of after contact.",
        adapt: "Jet motion return, stack release slant-flat, switch verticals",
      },
      {
        tag: "Defense",
        title: "Late disguise package",
        body:
          "Counter spacing teams by changing the picture late and forcing the quarterback to reset after the snap.",
        adapt: "Late safety spin, mug-to-drop sim pressure, robber changeup",
      },
    ],
    actions: [
      "Expand Purdy's quick-game answer menu.",
      "Use more bunch, stack, and motion releases for receivers.",
      "Install a tighter third-down disguise package on defense.",
    ],
  },
  pressure: {
    summary:
      "This team profile stresses opponents with multiplicity, disguise, and pressure from multiple launch points. The 49ers can borrow pieces of that without losing their own identity.",
    analysis: [
      {
        title: "The offense attacks rules, not only matchups",
        body:
          "Compared with the 49ers, this style creates more hesitation by changing run structure and presentation week to week.",
      },
      {
        title: "The defense steals time from the quarterback",
        body:
          "The biggest gap is often pre-snap stress. These teams make the quarterback sort through more possibilities after the snap.",
      },
      {
        title: "Takeaways are part of the design",
        body:
          "This style does not just wait for mistakes. It invites them with disguise, trap looks, and crowded passing lanes.",
      },
      {
        title: "Weekly game plans feel less predictable",
        body:
          "The 49ers' core is elegant, but this kind of profile creates more opponent-specific discomfort.",
      },
    ],
    concepts: [
      {
        tag: "Offense",
        title: "Constraint plays off core looks",
        body:
          "Punish overreactions to the base offense with direct complements from the same initial picture.",
        adapt: "Leak off zone action, TE delay, backside glance, throwback screen",
      },
      {
        tag: "Defense",
        title: "Pressure from unusual launch points",
        body:
          "Do not make pass rush only an edge story. Bring stress from slot, second level, and simulated overload pictures.",
        adapt: "Slot pressure, green dog, overload bluff to four-man rush",
      },
      {
        tag: "Defense",
        title: "Takeaway coverage looks",
        body:
          "Occupy passing lanes and alter the first read with post-snap movement.",
        adapt: "Trap corner, middle-hole robber, fire-zone dropper pressure",
      },
    ],
    actions: [
      "Add more week-specific offensive constraints.",
      "Expand the disguise menu on passing downs.",
      "Make takeaways a more intentional part of the coverage plan.",
    ],
  },
};

const teamCatalog = [
  ["Arizona Cardinals", "balance"],
  ["Atlanta Falcons", "power"],
  ["Baltimore Ravens", "pressure"],
  ["Buffalo Bills", "balance"],
  ["Carolina Panthers", "balance"],
  ["Chicago Bears", "power"],
  ["Cincinnati Bengals", "spacing"],
  ["Cleveland Browns", "power"],
  ["Dallas Cowboys", "spacing"],
  ["Denver Broncos", "balance"],
  ["Detroit Lions", "power"],
  ["Green Bay Packers", "balance"],
  ["Houston Texans", "spacing"],
  ["Indianapolis Colts", "power"],
  ["Jacksonville Jaguars", "balance"],
  ["Kansas City Chiefs", "spacing"],
  ["Las Vegas Raiders", "balance"],
  ["Los Angeles Chargers", "spacing"],
  ["Los Angeles Rams", "spacing"],
  ["Miami Dolphins", "spacing"],
  ["Minnesota Vikings", "pressure"],
  ["New England Patriots", "balance"],
  ["New Orleans Saints", "balance"],
  ["New York Giants", "power"],
  ["New York Jets", "pressure"],
  ["Philadelphia Eagles", "power"],
  ["Pittsburgh Steelers", "pressure"],
  ["Seattle Seahawks", "balance"],
  ["Tampa Bay Buccaneers", "balance"],
  ["Tennessee Titans", "power"],
  ["Washington Commanders", "pressure"],
];

const poachTargets = {
  "Arizona Cardinals": {
    starter: {
      name: "Budda Baker",
      role: "Starter fit",
      reason:
        "A tone-setting safety who would raise the 49ers' tackling, disguise, and takeaway floor immediately.",
      fit: "Best fit because San Francisco can use more secondary playmaking behind Warner and Bosa.",
    },
    depth: {
      name: "Trey Benson",
      role: "Bench or rotation fit",
      reason:
        "A fresh-leg runner who could absorb workload and keep McCaffrey from carrying every efficient touch.",
      fit: "Best fit as a rotational back for explosive change-of-pace carries.",
    },
  },
  "Atlanta Falcons": {
    starter: {
      name: "Drake London",
      role: "Starter fit",
      reason:
        "A true X receiver who would give Purdy a bigger boundary winner and reduce the offense's reliance on contested timing throws from the slot.",
      fit: "Best fit as a red-zone and outside-isolation target.",
    },
    depth: {
      name: "Tyler Allgeier",
      role: "Bench or rotation fit",
      reason:
        "A physical complementary back who would help the 49ers survive heavier fronts and protect McCaffrey's workload.",
      fit: "Best fit in short yardage and four-minute offense.",
    },
  },
  "Baltimore Ravens": {
    starter: {
      name: "Zay Flowers",
      role: "Starter fit",
      reason:
        "He would inject easy separation, acceleration, and yards after catch into a receiver room that needs more instant-access speed.",
      fit: "Best fit as a motion and spacing weapon.",
    },
    depth: {
      name: "Rasheen Ali",
      role: "Bench or rotation fit",
      reason:
        "A lower-cost rotational back who can keep the run game fresh and give the offense another speed layer.",
      fit: "Best fit as a No. 2 back in space-oriented packages.",
    },
  },
  "Buffalo Bills": {
    starter: {
      name: "James Cook",
      role: "Starter fit",
      reason:
        "His receiving ability and perimeter speed would let the 49ers lighten McCaffrey's weekly touch burden without shrinking explosiveness.",
      fit: "Best fit in split-back and mismatch packages.",
    },
    depth: {
      name: "Khalil Shakir",
      role: "Bench or rotation fit",
      reason:
        "A smart route runner who thrives in spacing and could give Purdy a reliable chain-moving option.",
      fit: "Best fit as a movable slot and bunch receiver.",
    },
  },
  "Carolina Panthers": {
    starter: {
      name: "Derrick Brown",
      role: "Starter fit",
      reason:
        "An interior disruptor who would help free Bosa and keep Warner cleaner at the second level.",
      fit: "Best fit as the front's anchor against power and play-action teams.",
    },
    depth: {
      name: "Jalen Coker",
      role: "Bench or rotation fit",
      reason:
        "A depth receiver with enough size and ball skills to compete for snaps in a flexible room.",
      fit: "Best fit as a developmental boundary option.",
    },
  },
  "Chicago Bears": {
    starter: {
      name: "DJ Moore",
      role: "Starter fit",
      reason:
        "He gives instant separation, YAC, and real outside gravity, which would make the 49ers' passing structure easier.",
      fit: "Best fit as a true every-down WR1-type separator.",
    },
    depth: {
      name: "Roschon Johnson",
      role: "Bench or rotation fit",
      reason:
        "A physical depth runner who would help in short-yardage and pass-protection situations.",
      fit: "Best fit as a trusted RB2 in power packages.",
    },
  },
  "Cincinnati Bengals": {
    starter: {
      name: "Tee Higgins",
      role: "Starter fit",
      reason:
        "A bigger outside target who would raise the offense's margin for error on isolation throws and red-zone snaps.",
      fit: "Best fit as a boundary winner next to the current YAC group.",
    },
    depth: {
      name: "Andrei Iosivas",
      role: "Bench or rotation fit",
      reason:
        "A useful depth receiver with size and vertical utility who could fill multiple rotation roles.",
      fit: "Best fit as WR4 with red-zone upside.",
    },
  },
  "Cleveland Browns": {
    starter: {
      name: "Jeremiah Owusu-Koramoah",
      role: "Starter fit",
      reason:
        "A fast, aggressive second-level defender who would supercharge the 49ers' disguise and range packages.",
      fit: "Best fit as an interchangeable second-level chess piece.",
    },
    depth: {
      name: "Jerome Ford",
      role: "Bench or rotation fit",
      reason:
        "A good rotational back who could protect McCaffrey's touches without losing receiving value.",
      fit: "Best fit as RB2 in spread or tempo looks.",
    },
  },
  "Dallas Cowboys": {
    starter: {
      name: "CeeDee Lamb",
      role: "Starter fit",
      reason:
        "He would give the offense a true coverage-tilting receiver who wins from anywhere.",
      fit: "Best fit as the primary spacing and after-catch threat.",
    },
    depth: {
      name: "Jake Ferguson",
      role: "Bench or rotation fit",
      reason:
        "A reliable tight end who could keep 12-personnel useful when Kittle needs workload management.",
      fit: "Best fit as a TE2 with real receiving value.",
    },
  },
  "Denver Broncos": {
    starter: {
      name: "Pat Surtain II",
      role: "Starter fit",
      reason:
        "A top-tier corner who would dramatically raise the back end and let the pass rush be more aggressive.",
      fit: "Best fit as the defense's lock-down matchup corner.",
    },
    depth: {
      name: "Audric Estime",
      role: "Bench or rotation fit",
      reason:
        "A compact runner who could take harder inside carries away from McCaffrey.",
      fit: "Best fit in short-yardage and weather-game packages.",
    },
  },
  "Detroit Lions": {
    starter: {
      name: "Amon-Ra St. Brown",
      role: "Starter fit",
      reason:
        "A relentless separator and chain-mover who would make the 49ers' third-down offense even more stable.",
      fit: "Best fit as the offense's drive-sustaining slot star.",
    },
    depth: {
      name: "James Houston",
      role: "Bench or rotation fit",
      reason:
        "A situational edge who could help the 49ers keep pass-rush juice alive deeper into games.",
      fit: "Best fit as a designated long-down rusher.",
    },
  },
  "Green Bay Packers": {
    starter: {
      name: "Jayden Reed",
      role: "Starter fit",
      reason:
        "He would give Shanahan another motion and space weapon with real run-after-catch value.",
      fit: "Best fit as a slot-motion hybrid.",
    },
    depth: {
      name: "Tucker Kraft",
      role: "Bench or rotation fit",
      reason:
        "A rugged secondary tight end who could help preserve Kittle without shrinking the run game.",
      fit: "Best fit as an every-down TE2.",
    },
  },
  "Houston Texans": {
    starter: {
      name: "Nico Collins",
      role: "Starter fit",
      reason:
        "A big-play boundary receiver who would stretch the field and raise red-zone efficiency.",
      fit: "Best fit as the offense's true outside alpha.",
    },
    depth: {
      name: "Tank Dell",
      role: "Bench or rotation fit",
      reason:
        "A field-stretching specialist who could add another speed answer to spacing packages.",
      fit: "Best fit in motion, slot, and shot-play roles.",
    },
  },
  "Indianapolis Colts": {
    starter: {
      name: "DeForest Buckner",
      role: "Starter fit",
      reason:
        "An interior force who would transform the pass-rush picture for everyone around him.",
      fit: "Best fit as the inside partner Bosa has needed.",
    },
    depth: {
      name: "Josh Downs",
      role: "Bench or rotation fit",
      reason:
        "A precise inside receiver who could create fast answers for Purdy on late downs.",
      fit: "Best fit as a high-volume slot rotation player.",
    },
  },
  "Jacksonville Jaguars": {
    starter: {
      name: "Brian Thomas Jr.",
      role: "Starter fit",
      reason:
        "A vertical boundary playmaker who would add size and explosive stress to the 49ers' wideout room.",
      fit: "Best fit as a true downfield outside threat.",
    },
    depth: {
      name: "Tank Bigsby",
      role: "Bench or rotation fit",
      reason:
        "A strong rotational runner who could give the offense tougher downhill carries.",
      fit: "Best fit as an inside complement to McCaffrey.",
    },
  },
  "Kansas City Chiefs": {
    starter: {
      name: "Trent McDuffie",
      role: "Starter fit",
      reason:
        "He would give the 49ers a versatile cover defender who unlocks disguise, nickel pressure, and matchup flexibility.",
      fit: "Best fit as a moveable secondary chess piece.",
    },
    depth: {
      name: "Noah Gray",
      role: "Bench or rotation fit",
      reason:
        "A useful secondary tight end who would help keep the offense structurally intact when Kittle is managed.",
      fit: "Best fit as TE2 in multiple personnel groups.",
    },
  },
  "Las Vegas Raiders": {
    starter: {
      name: "Maxx Crosby",
      role: "Starter fit",
      reason:
        "An every-down force who would give the 49ers the exact kind of relentless second rush source they need with Bosa.",
      fit: "Best fit as the edge partner who changes the whole front.",
    },
    depth: {
      name: "Tre Tucker",
      role: "Bench or rotation fit",
      reason:
        "A speed receiver who would add another vertical stressor and motion threat.",
      fit: "Best fit as a situational field-stretching WR.",
    },
  },
  "Los Angeles Chargers": {
    starter: {
      name: "Rashawn Slater",
      role: "Starter fit",
      reason:
        "A premium tackle who would stabilize protection and give the offense more flexibility with launches and deeper-developing shots.",
      fit: "Best fit as a line-setter for the offense.",
    },
    depth: {
      name: "Quentin Johnston",
      role: "Bench or rotation fit",
      reason:
        "A developmental size-speed receiver who could be a lower-cost upside swing in a motion-friendly offense.",
      fit: "Best fit as a rotation boundary/YAC project.",
    },
  },
  "Los Angeles Rams": {
    starter: {
      name: "Puka Nacua",
      role: "Starter fit",
      reason:
        "He would fit Shanahan's offense almost immediately because of his toughness, route feel, and YAC skill.",
      fit: "Best fit as a do-everything movement receiver.",
    },
    depth: {
      name: "Blake Corum",
      role: "Bench or rotation fit",
      reason:
        "A compact runner who could absorb real rotational work and preserve McCaffrey.",
      fit: "Best fit as a No. 2 back with inside-run value.",
    },
  },
  "Miami Dolphins": {
    starter: {
      name: "Jalen Ramsey",
      role: "Starter fit",
      reason:
        "A versatile cover defender who would let the 49ers disguise more and create more man-coverage answers.",
      fit: "Best fit as a flexible corner-safety matchup piece.",
    },
    depth: {
      name: "De'Von Achane",
      role: "Bench or rotation fit",
      reason:
        "An explosive rotational back who would create even more stress in space and reduce McCaffrey's load.",
      fit: "Best fit in motion and perimeter-touch packages.",
    },
  },
  "Minnesota Vikings": {
    starter: {
      name: "Justin Jefferson",
      role: "Starter fit",
      reason:
        "He would instantly become the easiest answer against any coverage and transform the offense's ceiling.",
      fit: "Best fit as the primary matchup dictator.",
    },
    depth: {
      name: "Ty Chandler",
      role: "Bench or rotation fit",
      reason:
        "A useful speed back who can carry rotational touches and contribute in the pass game.",
      fit: "Best fit as a change-of-pace RB2.",
    },
  },
  "New England Patriots": {
    starter: {
      name: "Christian Gonzalez",
      role: "Starter fit",
      reason:
        "A high-end young corner who would help the 49ers play tighter coverage and create more pressure chances.",
      fit: "Best fit as a long-term outside CB1-type talent.",
    },
    depth: {
      name: "Antonio Gibson",
      role: "Bench or rotation fit",
      reason:
        "A multipurpose back who could give San Francisco more rotation value without changing the offense.",
      fit: "Best fit in passing-down and space packages.",
    },
  },
  "New Orleans Saints": {
    starter: {
      name: "Chris Olave",
      role: "Starter fit",
      reason:
        "A clean separator who would give Purdy more effortless throws outside the numbers.",
      fit: "Best fit as a route-winning perimeter target.",
    },
    depth: {
      name: "Kendre Miller",
      role: "Bench or rotation fit",
      reason:
        "A depth back with fresh legs who could take some neutral-down carries.",
      fit: "Best fit as a rotational runner.",
    },
  },
  "New York Giants": {
    starter: {
      name: "Dexter Lawrence",
      role: "Starter fit",
      reason:
        "A dominant interior defender who would completely change how offenses have to protect against San Francisco.",
      fit: "Best fit as the interior keystone next to Bosa.",
    },
    depth: {
      name: "Tyrone Tracy Jr.",
      role: "Bench or rotation fit",
      reason:
        "A versatile back who could bring receiving juice and spell McCaffrey.",
      fit: "Best fit as a movement-friendly RB2.",
    },
  },
  "New York Jets": {
    starter: {
      name: "Sauce Gardner",
      role: "Starter fit",
      reason:
        "A lock-down corner who would let the 49ers tilt more resources toward pressure and disguise.",
      fit: "Best fit as the defense's shadow corner.",
    },
    depth: {
      name: "Isaiah Davis",
      role: "Bench or rotation fit",
      reason:
        "A physical depth back who could carry harder runs and special-teams value.",
      fit: "Best fit as a depth runner with roster flexibility.",
    },
  },
  "Philadelphia Eagles": {
    starter: {
      name: "Jalen Carter",
      role: "Starter fit",
      reason:
        "He would solve the interior disruption problem instantly and make Bosa's life easier.",
      fit: "Best fit as the front's game-wrecking inside rusher.",
    },
    depth: {
      name: "Will Shipley",
      role: "Bench or rotation fit",
      reason:
        "A useful rotational back who could take space touches and protect McCaffrey's workload.",
      fit: "Best fit as a passing-game-friendly RB2.",
    },
  },
  "Pittsburgh Steelers": {
    starter: {
      name: "Joey Porter Jr.",
      role: "Starter fit",
      reason:
        "A physical outside corner who would help the 49ers hold up longer and be more aggressive up front.",
      fit: "Best fit as an outside press corner.",
    },
    depth: {
      name: "Jaylen Warren",
      role: "Bench or rotation fit",
      reason:
        "A tough runner and receiver who would be ideal for workload-sharing with McCaffrey.",
      fit: "Best fit as an efficient RB2 with pass-game value.",
    },
  },
  "Seattle Seahawks": {
    starter: {
      name: "Devon Witherspoon",
      role: "Starter fit",
      reason:
        "He would give the 49ers exactly the kind of aggressive slot-corner flexibility and pressure value their defense can build around.",
      fit: "Best fit as a versatile DB who boosts disguise and tackling.",
    },
    depth: {
      name: "Zach Charbonnet",
      role: "Bench or rotation fit",
      reason:
        "A strong rotational runner who can lighten McCaffrey's load and keep the run game efficient.",
      fit: "Best fit as a physical RB2 for neutral downs.",
    },
  },
  "Tampa Bay Buccaneers": {
    starter: {
      name: "Antoine Winfield Jr.",
      role: "Starter fit",
      reason:
        "He would raise the defense's disguise, blitz, and takeaway potential in one move.",
      fit: "Best fit as a do-everything safety.",
    },
    depth: {
      name: "Bucky Irving",
      role: "Bench or rotation fit",
      reason:
        "An explosive runner who could give the 49ers a dynamic second back.",
      fit: "Best fit as a space and change-of-pace RB.",
    },
  },
  "Tennessee Titans": {
    starter: {
      name: "Jeffery Simmons",
      role: "Starter fit",
      reason:
        "A disruptive interior lineman who would help the 49ers win faster up front and create better down-and-distance situations.",
      fit: "Best fit as the interior tone-setter.",
    },
    depth: {
      name: "Tyjae Spears",
      role: "Bench or rotation fit",
      reason:
        "A lively back who could take designed touches and keep the offense explosive when McCaffrey rests.",
      fit: "Best fit as a rotational satellite back.",
    },
  },
  "Washington Commanders": {
    starter: {
      name: "Terry McLaurin",
      role: "Starter fit",
      reason:
        "A polished outside receiver who would give Purdy a dependable perimeter answer on big downs.",
      fit: "Best fit as the offense's steady boundary separator.",
    },
    depth: {
      name: "Brian Robinson Jr.",
      role: "Bench or rotation fit",
      reason:
        "A physical runner who can help close games and absorb tougher carries.",
      fit: "Best fit as a downhill RB2 in four-minute offense.",
    },
  },
};

const state = {
  selectedTeam: "",
};

const comparisonSelect = document.querySelector("#comparison-select");
const heroLede = document.querySelector("#hero-lede");
const heroTitle = document.querySelector("#hero-title");
const heroSummary = document.querySelector("#hero-summary");
const playerPanel = document.querySelector("#player-panel");
const playerGrid = document.querySelector("#player-grid");
const comparisonPanels = document.querySelector("#comparison-panels");
const scoreboardIntro = document.querySelector("#scoreboard-intro");
const analysisIntro = document.querySelector("#analysis-intro");
const conceptsIntro = document.querySelector("#concepts-intro");
const actionsIntro = document.querySelector("#actions-intro");
const poachIntro = document.querySelector("#poach-intro");
const fortyNinersStats = document.querySelector("#forty-niners-stats");
const compareTeamName = document.querySelector("#compare-team-name");
const compareTeamSubtitle = document.querySelector("#compare-team-subtitle");
const compareTeamStats = document.querySelector("#compare-team-stats");
const compareTeamCard = document.querySelector("#compare-team-card");
const summaryBand = document.querySelector("#summary-band");
const analysisGrid = document.querySelector("#analysis-grid");
const conceptsGrid = document.querySelector("#concepts-grid");
const actionGrid = document.querySelector("#action-grid");
const poachGrid = document.querySelector("#poach-grid");
const sourceList = document.querySelector("#source-list");

const sharedSources = [
  ["NFL.com: San Francisco 49ers team stats", "https://www.nfl.com/teams/san-francisco/stats"],
  ["StatMuse: 49ers team stats", "https://www.statmuse.com/nfl/ask/49ers-team-stats-2025"],
  ["NFL.com Teams landing page", "https://www.nfl.com/teams/"],
];

function renderStatList(root, stats) {
  root.innerHTML = stats
    .map(([label, value]) => `<li><strong>${label}</strong><span>${value}</span></li>`)
    .join("");
}

function renderPlayerGrid() {
  playerGrid.innerHTML = fortyNiners.players
    .map(
      (player) => `
        <article class="player-card">
          <div class="player-top">
            <div>
              <h3>${player.name}</h3>
              <p class="player-meta">${player.position}</p>
            </div>
            <div class="games-pill">${player.games} GP</div>
          </div>
          <p class="player-stats">${player.stats}</p>
        </article>
      `
    )
    .join("");
}

function renderSelect() {
  comparisonSelect.innerHTML = `
    <option value="" selected>Select a team</option>
    ${teamCatalog
      .map(
        ([teamName]) => `
          <option value="${teamName}">${teamName}</option>
        `
      )
      .join("")}
  `;
}

function getArchetypeForTeam(teamName) {
  const match = teamCatalog.find(([name]) => name === teamName);
  return match ? archetypes[match[1]] : archetypes.balance;
}

function renderDefaultView() {
  heroLede.textContent =
    "This report starts with the 49ers' 2025 player season stats. Use the Comparison dropdown when you want to compare San Francisco's play style against any NFL team.";
  heroTitle.textContent = "Select a team to unlock the play comparison";
  heroSummary.textContent =
    "Once you choose a team, this page will compare structure, style, and the kinds of plays the 49ers should consider adapting.";
  playerPanel.hidden = false;
  comparisonPanels.hidden = true;
}

function buildCompareNarrative(teamName, profile) {
  return {
    scoreboard: `${teamName} is being used here as a style benchmark rather than a full roster clone. The left card shows the 49ers' actual 2025 team output, while the right card translates the selected team's identity into the areas where San Francisco was most vulnerable: balance, pressure support, situational stability, and lineup fit.`,
    analysis: `These notes explain not just what the selected team does well, but why that matters for the 49ers specifically. Each point is written as a football consequence: how the opponent's style changes leverage, down-and-distance, field position, or the kind of throws and runs San Francisco is being forced into.`,
    concepts: `This section is the practical translation layer. Instead of generic advice, it points to the actual play families and call types the 49ers could realistically adapt while still staying within a Shanahan-style offense and a pressure-led defensive structure.`,
    actions: `These priorities rank what would move the 49ers fastest. They are written in order of roster impact: first what changes the offense or defense structurally, then what sharpens situational football, then what makes role players easier to deploy.`,
    poach: `The Poach section is not a fantasy all-star list. It is meant to answer a narrower question: which player from ${teamName} would solve a real 49ers roster problem most cleanly, and which depth player would improve the floor without demanding star-level usage or touches.`,
  };
}

function renderComparison(teamName) {
  if (!teamName || teamName === "San Francisco 49ers") {
    renderDefaultView();
    return;
  }

  const profile = getArchetypeForTeam(teamName);
  const narrative = buildCompareNarrative(teamName, profile);

  heroLede.textContent = `This view compares the 49ers with the ${teamName}. The analysis focuses on play style, structural differences, and the concepts San Francisco can borrow going forward.`;
  heroTitle.textContent = `${teamName} comparison`;
  heroSummary.textContent = `${profile.summary} The aim is to show what would actually translate to the 49ers' roster, not just what looks good on another team's film.`;
  scoreboardIntro.textContent = narrative.scoreboard;
  analysisIntro.textContent = narrative.analysis;
  conceptsIntro.textContent = narrative.concepts;
  actionsIntro.textContent = narrative.actions;
  poachIntro.textContent = narrative.poach;

  renderStatList(fortyNinersStats, fortyNiners.stats);

  compareTeamName.textContent = teamName;
  compareTeamSubtitle.textContent = "Style-based comparison profile";
  compareTeamCard.className = "team-card compare-team";

  renderStatList(compareTeamStats, [
    ["Profile", profile.summary.split(".")[0]],
    ["Primary lens", profile.analysis[0].title],
    ["Offensive idea", profile.concepts.find((item) => item.tag === "Offense")?.adapt ?? "Flexible offense"],
    ["Defensive idea", profile.concepts.find((item) => item.tag === "Defense")?.adapt ?? "Flexible defense"],
  ]);

  summaryBand.innerHTML = `
    <div class="summary-pill">49ers baseline: 2025 season team stats</div>
    <div class="summary-pill">${teamName} lens: ${profile.summary}</div>
  `;

  analysisGrid.innerHTML = profile.analysis
    .map(
      (item, index) => `
        <article class="analysis-card">
          <h3>${index + 1}. ${item.title}</h3>
          <p>${item.body}</p>
          <p class="poach-fit">What this means for the 49ers: this is a pressure point where San Francisco can gain efficiency, create easier downs, or reduce weekly volatility.</p>
        </article>
      `
    )
    .join("");

  conceptsGrid.innerHTML = profile.concepts
    .map(
      (item) => `
        <article class="concept-card">
          <p class="concept-tag">${item.tag}</p>
          <h3>${item.title}</h3>
          <p>${item.body}</p>
          <p class="play-call"><strong>Adapt:</strong> ${item.adapt}</p>
          <p class="poach-fit">Why it fits San Francisco: it adds to the current system without forcing a complete identity reset.</p>
        </article>
      `
    )
    .join("");

  actionGrid.innerHTML = profile.actions
    .map(
      (item, index) => `
        <article class="action-card">
          <h3>Priority ${index + 1}</h3>
          <p>${item}</p>
          <p class="poach-fit">Why this matters now: it directly addresses one of the 49ers' most important 2025 stress points.</p>
        </article>
      `
    )
    .join("");

  const poach = poachTargets[teamName];
  poachGrid.innerHTML = poach
    ? [poach.starter, poach.depth]
        .map(
          (item) => `
            <article class="poach-card">
              <div class="poach-type">${item.role}</div>
              <h3>${item.name}</h3>
              <p>${item.reason}</p>
              <p class="poach-fit">${item.fit}</p>
              <p>Why this is realistic in football terms: the fit comes from role clarity, scheme match, and roster need rather than only star power.</p>
            </article>
          `
        )
        .join("")
    : `
        <article class="poach-card">
          <div class="poach-type">Starter fit</div>
          <h3>Best available starter</h3>
          <p>This team profile suggests the 49ers should poach a player who improves either corner, defensive tackle, or outside receiver value.</p>
          <p class="poach-fit">Best fit based on the selected team's style and the 49ers' roster needs.</p>
        </article>
        <article class="poach-card">
          <div class="poach-type">Bench or rotation fit</div>
          <h3>Best available depth piece</h3>
          <p>The fallback depth target is a rotational running back, tight end, or coverage defender who helps preserve star workloads.</p>
          <p class="poach-fit">Best fit as a lower-cost depth addition.</p>
        </article>
      `;

  sourceList.innerHTML = sharedSources
    .concat([["NFL.com Teams directory", "https://www.nfl.com/teams/"]])
    .map(
      ([label, url]) => `
        <li><a href="${url}" target="_blank" rel="noreferrer">${label}</a></li>
      `
    )
    .join("");

  playerPanel.hidden = true;
  comparisonPanels.hidden = false;
}

comparisonSelect.addEventListener("change", (event) => {
  state.selectedTeam = event.target.value;
  if (!state.selectedTeam) {
    renderDefaultView();
    return;
  }
  renderComparison(state.selectedTeam);
});

renderSelect();
renderPlayerGrid();
renderDefaultView();
