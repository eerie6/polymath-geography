// Generated from pathways/*.json by learning_graph.py
window.treePaths = {
  "nodes": {
    "link:canal": {
      "name": "Canal locks",
      "study": "geo:PAN",
      "requires": [
        "geo:PAN"
      ],
      "text": "Locks move ships between water levels in the Panama Canal. Each cycle takes time, limiting the number of ships that can pass.",
      "sources": [
        "canal"
      ],
      "evidence": "Established"
    },
    "link:flow": {
      "name": "Flow limits",
      "study": "mind:bottlenecks",
      "requires": [
        "link:canal",
        "body:aorta",
        "mind:bottlenecks"
      ],
      "text": "A narrow passage can limit flow. Blood vessels, unlike canal locks, deform and respond to pressure. The comparison has limits.",
      "sources": [
        "canal",
        "flow"
      ],
      "evidence": "Analogy"
    },
    "link:delta": {
      "name": "River delta",
      "study": "geo:BGD",
      "requires": [
        "geo:BGD"
      ],
      "text": "Large parts of Bangladesh lie on a low delta. Inflow, drainage and the amount of water already present all affect flooding.",
      "sources": [
        "delta"
      ],
      "evidence": "Established"
    },
    "link:balance": {
      "name": "Water balance",
      "study": "mind:stocks-and-flows",
      "requires": [
        "body:urinary-bladder",
        "mind:stocks-and-flows",
        "link:delta"
      ],
      "text": "A floodplain and a bladder both store water-based fluid. The analogy is about accounting for flows. The bladder has muscular and neural controls a floodplain lacks.",
      "sources": [
        "delta",
        "kidney"
      ],
      "evidence": "Analogy"
    },
    "link:evaporation": {
      "name": "Evaporation",
      "study": "body:skin",
      "requires": [
        "body:skin"
      ],
      "text": "When sweat evaporates, it takes heat away from skin. In very humid air, less sweat can evaporate under otherwise equal conditions.",
      "sources": [
        "heat2"
      ],
      "evidence": "Established"
    },
    "link:cooling": {
      "name": "Temperature control",
      "study": "mind:feedback-loops",
      "requires": [
        "link:evaporation",
        "mind:feedback-loops",
        "geo:EGY"
      ],
      "text": "On a hot day, rising body temperature can trigger sweating. Cooling reduces the need for further sweating. This is negative feedback.",
      "sources": [
        "heat2",
        "heat"
      ],
      "evidence": "Established"
    },
    "link:water-conservation": {
      "name": "Water conservation",
      "study": "body:left-kidney",
      "requires": [
        "body:left-kidney"
      ],
      "text": "After sweating, the fluid in your blood can become more concentrated. The brain responds by increasing thirst and the release of vasopressin. This hormone helps the kidneys return more water to the blood, so you produce less urine. As the concentration returns toward normal, the signal weakens. This is negative feedback.",
      "sources": [
        "adh",
        "kidney"
      ],
      "evidence": "Established"
    },
    "link:himalayas": {
      "name": "Himalayas",
      "study": "geo:NPL",
      "requires": [
        "geo:NPL"
      ],
      "text": "The Himalayas run through northern Nepal. The southern Terai is a low plain, so two people in Nepal can live at very different elevations.",
      "sources": [
        "mountain"
      ],
      "evidence": "Established"
    },
    "link:altitude": {
      "name": "High altitude",
      "study": "geo:NPL",
      "requires": [
        "link:himalayas"
      ],
      "text": "Elevation is height above sea level. Climbing a mountain leaves less atmosphere overhead.",
      "sources": [
        "high",
        "gas"
      ],
      "evidence": "Established"
    },
    "link:pressure": {
      "name": "Air pressure",
      "study": "geo:NPL",
      "requires": [
        "link:altitude"
      ],
      "text": "Air has weight. Higher up, there is less air pressing down from above, so pressure generally falls.",
      "sources": [
        "gas"
      ],
      "evidence": "Established"
    },
    "link:fraction": {
      "name": "Oxygen fraction",
      "study": "geo:NPL",
      "requires": [
        "link:altitude"
      ],
      "text": "At ordinary mountain elevations, oxygen is still about 21% of dry air. A fixed percentage can represent a smaller amount.",
      "sources": [
        "gas"
      ],
      "evidence": "Established"
    },
    "link:oxygen": {
      "name": "Lower oxygen pressure",
      "study": "geo:NPL",
      "requires": [
        "link:pressure",
        "link:fraction"
      ],
      "text": "Multiply the oxygen fraction by total air pressure to find oxygen’s partial pressure. Lower pressure at the same fraction means less oxygen pressure.",
      "sources": [
        "gas",
        "high"
      ],
      "evidence": "Established"
    },
    "link:alveoli": {
      "name": "Alveoli",
      "study": "body:left-lung",
      "requires": [
        "body:left-lung"
      ],
      "text": "The lungs contain tiny air sacs called alveoli. Oxygen crosses their thin walls to reach nearby blood capillaries.",
      "sources": [
        "gas"
      ],
      "evidence": "Established"
    },
    "link:epo": {
      "name": "Erythropoietin",
      "study": "body:left-kidney",
      "requires": [
        "body:left-kidney"
      ],
      "text": "When oxygen supply to kidney tissue is low, the kidneys can release more erythropoietin (EPO). This hormone stimulates red cell production in bone marrow over time.",
      "sources": [
        "epophys",
        "legacy2"
      ],
      "evidence": "Established"
    },
    "link:red-cells": {
      "name": "Red blood cells",
      "study": "body:heart",
      "requires": [
        "link:alveoli",
        "link:epo"
      ],
      "text": "Hemoglobin inside red blood cells binds oxygen at the lungs. More red cells can increase oxygen-carrying capacity. This adjustment takes time.",
      "sources": [
        "epophys",
        "legacy2",
        "gas"
      ],
      "evidence": "Established"
    },
    "link:homeostasis": {
      "name": "Homeostasis",
      "study": "mind:feedback-loops",
      "requires": [
        "link:red-cells",
        "mind:feedback-loops",
        "link:oxygen"
      ],
      "text": "When tissue oxygen supply recovers, the stimulus to make EPO falls. This balancing response helps maintain stable internal conditions. It cannot fully offset every altitude.",
      "sources": [
        "legacy2"
      ],
      "evidence": "Established"
    },
    "link:gradient": {
      "name": "Pressure difference",
      "study": "body:left-lung",
      "requires": [
        "link:alveoli"
      ],
      "text": "Oxygen normally diffuses from the higher oxygen partial pressure in the alveoli to the lower one in arriving blood.",
      "sources": [
        "gas"
      ],
      "evidence": "Established"
    },
    "link:route": {
      "name": "Reading a map",
      "study": "geo:JPN",
      "requires": [
        "geo:JPN"
      ],
      "text": "A schematic map of Tokyo’s rail lines helps riders find transfers. Its spacing can distort the actual distance between stations.",
      "sources": [
        "tokyo"
      ],
      "evidence": "Established"
    },
    "link:representation": {
      "name": "Representation",
      "study": "mind:map-and-territory",
      "requires": [
        "link:route",
        "body:brain",
        "mind:map-and-territory"
      ],
      "text": "Visual signals travel through the optic nerves to the brain. When we read a transit diagram, we use a simplified representation and can mistake its layout for physical distance.",
      "sources": [
        "tokyo",
        "eye"
      ],
      "evidence": "Established"
    },
    "link:case-bengal": {
      "name": "Rice and wages in Bengal",
      "evidence": "Contested",
      "sources": [
        "bengal",
        "sen",
        "bangladesh",
        "food",
        "bhealth",
        "digestion"
      ],
      "text": "In 1943, Bengal included parts of present-day India and Bangladesh. British wartime policies disrupted grain markets. A labourer could lose access to rice even while a trader still had some for sale. Compare daily wages with the local price of rice. Follow one meal from the market to the small intestine, where most nutrients are absorbed. Which part of that journey did a wage shortfall interrupt?",
      "limit": "The relative weight of supply losses, wartime policy and unequal buying power remains debated. What would a national harvest total miss?",
      "related": [
        "geo:IND",
        "geo:BGD",
        "geo:GBR",
        "body:small-intestine",
        "mind:counterfactual-thinking",
        "mind:supply-and-demand"
      ],
      "requires": [
        "systems:entitlement"
      ],
      "study": "systems:entitlement"
    },
    "link:case-inheritance": {
      "name": "Famine and inherited traits",
      "evidence": "Hypothesis",
      "sources": [
        "bengal",
        "lean",
        "legacy",
        "bhealth",
        "sugar"
      ],
      "text": "Did the Bengal famine change inherited fat distribution? The evidence here does not establish that claim. A study of South Asian skeletons spanning about 11,000 years found indications of low lean mass long before 1943. It estimated lean mass, not where fat was stored. The pancreas makes insulin, which helps regulate blood glucose. That mechanism cannot identify a historical cause.",
      "limit": "Distinguish childhood nutrition and shared living conditions from changes in gene frequencies. What data across generations could separate these explanations?",
      "related": [
        "geo:IND",
        "geo:BGD",
        "body:pancreas",
        "mind:correlation-and-causation",
        "mind:burden-of-proof"
      ],
      "requires": [
        "systems:nutrition"
      ],
      "study": "systems:nutrition"
    },
    "link:case-smog": {
      "name": "London’s Great Smog",
      "evidence": "Established",
      "sources": [
        "smog",
        "air"
      ],
      "text": "In December 1952, stagnant air trapped smoke in London. Thousands died. Burning coal provided heat to households while smoke reached neighbours too. Fine particles can harm lungs and the cardiovascular system. Consider which costs a fuel buyer saw on the bill.",
      "limit": "A population estimate cannot identify the cause of every individual death.",
      "related": [
        "geo:GBR",
        "body:left-lung",
        "body:right-lung",
        "body:heart",
        "link:alveoli",
        "mind:externalities"
      ],
      "requires": [
        "systems:spillover"
      ],
      "study": "systems:spillover"
    },
    "link:case-ireland": {
      "name": "Potato dependence in Ireland",
      "evidence": "Supported",
      "sources": [
        "irish",
        "food",
        "bhealth"
      ],
      "text": "Many people in Ireland depended heavily on potatoes before blight destroyed harvests from 1845. The famine drove emigration, including to the United States. Imagine two farms with equal yields but different numbers of crops vulnerable to the same disease.",
      "limit": "A crop failure alone cannot explain who could obtain other food or who had the means to leave.",
      "related": [
        "geo:IRL",
        "geo:USA",
        "mind:margin-of-safety",
        "mind:second-order-thinking"
      ],
      "requires": [
        "systems:supply"
      ],
      "study": "systems:supply"
    },
    "link:case-tobacco": {
      "name": "Tobacco taxes in the Philippines",
      "evidence": "Established",
      "sources": [
        "tob",
        "smoke",
        "care"
      ],
      "text": "The Philippines directs a share of tobacco excise revenue to health programmes. Tobacco use damages the lungs and heart. A tax can change buying behaviour and raise revenue at the same time. Predict receipts by multiplying the tax per pack by the number of taxed packs sold.",
      "limit": "An earmark specifies how revenue should be used. It does not measure how many illnesses were prevented.",
      "related": [
        "geo:PHL",
        "body:heart",
        "body:left-lung",
        "body:right-lung",
        "mind:price-elasticity"
      ],
      "requires": [
        "systems:earmark"
      ],
      "study": "systems:earmark"
    },
    "link:case-flint": {
      "name": "Flint’s water supply",
      "evidence": "Supported",
      "sources": [
        "flint",
        "leadhealth",
        "water"
      ],
      "text": "After Flint, Michigan changed its water supply in 2014, CDC researchers found increased odds of elevated blood lead among tested young children during one period. Lead can damage the developing brain and kidneys. Compare water samples with blood testing records to examine exposure.",
      "limit": "Were the children tested before and after the switch comparable? The records do not describe every child in Flint.",
      "related": [
        "geo:USA",
        "body:brain",
        "body:left-kidney",
        "body:right-kidney",
        "mind:selection-bias",
        "mind:triangulation"
      ],
      "requires": [
        "systems:accountability"
      ],
      "study": "systems:accountability"
    },
    "link:case-suez": {
      "name": "The Suez blockage",
      "evidence": "Established",
      "sources": [
        "suez",
        "trade"
      ],
      "text": "In March 2021 a container ship blocked the Suez Canal. Port Said faced about a week of disruption. Trace a delayed delivery from the canal to an assembly line that depends on one missing component. A factory with spare inventory can continue until that stock runs out.",
      "limit": "The port disruption is documented. The factory scenario illustrates one possible consequence.",
      "related": [
        "geo:EGY",
        "link:canal",
        "link:flow",
        "mind:bottlenecks",
        "mind:bullwhip-effect"
      ],
      "requires": [
        "systems:inventory"
      ],
      "study": "systems:inventory"
    },
    "link:case-circulation": {
      "name": "A canal and an artery",
      "evidence": "Analogy",
      "sources": [
        "suez",
        "body",
        "flow"
      ],
      "text": "Compare ship traffic through Suez with blood moving from the heart into the aorta. Both examples invite a question about flow through a limited passage. In a shipping model you can count waiting vessels and arrivals per day. In circulation the heart drives flow through a branching network.",
      "limit": "Blood vessels respond to the body and blood is a fluid. Ship queues cannot predict physiological outcomes.",
      "related": [
        "geo:EGY",
        "body:aorta",
        "body:heart",
        "link:flow",
        "mind:stocks-and-flows"
      ],
      "requires": [
        "systems:constraint"
      ],
      "study": "systems:constraint"
    },
    "link:case-ageing": {
      "name": "Japan’s ageing population",
      "evidence": "Supported",
      "sources": [
        "japan",
        "care",
        "rehab"
      ],
      "text": "Japan faces pressure on pension, health and long-term care budgets as its population ages. People entering retirement today belong to birth cohorts formed decades ago. Compare the time needed to change a contribution rate with the time needed to train care workers.",
      "limit": "An age category does not tell you an individual’s ability to work or need for care.",
      "related": [
        "geo:JPN",
        "mind:time-delays",
        "mind:stocks-and-flows"
      ],
      "requires": [
        "systems:demography"
      ],
      "study": "systems:demography"
    },
    "link:case-garments": {
      "name": "Factory safety after Rana Plaza",
      "evidence": "Established",
      "sources": [
        "rana",
        "trade",
        "msk",
        "rehab"
      ],
      "text": "After the 2013 Rana Plaza collapse in Bangladesh, factory assessments and repairs became urgent priorities. A buyer can count inspections or check whether dangerous conditions were corrected. Those measures answer different questions. Recovery from injury can also require rehabilitation and time away from work.",
      "limit": "Inspection counts alone cannot establish that a building is safe.",
      "related": [
        "geo:BGD",
        "mind:principal-agent-problem",
        "mind:goodharts-law"
      ],
      "requires": [
        "systems:agent"
      ],
      "study": "systems:agent"
    },
    "link:case-aral": {
      "name": "Irrigation and the Aral Sea",
      "evidence": "Supported",
      "sources": [
        "aral",
        "air"
      ],
      "text": "Diverting river water for irrigation reduced inflow to the Aral Sea. As water receded, exposed sediments became a source of salt and dust. Irrigators upstream and people breathing dust downstream faced different costs. Trace both effects before judging a project by its crop output.",
      "limit": "Local exposure measurements are needed to estimate the contribution to respiratory illness.",
      "related": [
        "geo:KAZ",
        "geo:UZB",
        "body:right-lung",
        "body:left-lung",
        "mind:tragedy-of-the-commons",
        "mind:unintended-consequences"
      ],
      "requires": [
        "systems:commons"
      ],
      "study": "systems:commons"
    },
    "link:case-inflation": {
      "name": "Prices and wages in Venezuela",
      "evidence": "Supported",
      "sources": [
        "infl",
        "inflation",
        "policy"
      ],
      "text": "The IMF describes a period of hyperinflation in Venezuela alongside large deficits financed through money creation. If a basket doubles in price twice while wages stay fixed, one wage buys only a quarter as many baskets as before.",
      "limit": "This arithmetic illustrates the effect on purchasing power. It does not isolate the causes of the crisis.",
      "related": [
        "geo:VEN",
        "mind:exponential-growth",
        "mind:compounding"
      ],
      "requires": [
        "systems:inflation"
      ],
      "study": "systems:inflation"
    },
    "link:case-water": {
      "name": "Singapore’s water portfolio",
      "evidence": "Established",
      "sources": [
        "sing",
        "water"
      ],
      "text": "Singapore combines local catchments, imported water from Malaysia, reclaimed water and desalination. Each source has its own constraints. During a dry spell, which sources depend on the same rainfall? Which might share energy or distribution infrastructure?",
      "limit": "Counting four sources overstates resilience if several fail together.",
      "related": [
        "geo:SGP",
        "geo:MYS",
        "mind:margin-of-safety",
        "mind:second-order-thinking"
      ],
      "requires": [
        "systems:redundancy"
      ],
      "study": "systems:redundancy"
    },
    "link:case-balance": {
      "name": "Water reserves and kidney regulation",
      "evidence": "Analogy",
      "sources": [
        "sing",
        "kidney"
      ],
      "text": "A city tracks water entering and leaving storage. The kidneys adjust water excretion as part of fluid regulation. In each system, compare the quantity held with the rate at which it changes. A constant stock can hide large flows in both directions.",
      "limit": "City operators make policy decisions. Physiological feedback uses biological signals.",
      "related": [
        "geo:SGP",
        "body:left-kidney",
        "body:right-kidney",
        "link:water-conservation",
        "link:homeostasis",
        "mind:feedback-loops"
      ],
      "requires": [
        "systems:balancing"
      ],
      "study": "systems:balancing"
    },
    "link:case-mercury": {
      "name": "Minamata and the food chain",
      "evidence": "Established",
      "sources": [
        "minamata",
        "minamata2"
      ],
      "text": "In Minamata, Japan, people ate seafood contaminated with methylmercury. Exposure damaged the nervous system. A market price for fish could omit an invisible risk borne by consumers. Trace the route from contamination to food to human exposure.",
      "limit": "Exposure and susceptibility varied. People did not transmit the disease to one another.",
      "related": [
        "geo:JPN",
        "body:brain",
        "mind:externalities",
        "mind:correlation-and-causation"
      ],
      "requires": [
        "systems:social"
      ],
      "study": "systems:social"
    },
    "link:case-nepal": {
      "name": "Remittances in Nepal",
      "evidence": "Supported",
      "sources": [
        "nepal",
        "dev"
      ],
      "text": "The World Bank describes how migration and money sent home have helped reduce poverty in Nepal. Compare what arrives after fees with the income and care a household might lose when a worker leaves.",
      "limit": "Households able to finance migration may differ from those who cannot. A simple comparison cannot recover the effect for every family.",
      "related": [
        "geo:NPL",
        "link:himalayas",
        "mind:selection-bias",
        "mind:opportunity-cost"
      ],
      "requires": [
        "systems:remit"
      ],
      "study": "systems:remit"
    },
    "link:case-panic": {
      "name": "US banking panics of 1930–31",
      "evidence": "Established",
      "sources": [
        "casebanks",
        "liq",
        "crisis"
      ],
      "text": "During US banking panics in 1930 and 1931, some banks turned to other banks for cash as depositors withdrew funds. Those institutions could be facing withdrawals of their own. A network that normally supplied liquidity could come under pressure at many points simultaneously.",
      "limit": "Distinguish a bank short of immediate cash from one whose assets cannot cover its obligations. What records would tell the difference?",
      "related": [
        "geo:USA",
        "mind:coordination-games",
        "mind:feedback-loops"
      ],
      "requires": [
        "systems:run"
      ],
      "study": "systems:run"
    }
  },
  "modules": {
    "breathing": "How a breath moves the chest",
    "canal": "Why queues form",
    "decisions": "Choosing a train",
    "delta": "Water in, water out",
    "grasp": "Picking up a pencil",
    "heat": "Cooling down",
    "hormones": "Hormones as messengers",
    "hydration": "Conserving water",
    "incentives": "Sharing a fishery",
    "nepal": "Breathing at altitude",
    "pelvis": "Bones of the pelvis",
    "recall": "Remembering a route",
    "swallowing": "Where a mouthful of food goes",
    "test": "Testing an explanation",
    "transit": "Finding your way",
    "walking": "Taking a step"
  },
  "notes": {
    "body:diaphragm": {
      "breathing": "When you breathe in, the diaphragm contracts and moves down. The chest expands, pressure inside the lungs falls below the pressure outside, and air flows in."
    },
    "body:spinal-cord": {
      "breathing": "Signals to the diaphragm travel through nerves that arise from the neck region of the spinal cord."
    },
    "body:group-intercostals": {
      "breathing": "The external intercostal muscles help lift the ribs as you inhale."
    },
    "body:group-ribs": {
      "breathing": "Run your fingers along a rib toward your back. Its rear end meets the thoracic spine."
    },
    "geo:PAN": {
      "canal": "Where does a limit on flow matter most?"
    },
    "body:heart": {
      "canal": "Compare a waterway with a pumping system. What drives blood through the body?"
    },
    "body:aorta": {
      "canal": "Follow blood out of the heart. Which vessel receives it from the left ventricle?"
    },
    "mind:map-and-territory": {
      "decisions": "Two train routes look equally short on a diagram. One has a long transfer. A timetable can change which route you choose."
    },
    "mind:value-of-information": {
      "decisions": "Checking for delays takes two minutes. Would you change trains if your usual service was running late? If the answer is yes, the information could save you time."
    },
    "mind:opportunity-cost": {
      "decisions": "An express ticket costs more. Compare what you could do with the time saved against what else you could buy with that money."
    },
    "mind:base-rates": {
      "decisions": "A memorable breakdown can make a route feel unreliable. Check the fraction of scheduled trains that actually arrived late."
    },
    "geo:BGD": {
      "delta": "Compare water storage on a floodplain and in the urinary system."
    },
    "body:left-kidney": {
      "delta": "Switch from a landscape to the body. The kidneys make urine and help regulate water balance.",
      "nepal": "The kidneys help sense a shortfall in tissue oxygen. Explore either kidney to follow the slower response."
    },
    "body:ureters": {
      "delta": "Trace the route of urine from the kidneys to the bladder."
    },
    "body:urinary-bladder": {
      "delta": "What is stored here, and what controls when it leaves?"
    },
    "body:median-nerves": {
      "grasp": "A motor command travels from the brain through the spinal cord. A branch of the median nerve carries the final signal to a muscle that turns the thumb toward the fingers."
    },
    "body:opponens-pollicis": {
      "grasp": "Touch your thumb to a fingertip. The thumb turns across the palm, making a precision grip possible."
    },
    "body:group-hand": {
      "grasp": "Some of the muscles moving your fingers are in your forearm. Their long tendons cross the wrist."
    },
    "geo:EGY": {
      "heat": "How does your body respond to a hot afternoon?"
    },
    "body:skin": {
      "heat": "Think of hot, dry conditions in the Egyptian desert. What can happen to sweat on exposed skin?"
    },
    "body:pituitary-gland": {
      "hormones": "The back of the pituitary releases vasopressin made in the brain. The front makes other hormones that act on glands such as the thyroid, ovaries and testes."
    },
    "geo:ISL": {
      "incentives": "Fishing is a major industry in Iceland. Imagine what could happen in a fishery if every boat could take as much as it wanted."
    },
    "mind:tragedy-of-the-commons": {
      "incentives": "Each boat keeps the income from its extra catch. All boats share the future cost of fewer fish. Rules about access and catch can change that incentive."
    },
    "mind:unintended-consequences": {
      "incentives": "A hypothetical rule caps the number of days at sea. Crews might invest in larger boats and catch more each day. What happens to total catch?"
    },
    "mind:cobra-effect": {
      "incentives": "A rule can reward behavior that makes the original problem worse. In the fishing example, that would happen if larger boats raised total catch above its previous level."
    },
    "mind:second-order-thinking": {
      "incentives": "Consider how crews might respond to a rule. The size of the fish population depends on births, deaths, movement and the total catch."
    },
    "geo:NPL": {
      "nepal": "Nepal spans the flat Terai and the high Himalayas. Follow what changes in the air as you climb, then trace how oxygen reaches the blood.",
      "test": "Would the same changes happen in a pressurized room?"
    },
    "body:left-lung": {
      "nepal": "Follow one breath into either lung. Where does oxygen actually enter the blood?"
    },
    "mind:feedback-loops": {
      "nepal": "Look for a balancing loop. As oxygen delivery improves, what happens to the signal for new red cells?"
    },
    "body:group-pelvis": {
      "pelvis": "The two hip bones meet at the front and join the sacrum at the back. The coccyx sits below the sacrum."
    },
    "mind:retrieval-practice": {
      "recall": "After looking at a rail diagram, put it away and name the stops where you would change trains. Check your answer against the diagram."
    },
    "mind:spaced-repetition": {
      "recall": "Try recalling the same route tomorrow and again several days later. Revisit missed transfers sooner."
    },
    "body:masseter": {
      "swallowing": "Place your fingers on your cheek in front of the ear. The muscle that firms up when you gently close your jaw lifts your lower jaw for chewing."
    },
    "body:pharynx": {
      "swallowing": "Air and food share part of the throat. During swallowing the airway is protected while food passes toward the esophagus. The palatine tonsils sit on either side of this shared passage."
    },
    "body:larynx": {
      "swallowing": "The larynx helps protect your airway when you swallow. Air passes through it on the way to the trachea."
    },
    "mind:counterfactual-thinking": {
      "test": "Imagine a sealed room in the mountains with sea-level air pressure and the same oxygen fraction. The air inside has sea-level oxygen pressure even at high elevation. This comparison isolates the effect of pressure."
    },
    "geo:JPN": {
      "transit": "What can a diagram of Tokyo’s rail lines tell you?"
    },
    "body:eyes": {
      "transit": "How does the shape of a station marker become a signal?"
    },
    "body:optic-nerves": {
      "transit": "Follow visual signals from the retina toward the brain."
    },
    "body:brain": {
      "transit": "Where do we interpret the symbols we see?"
    },
    "body:group-foot": {
      "walking": "On an uneven trail, the bones and muscles of your foot help distribute weight as you shift from heel to toes."
    },
    "body:left-calcaneus": {
      "walking": "The Achilles tendon connects calf muscles to the heel bone. As you push off, the muscles pull the heel upward."
    },
    "body:gastrocnemius": {
      "walking": "This calf muscle begins on the thigh bone above the knee and crosses both the knee and ankle."
    },
    "body:group-iliopsoas": {
      "walking": "The iliopsoas helps lift your thigh for the next step. One part, the psoas major, runs from the spine to the thigh bone."
    }
  },
  "links": [
    [
      "body:left-lung",
      "body:diaphragm",
      [
        "breathing"
      ]
    ],
    [
      "body:right-lung",
      "body:diaphragm",
      [
        "breathing"
      ]
    ],
    [
      "body:diaphragm",
      "body:group-intercostals",
      [
        "breathing"
      ]
    ],
    [
      "body:diaphragm",
      "body:spinal-cord",
      [
        "breathing"
      ]
    ],
    [
      "body:group-intercostals",
      "body:group-ribs",
      [
        "breathing"
      ]
    ],
    [
      "body:group-ribs",
      "body:group-spine-thoracic",
      [
        "breathing"
      ]
    ],
    [
      "geo:PAN",
      "link:canal",
      [
        "canal"
      ]
    ],
    [
      "link:canal",
      "body:heart",
      [
        "canal"
      ]
    ],
    [
      "body:heart",
      "body:aorta",
      [
        "canal"
      ]
    ],
    [
      "body:aorta",
      "mind:bottlenecks",
      [
        "canal"
      ]
    ],
    [
      "mind:bottlenecks",
      "link:flow",
      [
        "canal"
      ]
    ],
    [
      "mind:map-and-territory",
      "mind:value-of-information",
      [
        "decisions"
      ]
    ],
    [
      "mind:value-of-information",
      "mind:opportunity-cost",
      [
        "decisions"
      ]
    ],
    [
      "mind:value-of-information",
      "mind:base-rates",
      [
        "decisions"
      ]
    ],
    [
      "mind:base-rates",
      "mind:availability-heuristic",
      [
        "decisions"
      ]
    ],
    [
      "geo:BGD",
      "link:delta",
      [
        "delta"
      ]
    ],
    [
      "link:delta",
      "body:left-kidney",
      [
        "delta"
      ]
    ],
    [
      "body:left-kidney",
      "body:ureters",
      [
        "delta"
      ]
    ],
    [
      "body:ureters",
      "body:urinary-bladder",
      [
        "delta"
      ]
    ],
    [
      "body:urinary-bladder",
      "mind:stocks-and-flows",
      [
        "delta"
      ]
    ],
    [
      "mind:stocks-and-flows",
      "link:balance",
      [
        "delta"
      ]
    ],
    [
      "body:brain",
      "body:spinal-cord",
      [
        "grasp"
      ]
    ],
    [
      "body:spinal-cord",
      "body:median-nerves",
      [
        "grasp"
      ]
    ],
    [
      "body:median-nerves",
      "body:opponens-pollicis",
      [
        "grasp"
      ]
    ],
    [
      "body:opponens-pollicis",
      "body:group-hand",
      [
        "grasp"
      ]
    ],
    [
      "body:group-hand",
      "body:group-forearm",
      [
        "grasp"
      ]
    ],
    [
      "body:group-hand",
      "body:flexor-digitorum-profundus",
      [
        "grasp"
      ]
    ],
    [
      "geo:EGY",
      "body:skin",
      [
        "heat"
      ]
    ],
    [
      "body:skin",
      "link:evaporation",
      [
        "heat"
      ]
    ],
    [
      "link:evaporation",
      "mind:feedback-loops",
      [
        "heat"
      ]
    ],
    [
      "mind:feedback-loops",
      "link:cooling",
      [
        "heat"
      ]
    ],
    [
      "link:water-conservation",
      "body:pituitary-gland",
      [
        "hormones"
      ]
    ],
    [
      "body:pituitary-gland",
      "body:ovaries",
      [
        "hormones"
      ]
    ],
    [
      "body:pituitary-gland",
      "body:testes",
      [
        "hormones"
      ]
    ],
    [
      "body:pituitary-gland",
      "body:thyroid-gland",
      [
        "hormones"
      ]
    ],
    [
      "mind:feedback-loops",
      "link:water-conservation",
      [
        "hydration"
      ]
    ],
    [
      "link:water-conservation",
      "body:left-kidney",
      [
        "hydration"
      ]
    ],
    [
      "geo:ISL",
      "mind:tragedy-of-the-commons",
      [
        "incentives"
      ]
    ],
    [
      "mind:tragedy-of-the-commons",
      "mind:externalities",
      [
        "incentives"
      ]
    ],
    [
      "mind:tragedy-of-the-commons",
      "mind:unintended-consequences",
      [
        "incentives"
      ]
    ],
    [
      "mind:unintended-consequences",
      "mind:cobra-effect",
      [
        "incentives"
      ]
    ],
    [
      "mind:unintended-consequences",
      "mind:second-order-thinking",
      [
        "incentives"
      ]
    ],
    [
      "mind:second-order-thinking",
      "mind:stocks-and-flows",
      [
        "incentives"
      ]
    ],
    [
      "geo:NPL",
      "link:himalayas",
      [
        "nepal"
      ]
    ],
    [
      "link:himalayas",
      "link:altitude",
      [
        "nepal"
      ]
    ],
    [
      "link:altitude",
      "link:pressure",
      [
        "nepal"
      ]
    ],
    [
      "link:altitude",
      "link:fraction",
      [
        "nepal"
      ]
    ],
    [
      "link:pressure",
      "link:oxygen",
      [
        "nepal"
      ]
    ],
    [
      "link:fraction",
      "link:oxygen",
      [
        "nepal"
      ]
    ],
    [
      "link:oxygen",
      "body:left-lung",
      [
        "nepal"
      ]
    ],
    [
      "link:oxygen",
      "body:left-kidney",
      [
        "nepal"
      ]
    ],
    [
      "body:left-lung",
      "link:alveoli",
      [
        "nepal",
        "test"
      ]
    ],
    [
      "body:left-kidney",
      "link:epo",
      [
        "nepal"
      ]
    ],
    [
      "link:alveoli",
      "link:red-cells",
      [
        "nepal"
      ]
    ],
    [
      "link:epo",
      "link:red-cells",
      [
        "nepal"
      ]
    ],
    [
      "link:red-cells",
      "mind:feedback-loops",
      [
        "nepal"
      ]
    ],
    [
      "mind:feedback-loops",
      "link:homeostasis",
      [
        "nepal"
      ]
    ],
    [
      "body:group-pelvis",
      "body:left-hip-bone",
      [
        "pelvis"
      ]
    ],
    [
      "body:group-pelvis",
      "body:right-hip-bone",
      [
        "pelvis"
      ]
    ],
    [
      "body:group-pelvis",
      "body:sacrum",
      [
        "pelvis"
      ]
    ],
    [
      "body:group-pelvis",
      "body:coccyx",
      [
        "pelvis"
      ]
    ],
    [
      "link:route",
      "mind:retrieval-practice",
      [
        "recall"
      ]
    ],
    [
      "mind:retrieval-practice",
      "mind:spaced-repetition",
      [
        "recall"
      ]
    ],
    [
      "body:masseter",
      "body:mandible",
      [
        "swallowing"
      ]
    ],
    [
      "body:mandible",
      "body:tongue",
      [
        "swallowing"
      ]
    ],
    [
      "body:tongue",
      "body:pharynx",
      [
        "swallowing"
      ]
    ],
    [
      "body:pharynx",
      "body:esophagus",
      [
        "swallowing"
      ]
    ],
    [
      "body:pharynx",
      "body:larynx",
      [
        "swallowing"
      ]
    ],
    [
      "body:pharynx",
      "body:palatine-tonsils",
      [
        "swallowing"
      ]
    ],
    [
      "body:esophagus",
      "body:stomach",
      [
        "swallowing"
      ]
    ],
    [
      "geo:NPL",
      "body:left-lung",
      [
        "test"
      ]
    ],
    [
      "link:alveoli",
      "link:gradient",
      [
        "test"
      ]
    ],
    [
      "link:gradient",
      "mind:counterfactual-thinking",
      [
        "test"
      ]
    ],
    [
      "geo:JPN",
      "link:route",
      [
        "transit"
      ]
    ],
    [
      "link:route",
      "body:eyes",
      [
        "transit"
      ]
    ],
    [
      "body:eyes",
      "body:optic-nerves",
      [
        "transit"
      ]
    ],
    [
      "body:optic-nerves",
      "body:brain",
      [
        "transit"
      ]
    ],
    [
      "body:brain",
      "mind:map-and-territory",
      [
        "transit"
      ]
    ],
    [
      "mind:map-and-territory",
      "link:representation",
      [
        "transit"
      ]
    ],
    [
      "link:himalayas",
      "body:group-foot",
      [
        "walking"
      ]
    ],
    [
      "body:group-foot",
      "body:group-foot-muscles",
      [
        "walking"
      ]
    ],
    [
      "body:group-foot",
      "body:left-calcaneus",
      [
        "walking"
      ]
    ],
    [
      "body:left-calcaneus",
      "body:gastrocnemius",
      [
        "walking"
      ]
    ],
    [
      "body:gastrocnemius",
      "body:left-femur",
      [
        "walking"
      ]
    ],
    [
      "body:left-femur",
      "body:group-iliopsoas",
      [
        "walking"
      ]
    ],
    [
      "body:left-femur",
      "body:left-hip-bone",
      [
        "walking"
      ]
    ],
    [
      "body:group-iliopsoas",
      "body:psoas-major",
      [
        "walking"
      ]
    ],
    [
      "body:psoas-major",
      "body:group-spine-lumbar",
      [
        "walking"
      ]
    ],
    [
      "body:group-spine-lumbar",
      "body:quadratus-lumborum",
      [
        "walking"
      ]
    ]
  ],
  "lessons": {
    "systems:scarcity": {
      "name": "Scarcity",
      "branch": "Microeconomics",
      "definition": "Available resources cannot satisfy every competing use.",
      "example": "A village has one pump for two fields. Sharing time leaves each with fewer hours.",
      "application": "Would free water remove the scheduling constraint?",
      "recall": "How would you explain scarcity without using the example?",
      "model": "mind:opportunity-cost",
      "case": "link:case-water",
      "misconception": "A zero price does not create more hours in a day.",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global"
      ]
    },
    "systems:tradeoff": {
      "name": "Opportunity cost of a choice",
      "branch": "Microeconomics",
      "definition": "The cost of choosing includes the value of the best alternative forgone.",
      "example": "A nurse who attends training gives up a paid shift. Add the lost pay to the training fee.",
      "application": "Which alternatives would you double count if you added them all?",
      "recall": "How would you explain opportunity cost of a choice without using the example?",
      "model": "mind:opportunity-cost",
      "case": "link:case-nepal",
      "misconception": "Count the best forgone option once.",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global"
      ]
    },
    "systems:margin": {
      "name": "Marginal benefit",
      "branch": "Microeconomics",
      "definition": "A marginal benefit is the extra gain from one more unit.",
      "example": "A first delivery reaches 80 homes. A second adds 12. Compare its cost against those 12 extra stops.",
      "application": "Why might the average gain exaggerate the value of a third trip?",
      "recall": "How would you explain marginal benefit without using the example?",
      "model": "mind:marginal-thinking",
      "case": "link:case-flint",
      "misconception": "An average describes earlier units and may poorly predict the next one.",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global"
      ]
    },
    "systems:demand": {
      "name": "Demand curves",
      "branch": "Microeconomics",
      "definition": "A demand curve relates price to how much buyers would purchase with other conditions fixed.",
      "example": "A higher rice price moves buyers along a curve. A fall in wages can shift the curve itself.",
      "application": "Which change would alter purchases at every price?",
      "recall": "How would you explain demand curves without using the example?",
      "model": "mind:supply-and-demand",
      "case": "link:case-bengal",
      "misconception": "A price change alone moves the buyer along the same demand curve.",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global"
      ]
    },
    "systems:supply": {
      "name": "Supply shocks",
      "branch": "Microeconomics",
      "definition": "An unexpected change in production conditions can shift how much sellers offer at each price.",
      "example": "Blight leaves fewer potatoes available at yesterday’s prices. Buyers compete for a smaller harvest.",
      "application": "What could imports change before the next harvest?",
      "recall": "How would you explain supply shocks without using the example?",
      "model": "mind:supply-and-demand",
      "case": "link:case-ireland",
      "misconception": "A smaller harvest can raise prices even if buyers’ preferences stay fixed.",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global"
      ]
    },
    "systems:clearing": {
      "name": "Market equilibrium",
      "branch": "Microeconomics",
      "definition": "At a clearing price, planned purchases equal planned sales.",
      "example": "A grain dealer sells every sack at a price some families cannot pay. Their need remains.",
      "application": "Can a market clear during a food emergency? Explain.",
      "recall": "How would you explain market equilibrium without using the example?",
      "model": "mind:supply-and-demand",
      "case": "link:case-bengal",
      "misconception": "Market demand reflects ability to pay as well as need.",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global"
      ]
    },
    "systems:elasticity": {
      "name": "Demand elasticity",
      "branch": "Microeconomics",
      "definition": "Price elasticity compares the percentage change in quantity demanded with the percentage change in price.",
      "example": "For small changes, a 5% fall in sales after a 10% price rise suggests an elasticity near −0.5, all else equal.",
      "application": "What else might explain the fall in sales?",
      "recall": "How would you explain demand elasticity without using the example?",
      "model": "mind:price-elasticity",
      "case": "link:case-tobacco",
      "misconception": "A sales change can reflect income or substitution as well as price.",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global"
      ]
    },
    "systems:incidence": {
      "name": "Tax incidence",
      "branch": "Microeconomics",
      "definition": "How buyers and sellers share a tax burden depends on their ability to change behaviour.",
      "example": "A seller pays a new $1 tax per pack and raises the price by 60 cents. The remaining 40 cents comes out of net receipts.",
      "application": "Who bears more of the tax in this example?",
      "recall": "How would you explain tax incidence without using the example?",
      "model": "mind:price-elasticity",
      "case": "link:case-tobacco",
      "misconception": "The party sending the tax payment may pass some of the cost along.",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global"
      ]
    },
    "systems:ceiling": {
      "name": "Price ceilings",
      "branch": "Microeconomics",
      "definition": "A binding legal maximum below the clearing price can leave buyers seeking more than sellers offer.",
      "example": "Cheap grain at the official price sells out by noon. Waiting time becomes part of access.",
      "application": "Who loses out if workers cannot queue during the morning?",
      "recall": "How would you explain price ceilings without using the example?",
      "model": "mind:unintended-consequences",
      "case": "link:case-bengal",
      "misconception": "A price ceiling above the clearing price need not constrain trade.",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global",
        "shortage"
      ]
    },
    "systems:scale": {
      "name": "Average cost and scale",
      "branch": "Microeconomics",
      "definition": "Average cost falls when output grows faster than total cost.",
      "example": "A water plant spreads a fixed construction bill over more users. A second plant eventually becomes necessary.",
      "application": "Why might the next expansion raise average cost?",
      "recall": "How would you explain average cost and scale without using the example?",
      "model": "mind:economies-of-scale",
      "case": "link:case-water",
      "misconception": "A low average cost says little about the cost of the next unit.",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global"
      ]
    },
    "systems:gdp": {
      "name": "Gross domestic product",
      "branch": "Macroeconomics",
      "definition": "GDP measures the value of final production within an economy during a period.",
      "example": "Count a locally made shirt once. Adding the full value of its domestic fabric again would duplicate production.",
      "application": "What value does the sewing stage add?",
      "recall": "How would you explain gross domestic product without using the example?",
      "model": "mind:stocks-and-flows",
      "case": "link:case-garments",
      "misconception": "An intermediate input already appears in the final value.",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "systems:real": {
      "name": "Real and nominal output",
      "branch": "Macroeconomics",
      "definition": "Real output adjusts for price changes so that quantities can be compared over time.",
      "example": "A bakery sells the same loaves for twice as much. Its nominal sales double while physical output stays flat.",
      "application": "What price information would you need for a whole economy?",
      "recall": "How would you explain real and nominal output without using the example?",
      "model": "mind:map-and-territory",
      "case": "link:case-inflation",
      "misconception": "Higher revenue alone cannot establish growth in production.",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "systems:basket": {
      "name": "Consumer price index",
      "branch": "Macroeconomics",
      "definition": "A consumer price index tracks prices for a weighted basket of household purchases.",
      "example": "A family spending half its budget on rice feels a rice price spike more than one spending a tenth.",
      "application": "Why could both families face different inflation from the published average?",
      "recall": "How would you explain consumer price index without using the example?",
      "model": "mind:base-rates",
      "case": "link:case-bengal",
      "misconception": "An average basket can misrepresent a particular household.",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "systems:inflation": {
      "name": "Inflation and the price level",
      "branch": "Macroeconomics",
      "definition": "Inflation measures how quickly a broad price level rises.",
      "example": "Prices rise 8% one year and 2% the next. The slower increase still leaves the basket more expensive.",
      "application": "What rate would bring prices back down?",
      "recall": "How would you explain inflation and the price level without using the example?",
      "model": "mind:compounding",
      "case": "link:case-inflation",
      "misconception": "Slower price growth still raises the price level.",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "systems:purchasing": {
      "name": "Real wages",
      "branch": "Macroeconomics",
      "definition": "A real wage measures how much a worker can buy with earnings.",
      "example": "If daily pay rises from 10 to 12 while rice rises from 1 to 2 per kilo, buying power falls from ten kilos to six.",
      "application": "Would a 20% wage rise protect every household?",
      "recall": "How would you explain real wages without using the example?",
      "model": "mind:framing-effect",
      "case": "link:case-bengal",
      "misconception": "Money wages can rise even as the amount they buy falls.",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "systems:jobs": {
      "name": "Unemployment rate",
      "branch": "Macroeconomics",
      "definition": "The unemployment rate counts people without work who are available and seeking work as a share of the labour force.",
      "example": "When discouraged job seekers stop looking, measured unemployment can fall without a new hire.",
      "application": "Which additional measure would help interpret that decline?",
      "recall": "How would you explain unemployment rate without using the example?",
      "model": "mind:selection-bias",
      "case": "link:case-ageing",
      "misconception": "A falling unemployment rate can accompany departures from the workforce.",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "systems:participation": {
      "name": "Labour force participation",
      "branch": "Macroeconomics",
      "definition": "Participation measures the share of a specified population working or actively seeking work.",
      "example": "A carer leaves a paid job and stops searching. Participation falls while unpaid work continues.",
      "application": "How would you measure the work missing from payrolls?",
      "recall": "How would you explain labour force participation without using the example?",
      "model": "mind:map-and-territory",
      "case": "link:case-ageing",
      "misconception": "Unpaid care takes time even when labour statistics exclude it.",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "systems:fiscal": {
      "name": "Fiscal policy",
      "branch": "Macroeconomics",
      "definition": "Public spending and taxation change demand and redistribute resources.",
      "example": "A government funds emergency grain purchases by delaying a road. Both decisions affect jobs and access.",
      "application": "What changes if the road is needed for food deliveries?",
      "recall": "How would you explain fiscal policy without using the example?",
      "model": "mind:second-order-thinking",
      "case": "link:case-bengal",
      "misconception": "Moving money between projects changes both sides of a budget.",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "systems:deficit": {
      "name": "Deficits and debt",
      "branch": "Macroeconomics",
      "definition": "A deficit is a gap between spending and revenue over time. Debt is an outstanding stock.",
      "example": "A government reduces its annual deficit from six billion to two. Borrowing can still add to debt.",
      "application": "How could the debt rise more slowly while still rising?",
      "recall": "How would you explain deficits and debt without using the example?",
      "model": "mind:stocks-and-flows",
      "case": "link:case-inflation",
      "misconception": "Reducing a deficit still leaves a financing gap.",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "systems:monetary": {
      "name": "Monetary transmission",
      "branch": "Macroeconomics",
      "definition": "Changes in monetary policy travel through rates, credit conditions and spending decisions.",
      "example": "A rate increase quickly changes some new loan offers. Existing fixed loans may reset years later.",
      "application": "Why might spending react at different speeds across households?",
      "recall": "How would you explain monetary transmission without using the example?",
      "model": "mind:time-delays",
      "case": "link:case-inflation",
      "misconception": "Borrowers and savers can experience a rate change differently.",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "systems:institutions": {
      "name": "Institutions",
      "branch": "Political economy",
      "definition": "Formal rules and informal norms shape what people can do and what they expect others to do.",
      "example": "A written safety code matters more when workers can report violations without retaliation.",
      "application": "Which unwritten rule might defeat the written one?",
      "recall": "How would you explain institutions without using the example?",
      "model": "mind:coordination-games",
      "case": "link:case-garments",
      "misconception": "A formal right may be costly to exercise.",
      "sources": [
        "polit",
        "nobel",
        "econbook"
      ]
    },
    "systems:power": {
      "name": "Bargaining power",
      "branch": "Political economy",
      "definition": "A party with credible alternatives can often negotiate better terms.",
      "example": "A supplier with one buyer risks losing its entire order book by refusing a lower price.",
      "application": "How would a second buyer change the negotiation?",
      "recall": "How would you explain bargaining power without using the example?",
      "model": "mind:zero-sum-and-positive-sum-games",
      "case": "link:case-garments",
      "misconception": "An agreement alone reveals little about the alternatives on offer.",
      "sources": [
        "polit",
        "nobel",
        "econbook"
      ]
    },
    "systems:capture": {
      "name": "Regulatory capture",
      "branch": "Political economy",
      "definition": "Capture occurs when regulated interests bend oversight toward their own benefit.",
      "example": "A hypothetical inspector relies on one industry for all technical data. Independent sampling could reveal omitted risks.",
      "application": "What evidence would distinguish influence from ordinary consultation?",
      "recall": "How would you explain regulatory capture without using the example?",
      "model": "mind:burden-of-proof",
      "case": "link:case-flint",
      "misconception": "Contact with regulators alone does not demonstrate capture.",
      "sources": [
        "polit",
        "nobel",
        "econbook"
      ]
    },
    "systems:accountability": {
      "name": "Accountability",
      "branch": "Political economy",
      "definition": "Accountability requires a way to question decisions and seek consequences or correction.",
      "example": "Residents compare public water reports with independently collected samples and request a review.",
      "application": "What recourse exists if an agency ignores the results?",
      "recall": "How would you explain accountability without using the example?",
      "model": "mind:triangulation",
      "case": "link:case-flint",
      "misconception": "Disclosure alone cannot guarantee corrective action.",
      "sources": [
        "polit",
        "nobel",
        "econbook"
      ]
    },
    "systems:agent": {
      "name": "Delegated oversight",
      "branch": "Political economy",
      "definition": "A principal delegates work to an agent whose incentives and information may differ.",
      "example": "A buyer pays an auditor per factory visited. Rapid visits can crowd out careful inspection.",
      "application": "Which contract change could reward follow-through?",
      "recall": "How would you explain delegated oversight without using the example?",
      "model": "mind:principal-agent-problem",
      "case": "link:case-garments",
      "misconception": "An audit can inherit the very incentives it should check.",
      "sources": [
        "polit",
        "nobel",
        "econbook"
      ]
    },
    "systems:public": {
      "name": "Public goods",
      "branch": "Political economy",
      "definition": "A pure public good is difficult to withhold from nonpayers and one person’s use leaves it available to others.",
      "example": "Many households can hear the same public smog alert. Paying for the monitoring equipment remains a collective problem.",
      "application": "How does the warning differ from a limited supply of masks?",
      "recall": "How would you explain public goods without using the example?",
      "model": "mind:free-rider-problem",
      "case": "link:case-smog",
      "misconception": "Government provision does not by itself make a good non-rival.",
      "sources": [
        "polit",
        "nobel",
        "econbook",
        "econ2"
      ]
    },
    "systems:collective": {
      "name": "Collective action",
      "branch": "Political economy",
      "definition": "Individually costly contributions can produce a shared improvement that no one can secure alone.",
      "example": "Several regions benefit from cleaner water, but each prefers the others to fund monitoring.",
      "application": "What agreement could make contributions credible?",
      "recall": "How would you explain collective action without using the example?",
      "model": "mind:prisoners-dilemma",
      "case": "link:case-aral",
      "misconception": "A shared benefit can coexist with incentives to hold back.",
      "sources": [
        "polit",
        "nobel",
        "econbook"
      ]
    },
    "systems:colonial": {
      "name": "Colonial economic control",
      "branch": "Political economy",
      "definition": "Colonial authorities could allocate resources according to imperial priorities while local populations had limited political voice.",
      "example": "Compare who could request grain shipments with who held authority to release shipping during wartime.",
      "application": "Whose alternatives disappear from a decision recorded only in London?",
      "recall": "How would you explain colonial economic control without using the example?",
      "model": "mind:counterfactual-thinking",
      "case": "link:case-bengal",
      "misconception": "Treating an empire as one household hides conflicts over resources.",
      "sources": [
        "polit",
        "nobel",
        "econbook",
        "bengal",
        "sen"
      ]
    },
    "systems:entitlement": {
      "name": "Food entitlements",
      "branch": "Political economy",
      "definition": "A household’s command over food depends on what it can grow, buy, trade or receive.",
      "example": "A landless worker needs wages or transfers when food prices surge. A grain owner faces different choices.",
      "application": "Which household loses access first when wages lag?",
      "recall": "How would you explain food entitlements without using the example?",
      "model": "mind:first-principles-thinking",
      "case": "link:case-bengal",
      "misconception": "Food in a warehouse need not be affordable to a worker.",
      "sources": [
        "polit",
        "nobel",
        "econbook",
        "sen",
        "food"
      ]
    },
    "systems:earmark": {
      "name": "Earmarked revenue",
      "branch": "Political economy",
      "definition": "Earmarking directs specified receipts toward a designated purpose.",
      "example": "Tobacco taxes fund health programmes. A fall in taxable sales can reduce the funds available at a fixed tax rate.",
      "application": "How could a successful prevention policy strain its own budget?",
      "recall": "How would you explain earmarked revenue without using the example?",
      "model": "mind:unintended-consequences",
      "case": "link:case-tobacco",
      "misconception": "Designated revenue can replace other budget support.",
      "sources": [
        "polit",
        "nobel",
        "econbook",
        "tob"
      ]
    },
    "systems:stock": {
      "name": "Stocks and flows in practice",
      "branch": "Systems thinking",
      "definition": "A stock accumulates the difference between inflows and outflows.",
      "example": "A reservoir receives 80 units and releases 90 each day. Its stock shrinks by ten daily.",
      "application": "Can inflow grow while the reservoir still empties?",
      "recall": "How would you explain stocks and flows in practice without using the example?",
      "model": "mind:stocks-and-flows",
      "case": "link:case-balance",
      "misconception": "Stable inventory can coexist with rapid turnover.",
      "sources": [
        "systems"
      ]
    },
    "systems:reinforcement": {
      "name": "Reinforcing feedback",
      "branch": "Systems thinking",
      "definition": "A reinforcing loop amplifies the change that started it.",
      "example": "An expectation of shortages prompts extra buying. Empty shelves then strengthen that expectation.",
      "application": "Where could reliable inventory reports weaken the loop?",
      "recall": "How would you explain reinforcing feedback without using the example?",
      "model": "mind:feedback-loops",
      "case": "link:case-bengal",
      "misconception": "Reinforcing loops can accelerate decline too.",
      "sources": [
        "systems"
      ]
    },
    "systems:balancing": {
      "name": "Balancing feedback",
      "branch": "Systems thinking",
      "definition": "A balancing loop counteracts a departure from a target.",
      "example": "A utility reduces withdrawals when stored water falls below its target. The decline slows.",
      "application": "Which observation would show the policy is too weak?",
      "recall": "How would you explain balancing feedback without using the example?",
      "model": "mind:feedback-loops",
      "case": "link:case-balance",
      "misconception": "Delayed corrections can overshoot the target.",
      "sources": [
        "systems"
      ]
    },
    "systems:delay": {
      "name": "Delayed responses",
      "branch": "Systems thinking",
      "definition": "A delay separates a change in one part of a system from its observed effects elsewhere.",
      "example": "A care shortage attracts students, but qualified staff arrive only after training.",
      "application": "What happens if recruitment responds only to today’s vacancies?",
      "recall": "How would you explain delayed responses without using the example?",
      "model": "mind:time-delays",
      "case": "link:case-ageing",
      "misconception": "A delayed effect may resemble no effect at first.",
      "sources": [
        "systems"
      ]
    },
    "systems:buffer": {
      "name": "Buffers",
      "branch": "Systems thinking",
      "definition": "A reserve absorbs temporary differences between supply and use.",
      "example": "A plant uses ten parts daily. Fifty spare parts protect five days of production at that rate.",
      "application": "What changes if demand doubles during the delay?",
      "recall": "How would you explain buffers without using the example?",
      "model": "mind:margin-of-safety",
      "case": "link:case-suez",
      "misconception": "A reserve buys time and can still run out.",
      "sources": [
        "systems",
        "supplychain"
      ]
    },
    "systems:constraint": {
      "name": "Throughput constraints",
      "branch": "Systems thinking",
      "definition": "A limiting stage caps the rate at which a process can finish work.",
      "example": "Ships arrive faster than the channel clears them. More cranes elsewhere leave the queue growing.",
      "application": "Which rate must change to drain the queue?",
      "recall": "How would you explain throughput constraints without using the example?",
      "model": "mind:bottlenecks",
      "case": "link:case-circulation",
      "misconception": "Increasing capacity elsewhere can lengthen the queue.",
      "sources": [
        "systems"
      ]
    },
    "systems:redundancy": {
      "name": "Redundancy",
      "branch": "Systems thinking",
      "definition": "Backup capacity preserves a function if its primary route fails.",
      "example": "Two pumps share one power cable. A cable failure disables both.",
      "application": "Which backup would protect against that common failure?",
      "recall": "How would you explain redundancy without using the example?",
      "model": "mind:premortem",
      "case": "link:case-water",
      "misconception": "A backup that shares a failure point offers limited protection.",
      "sources": [
        "systems",
        "supplychain"
      ]
    },
    "systems:boundary": {
      "name": "System boundaries",
      "branch": "Systems thinking",
      "definition": "A model’s boundary determines which costs, flows and feedback it includes.",
      "example": "A farm budget counts crop revenue. A basin model also counts lost downstream water.",
      "application": "What decision changes when downstream users enter the model?",
      "recall": "How would you explain system boundaries without using the example?",
      "model": "mind:map-and-territory",
      "case": "link:case-aral",
      "misconception": "Omitted costs still affect people outside the model.",
      "sources": [
        "systems"
      ]
    },
    "systems:leverage": {
      "name": "Leverage points in policy",
      "branch": "Systems thinking",
      "definition": "A leverage point is a place where an intervention can alter system behaviour substantially.",
      "example": "Publishing unresolved hazards may change purchasing decisions more than increasing the number of forms filed.",
      "application": "What outcome would show the intervention worked?",
      "recall": "How would you explain leverage points in policy without using the example?",
      "model": "mind:leverage-points",
      "case": "link:case-garments",
      "misconception": "The most visible intervention may have little influence.",
      "sources": [
        "systems"
      ]
    },
    "systems:goal": {
      "name": "Goals and indicators",
      "branch": "Systems thinking",
      "definition": "A target influences how participants allocate effort, especially when rewards depend on it.",
      "example": "A clinic rewarded for appointments may favour many short visits even when follow-up matters.",
      "application": "Which second measure could expose superficial success?",
      "recall": "How would you explain goals and indicators without using the example?",
      "model": "mind:goodharts-law",
      "case": "link:case-ageing",
      "misconception": "A rising score can coincide with worsening service.",
      "sources": [
        "systems"
      ]
    },
    "systems:specialize": {
      "name": "Specialization",
      "branch": "Trade and globalization",
      "definition": "Concentrating on a narrower task can build skill and increase dependence on exchange.",
      "example": "One factory cuts fabric and another sews. A stoppage in cutting now affects both.",
      "application": "What costs accompany the gain in speed?",
      "recall": "How would you explain specialization without using the example?",
      "model": "mind:second-order-thinking",
      "case": "link:case-garments",
      "misconception": "Gains from practice can coexist with vulnerability to interruptions.",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "systems:comparative": {
      "name": "Comparative costs",
      "branch": "Trade and globalization",
      "definition": "Comparative advantage comes from giving up less of one output to produce another.",
      "example": "A workshop sacrifices two shirts per coat and another sacrifices five. The first has the lower coat cost.",
      "application": "Could the second still make more coats per hour?",
      "recall": "How would you explain comparative costs without using the example?",
      "model": "mind:comparative-advantage",
      "case": "link:case-garments",
      "misconception": "Absolute speed and opportunity cost answer different questions.",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "systems:chain": {
      "name": "Global value chains",
      "branch": "Trade and globalization",
      "definition": "Different stages of one product can add value in several countries.",
      "example": "A shirt uses imported fibre, local stitching and overseas retail. Its export price includes the cost of imported inputs.",
      "application": "What share would you count as domestic value added?",
      "recall": "How would you explain global value chains without using the example?",
      "model": "mind:map-and-territory",
      "case": "link:case-garments",
      "misconception": "Gross exports include imported inputs.",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "systems:tariff": {
      "name": "Import tariffs",
      "branch": "Trade and globalization",
      "definition": "An import tariff taxes goods entering a market and can affect producers who use those goods.",
      "example": "A duty on fabric raises a garment maker’s costs if suppliers pass it through.",
      "application": "Which downstream workers could be affected?",
      "recall": "How would you explain import tariffs without using the example?",
      "model": "mind:second-order-thinking",
      "case": "link:case-garments",
      "misconception": "Domestic buyers can bear some of the cost.",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "systems:quota": {
      "name": "Import quotas",
      "branch": "Trade and globalization",
      "definition": "A quota limits the permitted quantity of imports over a period.",
      "example": "A licence to import scarce grain can become valuable when domestic prices exceed landed costs.",
      "application": "Who receives the gain if licences are auctioned?",
      "recall": "How would you explain import quotas without using the example?",
      "model": "mind:supply-and-demand",
      "case": "link:case-bengal",
      "misconception": "A fixed quota can become more restrictive as demand rises.",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "systems:costs": {
      "name": "Trade costs",
      "branch": "Trade and globalization",
      "definition": "Freight, insurance, waiting and compliance can drive a wedge between origin and destination prices.",
      "example": "Two suppliers quote the same factory price. Only one route requires costly refrigeration during a long delay.",
      "application": "Which cost would you compare before choosing?",
      "recall": "How would you explain trade costs without using the example?",
      "model": "mind:opportunity-cost",
      "case": "link:case-suez",
      "misconception": "A low quoted price can hide expensive delays.",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "systems:inventory": {
      "name": "Inventory management",
      "branch": "Trade and globalization",
      "definition": "An inventory policy balances holding costs against the cost of running out.",
      "example": "A hospital keeps extra gloves for shipping interruptions. Storage and expiry limit how much it buys.",
      "application": "How many days of demand would you protect against?",
      "recall": "How would you explain inventory management without using the example?",
      "model": "mind:margin-of-safety",
      "case": "link:case-suez",
      "misconception": "Extra stock can spoil or become obsolete.",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "supplychain"
      ]
    },
    "systems:diversify": {
      "name": "Supplier diversification",
      "branch": "Trade and globalization",
      "definition": "Using multiple suppliers can reduce disruption if their risks differ.",
      "example": "Two distant suppliers use the same port. A closure still stops both deliveries.",
      "application": "Which shared dependency should the buyer map next?",
      "recall": "How would you explain supplier diversification without using the example?",
      "model": "mind:premortem",
      "case": "link:case-suez",
      "misconception": "Different suppliers can depend on the same infrastructure.",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "supplychain"
      ]
    },
    "systems:exchange": {
      "name": "Exchange rates",
      "branch": "Trade and globalization",
      "definition": "An exchange rate expresses one currency’s price in another.",
      "example": "If a dollar rises from 80 to 100 local units, a fixed $10 invoice rises from 800 to 1,000 local units.",
      "application": "How does this affect a recipient of dollars compared with an importer?",
      "recall": "How would you explain exchange rates without using the example?",
      "model": "mind:framing-effect",
      "case": "link:case-nepal",
      "misconception": "Always check which currency is in the denominator.",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "systems:remit": {
      "name": "Remittance costs",
      "branch": "Trade and globalization",
      "definition": "Fees and exchange-rate margins reduce the amount a recipient receives.",
      "example": "A worker sends 100 units. A flat fee of five takes a larger share than it would on a 500-unit transfer.",
      "application": "Which amount should a household compare across providers?",
      "recall": "How would you explain remittance costs without using the example?",
      "model": "mind:marginal-thinking",
      "case": "link:case-nepal",
      "misconception": "A small advertised fee can obscure an unfavourable exchange rate.",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "systems:coverage": {
      "name": "Universal health coverage",
      "branch": "Public health economics",
      "definition": "Coverage combines access to needed services with protection from financial hardship.",
      "example": "A free clinic has no medicine in stock. Patients still pay at a private pharmacy.",
      "application": "Which measure would detect this gap in effective coverage?",
      "recall": "How would you explain universal health coverage without using the example?",
      "model": "mind:map-and-territory",
      "case": "link:case-tobacco",
      "misconception": "An insurance card cannot guarantee a service is available.",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2"
      ]
    },
    "systems:pool": {
      "name": "Risk pooling",
      "branch": "Public health economics",
      "definition": "Pooling spreads uncertain health costs across contributors before anyone knows who will need care.",
      "example": "A thousand members each pay ten units. The pool can fund ten treatments costing a thousand each.",
      "application": "What if one event causes many claims together?",
      "recall": "How would you explain risk pooling without using the example?",
      "model": "mind:fat-tails",
      "case": "link:case-garments",
      "misconception": "A larger pool still faces correlated losses.",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2"
      ]
    },
    "systems:prepay": {
      "name": "Health prepayment",
      "branch": "Public health economics",
      "definition": "Prepayment collects funds before illness rather than collecting the full cost at the bedside.",
      "example": "A payroll contribution funds future visits. Someone without formal wages may need a different route into coverage.",
      "application": "Who might be excluded by a payroll-only design?",
      "recall": "How would you explain health prepayment without using the example?",
      "model": "mind:selection-bias",
      "case": "link:case-ageing",
      "misconception": "Timing payments differently does not eliminate the cost of care.",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2"
      ]
    },
    "systems:hardship": {
      "name": "Financial hardship",
      "branch": "Public health economics",
      "definition": "Paying for care can crowd out essentials or push a household below a poverty threshold.",
      "example": "Two families pay the same hospital bill. Only one has money left for food.",
      "application": "Why might a household with no medical spending still lack access?",
      "recall": "How would you explain financial hardship without using the example?",
      "model": "mind:absence-of-evidence",
      "case": "link:case-tobacco",
      "misconception": "People who skip necessary treatment can report zero spending.",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2"
      ]
    },
    "systems:purchase": {
      "name": "Purchasing health services",
      "branch": "Public health economics",
      "definition": "Purchasers decide which services to fund, from whom and under what payment terms.",
      "example": "Paying per visit rewards volume. A fixed budget shifts attention toward managing total cost.",
      "application": "How would you monitor quality under each contract?",
      "recall": "How would you explain purchasing health services without using the example?",
      "model": "mind:principal-agent-problem",
      "case": "link:case-ageing",
      "misconception": "Higher service volume need not improve outcomes.",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2"
      ]
    },
    "systems:prevention": {
      "name": "Prevention spending",
      "branch": "Public health economics",
      "definition": "Prevention uses resources now to reduce the chance or severity of future harm.",
      "example": "A utility compares monitoring costs with possible treatment and disruption costs after contamination.",
      "application": "Why might valuable prevention still increase total spending?",
      "recall": "How would you explain prevention spending without using the example?",
      "model": "mind:expected-value",
      "case": "link:case-flint",
      "misconception": "Improving health can be worthwhile even when spending increases.",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2",
        "water"
      ]
    },
    "systems:selection": {
      "name": "Insurance selection",
      "branch": "Public health economics",
      "definition": "People who expect higher costs may be more likely to buy voluntary cover at a common price.",
      "example": "Healthier members leave when premiums rise. Average expected claims among remaining members rise too.",
      "application": "How could automatic enrolment change the pool?",
      "recall": "How would you explain insurance selection without using the example?",
      "model": "mind:adverse-selection",
      "case": "link:case-ageing",
      "misconception": "Selection concerns who joins. Incentives after enrolment are a separate question.",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2"
      ]
    },
    "systems:copay": {
      "name": "Cost sharing",
      "branch": "Public health economics",
      "definition": "A copayment makes the patient pay a portion of the price when receiving care.",
      "example": "A fee discourages both unnecessary visits and useful early checks for some families.",
      "application": "What information would distinguish those two effects?",
      "recall": "How would you explain cost sharing without using the example?",
      "model": "mind:moral-hazard",
      "case": "link:case-tobacco",
      "misconception": "A lower visit count alone cannot distinguish unmet need from avoided waste.",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2"
      ]
    },
    "systems:rehabilitation": {
      "name": "Rehabilitation capacity",
      "branch": "Public health economics",
      "definition": "Rehabilitation services aim to improve functioning. Access depends on workers, equipment and time.",
      "example": "A centre has empty rooms but a shortage of therapists. Expanding the building alone leaves the queue unchanged.",
      "application": "Which outcome would tell you patients regained useful function?",
      "recall": "How would you explain rehabilitation capacity without using the example?",
      "model": "mind:bottlenecks",
      "case": "link:case-garments",
      "misconception": "Visits count activity. Functional outcomes require their own measures.",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2",
        "rehab",
        "msk"
      ]
    },
    "systems:nutrition": {
      "name": "The economics of nutrition",
      "branch": "Public health economics",
      "definition": "Low income can constrain diets, while poor nutrition can reduce capacity to work and earn.",
      "example": "A worker eats less when food costs rise. Lost workdays can tighten the next food budget.",
      "application": "Which intervention could interrupt both sides of this loop?",
      "recall": "How would you explain the economics of nutrition without using the example?",
      "model": "mind:feedback-loops",
      "case": "link:case-inheritance",
      "misconception": "A feedback loop alone cannot establish an inherited trait.",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2",
        "bhealth",
        "food"
      ]
    },
    "systems:spillover": {
      "name": "Pollution spillovers",
      "branch": "Environmental economics",
      "definition": "A negative externality is a cost imposed on others that the decision maker does not fully bear.",
      "example": "A boiler owner pays for fuel. Nearby residents bear part of the cost of dirty air.",
      "application": "Which costs would enter a social comparison of fuels?",
      "recall": "How would you explain pollution spillovers without using the example?",
      "model": "mind:externalities",
      "case": "link:case-smog",
      "misconception": "Someone outside a transaction can bear costs.",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "systems:social": {
      "name": "Social marginal cost",
      "branch": "Environmental economics",
      "definition": "The social cost of one more unit includes the producer’s incremental cost and damage to others.",
      "example": "A unit costs four to make and causes two in additional pollution damage. Its marginal social cost is six.",
      "application": "How would the answer change as pollution accumulates?",
      "recall": "How would you explain social marginal cost without using the example?",
      "model": "mind:marginal-thinking",
      "case": "link:case-mercury",
      "misconception": "Average damage can differ from damage caused by the next unit.",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "systems:polluter": {
      "name": "Emissions charges",
      "branch": "Environmental economics",
      "definition": "Charging per unit of pollution makes avoiding an emission financially valuable.",
      "example": "A plant can prevent a tonne for 30 or pay a charge of 50. Preventing it saves 20.",
      "application": "Would it prevent the next tonne if that cost 70?",
      "recall": "How would you explain emissions charges without using the example?",
      "model": "mind:marginal-thinking",
      "case": "link:case-smog",
      "misconception": "A charge creates an incentive even if some emissions remain.",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "systems:permit": {
      "name": "Tradable permits",
      "branch": "Environmental economics",
      "definition": "A cap limits total authorised emissions while trading lets participants exchange allowances.",
      "example": "A plant with cheap abatement can cut further and sell a spare permit.",
      "application": "Can total emissions fall while one neighbourhood still faces heavy pollution?",
      "recall": "How would you explain tradable permits without using the example?",
      "model": "mind:second-order-thinking",
      "case": "link:case-smog",
      "misconception": "An aggregate limit does not guarantee equal local exposure.",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "systems:standard": {
      "name": "Environmental standards",
      "branch": "Environmental economics",
      "definition": "A standard sets a required performance level or practice that regulators can check.",
      "example": "A regulator sets a discharge limit. Infrequent sampling may miss short bursts of pollution.",
      "application": "Which sampling schedule would make evasion harder?",
      "recall": "How would you explain environmental standards without using the example?",
      "model": "mind:goodharts-law",
      "case": "link:case-mercury",
      "misconception": "A written limit is only as informative as the monitoring behind it.",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "systems:commons": {
      "name": "Common-pool resources",
      "branch": "Environmental economics",
      "definition": "A shared resource can be difficult to restrict even though one user’s withdrawal leaves less for others.",
      "example": "Each canal operator benefits from diverting water. Together they can drain a basin.",
      "application": "How could users check that agreed limits are respected?",
      "recall": "How would you explain common-pool resources without using the example?",
      "model": "mind:tragedy-of-the-commons",
      "case": "link:case-aral",
      "misconception": "Shared access does not make a finite resource inexhaustible.",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "systems:abatement": {
      "name": "Abatement costs",
      "branch": "Environmental economics",
      "definition": "Abatement cost measures resources spent to prevent or remove pollution.",
      "example": "A filter removes the first 80 units cheaply. Removing the next ten needs a second stage.",
      "application": "Why is the average cost a poor guide to the final unit?",
      "recall": "How would you explain abatement costs without using the example?",
      "model": "mind:diminishing-marginal-returns",
      "case": "link:case-smog",
      "misconception": "Removing the final unit can be much more expensive than the first.",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "systems:incentive": {
      "name": "Conservation incentives",
      "branch": "Environmental economics",
      "definition": "A conservation payment rewards an action intended to preserve an environmental resource.",
      "example": "A programme pays growers for reducing withdrawals below a baseline. An inflated baseline earns easy payments.",
      "application": "How would you estimate water saved beyond existing plans?",
      "recall": "How would you explain conservation incentives without using the example?",
      "model": "mind:cobra-effect",
      "case": "link:case-aral",
      "misconception": "Some recipients might already have planned to conserve.",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "systems:distribution": {
      "name": "Distribution of environmental burdens",
      "branch": "Environmental economics",
      "definition": "An average improvement can conceal groups whose exposure stays high.",
      "example": "A citywide average falls after pipe replacement. Homes on the last unrepaired streets see no change.",
      "application": "Which neighbourhood breakdown would test the headline?",
      "recall": "How would you explain distribution of environmental burdens without using the example?",
      "model": "mind:simpsons-paradox",
      "case": "link:case-flint",
      "misconception": "A cleaner average can mask persistent local hazards.",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "systems:monitor": {
      "name": "Monitoring and enforcement",
      "branch": "Environmental economics",
      "definition": "Rules work through detection, follow-up and incentives to comply.",
      "example": "An inspection report identifies a leak. Without a repair deadline or another visit the leak can continue.",
      "application": "What would verify that the hazard was removed?",
      "recall": "How would you explain monitoring and enforcement without using the example?",
      "model": "mind:falsifiability",
      "case": "link:case-flint",
      "misconception": "Identifying a problem and correcting it are separate events.",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "systems:default": {
      "name": "Default choices",
      "branch": "Behavioral economics",
      "definition": "A default is what happens when a person makes no active selection.",
      "example": "Workers enter a savings plan unless they opt out. Enrollment can change even with the same menu of plans.",
      "application": "How could you separate inertia from a preference for saving?",
      "recall": "How would you explain default choices without using the example?",
      "model": "mind:status-quo-bias",
      "case": "link:case-ageing",
      "misconception": "Staying enrolled need not reveal a strong preference.",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "systems:frame": {
      "name": "Framing in decisions",
      "branch": "Behavioral economics",
      "definition": "Different descriptions of equivalent outcomes can change choices.",
      "example": "One notice reports 90 clean samples in 100. Another reports ten failures in 100.",
      "application": "What denominator and sampling details would you request?",
      "recall": "How would you explain framing in decisions without using the example?",
      "model": "mind:framing-effect",
      "case": "link:case-flint",
      "misconception": "Different wording can describe exactly the same probability.",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "systems:salience": {
      "name": "Salience",
      "branch": "Behavioral economics",
      "definition": "Highly noticeable information can receive disproportionate weight in a decision.",
      "example": "A transfer app displays zero fees prominently while placing the exchange margin on another screen.",
      "application": "How would you redesign the comparison around money received?",
      "recall": "How would you explain salience without using the example?",
      "model": "mind:availability-heuristic",
      "case": "link:case-nepal",
      "misconception": "Prominence does not measure financial importance.",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "systems:norm": {
      "name": "Social norms",
      "branch": "Behavioral economics",
      "definition": "Beliefs about what others do or approve can affect individual choices.",
      "example": "A neighbourhood shares water use figures for similar homes. A high-use household learns its peers use less.",
      "application": "What if efficient households move toward the average too?",
      "recall": "How would you explain social norms without using the example?",
      "model": "mind:unintended-consequences",
      "case": "link:case-water",
      "misconception": "Social comparisons can move different people in opposite directions.",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "systems:anchor": {
      "name": "Price anchors",
      "branch": "Behavioral economics",
      "definition": "A starting number can influence later estimates even when it has little informational value.",
      "example": "A seller quotes a high list price before negotiating. The discount looks large beside that anchor.",
      "application": "Which independent comparison would you seek?",
      "recall": "How would you explain price anchors without using the example?",
      "model": "mind:anchoring-effect",
      "case": "link:case-inflation",
      "misconception": "A discount depends on the starting price chosen.",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "systems:horizon": {
      "name": "Present bias",
      "branch": "Behavioral economics",
      "definition": "Immediate costs or rewards can receive extra weight relative to future ones.",
      "example": "A worker plans to start saving next month but repeatedly delays when payday arrives.",
      "application": "What commitment chosen in advance could change the pattern?",
      "recall": "How would you explain present bias without using the example?",
      "model": "mind:time-delays",
      "case": "link:case-ageing",
      "misconception": "Choosing immediate cash can also reflect urgent needs.",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "systems:loss": {
      "name": "Loss aversion",
      "branch": "Behavioral economics",
      "definition": "A loss relative to a reference point can weigh more heavily than an equal gain.",
      "example": "Removing an existing subsidy may meet stronger opposition than declining to introduce an equivalent one.",
      "application": "How could you test whether the starting point mattered?",
      "recall": "How would you explain loss aversion without using the example?",
      "model": "mind:loss-aversion",
      "case": "link:case-water",
      "misconception": "The reference point can change the perceived gain or loss.",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "systems:attention": {
      "name": "Limited attention",
      "branch": "Behavioral economics",
      "definition": "Decision makers can overlook relevant information when many tasks compete for attention.",
      "example": "A family handling an urgent move misses a benefits deadline. A timely reminder might help.",
      "application": "How would you test the reminder without excluding hard-to-reach families?",
      "recall": "How would you explain limited attention without using the example?",
      "model": "mind:randomized-experiments",
      "case": "link:case-ireland",
      "misconception": "A missed deadline need not indicate lack of interest.",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "systems:belief": {
      "name": "Mental models in policy",
      "branch": "Behavioral economics",
      "definition": "Shared assumptions influence which explanations and solutions people consider.",
      "example": "A planner who equates food access with grain stocks may overlook falling wages.",
      "application": "What observation would challenge this model?",
      "recall": "How would you explain mental models in policy without using the example?",
      "model": "mind:confirmation-bias",
      "case": "link:case-bengal",
      "misconception": "A useful simplification can conceal a decisive constraint.",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "systems:trust": {
      "name": "Trust and cooperation",
      "branch": "Behavioral economics",
      "definition": "Trust affects willingness to cooperate when people cannot verify every action directly.",
      "example": "Residents compare official reports with independent sampling after an alert. Agreement may affect confidence.",
      "application": "Why might trust take longer to rebuild than water quality?",
      "recall": "How would you explain trust and cooperation without using the example?",
      "model": "mind:bayesian-updating",
      "case": "link:case-flint",
      "misconception": "Accurate information alone may not restore confidence immediately.",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "systems:threshold": {
      "name": "Poverty thresholds",
      "branch": "Development economics",
      "definition": "A poverty line sets a resource benchmark for identifying deprivation under a specified measure.",
      "example": "Two households just below and far below a line both count once in a headcount.",
      "application": "What information is lost when you only count households?",
      "recall": "How would you explain poverty thresholds without using the example?",
      "model": "mind:map-and-territory",
      "case": "link:case-nepal",
      "misconception": "A headcount gives equal weight to people at different depths of poverty.",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5"
      ]
    },
    "systems:gap": {
      "name": "Poverty gaps",
      "branch": "Development economics",
      "definition": "A poverty gap measures how far resources fall below a threshold, treating higher incomes as having no shortfall.",
      "example": "With a line of 100, incomes of 70 and 110 have shortfalls of 30 and zero. The mean shortfall is 15.",
      "application": "Could the gap shrink while the headcount stays unchanged?",
      "recall": "How would you explain poverty gaps without using the example?",
      "model": "mind:marginal-thinking",
      "case": "link:case-nepal",
      "misconception": "A smaller gap does not require anyone to cross the line.",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5",
        "poverty"
      ]
    },
    "systems:gini": {
      "name": "Gini inequality index",
      "branch": "Development economics",
      "definition": "A Gini index summarises inequality in a distribution. Higher values indicate greater concentration.",
      "example": "Doubling every positive income preserves relative inequality but changes living standards.",
      "application": "Can two places have equal Gini values and different poverty rates?",
      "recall": "How would you explain gini inequality index without using the example?",
      "model": "mind:map-and-territory",
      "case": "link:case-nepal",
      "misconception": "The index does not measure the absolute level of income.",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5",
        "scale"
      ]
    },
    "systems:capital": {
      "name": "Human capital",
      "branch": "Development economics",
      "definition": "Health, knowledge and skills can expand what people are able to do and earn.",
      "example": "An apprentice spends time learning a machine. The payoff depends on later access to equipment and jobs.",
      "application": "Which benefit could a wage comparison miss?",
      "recall": "How would you explain human capital without using the example?",
      "model": "mind:opportunity-cost",
      "case": "link:case-garments",
      "misconception": "Skills can be valuable even if wages fail to reflect them.",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5"
      ]
    },
    "systems:food": {
      "name": "Food security",
      "branch": "Development economics",
      "definition": "Food security involves availability, access, use and stability over time.",
      "example": "A market has rice but a family lacks buying power. A second family can buy food but lacks clean cooking water.",
      "application": "Which constraint would a larger harvest actually solve?",
      "recall": "How would you explain food security without using the example?",
      "model": "mind:first-principles-thinking",
      "case": "link:case-bengal",
      "misconception": "National availability does not establish household access.",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5"
      ]
    },
    "systems:infrastructure": {
      "name": "Infrastructure access",
      "branch": "Development economics",
      "definition": "Infrastructure can expand opportunity by reducing travel time and service costs.",
      "example": "A bus route reaches an industrial park but stops running before the evening shift ends.",
      "application": "How would travel time measured at noon mislead planners?",
      "recall": "How would you explain infrastructure access without using the example?",
      "model": "mind:selection-bias",
      "case": "link:case-garments",
      "misconception": "Distance alone misses schedules, costs and reliability.",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5",
        "transit"
      ]
    },
    "systems:mobility": {
      "name": "Labour migration",
      "branch": "Development economics",
      "definition": "People may move for expected earnings while facing travel costs, risk and family obligations.",
      "example": "A migrant compares take-home pay abroad with fees, housing costs and earnings forgone at home.",
      "application": "What would change if the destination job were uncertain?",
      "recall": "How would you explain labour migration without using the example?",
      "model": "mind:expected-value",
      "case": "link:case-nepal",
      "misconception": "Gross wages omit location-specific costs.",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5",
        "nepal"
      ]
    },
    "systems:trap": {
      "name": "Poverty traps",
      "branch": "Development economics",
      "definition": "A poverty trap is a self-reinforcing process that can keep resources below a threshold.",
      "example": "A household cannot afford transport to a job. Without the job it cannot save the fare.",
      "application": "How would you distinguish a persistent trap from a temporary setback?",
      "recall": "How would you explain poverty traps without using the example?",
      "model": "mind:feedback-loops",
      "case": "link:case-inheritance",
      "misconception": "Persistent hardship alone does not prove a self-reinforcing threshold.",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5",
        "bhealth"
      ]
    },
    "systems:demography": {
      "name": "Age dependency ratios",
      "branch": "Development economics",
      "definition": "An age dependency ratio compares selected younger or older age groups with a working-age group.",
      "example": "A town has 30 older residents per 100 working-age residents. Employment rates can change while that ratio stays fixed.",
      "application": "Why does this ratio fail to count actual taxpayers or carers?",
      "recall": "How would you explain age dependency ratios without using the example?",
      "model": "mind:base-rates",
      "case": "link:case-ageing",
      "misconception": "Working age is an imperfect proxy for employment.",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5",
        "japan"
      ]
    },
    "systems:resilience": {
      "name": "Household resilience",
      "branch": "Development economics",
      "definition": "Resilience includes the capacity to absorb a shock and recover without lasting losses.",
      "example": "Two households miss a harvest. One draws savings while another sells the tools needed for next season.",
      "application": "Which recovery measure would reveal the sale’s delayed cost?",
      "recall": "How would you explain household resilience without using the example?",
      "model": "mind:path-dependence",
      "case": "link:case-ireland",
      "misconception": "Recovering current consumption by selling tools can weaken future income.",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5"
      ]
    },
    "systems:intermediation": {
      "name": "Financial intermediation",
      "branch": "Financial systems",
      "definition": "Intermediaries connect funding with borrowers while screening and managing risk.",
      "example": "A bank assesses a mill’s future receipts before financing machinery. Depositors need not inspect each borrower.",
      "application": "Which information gives the bank an advantage?",
      "recall": "How would you explain financial intermediation without using the example?",
      "model": "mind:value-of-information",
      "case": "link:case-panic",
      "misconception": "Screening can reduce uncertainty but cannot remove it.",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "systems:deposit": {
      "name": "Bank deposit creation",
      "branch": "Financial systems",
      "definition": "When a bank lends by crediting an account, it records a loan asset and a deposit liability.",
      "example": "A loan of 500 creates a deposit of 500. The borrower also owes 500 before interest.",
      "application": "Why does the new deposit alone overstate the borrower’s wealth?",
      "recall": "How would you explain bank deposit creation without using the example?",
      "model": "mind:stocks-and-flows",
      "case": "link:case-inflation",
      "misconception": "Creating a deposit creates a matching obligation and does not give banks unlimited lending capacity.",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis",
        "finance"
      ]
    },
    "systems:maturity": {
      "name": "Maturity transformation",
      "branch": "Financial systems",
      "definition": "Banks can fund long-term loans with liabilities repayable much sooner.",
      "example": "A depositor can withdraw today while a factory repays over ten years.",
      "application": "What must the bank have available before those loans mature?",
      "recall": "How would you explain maturity transformation without using the example?",
      "model": "mind:time-delays",
      "case": "link:case-panic",
      "misconception": "A performing loan may be unavailable to meet a withdrawal today.",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "systems:liquidity": {
      "name": "Liquidity risk",
      "branch": "Financial systems",
      "definition": "Liquidity risk is the danger of missing payments because cash cannot be raised in time.",
      "example": "A supplier has valuable inventory but payroll falls due before its delayed shipment can be sold.",
      "application": "Could a profitable company still miss payroll?",
      "recall": "How would you explain liquidity risk without using the example?",
      "model": "mind:bottlenecks",
      "case": "link:case-panic",
      "misconception": "Positive net worth cannot guarantee cash on demand.",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "systems:solvency": {
      "name": "Solvency",
      "branch": "Financial systems",
      "definition": "Solvency depends on asset values relative to obligations. Equity absorbs losses first.",
      "example": "Assets of 110 back liabilities of 100. A loss of 12 eliminates the equity cushion.",
      "application": "Would a short-term loan restore positive equity by itself?",
      "recall": "How would you explain solvency without using the example?",
      "model": "mind:margin-of-safety",
      "case": "link:case-panic",
      "misconception": "Borrowing adds both an asset and a liability at origination.",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "systems:run": {
      "name": "Bank runs",
      "branch": "Financial systems",
      "definition": "Many depositors trying to withdraw together can exhaust liquid reserves.",
      "example": "A rumour prompts withdrawals. The queue itself alarms other depositors.",
      "application": "Which signal could interrupt this reinforcing process?",
      "recall": "How would you explain bank runs without using the example?",
      "model": "mind:coordination-games",
      "case": "link:case-panic",
      "misconception": "Withdrawal pressure alone does not establish that assets have lost value.",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "systems:compound": {
      "name": "Compound interest",
      "branch": "Financial systems",
      "definition": "Interest added to principal can earn interest in later periods.",
      "example": "At 10% per year, 100 grows to 110 and then 121 if interest stays invested.",
      "application": "What part of the second year’s gain comes from prior interest?",
      "recall": "How would you explain compound interest without using the example?",
      "model": "mind:compounding",
      "case": "link:case-ageing",
      "misconception": "Adding yearly percentages ignores interest on prior interest.",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "systems:realrate": {
      "name": "Real interest rates",
      "branch": "Financial systems",
      "definition": "A real return accounts for changes in purchasing power during the investment period.",
      "example": "A balance grows 5% while prices rise 10%. Dividing 1.05 by 1.10 gives about 95.5% of the original buying power.",
      "application": "Why can a positive nominal return leave a saver poorer?",
      "recall": "How would you explain real interest rates without using the example?",
      "model": "mind:framing-effect",
      "case": "link:case-inflation",
      "misconception": "Subtracting inflation from the nominal rate gives only an approximation.",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "systems:collateral": {
      "name": "Collateral",
      "branch": "Financial systems",
      "definition": "An asset pledged against debt can reduce the lender’s loss if repayment fails.",
      "example": "A small business pledges equipment. Its resale value falls during a downturn shared by many firms.",
      "application": "What makes the collateral least valuable just when it is needed?",
      "recall": "How would you explain collateral without using the example?",
      "model": "mind:fat-tails",
      "case": "link:case-panic",
      "misconception": "Appraised value can exceed the proceeds of a forced sale.",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "systems:settlement": {
      "name": "Payment settlement",
      "branch": "Financial systems",
      "definition": "Settlement transfers value to discharge a payment obligation. A notification can precede final settlement.",
      "example": "A remittance app shows a transfer pending while the receiving bank waits for funds.",
      "application": "Which event tells the family it can actually use the money?",
      "recall": "How would you explain payment settlement without using the example?",
      "model": "mind:time-delays",
      "case": "link:case-nepal",
      "misconception": "Initiation, notification and final transfer can occur at different times.",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis",
        "payments"
      ]
    }
  },
  "references": {
    "econbook": [
      "Free Principles of Economics 3e Book for Download - OpenStax",
      "https://openstax.org/details/books/principles-economics-3e/"
    ],
    "econ2": [
      "13.3 Public Goods - Principles of Economics 3e | OpenStax",
      "https://openstax.org/books/principles-economics-3e/pages/13-3-public-goods"
    ],
    "bank": [
      "Back to Basics",
      "https://www.elibrary.imf.org/page/basics/back-to-basics"
    ],
    "systems": [
      "Leverage Points: Places to Intervene in a System - The Donella Meadows Project",
      "https://donellameadows.org/archives/leverage-points-places-to-intervene-in-a-system/"
    ],
    "health": [
      "SDG 3.8.2 Catastrophic health spending (and related indicators)",
      "https://www.who.int/data/gho/data/themes/topics/topic-details/GHO/financial-protection"
    ],
    "beh": [
      "World Bank Document",
      "https://documents1.worldbank.org/curated/en/645741468339541646/pdf/World-development-report-2015-mind-society-and-behavior.pdf#page=45"
    ],
    "dev": [
      "KEY FINDINGS Overcoming Poverty and Inequality in the Philippines: Past, Present, and Prospects for the Future",
      "https://www.worldbank.org/en/country/philippines/publication/key-findings-overcoming-poverty-and-inequality-in-ph-past-present-and-prospects-for-the-future"
    ],
    "env": [
      "Guidelines for Preparing Economic Analyses: Regulatory and Non-Regulatory Approaches to Pollution Control (Chapter 4)",
      "https://www.epa.gov/sites/default/files/2017-09/documents/ee-0568-04.pdf#page=5"
    ],
    "bengal": [
      "Famine, Empire, and War: The Case of the Bengal Famine of 1943",
      "https://academic.oup.com/edited-volume/63143/chapter-abstract/568211264"
    ],
    "lean": [
      "Ancient origins of low lean mass among South Asians and implications for modern type 2 diabetes susceptibility",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC6642207/"
    ],
    "rana": [
      "REMEDIATION COORDINATION CELL (RCC)",
      "https://www.ilo.org/wcmsp5/groups/public/---asia/---ro-bangkok/---ilo-dhaka/documents/genericdocument/wcms_553879.pdf#page=1"
    ],
    "infl": [
      "Regional Spillovers from the Venezuelan Crisis",
      "https://www.imf.org/-/media/files/publications/dp/2022/english/rsvcea.pdf#page=12"
    ],
    "aral": [
      "The World Bank",
      "https://documents.worldbank.org/curated/en/572601576269468326/pdf/Concept-Project-Information-Document-PID-North-Aral-Sea-Development-and-Revitalization-Project-P170187.pdf#page=5"
    ],
    "tob": [
      "MPOWER 2025 Country Profile",
      "https://cdn.who.int/media/docs/default-source/country-profiles/tobacco/gtrc-2025/tobacco-2025-phl.pdf?download=true#page=10"
    ],
    "suez": [
      "Case Study 3: Port of Port Said, Egypt | United Nations",
      "https://resilientmaritimelogistics.unctad.org/guidebook/case-study-3-port-port-said-egypt"
    ],
    "smog": [
      "The Great Smog of 1952",
      "https://weather.metoffice.gov.uk/learn-about/weather/case-studies/great-smog"
    ],
    "japan": [
      "Executive summary: OECD Economic Surveys: Japan 2026 | OECD",
      "https://www.oecd.org/en/publications/oecd-economic-surveys-japan-2026_54cc833d-en/full-report/executive-summary_3c055c19.html"
    ],
    "minamata": [
      "Medical facts about Minamata disease｜Mercury Q&A｜National Institute for Minamata Disease",
      "https://nimd.env.go.jp/english/qa/medicine/"
    ],
    "sing": [
      "Singapore Water Story | PUB, Singapore's National Water Agency",
      "https://www.pub.gov.sg/Public/WaterLoop/OurWaterStory"
    ],
    "irish": [
      "Irish Emigration to America | National Museum of Ireland",
      "https://source.museum.ie/en-IE/Collections-Research/Folklife-Collections/Folklife-Collections-List-%281%29/Other/Emigration/Irish-Emigration-to-America"
    ],
    "flint": [
      "Blood Lead Levels Among Children Aged <6 Years — Flint, Michigan, 2013–2016",
      "https://www.cdc.gov/mmwr/volumes/65/wr/mm6525e1.htm"
    ],
    "polit": [
      "World Development Report 2017: Governance and the Law",
      "https://www.worldbank.org/en/publication/wdr2017"
    ],
    "trade": [
      "Public Disclosure Authorized",
      "https://documents.worldbank.org/curated/en/310211570690546749/pdf/World-Development-Report-2020-Trading-for-Development-in-the-Age-of-Global-Value-Chains.pdf#page=38"
    ],
    "finance": [
      "How is money created? | Bank of England – the UK's central bank",
      "https://www.bankofengland.co.uk/explainers/how-is-money-created"
    ],
    "air": [
      "How air pollution is destroying our health",
      "https://www.who.int/news-room/spotlight/how-air-pollution-is-destroying-our-health"
    ],
    "care": [
      "Health financing",
      "https://www.who.int/health-topics/health-financing"
    ],
    "sugar": [
      "Diabetes",
      "https://www.who.int/news-room/questions-and-answers/item/diabetes"
    ],
    "food": [
      "An Introduction to the Basic Concepts of Food Security",
      "https://www.fao.org/fileadmin/user_upload/eufao-fsi4dm/docs/concepts_guide.pdf#page=1"
    ],
    "nepal": [
      "Unlocking Nepal’s Growth Potential : Nepal Country Economic Memorandum 2025",
      "https://www.worldbank.org/en/country/nepal/publication/unlocking-nepal-s-growth-potential"
    ],
    "msk": [
      "Musculoskeletal health",
      "https://www.who.int/news-room/fact-sheets/detail/Musculoskeletal-conditions"
    ],
    "rehab": [
      "Integrating rehabilitation into health systems",
      "https://www.who.int/health-topics/rehabilitation/integrating-rehabilitation-into-health-systems"
    ],
    "body": [
      "1.2 Structural Organization of the Human Body - Anatomy and Physiology 2e | OpenStax",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-2-structural-organization-of-the-human-body"
    ],
    "smoke": [
      "Tobacco and nicotine",
      "https://www.who.int/en/news-room/fact-sheets/detail/tobacco/"
    ],
    "leadhealth": [
      "Lead poisoning",
      "https://www.who.int/en/news-room/fact-sheets/detail/lead-poisoning-and-health"
    ],
    "sen": [
      "The Great Bengal Famine",
      "https://academic.oup.com/book/32827/chapter-abstract/275134605"
    ],
    "inflation": [
      "Inflation: Prices on the Rise",
      "https://www.imf.org/en/publications/fandd/issues/series/back-to-basics/inflation"
    ],
    "insurance": [
      "What Should Macroeconomists Know about Health Care Policy?",
      "https://www.elibrary.imf.org/view/journals/001/2007/013/article-A001-en.xml"
    ],
    "kidney": [
      "The Urinary Tract & How It Works - NIDDK",
      "https://www.niddk.nih.gov/health-information/urologic-diseases/urinary-tract-how-it-works"
    ],
    "water": [
      "Drinking-water",
      "https://www.who.int/news-room/fact-sheets/detail/Drinking-water"
    ],
    "policy": [
      "Fiscal Policy: Taking and Giving Away",
      "https://www.imf.org/external/pubs/ft/fandd/basics/36-fiscal-policy.htm"
    ],
    "liq": [
      "Banks: At the Heart of the Matter",
      "https://www.imf.org/external/pubs/ft/fandd/basics/56-banks.htm"
    ],
    "nobel": [
      "Speaker's manuscript Economic sciences 2024 - Nobel Prize lessons",
      "https://www.nobelprize.org/uploads/2024/10/Speakersmanuscript_Economicsciences_2024_NobelPrizeLessons.pdf#page=2"
    ],
    "payments": [
      "BANK  FOR  INTERNATIONAL  SETTLEMENTS",
      "https://www.bis.org/publ/cpss31.pdf#page=41"
    ],
    "transit": [
      "Promoting Livable Cities by Investing in Urban Mobility",
      "https://www.worldbank.org/en/results/2024/03/13/promoting-livable-cities-by-investing-in-urban-mobility"
    ],
    "bhealth": [
      "Fact sheets - Malnutrition",
      "https://www.who.int/news-room/fact-sheets/detail/malnutrition/"
    ],
    "scale": [
      "Glossary | DataBank",
      "https://databank.worldbank.org/metadataglossary/world-development-indicators/series/SI.POV.GINI"
    ],
    "edu": [
      "WWC | Organizing Instruction and Study to Improve Student Learning",
      "https://ies.ed.gov/ncee/wwc/PracticeGuide/1"
    ],
    "preg": [
      "Pregnant woman first antenatal client contact (ANC) in first trimester",
      "https://www.who.int/data/gho/indicator-metadata-registry/imr-details/pregnant-woman-first-antenatal-client-contact-%28anc%29-in-first-trimester"
    ],
    "hearing": [
      "Deafness and hearing loss",
      "https://www.who.int/news-room/fact-sheets/detail/deafness-and-hearing-loss"
    ],
    "vision": [
      "Blindness and vision impairment",
      "https://www.who.int/news-room/fact-sheets/detail/blindness-and-visual-impairment"
    ],
    "heat": [
      "Heat and health",
      "https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health"
    ],
    "immunity": [
      "Situation Analyses of Immunization Expenditures: Key Facts, 2025",
      "https://www.who.int/publications/m/item/situation-analyses-of-immunization-expenditures--key-facts--2025"
    ],
    "digestion": [
      "Your Digestive System & How it Works - NIDDK",
      "https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works"
    ],
    "high": [
      "Travel to High Altitudes | Travelers' Health | CDC",
      "https://wwwnc.cdc.gov/travel/page/travel-to-high-altitudes"
    ],
    "mus": [
      "Stronger systems for healthy hearts in the Philippines",
      "https://www.who.int/philippines/news/feature-stories/item/stronger-systems-for-healthy-hearts-in-the-philippines"
    ],
    "eco1": [
      "Ch. 5 Key Concepts and Summary - Principles of Economics 3e | OpenStax",
      "https://openstax.org/books/principles-economics-3e/pages/5-key-concepts-and-summary"
    ],
    "econ3": [
      "Principles of Economics 3e",
      "https://assets.openstax.org/oscms-prodcms/media/documents/principles-economics-3e_-_WEB.pdf#page=12"
    ],
    "econ4": [
      "Ch. 34 Key Concepts and Summary - Principles of Economics 3e | OpenStax",
      "https://openstax.org/books/principles-economics-3e/pages/34-key-concepts-and-summary"
    ],
    "econ5": [
      "Ch. 15 Key Concepts and Summary - Principles of Economics 3e | OpenStax",
      "https://openstax.org/books/principles-economics-3e/pages/15-key-concepts-and-summary"
    ],
    "bank2": [
      "Monetary Policy: Stabilizing Prices and Output",
      "https://www.imf.org/en/Publications/fandd/issues/Series/Back-to-Basics/Monetary-Policy"
    ],
    "minamata2": [
      "National Institute for Minamata Disease · Exposure and symptoms",
      "https://nimd.env.go.jp/archives/english/minamata_disease_in_depth/"
    ],
    "canal": [
      "Learn about the history of the Panama Canal - Autoridad del Canal de Panamá",
      "https://pancanal.com/en/history-of-the-panama-canal/"
    ],
    "delta": [
      "World Bank · Bangladesh delta",
      "https://documents1.worldbank.org/curated/en/326641468763517829/pdf/318870BD0Contr1r0living0with0floods.pdf#page=19"
    ],
    "mountain": [
      "World Bank · Geography of Nepal",
      "https://documents1.worldbank.org/curated/en/673121618989318356/pdf/Nepal-Sustainable-Solid-Waste-Management-in-Mountain-Areas.pdf#page=24"
    ],
    "gas": [
      "22.4 Gas Exchange - Anatomy and Physiology | OpenStax",
      "https://openstax.org/books/anatomy-and-physiology/pages/22-4-gas-exchange"
    ],
    "adh": [
      "Physiology, Vasopressin",
      "https://www.ncbi.nlm.nih.gov/sites/books/NBK526069/"
    ],
    "tokyo": [
      "Route/Station Information | Tokyo Metro Line",
      "https://www.tokyometro.jp/lang_en/station/index.html"
    ],
    "eye": [
      "How the Eyes Work | National Eye Institute",
      "https://www.nei.nih.gov/eye-health-information/healthy-vision/how-eyes-work"
    ],
    "flow": [
      "20.2 Blood Flow, Blood Pressure, and Resistance - Anatomy and Physiology 2e | OpenStax",
      "https://openstax.org/books/anatomy-and-physiology-2e/pages/20-2-blood-flow-blood-pressure-and-resistance"
    ],
    "legacy": [
      "Transgenerational epigenetic inheritance · A critical perspective",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC7619377/"
    ],
    "bangladesh": [
      "Partition Politics - Banglapedia",
      "https://en.banglapedia.org/index.php?title=Partition_Politics"
    ],
    "casebanks": [
      "Banking Panics of 1930-31",
      "https://www.federalreservehistory.org/essays/banking-panics-1930-31"
    ],
    "epophys": [
      "Anemia in Chronic Kidney Disease - NIDDK",
      "https://www.niddk.nih.gov/health-information/kidney-disease/anemia"
    ],
    "heat2": [
      "What is the heat index?",
      "https://www.weather.gov/ama/heatindex"
    ],
    "legacy2": [
      "Erythropoietin regulation of red blood cell production: from bench to bedside and back",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC7503180/"
    ],
    "poverty": [
      "World Bank · Poverty gap",
      "https://databank.worldbank.org/metadataglossary/world-development-indicators/series/SI.POV.NAGP"
    ],
    "insurance2": [
      "Pooling revenues and reducing fragmentation",
      "https://www.who.int/activities/pooling"
    ],
    "shortage": [
      "3.4 Price Ceilings and Price Floors - Principles of Economics 3e | OpenStax",
      "https://openstax.org/books/principles-economics-3e/pages/3-4-price-ceilings-and-price-floors"
    ],
    "remits": [
      "World Bank · Measuring remittance costs",
      "https://remittanceprices.worldbank.org/methodology"
    ],
    "beh2": [
      "Richard H. Thaler - Prize Lecture in Economic Sciences 2017",
      "https://www.nobelprize.org/uploads/2018/01/thaler-lecture.pdf#page=23"
    ],
    "global": [
      "Ch. 3 Key Concepts and Summary - Principles of Economics 3e | OpenStax",
      "https://openstax.org/books/principles-economics-3e/pages/3-key-concepts-and-summary"
    ],
    "supplychain": [
      "OECD Supply Chain Resilience Review (EN)",
      "https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/06/oecd-supply-chain-resilience-review_9930d256/94e3a8ea-en.pdf#page=103"
    ],
    "crisis": [
      "IMF · A balance sheet approach to financial crisis",
      "https://www.imf.org/external/pubs/ft/wp/2002/wp02210.pdf#page=6"
    ],
    "trade2": [
      "Ch. 33 Key Concepts and Summary - Principles of Economics 3e | OpenStax",
      "https://openstax.org/books/principles-economics-3e/pages/33-key-concepts-and-summary"
    ],
    "moneyDZA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyAGO": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBEN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBWA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBFA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBDI": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyCPV": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyCMR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyCAF": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyTCD": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyCOM": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyCIV": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyCOD": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyDJI": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyEGY": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyGNQ": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyERI": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySWZ": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyETH": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyGAB": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyGMB": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyGHA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyGIN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyGNB": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyKEN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyLSO": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyLBR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyLBY": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMDG": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMWI": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMLI": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMRT": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMUS": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMAR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMOZ": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyNAM": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyNER": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyNGA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyCOG": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyRWA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySEN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySYC": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySLE": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySOM": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyZAF": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySSD": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySDN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySTP": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyTZA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyTGO": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyTUN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyUGA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyZMB": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyZWE": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyAFG": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyARM": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyAZE": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBHR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBGD": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBTN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBRN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyKHM": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyCHN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyCYP": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyGEO": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyIND": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyIDN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyIRN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyIRQ": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyISR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyJPN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyJOR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyKAZ": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyKWT": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyKGZ": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyLAO": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyLBN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMYS": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMDV": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMNG": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMMR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyNPL": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyPRK": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyOMN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyPAK": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyPSE": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyPHL": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyQAT": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySAU": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySGP": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyKOR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyLKA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySYR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyTJK": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyTHA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyTLS": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyTKM": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyTUR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyARE": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyUZB": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyVNM": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyYEM": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyALB": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyAND": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyAUT": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBLR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBEL": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBIH": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBGR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyHRV": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyCZE": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyDNK": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyEST": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyFIN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyFRA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyDEU": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyGRC": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyHUN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyISL": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyIRL": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyITA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyLVA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyLIE": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyLTU": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyLUX": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMLT": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMDA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMCO": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMNE": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyNLD": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMKD": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyNOR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyPOL": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyPRT": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyROU": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyRUS": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySMR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySRB": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySVK": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySVN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyESP": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySWE": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyCHE": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyUKR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyGBR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyVAT": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyATG": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBHS": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBRB": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBLZ": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyCAN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyCRI": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyCUB": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyDMA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyDOM": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySLV": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyGRD": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyGTM": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyHTI": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyHND": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyJAM": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMEX": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyNIC": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyPAN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyKNA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyLCA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyVCT": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyTTO": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyUSA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyAUS": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyFSM": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyFJI": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyKIR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyMHL": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyNRU": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyNZL": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyPLW": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyPNG": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyWSM": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySLB": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyTON": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyTUV": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyVUT": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyARG": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBOL": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyBRA": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyCHL": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyCOL": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyECU": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyGUY": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyPRY": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyPER": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneySUR": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyURY": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyVEN": [
      "Currency register (ISO 4217)",
      "https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html"
    ],
    "moneyTWN": [
      "Currency: CIA World Factbook 2024 archive",
      "https://www.thefactbook.org/taiwan/2024"
    ],
    "moneyKOS": [
      "Currency: CIA World Factbook 2024 archive",
      "https://www.thefactbook.org/kosovo/2024"
    ]
  },
  "exercises": {
    "geo:DZA": {
      "target": "systems:remit",
      "prompt": "Algeria · Algerian dinar (DZD). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyDZA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:AGO": {
      "target": "systems:exchange",
      "prompt": "Angola · Angolan kwanza (AOA). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyAGO",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:BEN": {
      "target": "systems:realrate",
      "prompt": "Benin · West African CFA franc (XOF). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyBEN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:BWA": {
      "target": "systems:remit",
      "prompt": "Botswana · Botswana pula (BWP). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyBWA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:BFA": {
      "target": "systems:remit",
      "prompt": "Burkina Faso · West African CFA franc (XOF). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyBFA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:BDI": {
      "target": "systems:exchange",
      "prompt": "Burundi · Burundian franc (BIF). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyBDI",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:CPV": {
      "target": "systems:basket",
      "prompt": "Cabo Verde · Cape Verdean escudo (CVE). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneyCPV",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:CMR": {
      "target": "systems:purchasing",
      "prompt": "Cameroon · Central African CFA franc (XAF). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyCMR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:CAF": {
      "target": "systems:purchasing",
      "prompt": "Central African Republic · Central African CFA franc (XAF). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyCAF",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:TCD": {
      "target": "systems:basket",
      "prompt": "Chad · Central African CFA franc (XAF). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneyTCD",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:COM": {
      "target": "systems:remit",
      "prompt": "Comoros · Comorian franc (KMF). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyCOM",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:CIV": {
      "target": "systems:basket",
      "prompt": "Côte d’Ivoire · West African CFA franc (XOF). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneyCIV",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:COD": {
      "target": "systems:basket",
      "prompt": "Democratic Republic of the Congo · Congolese franc (CDF). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneyCOD",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:DJI": {
      "target": "systems:exchange",
      "prompt": "Djibouti · Djiboutian franc (DJF). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyDJI",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:EGY": {
      "target": "systems:remit",
      "prompt": "Egypt · Egyptian pound (EGP). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyEGY",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:GNQ": {
      "target": "systems:inflation",
      "prompt": "Equatorial Guinea · Central African CFA franc (XAF). Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneyGNQ",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:ERI": {
      "target": "systems:exchange",
      "prompt": "Eritrea · Eritrean nakfa (ERN). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyERI",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:SWZ": {
      "target": "systems:realrate",
      "prompt": "Eswatini · Eswatini lilangeni (SZL); South African rand (ZAR) also used. Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneySWZ",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:ETH": {
      "target": "systems:realrate",
      "prompt": "Ethiopia · Ethiopian birr (ETB). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyETH",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:GAB": {
      "target": "systems:realrate",
      "prompt": "Gabon · Central African CFA franc (XAF). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyGAB",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:GMB": {
      "target": "systems:realrate",
      "prompt": "Gambia · Gambian dalasi (GMD). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyGMB",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:GHA": {
      "target": "systems:remit",
      "prompt": "Ghana · Ghanaian cedi (GHS). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyGHA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:GIN": {
      "target": "systems:realrate",
      "prompt": "Guinea · Guinean franc (GNF). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyGIN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:GNB": {
      "target": "systems:realrate",
      "prompt": "Guinea-Bissau · West African CFA franc (XOF). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyGNB",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:KEN": {
      "target": "systems:realrate",
      "prompt": "Kenya · Kenyan shilling (KES). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyKEN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:LSO": {
      "target": "systems:exchange",
      "prompt": "Lesotho · Lesotho loti (LSL); South African rand (ZAR). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyLSO",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:LBR": {
      "target": "systems:purchasing",
      "prompt": "Liberia · Liberian dollar (LRD) and United States dollar (USD). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyLBR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:LBY": {
      "target": "systems:remit",
      "prompt": "Libya · Libyan dinar (LYD). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyLBY",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:MDG": {
      "target": "systems:remit",
      "prompt": "Madagascar · Malagasy ariary (MGA). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyMDG",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:MWI": {
      "target": "systems:exchange",
      "prompt": "Malawi · Malawian kwacha (MWK). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyMWI",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:MLI": {
      "target": "systems:exchange",
      "prompt": "Mali · West African CFA franc (XOF). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyMLI",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:MRT": {
      "target": "systems:realrate",
      "prompt": "Mauritania · Mauritanian ouguiya (MRU). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyMRT",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:MUS": {
      "target": "systems:remit",
      "prompt": "Mauritius · Mauritian rupee (MUR). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyMUS",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:MAR": {
      "target": "systems:purchasing",
      "prompt": "Morocco · Moroccan dirham (MAD). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyMAR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:MOZ": {
      "target": "systems:realrate",
      "prompt": "Mozambique · Mozambican metical (MZN). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyMOZ",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:NAM": {
      "target": "systems:remit",
      "prompt": "Namibia · Namibian dollar (NAD); South African rand (ZAR). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyNAM",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:NER": {
      "target": "systems:purchasing",
      "prompt": "Niger · West African CFA franc (XOF). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyNER",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:NGA": {
      "target": "systems:remit",
      "prompt": "Nigeria · Nigerian naira (NGN). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyNGA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:COG": {
      "target": "systems:remit",
      "prompt": "Republic of the Congo · Central African CFA franc (XAF). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyCOG",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:RWA": {
      "target": "systems:remit",
      "prompt": "Rwanda · Rwandan franc (RWF). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyRWA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:SEN": {
      "target": "systems:realrate",
      "prompt": "Senegal · West African CFA franc (XOF). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneySEN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:SYC": {
      "target": "systems:exchange",
      "prompt": "Seychelles · Seychellois rupee (SCR). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneySYC",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:SLE": {
      "target": "systems:inflation",
      "prompt": "Sierra Leone · Sierra Leonean leone (SLE). Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneySLE",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:SOM": {
      "target": "systems:remit",
      "prompt": "Somalia · Somali shilling (SOS); Somaliland uses the Somaliland shilling (no ISO 4217 code). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneySOM",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:ZAF": {
      "target": "systems:purchasing",
      "prompt": "South Africa · South African rand (ZAR). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyZAF",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:SSD": {
      "target": "systems:basket",
      "prompt": "South Sudan · South Sudanese pound (SSP). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneySSD",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:SDN": {
      "target": "systems:realrate",
      "prompt": "Sudan · Sudanese pound (SDG). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneySDN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:STP": {
      "target": "systems:basket",
      "prompt": "São Tomé and Príncipe · São Tomé and Príncipe dobra (STN). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneySTP",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:TZA": {
      "target": "systems:remit",
      "prompt": "Tanzania · Tanzanian shilling (TZS). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyTZA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:TGO": {
      "target": "systems:exchange",
      "prompt": "Togo · West African CFA franc (XOF). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyTGO",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:TUN": {
      "target": "systems:realrate",
      "prompt": "Tunisia · Tunisian dinar (TND). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyTUN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:UGA": {
      "target": "systems:remit",
      "prompt": "Uganda · Ugandan shilling (UGX). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyUGA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:ZMB": {
      "target": "systems:realrate",
      "prompt": "Zambia · Zambian kwacha (ZMW). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyZMB",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:ZWE": {
      "target": "systems:inflation",
      "prompt": "Zimbabwe · Zimbabwe Gold / ZiG (ZWG); US dollars (USD) also circulate within a multicurrency system. Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneyZWE",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:AFG": {
      "target": "systems:remit",
      "prompt": "Afghanistan · Afghan afghani (AFN). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyAFG",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:ARM": {
      "target": "systems:remit",
      "prompt": "Armenia · Armenian dram (AMD). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyARM",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:AZE": {
      "target": "systems:inflation",
      "prompt": "Azerbaijan · Azerbaijani manat (AZN). Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneyAZE",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:BHR": {
      "target": "systems:purchasing",
      "prompt": "Bahrain · Bahraini dinar (BHD). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyBHR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:BGD": {
      "target": "systems:basket",
      "prompt": "Bangladesh · Bangladeshi taka (BDT). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneyBGD",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:BTN": {
      "target": "systems:realrate",
      "prompt": "Bhutan · Bhutanese ngultrum (BTN); Indian rupee (INR). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyBTN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:BRN": {
      "target": "systems:realrate",
      "prompt": "Brunei · Brunei dollar (BND); Singapore dollars (SGD) are interchangeable at par through the banking agreement. Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyBRN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:KHM": {
      "target": "systems:remit",
      "prompt": "Cambodia · Cambodian riel (KHR); US dollars (USD) are also widely used. Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyKHM",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:CHN": {
      "target": "systems:realrate",
      "prompt": "China · Chinese renminbi / yuan (CNY) in mainland China; Hong Kong dollar (HKD) in Hong Kong and pataca (MOP) in Macao. Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyCHN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:CYP": {
      "target": "systems:basket",
      "prompt": "Cyprus · Euro (EUR) in the Republic of Cyprus; Turkish lira (TRY) is the main currency in the north. Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneyCYP",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:GEO": {
      "target": "systems:exchange",
      "prompt": "Georgia · Georgian lari (GEL). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyGEO",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:IND": {
      "target": "systems:basket",
      "prompt": "India · Indian rupee (INR). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneyIND",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:IDN": {
      "target": "systems:realrate",
      "prompt": "Indonesia · Indonesian rupiah (IDR). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyIDN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:IRN": {
      "target": "systems:realrate",
      "prompt": "Iran · Iranian rial (IRR). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyIRN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:IRQ": {
      "target": "systems:inflation",
      "prompt": "Iraq · Iraqi dinar (IQD). Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneyIRQ",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:ISR": {
      "target": "systems:purchasing",
      "prompt": "Israel · Israeli new shekel (ILS). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyISR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:JPN": {
      "target": "systems:realrate",
      "prompt": "Japan · Japanese yen (JPY). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyJPN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:JOR": {
      "target": "systems:purchasing",
      "prompt": "Jordan · Jordanian dinar (JOD). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyJOR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:KAZ": {
      "target": "systems:realrate",
      "prompt": "Kazakhstan · Kazakhstani tenge (KZT). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyKAZ",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:KWT": {
      "target": "systems:realrate",
      "prompt": "Kuwait · Kuwaiti dinar (KWD). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyKWT",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:KGZ": {
      "target": "systems:realrate",
      "prompt": "Kyrgyzstan · Kyrgyzstani som (KGS). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyKGZ",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:LAO": {
      "target": "systems:exchange",
      "prompt": "Laos · Lao kip (LAK). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyLAO",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:LBN": {
      "target": "systems:realrate",
      "prompt": "Lebanon · Lebanese pound (LBP); US dollars (USD) are also widely used for cash payments. Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyLBN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:MYS": {
      "target": "systems:remit",
      "prompt": "Malaysia · Malaysian ringgit (MYR). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyMYS",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:MDV": {
      "target": "systems:basket",
      "prompt": "Maldives · Maldivian rufiyaa (MVR). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneyMDV",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:MNG": {
      "target": "systems:remit",
      "prompt": "Mongolia · Mongolian tögrög (MNT). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyMNG",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:MMR": {
      "target": "systems:purchasing",
      "prompt": "Myanmar · Burmese kyat (MMK). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyMMR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:NPL": {
      "target": "systems:purchasing",
      "prompt": "Nepal · Nepalese rupee (NPR). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyNPL",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:PRK": {
      "target": "systems:inflation",
      "prompt": "North Korea · North Korean won (KPW). Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneyPRK",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:OMN": {
      "target": "systems:realrate",
      "prompt": "Oman · Omani rial (OMR). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyOMN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:PAK": {
      "target": "systems:inflation",
      "prompt": "Pakistan · Pakistani rupee (PKR). Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneyPAK",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:PSE": {
      "target": "systems:inflation",
      "prompt": "Palestine · Israeli new shekel (ILS); Jordanian dinar (JOD) and US dollar (USD) also used. Palestine has no separate national currency. Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneyPSE",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:PHL": {
      "target": "systems:purchasing",
      "prompt": "Philippines · Philippine peso (PHP). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyPHL",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:QAT": {
      "target": "systems:realrate",
      "prompt": "Qatar · Qatari riyal (QAR). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyQAT",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:SAU": {
      "target": "systems:exchange",
      "prompt": "Saudi Arabia · Saudi riyal (SAR). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneySAU",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:SGP": {
      "target": "systems:basket",
      "prompt": "Singapore · Singapore dollar (SGD); Brunei dollars (BND) are interchangeable at par through the banking agreement. Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneySGP",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:KOR": {
      "target": "systems:purchasing",
      "prompt": "South Korea · South Korean won (KRW). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyKOR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:LKA": {
      "target": "systems:remit",
      "prompt": "Sri Lanka · Sri Lankan rupee (LKR). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyLKA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:SYR": {
      "target": "systems:purchasing",
      "prompt": "Syria · Syrian pound (SYP). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneySYR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:TJK": {
      "target": "systems:inflation",
      "prompt": "Tajikistan · Tajikistani somoni (TJS). Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneyTJK",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:THA": {
      "target": "systems:remit",
      "prompt": "Thailand · Thai baht (THB). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyTHA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:TLS": {
      "target": "systems:remit",
      "prompt": "Timor-Leste · United States dollar (USD). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyTLS",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:TKM": {
      "target": "systems:remit",
      "prompt": "Turkmenistan · Turkmenistan manat (TMT). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyTKM",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:TUR": {
      "target": "systems:purchasing",
      "prompt": "Türkiye · Turkish lira (TRY). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyTUR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:ARE": {
      "target": "systems:inflation",
      "prompt": "United Arab Emirates · United Arab Emirates dirham (AED). Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneyARE",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:UZB": {
      "target": "systems:realrate",
      "prompt": "Uzbekistan · Uzbekistani soʻm (UZS). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyUZB",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:VNM": {
      "target": "systems:remit",
      "prompt": "Vietnam · Vietnamese đồng (VND). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyVNM",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:YEM": {
      "target": "systems:remit",
      "prompt": "Yemen · Yemeni rial (YER). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyYEM",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:ALB": {
      "target": "systems:realrate",
      "prompt": "Albania · Albanian lek (ALL). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyALB",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:AND": {
      "target": "systems:basket",
      "prompt": "Andorra · Euro (EUR). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneyAND",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:AUT": {
      "target": "systems:realrate",
      "prompt": "Austria · Euro (EUR). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyAUT",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:BLR": {
      "target": "systems:purchasing",
      "prompt": "Belarus · Belarusian ruble (BYN). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyBLR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:BEL": {
      "target": "systems:purchasing",
      "prompt": "Belgium · Euro (EUR). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyBEL",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:BIH": {
      "target": "systems:realrate",
      "prompt": "Bosnia and Herzegovina · Bosnia and Herzegovina convertible mark (BAM). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyBIH",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:BGR": {
      "target": "systems:purchasing",
      "prompt": "Bulgaria · Euro (EUR), adopted on 1 January 2026. Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyBGR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:HRV": {
      "target": "systems:basket",
      "prompt": "Croatia · Euro (EUR). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneyHRV",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:CZE": {
      "target": "systems:inflation",
      "prompt": "Czechia · Czech koruna (CZK). Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneyCZE",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:DNK": {
      "target": "systems:inflation",
      "prompt": "Denmark · Danish krone (DKK). Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneyDNK",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:EST": {
      "target": "systems:realrate",
      "prompt": "Estonia · Euro (EUR). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyEST",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:FIN": {
      "target": "systems:realrate",
      "prompt": "Finland · Euro (EUR). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyFIN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:FRA": {
      "target": "systems:remit",
      "prompt": "France · Euro (EUR). CFP franc (XPF) in French Polynesia, New Caledonia, and Wallis and Futuna. Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyFRA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:DEU": {
      "target": "systems:exchange",
      "prompt": "Germany · Euro (EUR). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyDEU",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:GRC": {
      "target": "systems:exchange",
      "prompt": "Greece · Euro (EUR). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyGRC",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:HUN": {
      "target": "systems:realrate",
      "prompt": "Hungary · Hungarian forint (HUF). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyHUN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:ISL": {
      "target": "systems:purchasing",
      "prompt": "Iceland · Icelandic króna (ISK). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyISL",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:IRL": {
      "target": "systems:purchasing",
      "prompt": "Ireland · Euro (EUR). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyIRL",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:ITA": {
      "target": "systems:remit",
      "prompt": "Italy · Euro (EUR). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyITA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:LVA": {
      "target": "systems:remit",
      "prompt": "Latvia · Euro (EUR). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyLVA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:LIE": {
      "target": "systems:inflation",
      "prompt": "Liechtenstein · Swiss franc (CHF). Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneyLIE",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:LTU": {
      "target": "systems:exchange",
      "prompt": "Lithuania · Euro (EUR). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyLTU",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:LUX": {
      "target": "systems:purchasing",
      "prompt": "Luxembourg · Euro (EUR). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyLUX",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:MLT": {
      "target": "systems:realrate",
      "prompt": "Malta · Euro (EUR). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyMLT",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:MDA": {
      "target": "systems:remit",
      "prompt": "Moldova · Moldovan leu (MDL). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyMDA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:MCO": {
      "target": "systems:exchange",
      "prompt": "Monaco · Euro (EUR). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyMCO",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:MNE": {
      "target": "systems:inflation",
      "prompt": "Montenegro · Euro (EUR). Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneyMNE",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:NLD": {
      "target": "systems:basket",
      "prompt": "Netherlands · Euro (EUR) in European Netherlands; US dollar (USD) in the Caribbean Netherlands. Other Kingdom countries: Aruban florin (AWG) in Aruba; Caribbean guilder (XCG) in Curaçao and Sint Maarten. Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneyNLD",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:MKD": {
      "target": "systems:basket",
      "prompt": "North Macedonia · Macedonian denar (MKD). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneyMKD",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:NOR": {
      "target": "systems:purchasing",
      "prompt": "Norway · Norwegian krone (NOK). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyNOR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:POL": {
      "target": "systems:purchasing",
      "prompt": "Poland · Polish złoty (PLN). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyPOL",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:PRT": {
      "target": "systems:realrate",
      "prompt": "Portugal · Euro (EUR). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyPRT",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:ROU": {
      "target": "systems:exchange",
      "prompt": "Romania · Romanian leu (RON). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyROU",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:RUS": {
      "target": "systems:remit",
      "prompt": "Russia · Russian ruble (RUB). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyRUS",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:SMR": {
      "target": "systems:purchasing",
      "prompt": "San Marino · Euro (EUR). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneySMR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:SRB": {
      "target": "systems:realrate",
      "prompt": "Serbia · Serbian dinar (RSD). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneySRB",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:SVK": {
      "target": "systems:inflation",
      "prompt": "Slovakia · Euro (EUR). Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneySVK",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:SVN": {
      "target": "systems:realrate",
      "prompt": "Slovenia · Euro (EUR). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneySVN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:ESP": {
      "target": "systems:basket",
      "prompt": "Spain · Euro (EUR). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneyESP",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:SWE": {
      "target": "systems:inflation",
      "prompt": "Sweden · Swedish krona (SEK). Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneySWE",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:CHE": {
      "target": "systems:inflation",
      "prompt": "Switzerland · Swiss franc (CHF). Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneyCHE",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:UKR": {
      "target": "systems:purchasing",
      "prompt": "Ukraine · Ukrainian hryvnia (UAH). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyUKR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:GBR": {
      "target": "systems:purchasing",
      "prompt": "United Kingdom · Pound sterling (GBP) in the UK. Overseas border insets: Gibraltar pound (GIP) in Gibraltar; euro (EUR) in the Sovereign Base Areas of Cyprus. Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyGBR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:VAT": {
      "target": "systems:realrate",
      "prompt": "Vatican City (Holy See) · Euro (EUR). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyVAT",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:ATG": {
      "target": "systems:remit",
      "prompt": "Antigua and Barbuda · Eastern Caribbean dollar (XCD). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyATG",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:BHS": {
      "target": "systems:remit",
      "prompt": "Bahamas · Bahamian dollar (BSD); US dollars (USD) are also widely accepted. Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyBHS",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:BRB": {
      "target": "systems:realrate",
      "prompt": "Barbados · Barbadian dollar (BBD). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyBRB",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:BLZ": {
      "target": "systems:realrate",
      "prompt": "Belize · Belize dollar (BZD). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyBLZ",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:CAN": {
      "target": "systems:realrate",
      "prompt": "Canada · Canadian dollar (CAD). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyCAN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:CRI": {
      "target": "systems:exchange",
      "prompt": "Costa Rica · Costa Rican colón (CRC). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyCRI",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:CUB": {
      "target": "systems:realrate",
      "prompt": "Cuba · Cuban peso (CUP). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyCUB",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:DMA": {
      "target": "systems:remit",
      "prompt": "Dominica · Eastern Caribbean dollar (XCD). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyDMA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:DOM": {
      "target": "systems:remit",
      "prompt": "Dominican Republic · Dominican peso (DOP). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyDOM",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:SLV": {
      "target": "systems:basket",
      "prompt": "El Salvador · United States dollar (USD). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneySLV",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:GRD": {
      "target": "systems:basket",
      "prompt": "Grenada · Eastern Caribbean dollar (XCD). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneyGRD",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:GTM": {
      "target": "systems:remit",
      "prompt": "Guatemala · Guatemalan quetzal (GTQ). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyGTM",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:HTI": {
      "target": "systems:exchange",
      "prompt": "Haiti · Haitian gourde (HTG). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyHTI",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:HND": {
      "target": "systems:basket",
      "prompt": "Honduras · Honduran lempira (HNL). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneyHND",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:JAM": {
      "target": "systems:remit",
      "prompt": "Jamaica · Jamaican dollar (JMD). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyJAM",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:MEX": {
      "target": "systems:purchasing",
      "prompt": "Mexico · Mexican peso (MXN). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyMEX",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:NIC": {
      "target": "systems:exchange",
      "prompt": "Nicaragua · Nicaraguan córdoba (NIO). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyNIC",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:PAN": {
      "target": "systems:realrate",
      "prompt": "Panama · Panamanian balboa (PAB); United States dollar (USD). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyPAN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:KNA": {
      "target": "systems:remit",
      "prompt": "Saint Kitts and Nevis · Eastern Caribbean dollar (XCD). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyKNA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:LCA": {
      "target": "systems:remit",
      "prompt": "Saint Lucia · Eastern Caribbean dollar (XCD). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyLCA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:VCT": {
      "target": "systems:realrate",
      "prompt": "Saint Vincent and the Grenadines · Eastern Caribbean dollar (XCD). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyVCT",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:TTO": {
      "target": "systems:exchange",
      "prompt": "Trinidad and Tobago · Trinidad and Tobago dollar (TTD). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyTTO",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:USA": {
      "target": "systems:remit",
      "prompt": "United States · United States dollar (USD). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyUSA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:AUS": {
      "target": "systems:remit",
      "prompt": "Australia · Australian dollar (AUD). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyAUS",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:FSM": {
      "target": "systems:remit",
      "prompt": "Federated States of Micronesia · United States dollar (USD). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyFSM",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:FJI": {
      "target": "systems:exchange",
      "prompt": "Fiji · Fijian dollar (FJD). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyFJI",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:KIR": {
      "target": "systems:purchasing",
      "prompt": "Kiribati · Australian dollar (AUD). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyKIR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:MHL": {
      "target": "systems:purchasing",
      "prompt": "Marshall Islands · United States dollar (USD). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyMHL",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:NRU": {
      "target": "systems:exchange",
      "prompt": "Nauru · Australian dollar (AUD). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyNRU",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:NZL": {
      "target": "systems:purchasing",
      "prompt": "New Zealand · New Zealand dollar (NZD). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyNZL",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:PLW": {
      "target": "systems:inflation",
      "prompt": "Palau · United States dollar (USD). Practice scenario — A single fruit doubles in price. What other price data would you need before claiming that the general price level doubled?",
      "sources": [
        "moneyPLW",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:PNG": {
      "target": "systems:remit",
      "prompt": "Papua New Guinea · Papua New Guinean kina (PGK). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyPNG",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:WSM": {
      "target": "systems:remit",
      "prompt": "Samoa · Samoan tālā (WST). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyWSM",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:SLB": {
      "target": "systems:realrate",
      "prompt": "Solomon Islands · Solomon Islands dollar (SBD). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneySLB",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:TON": {
      "target": "systems:realrate",
      "prompt": "Tonga · Tongan paʻanga (TOP). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyTON",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:TUV": {
      "target": "systems:basket",
      "prompt": "Tuvalu · Australian dollar (AUD). Practice scenario — A household spends 40% of its budget on food. If food prices rise 10% and other prices stay fixed, how much more does the same basket cost?",
      "sources": [
        "moneyTUV",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:VUT": {
      "target": "systems:realrate",
      "prompt": "Vanuatu · Vanuatu vatu (VUV). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyVUT",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:ARG": {
      "target": "systems:remit",
      "prompt": "Argentina · Argentine peso (ARS). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyARG",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:BOL": {
      "target": "systems:purchasing",
      "prompt": "Bolivia · Bolivian boliviano (BOB). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyBOL",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:BRA": {
      "target": "systems:remit",
      "prompt": "Brazil · Brazilian real (BRL). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyBRA",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:CHL": {
      "target": "systems:purchasing",
      "prompt": "Chile · Chilean peso (CLP). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyCHL",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:COL": {
      "target": "systems:purchasing",
      "prompt": "Colombia · Colombian peso (COP). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyCOL",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:ECU": {
      "target": "systems:exchange",
      "prompt": "Ecuador · United States dollar (USD). Practice scenario — A foreign invoice stays fixed. What happens to its local cost if the number of local units per foreign unit rises by 10%?",
      "sources": [
        "moneyECU",
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "geo:GUY": {
      "target": "systems:remit",
      "prompt": "Guyana · Guyanese dollar (GYD). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyGUY",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:PRY": {
      "target": "systems:remit",
      "prompt": "Paraguay · Paraguayan guaraní (PYG). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyPRY",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:PER": {
      "target": "systems:purchasing",
      "prompt": "Peru · Peruvian sol (PEN). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneyPER",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:SUR": {
      "target": "systems:purchasing",
      "prompt": "Suriname · Surinamese dollar (SRD). Practice scenario — Imagine wages rise 3% while the cost of a fixed basket rises 6%. Can a worker buy more or less of that basket?",
      "sources": [
        "moneySUR",
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "geo:URY": {
      "target": "systems:remit",
      "prompt": "Uruguay · Uruguayan peso (UYU). Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyURY",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "geo:VEN": {
      "target": "systems:realrate",
      "prompt": "Venezuela · Venezuelan bolívar (VES). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyVEN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:TWN": {
      "target": "systems:realrate",
      "prompt": "Taiwan · New Taiwan dollar (TWD). Practice scenario — Savings earn 4% in a year while prices rise 6%. What happens to the purchasing power of the account?",
      "sources": [
        "moneyTWN",
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "geo:KOS": {
      "target": "systems:remit",
      "prompt": "Kosovo · Euro (EUR), used unilaterally; Kosovo is outside the euro area. Practice scenario — Two services convert money at the same rate. One charges 5 units and the other charges 2%. Which costs less for a transfer of 100 units? What about 500?",
      "sources": [
        "moneyKOS",
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "nepal",
        "remits"
      ]
    },
    "mind:abductive-reasoning": {
      "target": "systems:monitor",
      "prompt": "What competing explanations fit a sudden jump in pollution readings?",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "mind:black-swan": {
      "target": "systems:resilience",
      "prompt": "How could a household plan for a disruption outside its experience?",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5"
      ]
    },
    "mind:bullwhip-effect": {
      "target": "systems:inventory",
      "prompt": "Why might small shop orders become much larger swings at a factory?",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "supplychain"
      ]
    },
    "mind:campbells-law": {
      "target": "systems:goal",
      "prompt": "Which inspection statistic becomes unreliable when pay depends on it?",
      "sources": [
        "systems"
      ]
    },
    "mind:chunking": {
      "target": "systems:basket",
      "prompt": "Group household purchases into categories before assigning weights.",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "mind:circle-of-competence": {
      "target": "systems:solvency",
      "prompt": "Which asset valuations would you leave to a specialist?",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "mind:correlation-and-causation": {
      "target": "systems:nutrition",
      "prompt": "Could income influence diet while health also influences income?",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2",
        "bhealth",
        "food"
      ]
    },
    "mind:creative-destruction": {
      "target": "systems:specialize",
      "prompt": "Which older skills might lose value after automation?",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "mind:crowding-out-of-motivation": {
      "target": "systems:incentive",
      "prompt": "Would paying people to conserve change voluntary efforts?",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "mind:decision-trees": {
      "target": "systems:diversify",
      "prompt": "Sketch the costs of two suppliers under closure and normal operation.",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "supplychain"
      ]
    },
    "mind:deductive-reasoning": {
      "target": "systems:ceiling",
      "prompt": "If planned buying exceeds planned sales, what follows about the gap?",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global",
        "shortage"
      ]
    },
    "mind:deliberate-practice": {
      "target": "systems:capital",
      "prompt": "How would a trainee choose one production skill to practise with feedback?",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5"
      ]
    },
    "mind:dunning-kruger-effect": {
      "target": "systems:trust",
      "prompt": "Compare confidence in evaluating a water report with actual comprehension.",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "mind:emergence": {
      "target": "systems:run",
      "prompt": "How could individual withdrawals produce a system-wide shortage?",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "mind:explore-exploit-trade-off": {
      "target": "systems:diversify",
      "prompt": "How much business should a buyer place with an untested supplier?",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "supplychain"
      ]
    },
    "mind:exponential-growth": {
      "target": "systems:compound",
      "prompt": "Sketch the path of a balance earning a fixed percentage.",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "mind:feynman-technique": {
      "target": "systems:deposit",
      "prompt": "Explain a bank’s new loan to someone who has never seen a balance sheet.",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis",
        "finance"
      ]
    },
    "mind:fundamental-attribution-error": {
      "target": "systems:attention",
      "prompt": "Which constraints could explain a missed benefits deadline?",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "mind:gamblers-fallacy": {
      "target": "systems:pool",
      "prompt": "Does a quiet month make an independent claim more likely tomorrow?",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2"
      ]
    },
    "mind:halo-effect": {
      "target": "systems:agent",
      "prompt": "Does a supplier’s famous brand establish factory safety?",
      "sources": [
        "polit",
        "nobel",
        "econbook"
      ]
    },
    "mind:hanlons-razor": {
      "target": "systems:accountability",
      "prompt": "How could you distinguish administrative error from deliberate concealment?",
      "sources": [
        "polit",
        "nobel",
        "econbook"
      ]
    },
    "mind:hindsight-bias": {
      "target": "systems:buffer",
      "prompt": "Which disruption risks were visible before the shipment was delayed?",
      "sources": [
        "systems",
        "supplychain"
      ]
    },
    "mind:inductive-reasoning": {
      "target": "systems:monitor",
      "prompt": "How many sites and seasons would support a claim about the entire river?",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "mind:interleaving": {
      "target": "systems:real",
      "prompt": "Alternate price changes and quantity changes to practise distinguishing the two.",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3",
        "edu"
      ]
    },
    "mind:inversion": {
      "target": "systems:redundancy",
      "prompt": "Look for the single failure that would disable every backup.",
      "sources": [
        "systems",
        "supplychain"
      ]
    },
    "mind:jevons-paradox": {
      "target": "systems:commons",
      "prompt": "Could efficient irrigation encourage a larger irrigated area?",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "mind:law-of-large-numbers": {
      "target": "systems:pool",
      "prompt": "Why do independent risks pool differently from shared shocks?",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2"
      ]
    },
    "mind:logistic-growth": {
      "target": "systems:coverage",
      "prompt": "What could slow enrolment as most eligible households join?",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2"
      ]
    },
    "mind:minimax-regret": {
      "target": "systems:diversify",
      "prompt": "Which sourcing plan limits the largest missed gain across disruptions?",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "supplychain"
      ]
    },
    "mind:nash-equilibrium": {
      "target": "systems:collective",
      "prompt": "Would either user change water withdrawals alone under the current rules?",
      "sources": [
        "polit",
        "nobel",
        "econbook"
      ]
    },
    "mind:natural-selection": {
      "target": "systems:nutrition",
      "prompt": "What evidence of inherited variation and differential reproduction would a selection claim require?",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2",
        "bhealth",
        "food"
      ]
    },
    "mind:network-effects": {
      "target": "systems:settlement",
      "prompt": "How might additional participating shops change the usefulness of a payment network?",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis",
        "payments"
      ]
    },
    "mind:occams-razor": {
      "target": "systems:real",
      "prompt": "Could a price change alone account for the rise in sales revenue?",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "mind:pareto-principle": {
      "target": "systems:distribution",
      "prompt": "Check whether a small share of sites accounts for most exposure.",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "mind:planning-fallacy": {
      "target": "systems:infrastructure",
      "prompt": "How do actual completion times compare with initial transport forecasts?",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5",
        "transit"
      ]
    },
    "mind:red-queen-effect": {
      "target": "systems:specialize",
      "prompt": "Must suppliers improve merely to keep their share of orders?",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "mind:regression-to-the-mean": {
      "target": "systems:prevention",
      "prompt": "Would unusually high readings fall on repeat testing without a policy change?",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2",
        "water"
      ]
    },
    "mind:retrieval-practice": {
      "target": "systems:capital",
      "prompt": "Recall the three examples of skill investment you can think of without notes.",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5",
        "edu"
      ]
    },
    "mind:reverse-causality": {
      "target": "systems:trap",
      "prompt": "Does poor health reduce earnings, or do low earnings limit healthcare access?",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5",
        "bhealth"
      ]
    },
    "mind:reversible-decisions": {
      "target": "systems:default",
      "prompt": "Can a worker easily undo an automatic enrolment?",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "mind:satisficing": {
      "target": "systems:costs",
      "prompt": "When is a sufficiently reliable carrier preferable to a longer search?",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "mind:signaling": {
      "target": "systems:selection",
      "prompt": "What information might a volunteer for extra cover have about personal risk?",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2"
      ]
    },
    "mind:socratic-questioning": {
      "target": "systems:entitlement",
      "prompt": "What must be true for a full grain store to imply access for every family?",
      "sources": [
        "polit",
        "nobel",
        "econbook",
        "sen",
        "food"
      ]
    },
    "mind:spaced-repetition": {
      "target": "systems:capital",
      "prompt": "How could trainees revisit a skill after increasingly long gaps?",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5",
        "edu"
      ]
    },
    "mind:steelmanning": {
      "target": "systems:tariff",
      "prompt": "Present the strongest case for the tariff before listing its costs.",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "mind:sunk-cost-fallacy": {
      "target": "systems:infrastructure",
      "prompt": "Which past construction costs should be excluded from a decision to continue?",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5",
        "transit"
      ]
    },
    "mind:survivorship-bias": {
      "target": "systems:mobility",
      "prompt": "How could interviewing only successful migrants distort expected earnings?",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5",
        "nepal"
      ]
    },
    "mind:thought-experiments": {
      "target": "systems:boundary",
      "prompt": "Imagine a river flowing in the opposite direction. Whose costs change?",
      "sources": [
        "systems"
      ]
    },
    "mind:tipping-points": {
      "target": "systems:run",
      "prompt": "At what point might a queue itself trigger more withdrawals?",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    },
    "mind:tit-for-tat": {
      "target": "systems:collective",
      "prompt": "How could an irrigation agreement respond to last season’s cooperation?",
      "sources": [
        "polit",
        "nobel",
        "econbook"
      ]
    },
    "body:masseter": {
      "target": "systems:rehabilitation",
      "prompt": "Masseter · Elevates the jaw to close the mouth. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:temporalis": {
      "target": "systems:rehabilitation",
      "prompt": "Temporalis · Elevates and retracts the jaw. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:orbicularis-oculi": {
      "target": "systems:rehabilitation",
      "prompt": "Orbicularis oculi · Closes the eyelids. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:orbicularis-oris": {
      "target": "systems:rehabilitation",
      "prompt": "Orbicularis oris · Closes and protrudes the lips. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:zygomaticus-major": {
      "target": "systems:rehabilitation",
      "prompt": "Zygomaticus major · Raises the corner of the mouth during smiling. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:sternocleidomastoid": {
      "target": "systems:rehabilitation",
      "prompt": "Sternocleidomastoid · Turns the face toward the opposite side and tilts the head to its own side. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:trapezius": {
      "target": "systems:rehabilitation",
      "prompt": "Trapezius · Elevates, retracts and depresses the scapula through different fibers. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:levator-scapulae": {
      "target": "systems:rehabilitation",
      "prompt": "Levator scapulae · Raises the medial border of the scapula. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:rhomboid-major": {
      "target": "systems:rehabilitation",
      "prompt": "Rhomboid major · Retracts the scapula and rotates its socket downward. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:rhomboid-minor": {
      "target": "systems:rehabilitation",
      "prompt": "Rhomboid minor · Draws the scapula toward the spine near the root of its ridge. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:latissimus-dorsi": {
      "target": "systems:rehabilitation",
      "prompt": "Latissimus dorsi · Extends, adducts and internally rotates the arm during pulling. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:pectoralis-major": {
      "target": "systems:rehabilitation",
      "prompt": "Pectoralis major · Adducts and internally rotates the arm across the chest. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:pectoralis-minor": {
      "target": "systems:rehabilitation",
      "prompt": "Pectoralis minor · Draws the scapula forward and down from beneath the larger chest muscle. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:serratus-anterior": {
      "target": "systems:rehabilitation",
      "prompt": "Serratus anterior · Protracts the scapula and holds it against the rib cage. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:diaphragm": {
      "target": "systems:rehabilitation",
      "prompt": "Diaphragm · Descends during inspiration to increase thoracic volume. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:rectus-abdominis": {
      "target": "systems:rehabilitation",
      "prompt": "Rectus abdominis · Flexes the trunk and compresses the abdomen. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:external-abdominal-oblique": {
      "target": "systems:rehabilitation",
      "prompt": "External abdominal oblique · Rotates the trunk to the opposite side. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:internal-abdominal-oblique": {
      "target": "systems:rehabilitation",
      "prompt": "Internal abdominal oblique · Rotates the trunk toward the same side. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:transversus-abdominis": {
      "target": "systems:rehabilitation",
      "prompt": "Transversus abdominis · Compresses the abdomen with horizontal fibers. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:quadratus-lumborum": {
      "target": "systems:rehabilitation",
      "prompt": "Quadratus lumborum · Side-bends the trunk and stabilizes the twelfth rib. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:deltoid": {
      "target": "systems:rehabilitation",
      "prompt": "Deltoid · Raises the arm out to the side, especially through the middle range. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:supraspinatus": {
      "target": "systems:rehabilitation",
      "prompt": "Supraspinatus · Helps initiate arm abduction and stabilizes the shoulder. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:infraspinatus": {
      "target": "systems:rehabilitation",
      "prompt": "Infraspinatus · Externally rotates the arm from below the scapular spine. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:teres-minor": {
      "target": "systems:rehabilitation",
      "prompt": "Teres minor · Externally rotates the arm from the lateral scapular border. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:teres-major": {
      "target": "systems:rehabilitation",
      "prompt": "Teres major · Adducts and internally rotates the arm from the inferior scapula. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:subscapularis": {
      "target": "systems:rehabilitation",
      "prompt": "Subscapularis · Internally rotates the arm as part of the rotator cuff. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:biceps-brachii": {
      "target": "systems:rehabilitation",
      "prompt": "Biceps brachii · Bends the elbow and turns the palm up against resistance. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:brachialis": {
      "target": "systems:rehabilitation",
      "prompt": "Brachialis · Flexes the elbow regardless of forearm rotation. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:triceps-brachii": {
      "target": "systems:rehabilitation",
      "prompt": "Triceps brachii · Straightens the elbow with three converging heads. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:coracobrachialis": {
      "target": "systems:rehabilitation",
      "prompt": "Coracobrachialis · Flexes and adducts the arm from the coracoid process. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:brachioradialis": {
      "target": "systems:rehabilitation",
      "prompt": "Brachioradialis · Flexes the elbow most effectively in a thumb-up position. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:pronator-teres": {
      "target": "systems:rehabilitation",
      "prompt": "Pronator teres · Turns the palm down using a diagonal pull across the forearm. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:supinator": {
      "target": "systems:rehabilitation",
      "prompt": "Supinator · Turns the palm upward around the proximal radius. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:flexor-carpi-radialis": {
      "target": "systems:rehabilitation",
      "prompt": "Flexor carpi radialis · Flexes the wrist toward the thumb. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:flexor-carpi-ulnaris": {
      "target": "systems:rehabilitation",
      "prompt": "Flexor carpi ulnaris · Flexes the wrist toward the little finger. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:extensor-digitorum": {
      "target": "systems:rehabilitation",
      "prompt": "Extensor digitorum · Straightens digits two through five of the hand. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:extensor-carpi-ulnaris": {
      "target": "systems:rehabilitation",
      "prompt": "Extensor carpi ulnaris · Extends the wrist toward the little finger. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:psoas-major": {
      "target": "systems:rehabilitation",
      "prompt": "Psoas major · Flexes the hip from the lumbar spine. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:iliacus": {
      "target": "systems:rehabilitation",
      "prompt": "Iliacus · Flexes the hip from the inner surface of the pelvis. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:gluteus-maximus": {
      "target": "systems:rehabilitation",
      "prompt": "Gluteus maximus · Extends the hip powerfully when climbing or rising. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:gluteus-medius": {
      "target": "systems:rehabilitation",
      "prompt": "Gluteus medius · Abducts the hip and keeps the pelvis level during single-leg stance. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:gluteus-minimus": {
      "target": "systems:rehabilitation",
      "prompt": "Gluteus minimus · Assists hip abduction and internal rotation deep to gluteus medius. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:tensor-fasciae-latae": {
      "target": "systems:rehabilitation",
      "prompt": "Tensor fasciae latae · Tenses the iliotibial tract and assists hip flexion. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:piriformis": {
      "target": "systems:rehabilitation",
      "prompt": "Piriformis · Externally rotates an extended hip from the sacrum. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:adductor-longus": {
      "target": "systems:rehabilitation",
      "prompt": "Adductor longus · Draws the thigh inward from the body of the pubis. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:adductor-brevis": {
      "target": "systems:rehabilitation",
      "prompt": "Adductor brevis · Adducts the thigh from a short, deep medial position. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:adductor-magnus": {
      "target": "systems:rehabilitation",
      "prompt": "Adductor magnus · Adducts the thigh and extends the hip with its hamstring fibers. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:gracilis": {
      "target": "systems:rehabilitation",
      "prompt": "Gracilis · Adducts the thigh and flexes the knee from the medial side. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:sartorius": {
      "target": "systems:rehabilitation",
      "prompt": "Sartorius · Flexes, abducts and externally rotates the hip while bending the knee. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:rectus-femoris": {
      "target": "systems:rehabilitation",
      "prompt": "Rectus femoris · Extends the knee and flexes the hip as the two-joint quadriceps muscle. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:vastus-lateralis": {
      "target": "systems:rehabilitation",
      "prompt": "Vastus lateralis · Extends the knee from the outer thigh. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:vastus-medialis": {
      "target": "systems:rehabilitation",
      "prompt": "Vastus medialis · Extends the knee and helps guide the patella medially. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:vastus-intermedius": {
      "target": "systems:rehabilitation",
      "prompt": "Vastus intermedius · Extends the knee from beneath rectus femoris. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:biceps-femoris": {
      "target": "systems:rehabilitation",
      "prompt": "Biceps femoris · Flexes the knee and rotates the bent leg outward. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:semitendinosus": {
      "target": "systems:rehabilitation",
      "prompt": "Semitendinosus · Flexes the knee and extends the hip through a long distal tendon. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:semimembranosus": {
      "target": "systems:rehabilitation",
      "prompt": "Semimembranosus · Extends the hip and flexes the knee with a broad proximal tendon. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:tibialis-anterior": {
      "target": "systems:rehabilitation",
      "prompt": "Tibialis anterior · Lifts the front of the foot and turns the sole inward. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:tibialis-posterior": {
      "target": "systems:rehabilitation",
      "prompt": "Tibialis posterior · Supports the medial arch and inverts the foot from behind the ankle. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:fibularis-longus": {
      "target": "systems:rehabilitation",
      "prompt": "Fibularis longus · Everts the foot and supports the transverse arch. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:fibularis-brevis": {
      "target": "systems:rehabilitation",
      "prompt": "Fibularis brevis · Everts the foot through a tendon ending on the fifth metatarsal. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:gastrocnemius": {
      "target": "systems:rehabilitation",
      "prompt": "Gastrocnemius · Points the foot downward and bends the knee. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:soleus": {
      "target": "systems:rehabilitation",
      "prompt": "Soleus · Points the foot downward even with the knee bent. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:extensor-digitorum-longus": {
      "target": "systems:rehabilitation",
      "prompt": "Extensor digitorum longus · Lifts the four smaller toes and assists ankle dorsiflexion. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:flexor-digitorum-longus": {
      "target": "systems:rehabilitation",
      "prompt": "Flexor digitorum longus · Curls the four smaller toes at their distal joints. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:flexor-digitorum-superficialis": {
      "target": "systems:rehabilitation",
      "prompt": "Flexor digitorum superficialis · Flexes the middle joints of fingers two through five. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:flexor-digitorum-profundus": {
      "target": "systems:rehabilitation",
      "prompt": "Flexor digitorum profundus · Flexes the fingertip joints of fingers two through five. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:abductor-pollicis-brevis": {
      "target": "systems:rehabilitation",
      "prompt": "Abductor pollicis brevis · Moves the thumb away from the plane of the palm. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:opponens-pollicis": {
      "target": "systems:rehabilitation",
      "prompt": "Opponens pollicis · Turns the first metacarpal across the palm for thumb opposition. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:abductor-hallucis": {
      "target": "systems:rehabilitation",
      "prompt": "Abductor hallucis · Pulls the big toe away from the second toe. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:flexor-digitorum-brevis": {
      "target": "systems:rehabilitation",
      "prompt": "Flexor digitorum brevis · Bends the middle joints of the four smaller toes. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-chest-muscles": {
      "target": "systems:rehabilitation",
      "prompt": "Chest muscles · Help move the arm and shoulder girdle. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-foot-muscles": {
      "target": "systems:rehabilitation",
      "prompt": "Foot muscles · Move the toes and support the foot arches. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-hand-muscles": {
      "target": "systems:rehabilitation",
      "prompt": "Hand muscles · Coordinate fine finger and thumb movements. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-pelvic-floor": {
      "target": "systems:rehabilitation",
      "prompt": "Pelvic floor · Supports the pelvic organs and helps maintain continence. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-intercostals": {
      "target": "systems:rehabilitation",
      "prompt": "Intercostal muscles · Move and stabilize the ribs during breathing. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-forearm-muscles": {
      "target": "systems:rehabilitation",
      "prompt": "Forearm muscles · Move the wrist and fingers and rotate the forearm. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-neck-muscles": {
      "target": "systems:rehabilitation",
      "prompt": "Neck muscles · Move and stabilize the head and neck. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-calf": {
      "target": "systems:rehabilitation",
      "prompt": "Calf muscles · Raise the heel when pushing off the ground. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-upper-arm-muscles": {
      "target": "systems:rehabilitation",
      "prompt": "Upper arm muscles · Bend and straighten the elbow. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-back-muscles": {
      "target": "systems:rehabilitation",
      "prompt": "Back muscles · Help control posture and trunk movement. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-adductors": {
      "target": "systems:rehabilitation",
      "prompt": "Thigh adductors · Draw the thigh toward the midline. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-shin-muscles": {
      "target": "systems:rehabilitation",
      "prompt": "Shin muscles · Help lift the front of the foot during walking. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-abdominal-muscles": {
      "target": "systems:rehabilitation",
      "prompt": "Abdominal muscles · Brace the trunk and compress the abdominal contents. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-gluteal": {
      "target": "systems:rehabilitation",
      "prompt": "Gluteal muscles · Move the thigh and stabilize the pelvis during walking. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-iliopsoas": {
      "target": "systems:rehabilitation",
      "prompt": "Iliopsoas · Flexes the hip to bring the thigh forward. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-rotator-cuff": {
      "target": "systems:rehabilitation",
      "prompt": "Rotator cuff · Holds the head of the humerus in the shoulder socket during motion. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-shoulder-muscles": {
      "target": "systems:rehabilitation",
      "prompt": "Shoulder muscles · Help position the shoulder girdle and arm. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-quadriceps": {
      "target": "systems:rehabilitation",
      "prompt": "Quadriceps · Straighten the knee. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-hamstrings": {
      "target": "systems:rehabilitation",
      "prompt": "Hamstrings · Bend the knee and help extend the hip. How would limited therapy hours affect a return to work after loss of movement?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:frontal-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Frontal bone · Forms the forehead and roof of the orbits. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-parietal-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left parietal bone · Protects the upper sides of the brain. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-parietal-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right parietal bone · Protects the upper sides of the brain. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:occipital-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Occipital bone · Supports the back and base of the skull. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-temporal-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left temporal bone · Houses hearing and balance structures. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-temporal-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right temporal bone · Houses hearing and balance structures. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:sphenoid-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Sphenoid bone · Connects the cranial base to the facial skeleton. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:ethmoid-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Ethmoid bone · Forms parts of the nasal roof and medial orbital walls. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-nasal-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left nasal bone · Supports the bridge of the nose. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-nasal-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right nasal bone · Supports the bridge of the nose. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-lacrimal-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left lacrimal bone · Forms part of the medial orbital wall. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-lacrimal-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right lacrimal bone · Forms part of the medial orbital wall. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-zygomatic-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left zygomatic bone · Shapes the cheek and lateral orbit. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-zygomatic-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right zygomatic bone · Shapes the cheek and lateral orbit. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-palatine-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left palatine bone · Forms the back of the hard palate. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-palatine-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right palatine bone · Forms the back of the hard palate. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:vomer": {
      "target": "systems:rehabilitation",
      "prompt": "Vomer · Forms the lower posterior nasal septum. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-inferior-nasal-concha-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left inferior nasal concha bone · Increases the area of nasal mucosa exposed to air. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-inferior-nasal-concha-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right inferior nasal concha bone · Increases the area of nasal mucosa exposed to air. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-maxilla": {
      "target": "systems:rehabilitation",
      "prompt": "Left maxilla · Supports the upper teeth and forms much of the hard palate. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-maxilla": {
      "target": "systems:rehabilitation",
      "prompt": "Right maxilla · Supports the upper teeth and forms much of the hard palate. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:mandible": {
      "target": "systems:rehabilitation",
      "prompt": "Mandible · Moves the lower teeth during chewing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:hyoid-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Hyoid bone · Anchors muscles of the tongue and throat. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-malleus": {
      "target": "systems:rehabilitation",
      "prompt": "Left malleus · Carries vibration from the eardrum to the incus. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-malleus": {
      "target": "systems:rehabilitation",
      "prompt": "Right malleus · Carries vibration from the eardrum to the incus. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-incus": {
      "target": "systems:rehabilitation",
      "prompt": "Left incus · Relays vibration between the malleus and stapes. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-incus": {
      "target": "systems:rehabilitation",
      "prompt": "Right incus · Relays vibration between the malleus and stapes. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-stapes": {
      "target": "systems:rehabilitation",
      "prompt": "Left stapes · Transmits vibration to the oval window. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-stapes": {
      "target": "systems:rehabilitation",
      "prompt": "Right stapes · Transmits vibration to the oval window. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:sternum": {
      "target": "systems:rehabilitation",
      "prompt": "Sternum · Anchors the clavicles and costal cartilages at the front of the chest. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:sacrum": {
      "target": "systems:rehabilitation",
      "prompt": "Sacrum · Transfers weight from the spine to the pelvis. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:coccyx": {
      "target": "systems:rehabilitation",
      "prompt": "Coccyx · Anchors pelvic floor structures at the end of the spine. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-clavicle": {
      "target": "systems:rehabilitation",
      "prompt": "Left clavicle · Braces the shoulder away from the trunk. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-clavicle": {
      "target": "systems:rehabilitation",
      "prompt": "Right clavicle · Braces the shoulder away from the trunk. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-scapula": {
      "target": "systems:rehabilitation",
      "prompt": "Left scapula · Provides the socket for the shoulder joint. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-scapula": {
      "target": "systems:rehabilitation",
      "prompt": "Right scapula · Provides the socket for the shoulder joint. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-humerus": {
      "target": "systems:rehabilitation",
      "prompt": "Left humerus · Provides the bony lever of the upper arm. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-humerus": {
      "target": "systems:rehabilitation",
      "prompt": "Right humerus · Provides the bony lever of the upper arm. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-radius": {
      "target": "systems:rehabilitation",
      "prompt": "Left radius · Transmits load from the wrist and rotates around the ulna. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-radius": {
      "target": "systems:rehabilitation",
      "prompt": "Right radius · Transmits load from the wrist and rotates around the ulna. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-ulna": {
      "target": "systems:rehabilitation",
      "prompt": "Left ulna · Forms the main hinge with the humerus. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-ulna": {
      "target": "systems:rehabilitation",
      "prompt": "Right ulna · Forms the main hinge with the humerus. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-scaphoid-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left scaphoid bone · Links the two rows of wrist bones. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-scaphoid-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right scaphoid bone · Links the two rows of wrist bones. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-lunate-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left lunate bone · Transfers wrist load to the radius. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-lunate-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right lunate bone · Transfers wrist load to the radius. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-triquetrum-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left triquetrum bone · Supports the little-finger side of the proximal wrist. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-triquetrum-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right triquetrum bone · Supports the little-finger side of the proximal wrist. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-pisiform-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left pisiform bone · Provides leverage for flexor carpi ulnaris. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-pisiform-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right pisiform bone · Provides leverage for flexor carpi ulnaris. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-trapezium-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left trapezium bone · Enables thumb opposition at the saddle joint. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-trapezium-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right trapezium bone · Enables thumb opposition at the saddle joint. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-trapezoid-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left trapezoid bone · Stabilizes the base of the index metacarpal. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-trapezoid-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right trapezoid bone · Stabilizes the base of the index metacarpal. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-capitate-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left capitate bone · Supports the central column of the hand. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-capitate-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right capitate bone · Supports the central column of the hand. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-hamate-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left hamate bone · Supports the ring and little metacarpals. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-hamate-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right hamate bone · Supports the ring and little metacarpals. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-hip-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left hip bone · Transfers load between the sacrum and femur. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-hip-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right hip bone · Transfers load between the sacrum and femur. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-femur": {
      "target": "systems:rehabilitation",
      "prompt": "Left femur · Carries weight from the hip to the knee. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-femur": {
      "target": "systems:rehabilitation",
      "prompt": "Right femur · Carries weight from the hip to the knee. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-patella": {
      "target": "systems:rehabilitation",
      "prompt": "Left patella · Improves the leverage of the quadriceps tendon. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-patella": {
      "target": "systems:rehabilitation",
      "prompt": "Right patella · Improves the leverage of the quadriceps tendon. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-tibia": {
      "target": "systems:rehabilitation",
      "prompt": "Left tibia · Carries most of the load between knee and ankle. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-tibia": {
      "target": "systems:rehabilitation",
      "prompt": "Right tibia · Carries most of the load between knee and ankle. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-fibula": {
      "target": "systems:rehabilitation",
      "prompt": "Left fibula · Stabilizes the outer ankle and provides muscle attachments. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-fibula": {
      "target": "systems:rehabilitation",
      "prompt": "Right fibula · Stabilizes the outer ankle and provides muscle attachments. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-talus": {
      "target": "systems:rehabilitation",
      "prompt": "Left talus · Transfers weight from the leg into the foot. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-talus": {
      "target": "systems:rehabilitation",
      "prompt": "Right talus · Transfers weight from the leg into the foot. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-calcaneus": {
      "target": "systems:rehabilitation",
      "prompt": "Left calcaneus · Supports the heel and receives the Achilles tendon. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-calcaneus": {
      "target": "systems:rehabilitation",
      "prompt": "Right calcaneus · Supports the heel and receives the Achilles tendon. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-navicular-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left navicular bone · Helps support the medial longitudinal arch. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-navicular-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right navicular bone · Helps support the medial longitudinal arch. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-cuboid-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left cuboid bone · Supports the outer column of the foot. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-cuboid-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right cuboid bone · Supports the outer column of the foot. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-medial-cuneiform-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left medial cuneiform bone · Supports the first metatarsal. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-medial-cuneiform-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right medial cuneiform bone · Supports the first metatarsal. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-intermediate-cuneiform-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left intermediate cuneiform bone · Stabilizes the base of the second metatarsal. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-intermediate-cuneiform-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right intermediate cuneiform bone · Stabilizes the base of the second metatarsal. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-lateral-cuneiform-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Left lateral cuneiform bone · Supports the third metatarsal. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-lateral-cuneiform-bone": {
      "target": "systems:rehabilitation",
      "prompt": "Right lateral cuneiform bone · Supports the third metatarsal. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-metatarsal-5": {
      "target": "systems:rehabilitation",
      "prompt": "Left metatarsal 5 · Transfers load from the midfoot to a toe. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-metatarsal-5": {
      "target": "systems:rehabilitation",
      "prompt": "Right metatarsal 5 · Transfers load from the midfoot to a toe. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-metatarsal-1": {
      "target": "systems:rehabilitation",
      "prompt": "Left metatarsal 1 · Transfers load from the midfoot to a toe. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-metatarsal-1": {
      "target": "systems:rehabilitation",
      "prompt": "Right metatarsal 1 · Transfers load from the midfoot to a toe. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-metatarsal-4": {
      "target": "systems:rehabilitation",
      "prompt": "Left metatarsal 4 · Transfers load from the midfoot to a toe. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-metatarsal-4": {
      "target": "systems:rehabilitation",
      "prompt": "Right metatarsal 4 · Transfers load from the midfoot to a toe. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-metatarsal-2": {
      "target": "systems:rehabilitation",
      "prompt": "Left metatarsal 2 · Transfers load from the midfoot to a toe. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-metatarsal-2": {
      "target": "systems:rehabilitation",
      "prompt": "Right metatarsal 2 · Transfers load from the midfoot to a toe. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-metatarsal-3": {
      "target": "systems:rehabilitation",
      "prompt": "Left metatarsal 3 · Transfers load from the midfoot to a toe. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-metatarsal-3": {
      "target": "systems:rehabilitation",
      "prompt": "Right metatarsal 3 · Transfers load from the midfoot to a toe. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-little-toe-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left little toe · distal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-little-toe-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right little toe · distal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-big-toe-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left big toe · distal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-big-toe-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right big toe · distal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-fourth-toe-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left fourth toe · distal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-fourth-toe-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right fourth toe · distal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-second-toe-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left second toe · distal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-second-toe-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right second toe · distal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-third-toe-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left third toe · distal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-third-toe-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right third toe · distal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-little-toe-middle-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left little toe · middle phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-little-toe-middle-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right little toe · middle phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-fourth-toe-middle-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left fourth toe · middle phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-fourth-toe-middle-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right fourth toe · middle phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-second-toe-middle-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left second toe · middle phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-second-toe-middle-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right second toe · middle phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-third-toe-middle-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left third toe · middle phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-third-toe-middle-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right third toe · middle phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-little-toe-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left little toe · proximal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-little-toe-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right little toe · proximal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-big-toe-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left big toe · proximal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-big-toe-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right big toe · proximal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-fourth-toe-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left fourth toe · proximal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-fourth-toe-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right fourth toe · proximal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-second-toe-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left second toe · proximal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-second-toe-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right second toe · proximal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-third-toe-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left third toe · proximal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-third-toe-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right third toe · proximal phalanx · Supports toe motion during push-off. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-little-finger-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left little finger · distal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-little-finger-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right little finger · distal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-thumb-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left thumb · distal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-thumb-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right thumb · distal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-ring-finger-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left ring finger · distal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-ring-finger-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right ring finger · distal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-index-finger-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left index finger · distal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-index-finger-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right index finger · distal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-middle-finger-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left middle finger · distal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-middle-finger-distal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right middle finger · distal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-metacarpal-5": {
      "target": "systems:rehabilitation",
      "prompt": "Left metacarpal 5 · Links the wrist to a finger. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-metacarpal-5": {
      "target": "systems:rehabilitation",
      "prompt": "Right metacarpal 5 · Links the wrist to a finger. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-metacarpal-1": {
      "target": "systems:rehabilitation",
      "prompt": "Left metacarpal 1 · Links the wrist to a finger. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-metacarpal-1": {
      "target": "systems:rehabilitation",
      "prompt": "Right metacarpal 1 · Links the wrist to a finger. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-metacarpal-4": {
      "target": "systems:rehabilitation",
      "prompt": "Left metacarpal 4 · Links the wrist to a finger. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-metacarpal-4": {
      "target": "systems:rehabilitation",
      "prompt": "Right metacarpal 4 · Links the wrist to a finger. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-little-finger-middle-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left little finger · middle phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-little-finger-middle-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right little finger · middle phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-ring-finger-middle-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left ring finger · middle phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-ring-finger-middle-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right ring finger · middle phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-index-finger-middle-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left index finger · middle phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-index-finger-middle-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right index finger · middle phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-middle-finger-middle-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left middle finger · middle phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-middle-finger-middle-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right middle finger · middle phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-little-finger-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left little finger · proximal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-little-finger-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right little finger · proximal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-thumb-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left thumb · proximal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-thumb-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right thumb · proximal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-ring-finger-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left ring finger · proximal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-ring-finger-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right ring finger · proximal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-index-finger-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left index finger · proximal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-index-finger-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right index finger · proximal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-middle-finger-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Left middle finger · proximal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-middle-finger-proximal-phalanx": {
      "target": "systems:rehabilitation",
      "prompt": "Right middle finger · proximal phalanx · Supports fine positioning and grasp. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-metacarpal-2": {
      "target": "systems:rehabilitation",
      "prompt": "Left metacarpal 2 · Links the wrist to a finger. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-metacarpal-2": {
      "target": "systems:rehabilitation",
      "prompt": "Right metacarpal 2 · Links the wrist to a finger. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-metacarpal-3": {
      "target": "systems:rehabilitation",
      "prompt": "Left metacarpal 3 · Links the wrist to a finger. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-metacarpal-3": {
      "target": "systems:rehabilitation",
      "prompt": "Right metacarpal 3 · Links the wrist to a finger. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-rib-8": {
      "target": "systems:rehabilitation",
      "prompt": "Left rib 8 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-rib-8": {
      "target": "systems:rehabilitation",
      "prompt": "Right rib 8 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-rib-11": {
      "target": "systems:rehabilitation",
      "prompt": "Left rib 11 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-rib-11": {
      "target": "systems:rehabilitation",
      "prompt": "Right rib 11 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-rib-12": {
      "target": "systems:rehabilitation",
      "prompt": "Left rib 12 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-rib-12": {
      "target": "systems:rehabilitation",
      "prompt": "Right rib 12 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-rib-9": {
      "target": "systems:rehabilitation",
      "prompt": "Left rib 9 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-rib-9": {
      "target": "systems:rehabilitation",
      "prompt": "Right rib 9 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-rib-10": {
      "target": "systems:rehabilitation",
      "prompt": "Left rib 10 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-rib-10": {
      "target": "systems:rehabilitation",
      "prompt": "Right rib 10 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-rib-5": {
      "target": "systems:rehabilitation",
      "prompt": "Left rib 5 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-rib-5": {
      "target": "systems:rehabilitation",
      "prompt": "Right rib 5 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-rib-1": {
      "target": "systems:rehabilitation",
      "prompt": "Left rib 1 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-rib-1": {
      "target": "systems:rehabilitation",
      "prompt": "Right rib 1 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-rib-4": {
      "target": "systems:rehabilitation",
      "prompt": "Left rib 4 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-rib-4": {
      "target": "systems:rehabilitation",
      "prompt": "Right rib 4 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-rib-2": {
      "target": "systems:rehabilitation",
      "prompt": "Left rib 2 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-rib-2": {
      "target": "systems:rehabilitation",
      "prompt": "Right rib 2 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-rib-7": {
      "target": "systems:rehabilitation",
      "prompt": "Left rib 7 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-rib-7": {
      "target": "systems:rehabilitation",
      "prompt": "Right rib 7 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-rib-6": {
      "target": "systems:rehabilitation",
      "prompt": "Left rib 6 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-rib-6": {
      "target": "systems:rehabilitation",
      "prompt": "Right rib 6 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:left-rib-3": {
      "target": "systems:rehabilitation",
      "prompt": "Left rib 3 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:right-rib-3": {
      "target": "systems:rehabilitation",
      "prompt": "Right rib 3 · Supports the chest wall and moves with breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:c1-atlas": {
      "target": "systems:rehabilitation",
      "prompt": "C1 · Atlas · Cradles the skull during nodding. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:c2-axis": {
      "target": "systems:rehabilitation",
      "prompt": "C2 · Axis · Provides the pivot for head rotation. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:c3-cervical-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "C3 · Cervical vertebra · Supports the neck and permits head movement. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:c4-cervical-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "C4 · Cervical vertebra · Supports the neck and permits head movement. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:c5-cervical-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "C5 · Cervical vertebra · Supports the neck and permits head movement. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:c6-cervical-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "C6 · Cervical vertebra · Supports the neck and permits head movement. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:c7-cervical-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "C7 · Cervical vertebra · Supports the neck and permits head movement. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:l1-lumbar-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "L1 · Lumbar vertebra · Bears substantial weight in the lower back. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:l2-lumbar-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "L2 · Lumbar vertebra · Bears substantial weight in the lower back. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:l3-lumbar-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "L3 · Lumbar vertebra · Bears substantial weight in the lower back. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:l4-lumbar-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "L4 · Lumbar vertebra · Bears substantial weight in the lower back. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:l5-lumbar-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "L5 · Lumbar vertebra · Bears substantial weight in the lower back. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:t1-thoracic-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "T1 · Thoracic vertebra · Supports the rib cage at the back of the chest. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:t10-thoracic-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "T10 · Thoracic vertebra · Supports the rib cage at the back of the chest. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:t11-thoracic-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "T11 · Thoracic vertebra · Supports the rib cage at the back of the chest. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:t12-thoracic-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "T12 · Thoracic vertebra · Supports the rib cage at the back of the chest. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:t2-thoracic-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "T2 · Thoracic vertebra · Supports the rib cage at the back of the chest. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:t3-thoracic-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "T3 · Thoracic vertebra · Supports the rib cage at the back of the chest. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:t4-thoracic-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "T4 · Thoracic vertebra · Supports the rib cage at the back of the chest. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:t5-thoracic-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "T5 · Thoracic vertebra · Supports the rib cage at the back of the chest. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:t6-thoracic-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "T6 · Thoracic vertebra · Supports the rib cage at the back of the chest. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:t7-thoracic-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "T7 · Thoracic vertebra · Supports the rib cage at the back of the chest. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:t8-thoracic-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "T8 · Thoracic vertebra · Supports the rib cage at the back of the chest. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:t9-thoracic-vertebra": {
      "target": "systems:rehabilitation",
      "prompt": "T9 · Thoracic vertebra · Supports the rib cage at the back of the chest. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-skull": {
      "target": "systems:rehabilitation",
      "prompt": "Skull · Protects the brain and forms the framework of the face. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-spine-cervical": {
      "target": "systems:rehabilitation",
      "prompt": "Cervical spine · Supports the head and allows the neck to move. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-spine-thoracic": {
      "target": "systems:rehabilitation",
      "prompt": "Thoracic spine · Provides attachment points for the ribs. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-spine-lumbar": {
      "target": "systems:rehabilitation",
      "prompt": "Lumbar spine · Bears weight and allows the lower back to bend. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-ribs": {
      "target": "systems:rehabilitation",
      "prompt": "Ribs · Protect the heart and lungs and move during breathing. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-pelvis": {
      "target": "systems:rehabilitation",
      "prompt": "Bony pelvis · Transfers upper body weight to the legs and surrounds pelvic organs. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-teeth": {
      "target": "systems:rehabilitation",
      "prompt": "Teeth · Cut, tear and grind food. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-hand": {
      "target": "systems:rehabilitation",
      "prompt": "Hand bones · Provide a jointed framework for grasping. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-foot": {
      "target": "systems:rehabilitation",
      "prompt": "Foot bones · Support body weight and provide leverage during walking. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-forearm": {
      "target": "systems:rehabilitation",
      "prompt": "Forearm bones · Support the forearm and allow the palm to rotate. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:group-lower-leg": {
      "target": "systems:rehabilitation",
      "prompt": "Lower leg bones · Carry loads and stabilize the ankle. Which everyday task would you track when assessing recovery after an injury?",
      "sources": [
        "body",
        "care",
        "msk"
      ]
    },
    "body:brain": {
      "target": "systems:rehabilitation",
      "prompt": "Brain · Integrates sensory information, movement, thought and automatic functions. How would you measure the value of restored function beyond a hospital bill?",
      "sources": [
        "body",
        "care",
        "rehab"
      ]
    },
    "body:spinal-cord": {
      "target": "systems:rehabilitation",
      "prompt": "Spinal cord · Relays signals between brain and body and coordinates spinal reflexes. How would you measure the value of restored function beyond a hospital bill?",
      "sources": [
        "body",
        "care",
        "rehab"
      ]
    },
    "body:vagus-nerves": {
      "target": "systems:rehabilitation",
      "prompt": "Vagus nerves · Carry sensory and parasympathetic signals between brainstem and viscera. How would you measure the value of restored function beyond a hospital bill?",
      "sources": [
        "body",
        "care",
        "rehab"
      ]
    },
    "body:sciatic-nerves": {
      "target": "systems:rehabilitation",
      "prompt": "Sciatic nerves · Carry motor and sensory fibers toward the posterior thigh and lower leg. How would you measure the value of restored function beyond a hospital bill?",
      "sources": [
        "body",
        "care",
        "rehab"
      ]
    },
    "body:median-nerves": {
      "target": "systems:rehabilitation",
      "prompt": "Median nerves · Supply many forearm flexors and carry sensation from the thumb side of the palm. How would you measure the value of restored function beyond a hospital bill?",
      "sources": [
        "body",
        "care",
        "rehab"
      ]
    },
    "body:radial-nerves": {
      "target": "systems:rehabilitation",
      "prompt": "Radial nerves · Supply muscles that extend the elbow, wrist and fingers. How would you measure the value of restored function beyond a hospital bill?",
      "sources": [
        "body",
        "care",
        "rehab"
      ]
    },
    "body:ulnar-nerves": {
      "target": "systems:rehabilitation",
      "prompt": "Ulnar nerves · Supply many intrinsic hand muscles and sensation from the little finger. How would you measure the value of restored function beyond a hospital bill?",
      "sources": [
        "body",
        "care",
        "rehab"
      ]
    },
    "body:group-cranial-nerves": {
      "target": "systems:rehabilitation",
      "prompt": "Cranial nerves · Carry sensory and motor signals between the brain and target tissues. How would you measure the value of restored function beyond a hospital bill?",
      "sources": [
        "body",
        "care",
        "rehab"
      ]
    },
    "body:eyes": {
      "target": "systems:coverage",
      "prompt": "Eyes · Focus light on the retina for visual processing. How could lost work hours affect access to an eye examination?",
      "sources": [
        "body",
        "care",
        "vision"
      ]
    },
    "body:optic-nerves": {
      "target": "systems:coverage",
      "prompt": "Optic nerves · Transmit visual information from the retinas toward the brain. How could lost work hours affect access to an eye examination?",
      "sources": [
        "body",
        "care",
        "vision"
      ]
    },
    "body:tympanic-membranes": {
      "target": "systems:coverage",
      "prompt": "Tympanic membranes · Convert air pressure waves into vibrations of the middle ear bones. What might a hearing assessment cost once travel and follow-up are included?",
      "sources": [
        "body",
        "care",
        "hearing"
      ]
    },
    "body:left-inner-ear": {
      "target": "systems:coverage",
      "prompt": "Left inner ear · Supports hearing and balance on the left side of the head. What might a hearing assessment cost once travel and follow-up are included?",
      "sources": [
        "body",
        "care",
        "hearing"
      ]
    },
    "body:right-inner-ear": {
      "target": "systems:coverage",
      "prompt": "Right inner ear · Supports hearing and balance on the right side of the head. What might a hearing assessment cost once travel and follow-up are included?",
      "sources": [
        "body",
        "care",
        "hearing"
      ]
    },
    "body:heart": {
      "target": "systems:prevention",
      "prompt": "Heart · Pumps blood through the pulmonary and systemic circuits. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:aorta": {
      "target": "systems:prevention",
      "prompt": "Aorta · Carries oxygenated blood from the left ventricle to systemic arteries. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:superior-vena-cava": {
      "target": "systems:prevention",
      "prompt": "Superior vena cava · Returns venous blood from above the diaphragm to the right atrium. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:inferior-vena-cava": {
      "target": "systems:prevention",
      "prompt": "Inferior vena cava · Returns venous blood from below the diaphragm to the right atrium. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:pulmonary-trunk": {
      "target": "systems:prevention",
      "prompt": "Pulmonary trunk · Routes blood from the right ventricle toward the lungs. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:common-carotid-arteries": {
      "target": "systems:prevention",
      "prompt": "Common carotid arteries · Carry blood toward the head and neck. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:brachial-arteries": {
      "target": "systems:prevention",
      "prompt": "Brachial arteries · Supply the upper arms and feed the radial and ulnar arteries. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:femoral-arteries": {
      "target": "systems:prevention",
      "prompt": "Femoral arteries · Supply the thighs and continue toward the knees. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:group-coronary-arteries": {
      "target": "systems:prevention",
      "prompt": "Coronary arteries · Supply the heart muscle with oxygenated blood. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:group-pulmonary-vessels": {
      "target": "systems:prevention",
      "prompt": "Pulmonary vessels · Carry blood between the heart and lungs. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:group-arteries-head": {
      "target": "systems:prevention",
      "prompt": "Head arteries · Deliver blood to tissues of the head. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:group-arteries-arm": {
      "target": "systems:prevention",
      "prompt": "Upper limb arteries · Deliver blood to the arms and hands. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:group-arteries-leg": {
      "target": "systems:prevention",
      "prompt": "Lower limb arteries · Deliver blood to the legs and feet. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:group-arteries-pelvis": {
      "target": "systems:prevention",
      "prompt": "Pelvic arteries · Supply tissues in the pelvis. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:group-arteries-thorax": {
      "target": "systems:prevention",
      "prompt": "Thoracic arteries · Supply tissues in the chest. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:group-arteries-abdomen": {
      "target": "systems:prevention",
      "prompt": "Abdominal arteries · Supply abdominal organs and the abdominal wall. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:group-veins-arm": {
      "target": "systems:prevention",
      "prompt": "Upper limb veins · Return blood from the hands and arms. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:group-veins-leg": {
      "target": "systems:prevention",
      "prompt": "Lower limb veins · Return blood from the feet and legs. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:group-veins-abdomen": {
      "target": "systems:prevention",
      "prompt": "Abdominal veins · Drain blood from abdominal tissues. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:group-veins-thorax": {
      "target": "systems:prevention",
      "prompt": "Thoracic veins · Drain blood from tissues in the chest. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:group-veins-pelvis": {
      "target": "systems:prevention",
      "prompt": "Pelvic veins · Drain blood from pelvic tissues. How could a clinic measure access to cardiovascular prevention?",
      "sources": [
        "body",
        "care",
        "mus"
      ]
    },
    "body:left-lung": {
      "target": "systems:spillover",
      "prompt": "Left lung · Exchanges gases in two lobes on the left side of the chest. Which breathing-related health costs might a fuel price omit?",
      "sources": [
        "body",
        "care",
        "air"
      ]
    },
    "body:right-lung": {
      "target": "systems:spillover",
      "prompt": "Right lung · Exchanges gases in three lobes on the right side of the chest. Which breathing-related health costs might a fuel price omit?",
      "sources": [
        "body",
        "care",
        "air"
      ]
    },
    "body:trachea": {
      "target": "systems:spillover",
      "prompt": "Trachea · Conducts air from the larynx to the main bronchi. Which breathing-related health costs might a fuel price omit?",
      "sources": [
        "body",
        "care",
        "air"
      ]
    },
    "body:main-bronchi": {
      "target": "systems:spillover",
      "prompt": "Main bronchi · Carry air from the tracheal fork to each lung. Which breathing-related health costs might a fuel price omit?",
      "sources": [
        "body",
        "care",
        "air"
      ]
    },
    "body:larynx": {
      "target": "systems:spillover",
      "prompt": "Larynx · Supports voice production and protects the lower airway. Which breathing-related health costs might a fuel price omit?",
      "sources": [
        "body",
        "care",
        "air"
      ]
    },
    "body:left-kidney": {
      "target": "systems:prevention",
      "prompt": "Left kidney · Filters blood to form urine on the left side of the posterior abdomen. What resource constraints affect access to kidney care?",
      "sources": [
        "body",
        "care",
        "kidney"
      ]
    },
    "body:right-kidney": {
      "target": "systems:prevention",
      "prompt": "Right kidney · Filters blood to form urine beneath the liver. What resource constraints affect access to kidney care?",
      "sources": [
        "body",
        "care",
        "kidney"
      ]
    },
    "body:ureters": {
      "target": "systems:prevention",
      "prompt": "Ureters · Carry urine from the renal pelves to the bladder. What resource constraints affect access to kidney care?",
      "sources": [
        "body",
        "care",
        "kidney"
      ]
    },
    "body:urinary-bladder": {
      "target": "systems:prevention",
      "prompt": "Urinary bladder · Stores urine until voiding. What resource constraints affect access to kidney care?",
      "sources": [
        "body",
        "care",
        "kidney"
      ]
    },
    "body:urethra": {
      "target": "systems:prevention",
      "prompt": "Urethra · Conducts urine from the bladder to the exterior. What resource constraints affect access to kidney care?",
      "sources": [
        "body",
        "care",
        "kidney"
      ]
    },
    "body:tongue": {
      "target": "systems:food",
      "prompt": "Tongue · Moves food, senses taste and shapes speech. How does the ability to use nutrients differ from the ability to buy food?",
      "sources": [
        "body",
        "care",
        "digestion"
      ]
    },
    "body:parotid-glands": {
      "target": "systems:food",
      "prompt": "Parotid glands · Deliver watery saliva rich in amylase. How does the ability to use nutrients differ from the ability to buy food?",
      "sources": [
        "body",
        "care",
        "digestion"
      ]
    },
    "body:pharynx": {
      "target": "systems:food",
      "prompt": "Pharynx · Routes swallowed material from the mouth toward the esophagus. How does the ability to use nutrients differ from the ability to buy food?",
      "sources": [
        "body",
        "care",
        "digestion"
      ]
    },
    "body:esophagus": {
      "target": "systems:food",
      "prompt": "Esophagus · Propels swallowed food to the stomach by peristalsis. How does the ability to use nutrients differ from the ability to buy food?",
      "sources": [
        "body",
        "care",
        "digestion"
      ]
    },
    "body:stomach": {
      "target": "systems:food",
      "prompt": "Stomach · Churns food and begins substantial protein digestion with acid and enzymes. How does the ability to use nutrients differ from the ability to buy food?",
      "sources": [
        "body",
        "care",
        "digestion"
      ]
    },
    "body:liver": {
      "target": "systems:food",
      "prompt": "Liver · Produces bile, processes nutrients and stores glycogen. How does the ability to use nutrients differ from the ability to buy food?",
      "sources": [
        "body",
        "care",
        "digestion"
      ]
    },
    "body:gallbladder": {
      "target": "systems:food",
      "prompt": "Gallbladder · Stores and concentrates bile between meals. How does the ability to use nutrients differ from the ability to buy food?",
      "sources": [
        "body",
        "care",
        "digestion"
      ]
    },
    "body:pancreas": {
      "target": "systems:coverage",
      "prompt": "Pancreas · Sends digestive enzymes to the duodenum and hormones into blood. How would you measure continuity of diabetes care?",
      "sources": [
        "body",
        "care",
        "sugar"
      ]
    },
    "body:small-intestine": {
      "target": "systems:food",
      "prompt": "Small intestine · Absorbs most nutrients after chemical digestion. How does the ability to use nutrients differ from the ability to buy food?",
      "sources": [
        "body",
        "care",
        "digestion"
      ]
    },
    "body:large-intestine": {
      "target": "systems:food",
      "prompt": "Large intestine · Absorbs remaining water and compacts waste. How does the ability to use nutrients differ from the ability to buy food?",
      "sources": [
        "body",
        "care",
        "digestion"
      ]
    },
    "body:appendix": {
      "target": "systems:food",
      "prompt": "Appendix · Contains lymphoid tissue associated with gut immunity. How does the ability to use nutrients differ from the ability to buy food?",
      "sources": [
        "body",
        "care",
        "digestion"
      ]
    },
    "body:group-colon": {
      "target": "systems:food",
      "prompt": "Colon · Absorbs water and helps form stool. How does the ability to use nutrients differ from the ability to buy food?",
      "sources": [
        "body",
        "care",
        "digestion"
      ]
    },
    "body:group-salivary-glands": {
      "target": "systems:food",
      "prompt": "Salivary glands · Produce saliva to moisten food and begin digestion. How does the ability to use nutrients differ from the ability to buy food?",
      "sources": [
        "body",
        "care",
        "digestion"
      ]
    },
    "body:pituitary-gland": {
      "target": "systems:coverage",
      "prompt": "Pituitary gland · Releases hormones involved in growth, reproduction and water balance. How would you measure access to follow-up for an endocrine condition?",
      "sources": [
        "body",
        "care"
      ]
    },
    "body:pineal-gland": {
      "target": "systems:coverage",
      "prompt": "Pineal gland · Secretes melatonin in relation to the light–dark cycle. How would you measure access to follow-up for an endocrine condition?",
      "sources": [
        "body",
        "care"
      ]
    },
    "body:thyroid-gland": {
      "target": "systems:coverage",
      "prompt": "Thyroid gland · Produces hormones that regulate metabolic activity. How would you measure access to follow-up for an endocrine condition?",
      "sources": [
        "body",
        "care"
      ]
    },
    "body:parathyroid-glands": {
      "target": "systems:coverage",
      "prompt": "Parathyroid glands · Release parathyroid hormone to raise blood calcium. How would you measure access to follow-up for an endocrine condition?",
      "sources": [
        "body",
        "care"
      ]
    },
    "body:adrenal-glands": {
      "target": "systems:coverage",
      "prompt": "Adrenal glands · Release steroid hormones from the cortex and catecholamines from the medulla. How would you measure access to follow-up for an endocrine condition?",
      "sources": [
        "body",
        "care"
      ]
    },
    "body:thymus": {
      "target": "systems:purchase",
      "prompt": "Thymus · Supports maturation of T lymphocytes. What does an immunization budget measure about services, and what does it miss about immune function?",
      "sources": [
        "body",
        "care",
        "immunity"
      ]
    },
    "body:spleen": {
      "target": "systems:purchase",
      "prompt": "Spleen · Filters blood and removes aging red blood cells. What does an immunization budget measure about services, and what does it miss about immune function?",
      "sources": [
        "body",
        "care",
        "immunity"
      ]
    },
    "body:palatine-tonsils": {
      "target": "systems:purchase",
      "prompt": "Palatine tonsils · Sample material entering the throat through the mouth. What does an immunization budget measure about services, and what does it miss about immune function?",
      "sources": [
        "body",
        "care",
        "immunity"
      ]
    },
    "body:axillary-lymph-nodes": {
      "target": "systems:purchase",
      "prompt": "Axillary lymph nodes · Filter lymph from the upper limb and much of the breast. What does an immunization budget measure about services, and what does it miss about immune function?",
      "sources": [
        "body",
        "care",
        "immunity"
      ]
    },
    "body:uterus": {
      "target": "systems:coverage",
      "prompt": "Uterus · Supports implantation and development during pregnancy. How could distance and fees affect access to reproductive health services?",
      "sources": [
        "body",
        "care",
        "preg"
      ]
    },
    "body:ovaries": {
      "target": "systems:coverage",
      "prompt": "Ovaries · Develop and release oocytes and secrete ovarian hormones. How could distance and fees affect access to reproductive health services?",
      "sources": [
        "body",
        "care"
      ]
    },
    "body:uterine-tubes": {
      "target": "systems:coverage",
      "prompt": "Uterine tubes · Transport an oocyte toward the uterus and are the usual site of fertilization. How could distance and fees affect access to reproductive health services?",
      "sources": [
        "body",
        "care"
      ]
    },
    "body:testes": {
      "target": "systems:coverage",
      "prompt": "Testes · Produce sperm and testosterone. How could distance and fees affect access to reproductive health services?",
      "sources": [
        "body",
        "care"
      ]
    },
    "body:epididymides": {
      "target": "systems:coverage",
      "prompt": "Epididymides · Support sperm maturation and storage. How could distance and fees affect access to reproductive health services?",
      "sources": [
        "body",
        "care"
      ]
    },
    "body:ductus-deferentes": {
      "target": "systems:coverage",
      "prompt": "Ductus deferentes · Transport sperm from the epididymides toward the ejaculatory ducts. How could distance and fees affect access to reproductive health services?",
      "sources": [
        "body",
        "care"
      ]
    },
    "body:prostate": {
      "target": "systems:coverage",
      "prompt": "Prostate · Adds prostatic fluid to semen. How could distance and fees affect access to reproductive health services?",
      "sources": [
        "body",
        "care"
      ]
    },
    "body:seminal-vesicles": {
      "target": "systems:coverage",
      "prompt": "Seminal vesicles · Produce a fructose-rich component of semen. How could distance and fees affect access to reproductive health services?",
      "sources": [
        "body",
        "care"
      ]
    },
    "body:penis": {
      "target": "systems:coverage",
      "prompt": "Penis · Provides an outlet for urine and semen. How could distance and fees affect access to reproductive health services?",
      "sources": [
        "body",
        "care"
      ]
    },
    "body:group-breast": {
      "target": "systems:coverage",
      "prompt": "Mammary glands · Produce milk during lactation. How could distance and fees affect access to reproductive health services?",
      "sources": [
        "body",
        "care"
      ]
    },
    "body:group-vagina": {
      "target": "systems:coverage",
      "prompt": "Vagina · Forms a passage from the cervix to the exterior. How could distance and fees affect access to reproductive health services?",
      "sources": [
        "body",
        "care"
      ]
    },
    "body:skin": {
      "target": "systems:prevention",
      "prompt": "Skin · Forms a protective barrier, senses touch and helps control temperature. Which costs of heat exposure fall on workers and which fall on employers?",
      "sources": [
        "body",
        "care",
        "heat"
      ]
    },
    "link:canal": {
      "target": "systems:constraint",
      "prompt": "Compare vessel arrivals with the canal’s processing rate.",
      "sources": [
        "systems",
        "canal"
      ]
    },
    "link:flow": {
      "target": "systems:constraint",
      "prompt": "Compare throughput limits across the two examples.",
      "sources": [
        "systems",
        "canal",
        "flow"
      ]
    },
    "link:delta": {
      "target": "systems:boundary",
      "prompt": "Who lies downstream of a withdrawal decision?",
      "sources": [
        "systems",
        "delta"
      ]
    },
    "link:balance": {
      "target": "systems:stock",
      "prompt": "Which quantity accumulates when inputs exceed outputs?",
      "sources": [
        "systems",
        "delta",
        "kidney"
      ]
    },
    "link:evaporation": {
      "target": "systems:prevention",
      "prompt": "How could heat protection affect the time available for work?",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2",
        "water",
        "heat2"
      ]
    },
    "link:cooling": {
      "target": "systems:prevention",
      "prompt": "Which workplace costs could a heat policy prevent?",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2",
        "water",
        "heat2",
        "heat"
      ]
    },
    "link:water-conservation": {
      "target": "systems:balancing",
      "prompt": "Compare a response to water loss with a utility conservation rule.",
      "sources": [
        "systems",
        "adh",
        "kidney"
      ]
    },
    "link:himalayas": {
      "target": "systems:costs",
      "prompt": "Which terrain constraints raise the cost of delivering goods?",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "mountain"
      ]
    },
    "link:altitude": {
      "target": "systems:infrastructure",
      "prompt": "What extra planning does access to remote high-altitude settlements require?",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5",
        "transit",
        "high",
        "gas"
      ]
    },
    "link:pressure": {
      "target": "systems:boundary",
      "prompt": "Which environmental condition should a high-altitude transport plan include?",
      "sources": [
        "systems",
        "gas"
      ]
    },
    "link:fraction": {
      "target": "systems:boundary",
      "prompt": "Which variable would a model miss if it tracked oxygen percentage alone?",
      "sources": [
        "systems",
        "gas"
      ]
    },
    "link:oxygen": {
      "target": "systems:coverage",
      "prompt": "How could distance affect access to services at high altitude?",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2",
        "gas",
        "high"
      ]
    },
    "link:alveoli": {
      "target": "systems:spillover",
      "prompt": "Which health effects are missing from fuel prices?",
      "sources": [
        "env",
        "econbook",
        "gas"
      ]
    },
    "link:epo": {
      "target": "systems:delay",
      "prompt": "Why might a response to a changed environment take time?",
      "sources": [
        "systems",
        "epophys",
        "legacy2"
      ]
    },
    "link:red-cells": {
      "target": "systems:stock",
      "prompt": "What determines the number of cells present at a particular time?",
      "sources": [
        "systems",
        "epophys",
        "legacy2",
        "gas"
      ]
    },
    "link:homeostasis": {
      "target": "systems:balancing",
      "prompt": "How does feedback counter a disturbance?",
      "sources": [
        "systems",
        "legacy2"
      ]
    },
    "link:gradient": {
      "target": "systems:exchange",
      "prompt": "How do a physical gradient and a price difference differ as explanations for flows?",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2",
        "gas"
      ]
    },
    "link:route": {
      "target": "systems:infrastructure",
      "prompt": "Can a shorter journey widen access to work?",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5",
        "transit",
        "tokyo"
      ]
    },
    "link:representation": {
      "target": "systems:boundary",
      "prompt": "Which features of a transport network disappear from a simplified map?",
      "sources": [
        "systems",
        "tokyo",
        "eye"
      ]
    },
    "mind:opportunity-cost": {
      "target": "systems:scarcity",
      "prompt": "Would free water remove the scheduling constraint?",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global"
      ]
    },
    "mind:marginal-thinking": {
      "target": "systems:margin",
      "prompt": "Why might the average gain exaggerate the value of a third trip?",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global"
      ]
    },
    "mind:supply-and-demand": {
      "target": "systems:demand",
      "prompt": "Which change would alter purchases at every price?",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global"
      ]
    },
    "mind:price-elasticity": {
      "target": "systems:elasticity",
      "prompt": "What else might explain the fall in sales?",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global"
      ]
    },
    "mind:unintended-consequences": {
      "target": "systems:ceiling",
      "prompt": "Who loses out if workers cannot queue during the morning?",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global",
        "shortage"
      ]
    },
    "mind:economies-of-scale": {
      "target": "systems:scale",
      "prompt": "Why might the next expansion raise average cost?",
      "sources": [
        "econbook",
        "bank",
        "eco1",
        "global"
      ]
    },
    "mind:stocks-and-flows": {
      "target": "systems:gdp",
      "prompt": "What value does the sewing stage add?",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "mind:map-and-territory": {
      "target": "systems:real",
      "prompt": "What price information would you need for a whole economy?",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "mind:base-rates": {
      "target": "systems:basket",
      "prompt": "Why could both families face different inflation from the published average?",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "mind:compounding": {
      "target": "systems:inflation",
      "prompt": "What rate would bring prices back down?",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "mind:framing-effect": {
      "target": "systems:purchasing",
      "prompt": "Would a 20% wage rise protect every household?",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "mind:selection-bias": {
      "target": "systems:jobs",
      "prompt": "Which additional measure would help interpret that decline?",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "mind:second-order-thinking": {
      "target": "systems:fiscal",
      "prompt": "What changes if the road is needed for food deliveries?",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "mind:time-delays": {
      "target": "systems:monetary",
      "prompt": "Why might spending react at different speeds across households?",
      "sources": [
        "econbook",
        "bank",
        "inflation",
        "policy",
        "bank2",
        "econ3"
      ]
    },
    "mind:coordination-games": {
      "target": "systems:institutions",
      "prompt": "Which unwritten rule might defeat the written one?",
      "sources": [
        "polit",
        "nobel",
        "econbook"
      ]
    },
    "mind:zero-sum-and-positive-sum-games": {
      "target": "systems:power",
      "prompt": "How would a second buyer change the negotiation?",
      "sources": [
        "polit",
        "nobel",
        "econbook"
      ]
    },
    "mind:burden-of-proof": {
      "target": "systems:capture",
      "prompt": "What evidence would distinguish influence from ordinary consultation?",
      "sources": [
        "polit",
        "nobel",
        "econbook"
      ]
    },
    "mind:triangulation": {
      "target": "systems:accountability",
      "prompt": "What recourse exists if an agency ignores the results?",
      "sources": [
        "polit",
        "nobel",
        "econbook"
      ]
    },
    "mind:principal-agent-problem": {
      "target": "systems:agent",
      "prompt": "Which contract change could reward follow-through?",
      "sources": [
        "polit",
        "nobel",
        "econbook"
      ]
    },
    "mind:free-rider-problem": {
      "target": "systems:public",
      "prompt": "How does the warning differ from a limited supply of masks?",
      "sources": [
        "polit",
        "nobel",
        "econbook",
        "econ2"
      ]
    },
    "mind:prisoners-dilemma": {
      "target": "systems:collective",
      "prompt": "What agreement could make contributions credible?",
      "sources": [
        "polit",
        "nobel",
        "econbook"
      ]
    },
    "mind:counterfactual-thinking": {
      "target": "systems:colonial",
      "prompt": "Whose alternatives disappear from a decision recorded only in London?",
      "sources": [
        "polit",
        "nobel",
        "econbook",
        "bengal",
        "sen"
      ]
    },
    "mind:first-principles-thinking": {
      "target": "systems:entitlement",
      "prompt": "Which household loses access first when wages lag?",
      "sources": [
        "polit",
        "nobel",
        "econbook",
        "sen",
        "food"
      ]
    },
    "mind:feedback-loops": {
      "target": "systems:reinforcement",
      "prompt": "Where could reliable inventory reports weaken the loop?",
      "sources": [
        "systems"
      ]
    },
    "mind:margin-of-safety": {
      "target": "systems:buffer",
      "prompt": "What changes if demand doubles during the delay?",
      "sources": [
        "systems",
        "supplychain"
      ]
    },
    "mind:bottlenecks": {
      "target": "systems:constraint",
      "prompt": "Which rate must change to drain the queue?",
      "sources": [
        "systems"
      ]
    },
    "mind:premortem": {
      "target": "systems:redundancy",
      "prompt": "Which backup would protect against that common failure?",
      "sources": [
        "systems",
        "supplychain"
      ]
    },
    "mind:leverage-points": {
      "target": "systems:leverage",
      "prompt": "What outcome would show the intervention worked?",
      "sources": [
        "systems"
      ]
    },
    "mind:goodharts-law": {
      "target": "systems:goal",
      "prompt": "Which second measure could expose superficial success?",
      "sources": [
        "systems"
      ]
    },
    "mind:comparative-advantage": {
      "target": "systems:comparative",
      "prompt": "Could the second still make more coats per hour?",
      "sources": [
        "trade",
        "econbook",
        "econ4",
        "trade2"
      ]
    },
    "mind:fat-tails": {
      "target": "systems:pool",
      "prompt": "What if one event causes many claims together?",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2"
      ]
    },
    "mind:absence-of-evidence": {
      "target": "systems:hardship",
      "prompt": "Why might a household with no medical spending still lack access?",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2"
      ]
    },
    "mind:expected-value": {
      "target": "systems:prevention",
      "prompt": "Why might valuable prevention still increase total spending?",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2",
        "water"
      ]
    },
    "mind:adverse-selection": {
      "target": "systems:selection",
      "prompt": "How could automatic enrolment change the pool?",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2"
      ]
    },
    "mind:moral-hazard": {
      "target": "systems:copay",
      "prompt": "What information would distinguish those two effects?",
      "sources": [
        "care",
        "health",
        "insurance",
        "insurance2"
      ]
    },
    "mind:externalities": {
      "target": "systems:spillover",
      "prompt": "Which costs would enter a social comparison of fuels?",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "mind:tragedy-of-the-commons": {
      "target": "systems:commons",
      "prompt": "How could users check that agreed limits are respected?",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "mind:diminishing-marginal-returns": {
      "target": "systems:abatement",
      "prompt": "Why is the average cost a poor guide to the final unit?",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "mind:cobra-effect": {
      "target": "systems:incentive",
      "prompt": "How would you estimate water saved beyond existing plans?",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "mind:simpsons-paradox": {
      "target": "systems:distribution",
      "prompt": "Which neighbourhood breakdown would test the headline?",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "mind:falsifiability": {
      "target": "systems:monitor",
      "prompt": "What would verify that the hazard was removed?",
      "sources": [
        "env",
        "econbook"
      ]
    },
    "mind:status-quo-bias": {
      "target": "systems:default",
      "prompt": "How could you separate inertia from a preference for saving?",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "mind:availability-heuristic": {
      "target": "systems:salience",
      "prompt": "How would you redesign the comparison around money received?",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "mind:anchoring-effect": {
      "target": "systems:anchor",
      "prompt": "Which independent comparison would you seek?",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "mind:loss-aversion": {
      "target": "systems:loss",
      "prompt": "How could you test whether the starting point mattered?",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "mind:randomized-experiments": {
      "target": "systems:attention",
      "prompt": "How would you test the reminder without excluding hard-to-reach families?",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "mind:confirmation-bias": {
      "target": "systems:belief",
      "prompt": "What observation would challenge this model?",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "mind:bayesian-updating": {
      "target": "systems:trust",
      "prompt": "Why might trust take longer to rebuild than water quality?",
      "sources": [
        "beh",
        "econbook",
        "beh2"
      ]
    },
    "mind:path-dependence": {
      "target": "systems:resilience",
      "prompt": "Which recovery measure would reveal the sale’s delayed cost?",
      "sources": [
        "dev",
        "trade",
        "food",
        "econbook",
        "econ5"
      ]
    },
    "mind:value-of-information": {
      "target": "systems:intermediation",
      "prompt": "Which information gives the bank an advantage?",
      "sources": [
        "liq",
        "bank",
        "econbook",
        "crisis"
      ]
    }
  },
  "relations": [
    [
      "systems:scarcity",
      "mind:opportunity-cost",
      "Reasoning tool"
    ],
    [
      "systems:scarcity",
      "link:case-water",
      "Case for discussion"
    ],
    [
      "systems:tradeoff",
      "mind:opportunity-cost",
      "Reasoning tool"
    ],
    [
      "systems:tradeoff",
      "link:case-nepal",
      "Case for discussion"
    ],
    [
      "systems:margin",
      "mind:marginal-thinking",
      "Reasoning tool"
    ],
    [
      "systems:margin",
      "link:case-flint",
      "Case for discussion"
    ],
    [
      "systems:demand",
      "mind:supply-and-demand",
      "Reasoning tool"
    ],
    [
      "systems:demand",
      "link:case-bengal",
      "Case for discussion"
    ],
    [
      "systems:supply",
      "mind:supply-and-demand",
      "Reasoning tool"
    ],
    [
      "systems:supply",
      "link:case-ireland",
      "Case for discussion"
    ],
    [
      "systems:clearing",
      "mind:supply-and-demand",
      "Reasoning tool"
    ],
    [
      "systems:clearing",
      "link:case-bengal",
      "Case for discussion"
    ],
    [
      "systems:elasticity",
      "mind:price-elasticity",
      "Reasoning tool"
    ],
    [
      "systems:elasticity",
      "link:case-tobacco",
      "Case for discussion"
    ],
    [
      "systems:incidence",
      "mind:price-elasticity",
      "Reasoning tool"
    ],
    [
      "systems:incidence",
      "link:case-tobacco",
      "Case for discussion"
    ],
    [
      "systems:ceiling",
      "mind:unintended-consequences",
      "Reasoning tool"
    ],
    [
      "systems:ceiling",
      "link:case-bengal",
      "Case for discussion"
    ],
    [
      "systems:scale",
      "mind:economies-of-scale",
      "Reasoning tool"
    ],
    [
      "systems:scale",
      "link:case-water",
      "Case for discussion"
    ],
    [
      "systems:gdp",
      "mind:stocks-and-flows",
      "Reasoning tool"
    ],
    [
      "systems:gdp",
      "link:case-garments",
      "Case for discussion"
    ],
    [
      "systems:real",
      "mind:map-and-territory",
      "Reasoning tool"
    ],
    [
      "systems:real",
      "link:case-inflation",
      "Case for discussion"
    ],
    [
      "systems:basket",
      "mind:base-rates",
      "Reasoning tool"
    ],
    [
      "systems:basket",
      "link:case-bengal",
      "Case for discussion"
    ],
    [
      "systems:inflation",
      "mind:compounding",
      "Reasoning tool"
    ],
    [
      "systems:inflation",
      "link:case-inflation",
      "Case for discussion"
    ],
    [
      "systems:purchasing",
      "mind:framing-effect",
      "Reasoning tool"
    ],
    [
      "systems:purchasing",
      "link:case-bengal",
      "Case for discussion"
    ],
    [
      "systems:jobs",
      "mind:selection-bias",
      "Reasoning tool"
    ],
    [
      "systems:jobs",
      "link:case-ageing",
      "Case for discussion"
    ],
    [
      "systems:participation",
      "mind:map-and-territory",
      "Reasoning tool"
    ],
    [
      "systems:participation",
      "link:case-ageing",
      "Case for discussion"
    ],
    [
      "systems:fiscal",
      "mind:second-order-thinking",
      "Reasoning tool"
    ],
    [
      "systems:fiscal",
      "link:case-bengal",
      "Case for discussion"
    ],
    [
      "systems:deficit",
      "mind:stocks-and-flows",
      "Reasoning tool"
    ],
    [
      "systems:deficit",
      "link:case-inflation",
      "Case for discussion"
    ],
    [
      "systems:monetary",
      "mind:time-delays",
      "Reasoning tool"
    ],
    [
      "systems:monetary",
      "link:case-inflation",
      "Case for discussion"
    ],
    [
      "systems:institutions",
      "mind:coordination-games",
      "Reasoning tool"
    ],
    [
      "systems:institutions",
      "link:case-garments",
      "Case for discussion"
    ],
    [
      "systems:power",
      "mind:zero-sum-and-positive-sum-games",
      "Reasoning tool"
    ],
    [
      "systems:power",
      "link:case-garments",
      "Case for discussion"
    ],
    [
      "systems:capture",
      "mind:burden-of-proof",
      "Reasoning tool"
    ],
    [
      "systems:capture",
      "link:case-flint",
      "Case for discussion"
    ],
    [
      "systems:accountability",
      "mind:triangulation",
      "Reasoning tool"
    ],
    [
      "systems:accountability",
      "link:case-flint",
      "Case for discussion"
    ],
    [
      "systems:agent",
      "mind:principal-agent-problem",
      "Reasoning tool"
    ],
    [
      "systems:agent",
      "link:case-garments",
      "Case for discussion"
    ],
    [
      "systems:public",
      "mind:free-rider-problem",
      "Reasoning tool"
    ],
    [
      "systems:public",
      "link:case-smog",
      "Case for discussion"
    ],
    [
      "systems:collective",
      "mind:prisoners-dilemma",
      "Reasoning tool"
    ],
    [
      "systems:collective",
      "link:case-aral",
      "Case for discussion"
    ],
    [
      "systems:colonial",
      "mind:counterfactual-thinking",
      "Reasoning tool"
    ],
    [
      "systems:colonial",
      "link:case-bengal",
      "Case for discussion"
    ],
    [
      "systems:entitlement",
      "mind:first-principles-thinking",
      "Reasoning tool"
    ],
    [
      "systems:entitlement",
      "link:case-bengal",
      "Case for discussion"
    ],
    [
      "systems:earmark",
      "mind:unintended-consequences",
      "Reasoning tool"
    ],
    [
      "systems:earmark",
      "link:case-tobacco",
      "Case for discussion"
    ],
    [
      "systems:stock",
      "mind:stocks-and-flows",
      "Reasoning tool"
    ],
    [
      "systems:stock",
      "link:case-balance",
      "Case for discussion"
    ],
    [
      "systems:reinforcement",
      "mind:feedback-loops",
      "Reasoning tool"
    ],
    [
      "systems:reinforcement",
      "link:case-bengal",
      "Case for discussion"
    ],
    [
      "systems:balancing",
      "mind:feedback-loops",
      "Reasoning tool"
    ],
    [
      "systems:balancing",
      "link:case-balance",
      "Case for discussion"
    ],
    [
      "systems:delay",
      "mind:time-delays",
      "Reasoning tool"
    ],
    [
      "systems:delay",
      "link:case-ageing",
      "Case for discussion"
    ],
    [
      "systems:buffer",
      "mind:margin-of-safety",
      "Reasoning tool"
    ],
    [
      "systems:buffer",
      "link:case-suez",
      "Case for discussion"
    ],
    [
      "systems:constraint",
      "mind:bottlenecks",
      "Reasoning tool"
    ],
    [
      "systems:constraint",
      "link:case-circulation",
      "Case for discussion"
    ],
    [
      "systems:redundancy",
      "mind:premortem",
      "Reasoning tool"
    ],
    [
      "systems:redundancy",
      "link:case-water",
      "Case for discussion"
    ],
    [
      "systems:boundary",
      "mind:map-and-territory",
      "Reasoning tool"
    ],
    [
      "systems:boundary",
      "link:case-aral",
      "Case for discussion"
    ],
    [
      "systems:leverage",
      "mind:leverage-points",
      "Reasoning tool"
    ],
    [
      "systems:leverage",
      "link:case-garments",
      "Case for discussion"
    ],
    [
      "systems:goal",
      "mind:goodharts-law",
      "Reasoning tool"
    ],
    [
      "systems:goal",
      "link:case-ageing",
      "Case for discussion"
    ],
    [
      "systems:specialize",
      "mind:second-order-thinking",
      "Reasoning tool"
    ],
    [
      "systems:specialize",
      "link:case-garments",
      "Case for discussion"
    ],
    [
      "systems:comparative",
      "mind:comparative-advantage",
      "Reasoning tool"
    ],
    [
      "systems:comparative",
      "link:case-garments",
      "Case for discussion"
    ],
    [
      "systems:chain",
      "mind:map-and-territory",
      "Reasoning tool"
    ],
    [
      "systems:chain",
      "link:case-garments",
      "Case for discussion"
    ],
    [
      "systems:tariff",
      "mind:second-order-thinking",
      "Reasoning tool"
    ],
    [
      "systems:tariff",
      "link:case-garments",
      "Case for discussion"
    ],
    [
      "systems:quota",
      "mind:supply-and-demand",
      "Reasoning tool"
    ],
    [
      "systems:quota",
      "link:case-bengal",
      "Case for discussion"
    ],
    [
      "systems:costs",
      "mind:opportunity-cost",
      "Reasoning tool"
    ],
    [
      "systems:costs",
      "link:case-suez",
      "Case for discussion"
    ],
    [
      "systems:inventory",
      "mind:margin-of-safety",
      "Reasoning tool"
    ],
    [
      "systems:inventory",
      "link:case-suez",
      "Case for discussion"
    ],
    [
      "systems:diversify",
      "mind:premortem",
      "Reasoning tool"
    ],
    [
      "systems:diversify",
      "link:case-suez",
      "Case for discussion"
    ],
    [
      "systems:exchange",
      "mind:framing-effect",
      "Reasoning tool"
    ],
    [
      "systems:exchange",
      "link:case-nepal",
      "Case for discussion"
    ],
    [
      "systems:remit",
      "mind:marginal-thinking",
      "Reasoning tool"
    ],
    [
      "systems:remit",
      "link:case-nepal",
      "Case for discussion"
    ],
    [
      "systems:coverage",
      "mind:map-and-territory",
      "Reasoning tool"
    ],
    [
      "systems:coverage",
      "link:case-tobacco",
      "Case for discussion"
    ],
    [
      "systems:pool",
      "mind:fat-tails",
      "Reasoning tool"
    ],
    [
      "systems:pool",
      "link:case-garments",
      "Case for discussion"
    ],
    [
      "systems:prepay",
      "mind:selection-bias",
      "Reasoning tool"
    ],
    [
      "systems:prepay",
      "link:case-ageing",
      "Case for discussion"
    ],
    [
      "systems:hardship",
      "mind:absence-of-evidence",
      "Reasoning tool"
    ],
    [
      "systems:hardship",
      "link:case-tobacco",
      "Case for discussion"
    ],
    [
      "systems:purchase",
      "mind:principal-agent-problem",
      "Reasoning tool"
    ],
    [
      "systems:purchase",
      "link:case-ageing",
      "Case for discussion"
    ],
    [
      "systems:prevention",
      "mind:expected-value",
      "Reasoning tool"
    ],
    [
      "systems:prevention",
      "link:case-flint",
      "Case for discussion"
    ],
    [
      "systems:selection",
      "mind:adverse-selection",
      "Reasoning tool"
    ],
    [
      "systems:selection",
      "link:case-ageing",
      "Case for discussion"
    ],
    [
      "systems:copay",
      "mind:moral-hazard",
      "Reasoning tool"
    ],
    [
      "systems:copay",
      "link:case-tobacco",
      "Case for discussion"
    ],
    [
      "systems:rehabilitation",
      "mind:bottlenecks",
      "Reasoning tool"
    ],
    [
      "systems:rehabilitation",
      "link:case-garments",
      "Case for discussion"
    ],
    [
      "systems:nutrition",
      "mind:feedback-loops",
      "Reasoning tool"
    ],
    [
      "systems:nutrition",
      "link:case-inheritance",
      "Case for discussion"
    ],
    [
      "systems:spillover",
      "mind:externalities",
      "Reasoning tool"
    ],
    [
      "systems:spillover",
      "link:case-smog",
      "Case for discussion"
    ],
    [
      "systems:social",
      "mind:marginal-thinking",
      "Reasoning tool"
    ],
    [
      "systems:social",
      "link:case-mercury",
      "Case for discussion"
    ],
    [
      "systems:polluter",
      "mind:marginal-thinking",
      "Reasoning tool"
    ],
    [
      "systems:polluter",
      "link:case-smog",
      "Case for discussion"
    ],
    [
      "systems:permit",
      "mind:second-order-thinking",
      "Reasoning tool"
    ],
    [
      "systems:permit",
      "link:case-smog",
      "Case for discussion"
    ],
    [
      "systems:standard",
      "mind:goodharts-law",
      "Reasoning tool"
    ],
    [
      "systems:standard",
      "link:case-mercury",
      "Case for discussion"
    ],
    [
      "systems:commons",
      "mind:tragedy-of-the-commons",
      "Reasoning tool"
    ],
    [
      "systems:commons",
      "link:case-aral",
      "Case for discussion"
    ],
    [
      "systems:abatement",
      "mind:diminishing-marginal-returns",
      "Reasoning tool"
    ],
    [
      "systems:abatement",
      "link:case-smog",
      "Case for discussion"
    ],
    [
      "systems:incentive",
      "mind:cobra-effect",
      "Reasoning tool"
    ],
    [
      "systems:incentive",
      "link:case-aral",
      "Case for discussion"
    ],
    [
      "systems:distribution",
      "mind:simpsons-paradox",
      "Reasoning tool"
    ],
    [
      "systems:distribution",
      "link:case-flint",
      "Case for discussion"
    ],
    [
      "systems:monitor",
      "mind:falsifiability",
      "Reasoning tool"
    ],
    [
      "systems:monitor",
      "link:case-flint",
      "Case for discussion"
    ],
    [
      "systems:default",
      "mind:status-quo-bias",
      "Reasoning tool"
    ],
    [
      "systems:default",
      "link:case-ageing",
      "Case for discussion"
    ],
    [
      "systems:frame",
      "mind:framing-effect",
      "Reasoning tool"
    ],
    [
      "systems:frame",
      "link:case-flint",
      "Case for discussion"
    ],
    [
      "systems:salience",
      "mind:availability-heuristic",
      "Reasoning tool"
    ],
    [
      "systems:salience",
      "link:case-nepal",
      "Case for discussion"
    ],
    [
      "systems:norm",
      "mind:unintended-consequences",
      "Reasoning tool"
    ],
    [
      "systems:norm",
      "link:case-water",
      "Case for discussion"
    ],
    [
      "systems:anchor",
      "mind:anchoring-effect",
      "Reasoning tool"
    ],
    [
      "systems:anchor",
      "link:case-inflation",
      "Case for discussion"
    ],
    [
      "systems:horizon",
      "mind:time-delays",
      "Reasoning tool"
    ],
    [
      "systems:horizon",
      "link:case-ageing",
      "Case for discussion"
    ],
    [
      "systems:loss",
      "mind:loss-aversion",
      "Reasoning tool"
    ],
    [
      "systems:loss",
      "link:case-water",
      "Case for discussion"
    ],
    [
      "systems:attention",
      "mind:randomized-experiments",
      "Reasoning tool"
    ],
    [
      "systems:attention",
      "link:case-ireland",
      "Case for discussion"
    ],
    [
      "systems:belief",
      "mind:confirmation-bias",
      "Reasoning tool"
    ],
    [
      "systems:belief",
      "link:case-bengal",
      "Case for discussion"
    ],
    [
      "systems:trust",
      "mind:bayesian-updating",
      "Reasoning tool"
    ],
    [
      "systems:trust",
      "link:case-flint",
      "Case for discussion"
    ],
    [
      "systems:threshold",
      "mind:map-and-territory",
      "Reasoning tool"
    ],
    [
      "systems:threshold",
      "link:case-nepal",
      "Case for discussion"
    ],
    [
      "systems:gap",
      "mind:marginal-thinking",
      "Reasoning tool"
    ],
    [
      "systems:gap",
      "link:case-nepal",
      "Case for discussion"
    ],
    [
      "systems:gini",
      "mind:map-and-territory",
      "Reasoning tool"
    ],
    [
      "systems:gini",
      "link:case-nepal",
      "Case for discussion"
    ],
    [
      "systems:capital",
      "mind:opportunity-cost",
      "Reasoning tool"
    ],
    [
      "systems:capital",
      "link:case-garments",
      "Case for discussion"
    ],
    [
      "systems:food",
      "mind:first-principles-thinking",
      "Reasoning tool"
    ],
    [
      "systems:food",
      "link:case-bengal",
      "Case for discussion"
    ],
    [
      "systems:infrastructure",
      "mind:selection-bias",
      "Reasoning tool"
    ],
    [
      "systems:infrastructure",
      "link:case-garments",
      "Case for discussion"
    ],
    [
      "systems:mobility",
      "mind:expected-value",
      "Reasoning tool"
    ],
    [
      "systems:mobility",
      "link:case-nepal",
      "Case for discussion"
    ],
    [
      "systems:trap",
      "mind:feedback-loops",
      "Reasoning tool"
    ],
    [
      "systems:trap",
      "link:case-inheritance",
      "Case for discussion"
    ],
    [
      "systems:demography",
      "mind:base-rates",
      "Reasoning tool"
    ],
    [
      "systems:demography",
      "link:case-ageing",
      "Case for discussion"
    ],
    [
      "systems:resilience",
      "mind:path-dependence",
      "Reasoning tool"
    ],
    [
      "systems:resilience",
      "link:case-ireland",
      "Case for discussion"
    ],
    [
      "systems:intermediation",
      "mind:value-of-information",
      "Reasoning tool"
    ],
    [
      "systems:intermediation",
      "link:case-panic",
      "Case for discussion"
    ],
    [
      "systems:deposit",
      "mind:stocks-and-flows",
      "Reasoning tool"
    ],
    [
      "systems:deposit",
      "link:case-inflation",
      "Case for discussion"
    ],
    [
      "systems:maturity",
      "mind:time-delays",
      "Reasoning tool"
    ],
    [
      "systems:maturity",
      "link:case-panic",
      "Case for discussion"
    ],
    [
      "systems:liquidity",
      "mind:bottlenecks",
      "Reasoning tool"
    ],
    [
      "systems:liquidity",
      "link:case-panic",
      "Case for discussion"
    ],
    [
      "systems:solvency",
      "mind:margin-of-safety",
      "Reasoning tool"
    ],
    [
      "systems:solvency",
      "link:case-panic",
      "Case for discussion"
    ],
    [
      "systems:run",
      "mind:coordination-games",
      "Reasoning tool"
    ],
    [
      "systems:run",
      "link:case-panic",
      "Case for discussion"
    ],
    [
      "systems:compound",
      "mind:compounding",
      "Reasoning tool"
    ],
    [
      "systems:compound",
      "link:case-ageing",
      "Case for discussion"
    ],
    [
      "systems:realrate",
      "mind:framing-effect",
      "Reasoning tool"
    ],
    [
      "systems:realrate",
      "link:case-inflation",
      "Case for discussion"
    ],
    [
      "systems:collateral",
      "mind:fat-tails",
      "Reasoning tool"
    ],
    [
      "systems:collateral",
      "link:case-panic",
      "Case for discussion"
    ],
    [
      "systems:settlement",
      "mind:time-delays",
      "Reasoning tool"
    ],
    [
      "systems:settlement",
      "link:case-nepal",
      "Case for discussion"
    ],
    [
      "link:case-bengal",
      "geo:IND",
      "Place in context"
    ],
    [
      "link:case-bengal",
      "geo:BGD",
      "Place in context"
    ],
    [
      "link:case-bengal",
      "geo:GBR",
      "Place in context"
    ],
    [
      "link:case-bengal",
      "body:small-intestine",
      "Anatomy to explore"
    ],
    [
      "link:case-bengal",
      "mind:counterfactual-thinking",
      "Reasoning tool"
    ],
    [
      "link:case-bengal",
      "mind:supply-and-demand",
      "Reasoning tool"
    ],
    [
      "link:case-inheritance",
      "geo:IND",
      "Place in context"
    ],
    [
      "link:case-inheritance",
      "geo:BGD",
      "Place in context"
    ],
    [
      "link:case-inheritance",
      "body:pancreas",
      "Anatomy to explore"
    ],
    [
      "link:case-inheritance",
      "mind:correlation-and-causation",
      "Reasoning tool"
    ],
    [
      "link:case-inheritance",
      "mind:burden-of-proof",
      "Reasoning tool"
    ],
    [
      "link:case-smog",
      "geo:GBR",
      "Place in context"
    ],
    [
      "link:case-smog",
      "body:left-lung",
      "Anatomy to explore"
    ],
    [
      "link:case-smog",
      "body:right-lung",
      "Anatomy to explore"
    ],
    [
      "link:case-smog",
      "body:heart",
      "Anatomy to explore"
    ],
    [
      "link:case-smog",
      "link:alveoli",
      "Related reading"
    ],
    [
      "link:case-smog",
      "mind:externalities",
      "Reasoning tool"
    ],
    [
      "link:case-ireland",
      "geo:IRL",
      "Place in context"
    ],
    [
      "link:case-ireland",
      "geo:USA",
      "Place in context"
    ],
    [
      "link:case-ireland",
      "mind:margin-of-safety",
      "Reasoning tool"
    ],
    [
      "link:case-ireland",
      "mind:second-order-thinking",
      "Reasoning tool"
    ],
    [
      "link:case-tobacco",
      "geo:PHL",
      "Place in context"
    ],
    [
      "link:case-tobacco",
      "body:heart",
      "Anatomy to explore"
    ],
    [
      "link:case-tobacco",
      "body:left-lung",
      "Anatomy to explore"
    ],
    [
      "link:case-tobacco",
      "body:right-lung",
      "Anatomy to explore"
    ],
    [
      "link:case-tobacco",
      "mind:price-elasticity",
      "Reasoning tool"
    ],
    [
      "link:case-flint",
      "geo:USA",
      "Place in context"
    ],
    [
      "link:case-flint",
      "body:brain",
      "Anatomy to explore"
    ],
    [
      "link:case-flint",
      "body:left-kidney",
      "Anatomy to explore"
    ],
    [
      "link:case-flint",
      "body:right-kidney",
      "Anatomy to explore"
    ],
    [
      "link:case-flint",
      "mind:selection-bias",
      "Reasoning tool"
    ],
    [
      "link:case-flint",
      "mind:triangulation",
      "Reasoning tool"
    ],
    [
      "link:case-suez",
      "geo:EGY",
      "Place in context"
    ],
    [
      "link:case-suez",
      "link:canal",
      "Related reading"
    ],
    [
      "link:case-suez",
      "link:flow",
      "Related reading"
    ],
    [
      "link:case-suez",
      "mind:bottlenecks",
      "Reasoning tool"
    ],
    [
      "link:case-suez",
      "mind:bullwhip-effect",
      "Reasoning tool"
    ],
    [
      "link:case-circulation",
      "geo:EGY",
      "Place in context"
    ],
    [
      "link:case-circulation",
      "body:aorta",
      "Anatomy to explore"
    ],
    [
      "link:case-circulation",
      "body:heart",
      "Anatomy to explore"
    ],
    [
      "link:case-circulation",
      "link:flow",
      "Related reading"
    ],
    [
      "link:case-circulation",
      "mind:stocks-and-flows",
      "Reasoning tool"
    ],
    [
      "link:case-ageing",
      "geo:JPN",
      "Place in context"
    ],
    [
      "link:case-ageing",
      "mind:time-delays",
      "Reasoning tool"
    ],
    [
      "link:case-ageing",
      "mind:stocks-and-flows",
      "Reasoning tool"
    ],
    [
      "link:case-garments",
      "geo:BGD",
      "Place in context"
    ],
    [
      "link:case-garments",
      "mind:principal-agent-problem",
      "Reasoning tool"
    ],
    [
      "link:case-garments",
      "mind:goodharts-law",
      "Reasoning tool"
    ],
    [
      "link:case-aral",
      "geo:KAZ",
      "Place in context"
    ],
    [
      "link:case-aral",
      "geo:UZB",
      "Place in context"
    ],
    [
      "link:case-aral",
      "body:right-lung",
      "Anatomy to explore"
    ],
    [
      "link:case-aral",
      "body:left-lung",
      "Anatomy to explore"
    ],
    [
      "link:case-aral",
      "mind:tragedy-of-the-commons",
      "Reasoning tool"
    ],
    [
      "link:case-aral",
      "mind:unintended-consequences",
      "Reasoning tool"
    ],
    [
      "link:case-inflation",
      "geo:VEN",
      "Place in context"
    ],
    [
      "link:case-inflation",
      "mind:exponential-growth",
      "Reasoning tool"
    ],
    [
      "link:case-inflation",
      "mind:compounding",
      "Reasoning tool"
    ],
    [
      "link:case-water",
      "geo:SGP",
      "Place in context"
    ],
    [
      "link:case-water",
      "geo:MYS",
      "Place in context"
    ],
    [
      "link:case-water",
      "mind:margin-of-safety",
      "Reasoning tool"
    ],
    [
      "link:case-water",
      "mind:second-order-thinking",
      "Reasoning tool"
    ],
    [
      "link:case-balance",
      "geo:SGP",
      "Place in context"
    ],
    [
      "link:case-balance",
      "body:left-kidney",
      "Anatomy to explore"
    ],
    [
      "link:case-balance",
      "body:right-kidney",
      "Anatomy to explore"
    ],
    [
      "link:case-balance",
      "link:water-conservation",
      "Related reading"
    ],
    [
      "link:case-balance",
      "link:homeostasis",
      "Related reading"
    ],
    [
      "link:case-balance",
      "mind:feedback-loops",
      "Reasoning tool"
    ],
    [
      "link:case-mercury",
      "geo:JPN",
      "Place in context"
    ],
    [
      "link:case-mercury",
      "body:brain",
      "Anatomy to explore"
    ],
    [
      "link:case-mercury",
      "mind:externalities",
      "Reasoning tool"
    ],
    [
      "link:case-mercury",
      "mind:correlation-and-causation",
      "Reasoning tool"
    ],
    [
      "link:case-nepal",
      "geo:NPL",
      "Place in context"
    ],
    [
      "link:case-nepal",
      "link:himalayas",
      "Related reading"
    ],
    [
      "link:case-nepal",
      "mind:selection-bias",
      "Reasoning tool"
    ],
    [
      "link:case-nepal",
      "mind:opportunity-cost",
      "Reasoning tool"
    ],
    [
      "link:case-panic",
      "geo:USA",
      "Place in context"
    ],
    [
      "link:case-panic",
      "mind:coordination-games",
      "Reasoning tool"
    ],
    [
      "link:case-panic",
      "mind:feedback-loops",
      "Reasoning tool"
    ],
    [
      "link:case-bengal",
      "link:case-inheritance",
      "Historical context for a hypothesis"
    ],
    [
      "link:case-bengal",
      "link:case-ireland",
      "Compare access to food"
    ],
    [
      "link:case-suez",
      "link:case-circulation",
      "Analogy for flow"
    ],
    [
      "link:case-water",
      "link:case-balance",
      "Compare water regulation"
    ],
    [
      "link:case-smog",
      "link:case-aral",
      "Compare airborne exposure"
    ],
    [
      "link:case-mercury",
      "link:case-flint",
      "Compare contamination routes"
    ],
    [
      "link:case-ageing",
      "link:case-tobacco",
      "Compare health financing"
    ],
    [
      "link:case-inflation",
      "link:case-nepal",
      "Compare household buying power"
    ],
    [
      "link:case-panic",
      "link:case-suez",
      "Compare buffers under stress"
    ],
    [
      "link:case-garments",
      "link:case-flint",
      "Compare oversight"
    ],
    [
      "systems:entitlement",
      "systems:nutrition",
      "Food access and nutrition"
    ],
    [
      "systems:purchasing",
      "systems:entitlement",
      "Wages affect access"
    ],
    [
      "systems:exchange",
      "systems:remit",
      "Converts money sent home"
    ],
    [
      "systems:tradeoff",
      "systems:comparative",
      "Relative opportunity cost"
    ],
    [
      "systems:spillover",
      "systems:polluter",
      "Policy response"
    ],
    [
      "systems:run",
      "systems:reinforcement",
      "Reinforcing withdrawals"
    ],
    [
      "systems:liquidity",
      "systems:solvency",
      "Compare cash and equity"
    ],
    [
      "systems:prepay",
      "systems:pool",
      "Finances pooled care"
    ],
    [
      "systems:accountability",
      "systems:monitor",
      "Supports enforcement"
    ],
    [
      "systems:capital",
      "systems:participation",
      "Compare skills and labour supply"
    ],
    [
      "systems:real",
      "systems:realrate",
      "Adjust for prices"
    ],
    [
      "systems:default",
      "systems:prepay",
      "Enrolment design"
    ],
    [
      "systems:goal",
      "systems:agent",
      "Incentives in delegated work"
    ]
  ]
};
