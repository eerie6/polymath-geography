// Generated from pathways/*.json by learning_graph.py
window.treePaths = {
  "nodes": {
    "link:canal": {
      "name": "Canal locks",
      "study": "geo:PAN",
      "requires": [
        "geo:PAN"
      ],
      "text": "Locks move ships between water levels in the Panama Canal. Each cycle takes time, limiting the number of ships that can pass."
    },
    "link:flow": {
      "name": "Flow limits",
      "study": "mind:bottlenecks",
      "requires": [
        "link:canal",
        "body:aorta",
        "mind:bottlenecks"
      ],
      "text": "A narrow passage can limit flow. Blood vessels, unlike canal locks, deform and respond to pressure. The comparison has limits."
    },
    "link:delta": {
      "name": "River delta",
      "study": "geo:BGD",
      "requires": [
        "geo:BGD"
      ],
      "text": "Large parts of Bangladesh lie on a low delta. Inflow, drainage and the amount of water already present all affect flooding."
    },
    "link:balance": {
      "name": "Water balance",
      "study": "mind:stocks-and-flows",
      "requires": [
        "body:urinary-bladder",
        "mind:stocks-and-flows",
        "link:delta"
      ],
      "text": "A floodplain and a bladder both store water-based fluid. The analogy is about accounting for flows. The bladder has muscular and neural controls a floodplain lacks."
    },
    "link:evaporation": {
      "name": "Evaporation",
      "study": "body:skin",
      "requires": [
        "body:skin"
      ],
      "text": "When sweat evaporates, it takes heat away from skin. In very humid air, less sweat can evaporate under otherwise equal conditions."
    },
    "link:cooling": {
      "name": "Temperature control",
      "study": "mind:feedback-loops",
      "requires": [
        "link:evaporation",
        "mind:feedback-loops",
        "geo:EGY"
      ],
      "text": "On a hot day, rising body temperature can trigger sweating. Cooling reduces the need for further sweating. This is negative feedback."
    },
    "link:water-conservation": {
      "name": "Water conservation",
      "study": "body:left-kidney",
      "requires": [
        "body:left-kidney"
      ],
      "text": "After sweating, the fluid in your blood can become more concentrated. The brain responds by increasing thirst and the release of vasopressin. This hormone helps the kidneys return more water to the blood, so you produce less urine. As the concentration returns toward normal, the signal weakens. This is negative feedback."
    },
    "link:himalayas": {
      "name": "Himalayas",
      "study": "geo:NPL",
      "requires": [
        "geo:NPL"
      ],
      "text": "The Himalayas run through northern Nepal. The southern Terai is a low plain, so two people in Nepal can live at very different elevations."
    },
    "link:altitude": {
      "name": "High altitude",
      "study": "geo:NPL",
      "requires": [
        "link:himalayas"
      ],
      "text": "Elevation is height above sea level. Climbing a mountain leaves less atmosphere overhead."
    },
    "link:pressure": {
      "name": "Air pressure",
      "study": "geo:NPL",
      "requires": [
        "link:altitude"
      ],
      "text": "Air has weight. Higher up, there is less air pressing down from above, so pressure generally falls."
    },
    "link:fraction": {
      "name": "Oxygen fraction",
      "study": "geo:NPL",
      "requires": [
        "link:altitude"
      ],
      "text": "At ordinary mountain elevations, oxygen is still about 21% of dry air. A fixed percentage can represent a smaller amount."
    },
    "link:oxygen": {
      "name": "Lower oxygen pressure",
      "study": "geo:NPL",
      "requires": [
        "link:pressure",
        "link:fraction"
      ],
      "text": "Multiply the oxygen fraction by total air pressure to find oxygen’s partial pressure. Lower pressure at the same fraction means less oxygen pressure."
    },
    "link:alveoli": {
      "name": "Alveoli",
      "study": "body:left-lung",
      "requires": [
        "body:left-lung"
      ],
      "text": "The lungs contain tiny air sacs called alveoli. Oxygen crosses their thin walls to reach nearby blood capillaries."
    },
    "link:epo": {
      "name": "Erythropoietin",
      "study": "body:left-kidney",
      "requires": [
        "body:left-kidney"
      ],
      "text": "When oxygen supply to kidney tissue is low, the kidneys can release more erythropoietin (EPO). This hormone stimulates red cell production in bone marrow over time."
    },
    "link:red-cells": {
      "name": "Red blood cells",
      "study": "body:heart",
      "requires": [
        "link:alveoli",
        "link:epo"
      ],
      "text": "Hemoglobin inside red blood cells binds oxygen at the lungs. More red cells can increase oxygen-carrying capacity. This adjustment takes time."
    },
    "link:homeostasis": {
      "name": "Homeostasis",
      "study": "mind:feedback-loops",
      "requires": [
        "link:red-cells",
        "mind:feedback-loops",
        "link:oxygen"
      ],
      "text": "When tissue oxygen supply recovers, the stimulus to make EPO falls. This balancing response helps maintain stable internal conditions. It cannot fully offset every altitude."
    },
    "link:gradient": {
      "name": "Pressure difference",
      "study": "body:left-lung",
      "requires": [
        "link:alveoli"
      ],
      "text": "Oxygen normally diffuses from the higher oxygen partial pressure in the alveoli to the lower one in arriving blood."
    },
    "link:route": {
      "name": "Reading a map",
      "study": "geo:JPN",
      "requires": [
        "geo:JPN"
      ],
      "text": "A schematic map of Tokyo’s rail lines helps riders find transfers. Its spacing can distort the actual distance between stations."
    },
    "link:representation": {
      "name": "Representation",
      "study": "mind:map-and-territory",
      "requires": [
        "link:route",
        "body:brain",
        "mind:map-and-territory"
      ],
      "text": "Visual signals travel through the optic nerves to the brain. When we read a transit diagram, we use a simplified representation and can mistake its layout for physical distance."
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
  ]
};
