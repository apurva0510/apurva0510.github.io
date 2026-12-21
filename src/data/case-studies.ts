export type ArticleBlock = string
  | { kind: "callout"; text: string }
  | { kind: "code"; caption: string; code: string }
  | { kind: "flow"; caption: string; steps: { title: string; detail: string }[] }
  | { kind: "table"; caption: string; columns: string[]; rows: string[][] };

type Chapter = { title: string } & ({ paragraphs: string[] } | { blocks: ArticleBlock[] });

type CaseStudy = {
  published: string;
  // Existing retrospective stories use project dates; new stories default to publication dates.
  projectDate?: string;
  updated?: string;
  videoId?: string;
  video?: { youtubeId: string; title: string; caption: string };
  headline: string;
  subtitle: string;
  role?: string;
  opening: string[];
  stats?: { label: string; value: string }[];
  chapters: Chapter[];
};

export const caseStudies: Record<string, CaseStudy> = {
  "canadian-experience-machine": {
    "projectDate": "2026-12-11",
    "published": "2026-12-17",
    "video": {
      "youtubeId": "52TREg6TCmo",
      "title": "Watch Yellow Snow Surprise",
      "caption": "Final 30-second animation in C++17 and wxWidgets. Playback starts at 0:03 as Harold turns on Machine 1, triggers the yellow-snow machine at 0:18, and Sparty shuts it down at 0:27."
    },
    "headline": "Building a 2D animation studio and wiring two machines into it",
    "subtitle": "Hierarchical characters, keyframe tweening, an Observer-driven timeline, and two C++ snow machines sharing a 30-second scene.",
    "opening": [
      "In Yellow Snow Surprise, Harold reaches for a switch, a machine starts turning, and a snowblower sends snow across the scene while Sparty reacts nearby. Everything on screen runs inside a C++17 and wxWidgets desktop animation studio built across two stages of CSE 335: first building the scene editor and keyframe timeline from scratch, then plugging an independent mechanical-simulation library into it.",
      "When I dragged the playhead back, Harold had to return to his earlier pose and the snow he’d just released had to disappear. The editor already knew how to reset a character’s pose. I had to give the machines a way to rewind too."
    ],
    "chapters": [
      {
        "title": "Characters built from nested parts",
        "blocks": [
          "Harold, Sparty, and props like our MSU flag are each built as a tree of drawable parts. Attaching a hand to an arm means moving or rotating the arm automatically carries everything downstream, while keeping drawing order separate from attachment so a flag can sit behind Sparty's hand while still tracking his movement.",
          "Interactive editing meant reversing those transforms for mouse input. Dragging a rotated limb converts the screen delta back into the part's local angle. Clicking an image part reverses the transform and checks pixel transparency so empty PNG corners never steal a click, while polygon parts test against their transformed shape.",
          "To keep the canvas and timeline ruler in sync, the scene acts as an **Observer** subject. Whenever a part moves or the playhead scrubs, every registered view redraws automatically and unregisters cleanly when closed."
        ]
      },
      {
        "title": "A timeline that interpolates between keyframes",
        "blocks": [
          "Animating frame by frame would make a 30-second clip tedious to edit, so properties store keyframes along a `30 fps` timeline and linearly interpolate positions and angles between the surrounding keyframes.",
          "Every timeline scrub flows through one update path so the editor and timeline ruler stay aligned. Inserting or deleting keyframes in the middle of a sequence updates the surrounding keyframe indices right away so interpolation never jumps to the wrong interval."
        ]
      },
      {
        "title": "Plugging two machines into the same timeline",
        "blocks": [
          "To keep the mechanical library independent from the animation studio, the editor communicates through a narrow machine interface rather than reaching into motors or pulleys directly. Two drawable adapters place separate machines into the scene, each with its own position, scale, start and stop frames, and XML persistence.",
          {
            kind: "flow",
            caption: "How timeline frames drive the mechanical assemblies without coupling the libraries",
            steps: [
              { title: "Animation timeline", detail: "Scrubs scene frames and triggers each machine during its active window." },
              { title: "Machine adapter", detail: "Maps placement, scaling, hit testing, and XML settings across the boundary." },
              { title: "Motors & belts", detail: "Passes rotation from source to sink, scaling speed by pulley ratios." }
            ]
          },
          "Inside each machine, a motor produces rotation as time advances and passes it downstream from a source to a sink. Direct shafts preserve rotation speed, while belts scale speed according to the two pulley radii. On the first assembly, two belts and four pulleys drive a rotating flag and a white snowblower whose aim stays independent of the shaft powering its snow.",
          "The second assembly adds a custom blue motor, cooling vents, a yellow caution sign, and a right-facing snowblower with two simulation twists: each new snow particle has a **10%** chance of turning yellow and a **5%** per-update chance of growing wider as it falls."
        ]
      },
      {
        "title": "Backward seeking and XML persistence",
        "blocks": [
          {
            kind: "callout",
            text: "Scrubbing backward in an animation editor is where hidden state breaks first. Resetting a machine clears active snow and restores emission and random state deterministically so jumping back to an earlier frame looks the same every time."
          },
          "The editor saves each machine's placement, selection, and active frame bounds right inside the animation's XML file. After sorting out CMake and macOS compatibility fixes for GoogleTest, wide-string dialog literals, and native Open/Save dialogs, the final check recorded **50 passing tests** across both the animation application and machine library."
        ]
      },
      {
        "title": "Directing the 30-second finale",
        "blocks": [
          "For the final `30`-second movie, Harold switches the first machine on at `3` seconds and off at `12`, starts the yellow-snow machine at `15` seconds, and triggers Sparty's reaction and punch before Sparty shuts the second machine down at `24` seconds.",
          "Even with all that action, the entire 30-second animation only records **40** keyframe times; timeline tweening keeps the motion smooth between Harold and Sparty's gestures."
        ]
      }
    ]
  },
  "medical-image-classification": {
    "projectDate": "2026-12-18",
    "published": "2026-12-17",
    "headline": "Rebuilding a medical image classifier after a 12-hour timeout",
    "subtitle": "Four routed CNNs finished in 1h 44m on Kaggle and scored 78.31%, putting our team third out of 18 on the public leaderboard.",
    "opening": [
      "Our Michigan State CSE 404 team had to predict one of 14 coded labels for each `28 × 28` medical image. The dataset combined chest X-rays, retinal scans, and microscopy images: **320,464** training images, **68,666** validation images, and **68,685** unlabeled test images.",
      "Our ten-model ensemble scored **78.18%** on Kaggle’s public leaderboard, but one training attempt hit Kaggle’s **12-hour timeout**. I wanted a pipeline I could train end to end in an afternoon and still match or beat that score."
    ],
    stats: [
      { label: "Kaggle runtime", value: "1h 44m" },
      { label: "Final public leaderboard rank", value: "3rd of 18" }
    ],
    "chapters": [
      {
        "title": "What the flat CNN taught me",
        "blocks": [
          "I started with one CNN predicting all 14 labels. Class weighting improved recall for some rare classes, but overall validation accuracy fell from **70.92%** to **70.20%** in the five-epoch comparison. Residual models using SiLU, ReLU, and Leaky ReLU all scored higher than the original reference, with ReLU leading at **72.81%**.",
          "Holding the training budget at ten epochs and adding one-pixel translations lifted accuracy from **73.34%** to **73.97%**, which meant 436 more correct predictions, and that tuned flat residual baseline finished at **74.43%** overall. Yet two chest labels still accounted for roughly 5,300 errors. Inspecting the confusion matrix showed which mistakes persisted even as the headline score rose."
        ]
      },
      {
        "title": "Why route by image source",
        "blocks": [
          "Chest, retinal, and microscopy images look completely different. If a router could reliably identify the image source first, each specialist could focus on a smaller label space with its own resolution and augmentations. The risk is that a routing mistake rules out the true label before the specialist ever sees the image.",
          {
            kind: "flow",
            caption: "Routed hierarchy: identify the imaging modality first, then specialize",
            steps: [
              { title: "Source router", detail: "Custom residual CNN classifies chest vs. retinal vs. microscopy (99.99% val)." },
              { title: "Chest specialist", detail: "Native 28 × 28 residual CNN with fixed orientation." },
              { title: "Retinal & microscopy", detail: "ImageNet-initialized ResNet-18 specialists at 112 × 112 with multi-view TTA." }
            ]
          },
          "I tested a shared CNN with per-source heads (**73.71%**), a flat model paired with a chest specialist (**74.21%**), and a routed four-model hierarchy built purely from `28 × 28` residual CNNs without pretrained ResNet initialization (**75.36%**). Those runs proved the routed design was worth scaling."
        ]
      },
      {
        "title": "What the team ensemble cost to run",
        "blocks": [
          "Our ten-model team ensemble combined my residual CNN hierarchy, a teammate's ResNet and ConvNeXt models, and two Swin-Small specialists, blending probabilities per source across transformed views to reach **78.18%**.",
          "Training the two Swin-Small specialists used `224 × 224` inputs. A batch size of 64 ran out of memory on my Mac; a batch of 8 fit, but timing those batches projected roughly **23 hours** of compute just for those two specialists. That estimate gave me a concrete reason to engineer a lighter pipeline."
        ]
      },
      {
        "title": "Where I kept the extra capacity",
        "blocks": [
          "I kept my custom residual CNN router and native-resolution chest CNN, and fine-tuned separate ImageNet-initialized **ResNet-18** models at `112 × 112` for retinal and microscopy images after a `64 × 64` pilot lifted the routed pipeline to **76.63%**.",
          "At `112 × 112`, each view uses a quarter as many pixels as a `224 × 224` view. I kept the original `28 × 28` pixels in memory and resized each batch on the GPU. Loading the training and validation images up front took about **67 minutes** on Kaggle. Reusing them still paid off: the final notebook finished **35 minutes sooner** than my original four-model CNN hierarchy, about **25% less time** end to end.",
          "At inference, chest orientation stays fixed, retinal predictions average 2 views, and microscopy averages 8 orientations. The self-contained notebook trains the router for 5 epochs, chest and retinal specialists for 10 each, and microscopy for 12 before validating end to end."
        ]
      },
      {
        "title": "Results and what I learned",
        "blocks": [
          {
            kind: "table",
            caption: "Public Kaggle leaderboard scores for four submitted configurations.",
            columns: ["Architecture", "Accuracy"],
            rows: [
              ["Flat residual CNN", "74.43%"],
              ["Four-model 28 × 28 CNN hierarchy (from scratch)", "75.36%"],
              ["Ten-model team ensemble", "78.18%"],
              ["Four-model ResNet hierarchy", "**78.31%**"]
            ]
          },
          "The four-model notebook finished end to end on Kaggle in **1h 44m 26.5s** and exported predictions for all 68,685 test images. Its **78.31%** public score edged out our ensemble’s **78.18%** and placed our team **third out of 18** at the deadline.",
          "Microscopy accounted for about **85% of the net validation gain** over the original hierarchy on Kaggle. The chest model actually got 39 fewer images right. Seeing that split told me where the upgrade had helped and where the next experiment belonged.",
          {
            kind: "callout",
            text: "On local validation, the router made only 4 source errors (99.99% accuracy), while per-source accuracy was 69.34% for chest, 93.77% for retinal, and 75.37% for microscopy. Separating routing errors from specialist bottlenecks showed where the next experiment actually had leverage."
          }
        ]
      }
    ]
  },
  "traffic-aware-turtlebot": {
    "projectDate": "2026-12-16",
    "published": "2026-12-17",
    "headline": "Teaching a TurtleBot when to steer and when to stop",
    "subtitle": "Green tape, a cardboard box, a 250 × 250 px camera, and the ROS replay that turned a mysterious stop into a 2.5 cm experiment.",
    "opening": [
      "At `0:25` in the replay, a curved line shows where the TurtleBot wants to turn. Its speed is zero because there’s a cardboard box in the lane. You can see the box in the camera view and the return it leaves in the LiDAR panel.",
      "In another practice run, I lifted the box and the robot started moving, then stopped again. It could still see one strip of green tape. I built the system for Michigan State’s autonomous vehicles course, and that second stop sent me back through the recording to find where it had lost its steering target."
    ],
    "video": {
      "youtubeId": "2jC70K2XuBc",
      "title": "Watch the robot make the call",
      "caption": "Recorded forward practice run. Camera masks, sign boxes, targets, states, and velocity commands come from the ROS bag; the pursuit arc and LiDAR corridor are reconstructed from recorded targets and scans."
    },
    "chapters": [
      {
        "title": "The steering node can ask. The supervisor can say no.",
        "blocks": [
          "I split the driving loop into four ROS 2 nodes running on the course workstation while the TurtleBot 4 streams camera, LiDAR (`/scan`), and odometry over best-effort sensor QoS and executes velocity commands.",
          {
            kind: "flow",
            caption: "Four workstation nodes between onboard sensors and wheel commands",
            steps: [
              { title: "Perception & tracker", detail: "Segments tape on 250 × 250 frames and projects lane boundaries onto the floor." },
              { title: "Pure pursuit", detail: "Converts the moving floor target into a proposed linear and angular velocity." },
              { title: "Behavior supervisor", detail: "Checks LiDAR corridor, sign holds, and 0.50 s staleness before publishing." }
            ]
          },
          "Logging the **proposed** and **final** velocity commands side by side made debugging much faster. At `0:25`, pure pursuit is still outputting a clean turn command; the supervisor overrides it to zero because the LiDAR corridor is occupied, and enforces a `0.30 s` recovery dwell after any stop-sign hold clears so the robot does not chatter between moving and stopping."
        ]
      },
      {
        "title": "What one stripe and a cropped sign can tell you",
        "blocks": [
          "Through a narrow `250 × 250` RGB preview, a `yolo11n-seg` model (trained for 50 epochs on 276 training frames to **0.841** box mAP50 and **0.621** mask mAP50) segments green tape pixels, falling back to `416 px` at `0.30` confidence if `320 × 320` at `0.50` returns an empty mask. Using the calibrated camera model and pose at the image timestamp, each pixel becomes a ray intersected with the ground plane in meters.",
          "The tracker normally looks for a steering target about **0.75 m** ahead. At a bend, one tape boundary can slip out of view. I kept recent floor points in the odometry frame and transformed them back into the robot’s current frame as it turned. That let the tracker identify the remaining stripe and move **0.35 m** inward to recover a center target.",
          {
            kind: "code",
            caption: "Pure-pursuit curvature from the selected ground target (x, y) in the robot base frame.",
            code: "curvature = (2.0 * y) / (x * x + y * y)"
          },
          "Sign memory uses the same odometry trick. Depth comes from the detected bounding-box height `h`, focal length `f_y`, and the `0.07 m` printed sign height (`Z = f_y * H / h`), then saves into the odometry frame so the supervisor still triggers its 3-second hold at **0.30 m** even after the sign slides off the side of the frame.",
          {
            kind: "callout",
            text: "Edge-clipped boxes distort monocular depth: on the reverse run, as the sign clipped the edge of the frame, its predicted box height jumped from ~19 px to ~28 px, cutting estimated camera depth by roughly a third right before it left view."
          }
        ]
      },
      {
        "title": "The cutoff was 60 cm. The tape was just short.",
        "blocks": [
          "In one forward practice run, the robot resumed after I lifted the box and then immediately froze again. The tape mask still looked fine on screen, so why did the target vanish? The live log showed the visible projected stripe ending just short of the tracker's **0.60 m** recovery cutoff.",
          "My first offline ROS bag replay still found a target. Shortening the projected range by **2.5 cm** in replay exposed how fragile that threshold was. Once I allowed a fresh, unambiguous bearing match to pull the target as close as **0.55 m** and verified the change against our other recorded bags, the next physical run cleared the bend cleanly.",
          "Replay cannot test everything, though: a bag freezes the camera frames the robot originally saw, whereas changing steering changes the next frame in the real hallway."
        ]
      },
      {
        "title": "Practice passes, telemetry, and a tougher demo",
        "blocks": [
          {
            kind: "table",
            caption: "Key moments across the recorded forward and opposite-direction practice bags",
            columns: ["Run & time", "What the telemetry shows"],
            rows: [
              ["Forward · 0:25", "Valid lane target and pursuit arc, but LiDAR sees the box and holds speed at zero"],
              ["Reverse · 0:15", "Obstacle stop triggers cleanly approaching from the opposite end of the hall"],
              ["Reverse · 0:31", "LiDAR corridor is clear while the supervisor holds for the remembered stop sign"],
              ["Reverse · 0:47", "Tape ends, no valid target remains, and the supervisor halts at the course finish"]
            ]
          },
          "Both final practice passes (forward and reverse, using the exact same launch and settings) reached the end of the tape without manual steering corrections in **44.25 s** and **46.25 s**, with stop-sign holds of **3.05 s** and **3.00 s**.",
          "In the graded demo, the robot stopped autonomously for both the sign and the box, then stalled near the bend where I nudged it by hand to keep moving. Next, I would record a grid of starting poses and headings just before the bend, log the first frame where `lane_perception` drops its target, and compare the predicted masks against the projected ground traces to widen the recovery margin."
        ]
      }
    ]
},
  "intel-sustainability": {
    "projectDate": "2024-12-02",
    "published": "2026-11-05",
    "headline": "Choosing a data center region by looking beyond total power",
    "subtitle": "548,951 hourly grid records, Tableau null-handling quirks, and why the Northwest stood out for an Intel-sponsored siting analysis.",
    "opening": [
      "Where should a new data center go if its grid needs to support both heavy compute growth and sustainability? That was the brief behind an Intel-sponsored analytics project I built in Tableau through the Global Career Accelerator.",
      "Looking only at which region generates the most megawatt-hours gives the wrong answer. Recommending the **Northwest** meant pairing net surplus after demand with renewable share, hourly generation swings, and one subtle Tableau formula quirk hidden in the dataset."
    ],
    stats: [
      { label: "Hourly grid records", value: "548,951" },
      { label: "Balancing authorities", value: "63" },
      { label: "Northwest renewable share", value: "41.92%" }
    ],
    "chapters": [
      {
        "title": "Start with what is left after demand",
        "blocks": [
          "Across **548,951** hourly records covering **63** balancing authorities and **13** regional codes in 2022, five regions posted a net electricity surplus: **Mid-Atlantic**, **Northwest**, **Southwest**, **Central**, and **Southeast**.",
          "I built seven linked Tableau views comparing net production against regional supply and demand, source breakdowns, and hourly deltas so filters for region, source, and day/week/month time windows stayed synchronized across one dashboard."
        ]
      },
      {
        "title": "The energy mix and a null-handling catch",
        "blocks": [
          "Evaluating surplus alongside generation mix pushed the **Northwest** to the top: it delivered the second-largest net surplus while leading the country in renewable share (**41.92%**, anchored by hydropower), ahead of **Central (39.53%)** and **California (34.91%)**. Both Northwest and Central also relied on a renewable source as their single largest generator.",
          {
            kind: "table",
            caption: "Top regions by renewable share under the workbook's row-level formula",
            columns: ["Region", "Renewable share", "Key grid takeaway"],
            rows: [
              ["Northwest", "**41.92%**", "Second-largest net surplus + renewable hydro anchor"],
              ["Central", "39.53%", "Net surplus with renewable as #1 source"],
              ["California", "34.91%", "High renewable share, distinct hourly swings"]
            ]
          },
          {
            kind: "callout",
            text: "Row-level Tableau math only counted an hour when wind, solar, and hydro were all non-null. Treating missing source rows as zero instead pushes Northwest's renewable share to 52.25%, which is why reporting the exact formula alongside ~42% matters."
          }
        ]
      },
      {
        "title": "Reading time-series charts without fooling yourself",
        "blocks": [
          "Annual totals hide grid behavior. Splitting energy generated by source across 2022 showed how seasonal hydro and wind shifted month to month, while the hourly delta view tracked step-over-step growth (like California wind ramping from noon to 10 p.m., which shows upward momentum rather than peak absolute output).",
          "Just as important was keeping the recommendation honest about scope: regional generation surplus is a first-pass screening filter, not proof of local transmission headroom, permits, land contracts, or 24/7 carbon-free matching at a specific site."
        ]
      }
    ]
  },
  "grammy-web-analytics": {
    "projectDate": "2024-10-08",
    "published": "2026-11-05",
    "headline": "Did splitting Grammy.com into two sites help its audiences?",
    "subtitle": "2,827 daily Excel rows, 43× ceremony spikes, mobile lookups, and why a significant t-test still isn't an A/B test.",
    "opening": [
      "On February 1, 2022, the Recording Academy split Grammy.com and RecordingAcademy.com to serve fans and industry members separately. Using Excel on **2,342** daily Grammy.com rows and **485** RecordingAcademy.com rows, I had to decide whether keeping them apart actually worked.",
      "The catch was that the metrics did not agree. Pages per session rose and bounce rates dropped on both sites, yet average session duration on Grammy.com fell from `~103 s` to `~83 s`. A useful recommendation had to hold onto that contradiction."
    ],
    stats: [
      { label: "Ceremony traffic spike", value: "43×" },
      { label: "Post-split mobile share", value: "73.69%" },
      { label: "Daily rows analyzed", value: "2,827" }
    ],
    "chapters": [
      {
        "title": "Award nights were a different planet",
        "blocks": [
          "Before comparing before and after, a PivotTable across daily traffic made one confound impossible to ignore: the 13 labeled Grammy Awards days averaged **1.39 million** visitors compared to **32,388** across 2,329 regular days, a **43×** jump.",
          "Using an Excel `IF` boundary on February 1, 2022 separated pre-split Grammy.com traffic from the two focused sites so event-day spikes wouldn't quietly distort engagement averages."
        ]
      },
      {
        "title": "Compare behavior, not just raw traffic",
        "blocks": [
          "I used `GETPIVOTDATA` across four PivotTables to compute weighted pages per session (`total pageviews / total sessions`) and bounce rate (`bounced sessions / total sessions`) alongside unweighted daily session duration.",
          {
            kind: "table",
            caption: "Engagement before and after the February 1, 2022 website split",
            columns: ["Metric", "Combined site", "Grammy.com (after)", "RecordingAcademy.com (after)"],
            rows: [
              ["Pages per session", "1.86", "2.25", "2.78"],
              ["Bounce rate", "41.6%", "40.2%", "33.7%"],
              ["Avg. session duration", "~103 s", "~83 s", "~129 s"]
            ]
          },
          "Joining post-split mobile visits with `XLOOKUP` surfaced a **73.69%** mobile share (`15.58M` of `21.14M` visits), while the supplied American Music Awards benchmark showed longer sessions (`353 s`) alongside a much worse bounce rate (`54.31%`). A shorter visit on Grammy.com can mean a mobile fan found the winner or clip they wanted right away."
        ]
      },
      {
        "title": "Keep the recommendation and the stats caveats together",
        "blocks": [
          "I recommended keeping the sites separate based on higher interaction depth and lower bounce rates across both audiences, while keeping the shorter Grammy.com session time visible in the readout.",
          {
            kind: "callout",
            text: "Excel's Welch two-sample t-test on daily pages per session returned `t = 27.66` (`p ≈ 4.61e-103`, unweighted daily means of `1.5891` vs. `2.7834`). Even though the prompt labeled it an A/B test, comparing different calendar windows and sites is a before-and-after study, not a randomized rollout."
          }
        ]
      }
    ]
  },

  "airplane-rush": {
    "projectDate": "2026-10-04",
    "published": "2026-11-04",
    "headline": "Turning a crowded airplane into a co-op game",
    "subtitle": "How I shaped Airplane Rush around moving crew, optimistic multiplayer polling, atomic coin ledgers, and keeping a shared flight fun.",
    "opening": [
      "Handshake's Create a Multiplayer Game challenge gave me an excuse to build something I actually wanted to play with friends: a small group joining from their own phones or laptops and immediately having chaos to coordinate. An airplane cabin gave it a clean rule set: passengers want things, your crew only has two hands, and landing puts a hard clock on everything.",
      "**Airplane Rush** became a cooperative cabin-service game for **2 to 6 players**. You share a room code, haul water, coffee, snacks, and blankets down the aisle, and keep cabin satisfaction up before the flight lands. I directed the mechanics, controls, pacing, and progression using Codex for implementation."
    ],
    stats: [
      { label: "Players per room", value: "2 to 6" },
      { label: "Flight timer", value: "3 min" }
    ],
    "chapters": [
      {
        "title": "Physical movement and a tray that acts like a tray",
        "blocks": [
          "Working through object-oriented game design in CSE 335 got me thinking about entities and interactions outside of coursework (without reusing any class code). I wanted players physically moving crew sprites down aisles rather than clicking seats from a static dashboard. Carrying only **two items** turns every trip into a routing decision.",
          "For inventory controls, I cut out extra discard buttons or trash zones cluttering the cabin. Dragging a supply onto an occupied tray slot swaps it; dragging an item outside the tray drops it. Showing individual passenger satisfaction alongside the cabin average lets players spot who is about to boil over instead of guessing from one room-wide bar."
        ]
      },
      {
        "title": "Scaling the cabin without making players ragequit",
        "blocks": [
          "Early two-player rounds ended far too fast, so I anchored every flight to a shared **3-second** countdown and a full **3-minute** flight. As players advance, the cabin widens and changes how the crew has to split the floor.",
          {
            kind: "table",
            caption: "Cabin progression and pacing adjustments",
            columns: ["Layout stage", "Spatial change", "Balancing adjustment"],
            rows: [
              ["2 -> 3 -> 4 seats/row", "Single aisle, shorter service loops", "Gradual request ramp across the 3-min flight"],
              ["6 -> 9 seats/row", "Middle block and second aisle", "Extra passenger patience + softer expiry penalties"]
            ]
          },
          "Wider cabins already punish players with longer walks around the center block. Adjusting patience and trimming expiry penalties after watching early runs and simulations kept harder levels hectic instead of frustrating."
        ]
      },
      {
        "title": "Authoritative state over HTTP polling",
        "blocks": [
          "Instead of managing persistent WebSockets, the React 19 + TypeScript client sends player actions to Cloudflare-compatible routes backed by D1/SQLite and Drizzle, then polls an authoritative server room state roughly every **900 ms** with optimistic version checks.",
          "When two players serve the same row or mash rematch at the same millisecond, version checks keep room state consistent across everyone's screen without needing complex socket infrastructure."
        ]
      },
      {
        "title": "Cosmetic coins, atomic payouts, and an actual playtest",
        "blocks": [
          "To give groups a reason for another flight, I added persistent coins (`10` per flight, `5` per delivery, `20` extra per level clear), six cosmetic crew colors, four milestones, and a global leaderboard. Keeping unlocks strictly cosmetic ensures returning players never outperform first-time friends.",
          "Persistent rewards meant locking down edge cases: could landing or rematching pay out twice, or could a player buy a color they couldn't afford? An atomic reward ledger keys payouts per profile and round so duplicate claims fail cleanly, verified with local integration tests.",
          {
            kind: "callout",
            text: "Progress lives in an `HttpOnly` browser crew pass rather than full accounts. Clearing cookies starts a fresh pass, and completed-flight scores appear publicly on the leaderboard."
          },
          "Best of all, I sat down for a real session with a friend and we genuinely kept playing flight after flight. After spending weeks tuning rules and testing edge cases, watching someone actually have fun with it was the best signal I could ask for."
        ]
      }
    ]
  },
  "spartys-boots": {
    projectDate: "2026-11-03",
    published: "2026-11-04",
    "videoId": "gOyZ8aiECxw",
    "headline": "Wiring a circuit to make Sparty kick",
    "subtitle": "Building a Spartan take on Rocky’s Boots with a five-person team, and helping organize the work across six sprints.",
    "opening": [
      "Sparty’s Boots takes inspiration from Rocky’s Boots and gives the logic-circuit game a Michigan State theme. Products move down a conveyor, and the player builds a circuit to decide which ones Sparty should kick. A sensor can report a product’s properties, a beam detects its presence, and logic gates turn those signals into an action. Getting the right answer means getting the timing right, too.",
      "Our five-person team built it for CSE 335 using C++17 and wxWidgets. Over six sprints, I worked on the drawing and coordinate system, interactive wiring, SR and D flip-flops, and editing tools. I also helped plan tasks, coordinate changes to shared code, and review teammates’ work."
    ],
    "chapters": [
      {
        "title": "A puzzle you build before you run it",
        "paragraphs": [
          "Products combine shape, color, and sometimes content. The player connects sensor and beam outputs through gates, then into Sparty. Early puzzles use direct connections and combinational logic; later ones introduce memory through SR and D flip-flops. The circuit has to choose correctly as products reach the beam and pass the kicking point.",
          "The assignment supplied six levels to reproduce, and our team created two more. A teammate owned the custom-level tasks. The levels are defined in XML, separating their geometry, products, instructions, and scoring from the game code. That let the same system support progressively more involved puzzles."
        ]
      },
      {
        "title": "Getting five people’s work to fit together",
        "blocks": [
          "I helped break the assignment into work we could build in sequence. Drawing, window scaling, and level loading had to come first. Wiring depended on those foundations, and gameplay depended on the circuit working. We planned the sprints around that order, leaving the final stretch for integration and fixes.",
          "I took a turn as sprint lead and helped scope development and review tasks in Trello. In the later sprints, each person had two development tasks and two reviews. We included tests in the definition of done and tried to keep closely related classes with one owner, so it was clear who needed to agree on an interface.",
          "Most of my teammates were unfamiliar with Git, so I chose to keep us on a shared `main` branch rather than introduce several branches while they were learning. We divided the work by class and feature, agreed on ownership, and coordinated changes to common files. That division worked: we did not run into merge conflicts.",
          "I also reviewed level loading, scoring and progression, deletion, and the final interactions. If a gate disappeared but left connections behind, or a feature did not behave correctly in play, I asked for the specific fix before approving it. The review had to follow what happened in the game."
        ]
      },
      {
        "title": "Make clicks land where the player expects",
        "paragraphs": [
          "In Sprint 2, I connected the game to the window’s painting and resizing. Levels use virtual coordinates, so resizing the window should scale the scene without changing its layout. Mouse positions need the reverse conversion. I implemented both sides so an object drawn in one place could still be clicked there after a resize.",
          "In Sprint 4, I worked on gate pins, hit testing, and dragging wires from outputs to inputs. Pins needed to move with their gates. An output could connect to several inputs, but each input could have only one source. I checked reconnections, cancelled drags, and drops over empty space as well as successful connections. A player should be able to change their mind without leaving a broken wire behind."
        ]
      },
      {
        "title": "When the circuit needs to remember",
        "blocks": [
          "In Sprint 5, I implemented the SR and D flip-flops for the later levels. Their behavior depends on retained state: the SR gate can set, reset, or keep its output, while the D gate captures a value on a zero-to-one clock transition. The game also represents `Unknown` alongside `One` and `Zero`, so ordinary Boolean logic was not enough.",
          "Restarting a conveyor run needs to reset that state while preserving the player’s wires. Feedback circuits added another challenge because stored values and current signals have to be handled in the right order. A circuit can look correctly connected and still behave incorrectly if its state changes at the wrong point in the frame.",
          "The finished game updates each frame in a defined order: move products, sample detectors, evaluate the circuit, update Sparty, then score. That order matters because the circuit needs to respond to the product currently at the beam.",
          {
            kind: "flow",
            caption: "Frame update sequence",
            steps: [
              { title: "Move & sample", detail: "Move products down the belt, then sample detectors." },
              { title: "Evaluate circuit", detail: "Propagate signals through gates and flip-flops." },
              { title: "Sparty & score", detail: "Update Sparty on the beam signal, then score." }
            ]
          }
        ]
      },
      {
        "title": "Let players change their circuit",
        "paragraphs": [
          "For the final sprint, I added trash-bin deletion and a wire control-point view. Dragging a gate into the bin removes its connections and cancels any affected drag. Double-clicking an input pin disconnects its incoming wire, so the player can revise a circuit without restarting the level.",
          "The optional control-point view shows the actual Bézier points and guides used to draw wires. It gave us a way to inspect the geometry behind both established connections and the wire being dragged. I also worked through clipping behavior so drawing stayed within the playing area."
        ]
      },
      {
        "title": "Eight levels, completed and submitted",
        "blocks": [
          {
            kind: "callout",
            text: "Near the deadline, we tested full circuits and compared the gameplay with the instructor’s version. That caught issues isolated tests could miss: flip-flops needed to reset correctly on restart, feedback had to preserve the right state, and a kick animation had to actually kick the product."
          },
          "We completed and submitted the project. Final verification covered gameplay through Level 8, Windows animation, and a clean-checkout build. The November 2 build and test run reported **88 passing tests across 19 suites**.",
          "I came away with experience on both sides of a team project: writing the interactions and stateful gates, and helping organize the tasks and reviews needed to finish the game. Seeing all eight levels working together was the result of that shared effort."
        ]
      }
    ]
  },
  "argus": {
    projectDate: "2026-07-02",
    published: "2026-10-29",
    "headline": "My dad wanted to research AI infrastructure beyond Nvidia. So I built Argus.",
    "subtitle": "33 PostgreSQL tables, explainable pullback scoring, backtested signals, and why I killed my own return predictor.",
    "opening": [
      "Everyone already knew Nvidia. What my dad wanted to track was the rest of the AI buildout: the power utilities, cooling vendors, memory suppliers, and networking companies sitting underneath the data-center boom. Instead, his research lived across ten browser tabs of stock charts, SEC filings, news feeds, and scattered notes.",
      "That became **Argus**, a market intelligence platform built for two people: me as the engineer, and my dad as the daily user. It is deliberately not a trading app. Every day he opens it to scan theme watchlists, check why a stock pulled back, read filings, and pressure-test his own investment theses."
    ],
    stats: [
      { label: "Companies tracked", value: "53" },
      { label: "Data sources", value: "6" }
    ],
    "chapters": [
      {
        "title": "Six free feeds, zero manual tabs",
        "blocks": [
          "Argus runs on five scheduled GitHub Actions jobs that pull intraday prices (`yfinance`), SEC `10-K`/`10-Q`/`8-K` filings (`EDGAR`), macro series (`FRED`), earnings calendars, and news (`RSS` and `GDELT`) into a 33-table relational warehouse. To stay on free feeds without hitting rate limits, news ingestion queries broad infrastructure topics instead of polling ticker by ticker.",
          {
            kind: "flow",
            caption: "How raw market feeds become an explainable watchlist",
            steps: [
              { title: "Ingest & normalize", detail: "Scheduled jobs pull prices, filings, macro rates, and news into 33 tables." },
              { title: "Score & contextualize", detail: "Combine RSI, drawdown, peer multiples, and sector macro pressure." },
              { title: "Track human theses", detail: "Pair signals with bull/bear notes, conviction scores, and review timers." }
            ]
          },
          "Local development defaults to SQLite so anyone can run it without cloud setup, while the hosted app runs on Supabase PostgreSQL so concurrent refresh jobs and user sessions do not collide. A shared `safe_execute_query` wrapper reconciles type differences, and moving to PostgreSQL in CI caught a production crash where Postgres could not infer a nullable parameter type.",
          "Once my dad started opening the app daily, stale status alerts became a trust problem. A refresh job would fail, retry cleanly, and still leave an error banner up because the health query fetched the most recent failure instead of checking each job's latest run. Reversing the order with a `MAX(id)` subquery kept the history intact while clearing resolved warnings automatically.",
          {
            kind: "code",
            caption: "The job-health query. Selecting the latest run per job first stops resolved failures from sticking.",
            code: [
              "SELECT jr.job_name, jr.finished_at, jr.error_text",
              "FROM job_runs jr",
              "JOIN (",
              "    SELECT job_name, MAX(id) AS max_id",
              "    FROM job_runs",
              "    GROUP BY job_name",
              ") latest ON jr.id = latest.max_id",
              "WHERE jr.status = 'failed'",
              "ORDER BY jr.id DESC LIMIT 1;"
            ].join("\n")
          }
        ]
      },
      {
        "title": "Scoring pullbacks without hiding behind a black box",
        "blocks": [
          "The **Pullback Finder** ranks candidates using rules a human can actually inspect. It blends 52-week drawdown, RSI, and news sentiment with peer-relative valuation (`EV/Sales` and `Forward P/E` percentiles inside each theme) and a sector-aware macro penalty.",
          {
            kind: "table",
            caption: "How valuation and macro rules adjust a company's opportunity score",
            columns: ["Signal layer", "Condition", "Score impact"],
            rows: [
              ["Peer valuation", "Cheap (<=30th percentile in sector/theme)", "+5.0"],
              ["Peer valuation", "Stretched (>=70th percentile)", "-5.0"],
              ["Valuation + growth", "Stretched with zero or negative revenue growth", "-10.0"],
              ["Macro rate pressure", "High yields/CPI on Power, Utilities, or Data Centers", "-3 to -10"],
              ["Macro rate pressure", "Software, Semiconductors, and Cybersecurity", "0.0"]
            ]
          },
          "That macro split came directly from how the underlying businesses behave. Rising 10-year Treasury yields and core CPI squeeze debt-heavy utilities, grid operators, and data-center builders far harder than asset-light software or chip designers. Leaving software and semis untouched keeps rate-driven noise from burying good technical setups.",
          "I also learned to treat the tracked universe as product design, not static seed data. I carved out memory and semiconductors (`AVGO`, `MRVL`, `MU`, `MCHP`) into their own bucket, removed data-center REITs when they stopped fitting my dad's routine, and excluded speculative pre-revenue quantum names from the **AI Infra Core Index** so high-beta swings would not drown out structural trends."
        ]
      },
      {
        "title": "Backtesting the score and killing my own predictor",
        "blocks": [
          "Before trusting any ranking change, I built `backtest_scores.py` to simulate historical scores across 5-, 20-, and 60-day forward windows, spacing signals five trading days apart per ticker so overlapping alerts could not inflate results. Another pipeline maps cross-stock catalysts, like how Nvidia earnings move adjacent infrastructure names.",
          "I then tried training a random forest to predict 20-session outperformance against `QQQ`. Across 14,010 company-days, four date-ordered runs averaged **0.575 AUC**, and top-five daily hit rates fell to **36.4%** in the newest window. It was not good enough to put in front of a user, so I kept return prediction offline.",
          "Flipping the question to downside risk worked much better. On a 10-year backfill, a simple cutoff (annualized 20-day volatility at or below 35%) avoided a 10% drawdown over the next 20 sessions **80.6% to 89.0%** of the time across four windows, beating a shallow decision tree at similar coverage.",
          {
            kind: "callout",
            text: "Watchlists tags qualifying rows as `Lower observed risk` and abstains everywhere else. Knowing when not to score a stock mattered more than forcing every ticker into a prediction."
          }
        ]
      },
      {
        "title": "Fixing what daily use exposed",
        "blocks": [
          "A company can sit in multiple theme watchlists, and I originally stored `watch_status` on each membership row. Two lists could disagree about a decision the app treated as company-wide. Moving validation, synchronization, and history behind a single write path stopped contradictory edits before they hit the database.",
          "Checking that fix forced an uncomfortable look at the test suite. One Company Detail test silently swallowed render exceptions, while other tests just searched Python files for expected strings. I replaced them with behavior tests across real user flows (`589` passing locally, backed by PostgreSQL in CI), which immediately caught an import-time page render that local test ordering had masked.",
          "On the interface side, every Company Detail page pairs charts, filings, and peer multiples with **bull and bear theses**, a 1-to-5 conviction score, and an automatic flag whenever a thesis goes untouched for more than 90 days. A good research tool should remind you what you believed three months ago, not just what the stock closed at yesterday."
        ]
      },
      {
        "title": "Answering ad-hoc questions without bloating the app",
        "blocks": [
          "Not every research question deserves a permanent Streamlit page. To support one-off cross-table dives, I wired a read-only Supabase MCP server and three repo skills (`argus-opportunity-scan`, `argus-company-deep-dive`, and `argus-candidate-compare`) directly to the warehouse with freshness checks and strict read-only query limits.",
          "As a later side project, I also built [Argus Friend Brief](https://github.com/apurva0510/argus-friend-brief) ([live demo](https://argus-friend-brief.streamlit.app/)), running **Gemma 3 4B** locally through Ollama on a sanitized snapshot to summarize filings and metrics with strict citation-ID checks. Still, the core of Argus remains the eight-page warehouse and scoring workflow my dad opens every morning, continuously reshaped by what he asks to look at next."
        ]
      }
    ]
  },
  "spartahack-platform": {
    projectDate: "2026-08-05",
    published: "2026-10-29",
    "headline": "What happens after you hit Apply to SpartaHack?",
    "subtitle": "From 3,543 verified school domains to durable broadcast queues and QR check-in, here is how a hackathon application moves from saved draft to the door.",
    "opening": [
      "One early rule in our signup form looked obvious: ask for a school email and verify that it ends in `.edu`. That works right up until a real student from Toronto, Waterloo, or an international high school tries to register. Replacing that check with **3,543** verified school domains from Hipo and MLH (plus explicit exceptions) got me thinking about how many hidden assumptions sat between a student and event day.",
      "As Co-Director across Tech, Marketing, and Logistics, I led product direction and engineered the [SpartaHack platform](https://spartahack.com) on Next.js 16 and Convex with AI-assisted implementation. The core challenge was tracing one participant's journey end to end while keeping the backend reliable when applications, announcements, and event-day check-in all hit at once."
    ],
    "chapters": [
      {
        "title": "Follow one application from draft to QR badge",
        "blocks": [
          "An application is a state machine, not a one-shot form. Students autosave drafts, review everything before submitting, and may be sent back for revisions with a hard seven-day (or January 30) deadline. Resubmitting preserves their original application round (`early` or `regular`), because that round determines their RSVP deadline after acceptance.",
          {
            kind: "flow",
            caption: "How Convex enforces each stage of the participant lifecycle",
            steps: [
              { title: "Draft & review", detail: "Autosaved edits with verified school-domain and rate-limited OTP checks." },
              { title: "Round-locked RSVP", detail: "Revisions keep the original round, gating acceptance and Discord invites." },
              { title: "Door credential", detail: "Opaque QR badge + SH-ID checked against event entrance cutoffs." }
            ]
          },
          "Every transition is re-verified inside Convex mutations rather than trusting the browser. Even if an applicant submits from an old tab left open past a cutoff, the backend checks their round, deadline, and organizer status before writing anything. The same server gates lock project workspaces until hacking opens and require physical check-in before final submission."
        ]
      },
      {
        "title": "One account across multiple events",
        "blocks": [
          "Running Hacktoberfest x SpartaHack and Spartalytics alongside the flagship forced a clean split between **account-global records** and **event-scoped records**. Your login, 12-core achievement collection, and SpartaCoin wallet follow you across events, while applications, teams, check-in, and department-scoped staff access (`Operations`, `Tech`, `Logistics`, `Marketing`, `Finance`) stay isolated per event.",
          {
            kind: "table",
            caption: "Separating shared identity from event-specific operations",
            columns: ["Scope", "Owned records", "Guardrail"],
            rows: [
              ["Account-global", "Auth, achievements, SpartaCoin wallet, opt-outs", "Organizers never earn attendee discovery coins"],
              ["Event-scoped", "Applications, RSVP deadlines, teams, check-in", "Department leads invite only their own team"]
            ]
          }
        ]
      },
      {
        "title": "Queues at the door and in the inbox",
        "blocks": [
          "Event-day tools follow the rhythm of a physical line. Check-in keeps the volunteer's camera live and suppresses duplicate reads of the same QR code so a line keeps moving. Awarding SpartaCoins works the opposite way: scanning selects the attendee, and staff must explicitly confirm the amount and reason.",
          "Announcements have a different kind of queue. Blasting over a thousand recipients inside one request hits provider limits, so contact sync and **Resend** + **React Email** broadcasts run through durable Convex jobs that deduplicate batches, retry transient failures up to five times, recover stuck work, and preserve local opt-outs so a resync never re-subscribes someone.",
          {
            kind: "callout",
            text: "An organizer publishes an announcement once, and the durable queue handles retries, rate limits, and unsubscribe state across requests without stalling the app."
          }
        ]
      },
      {
        "title": "Built for the organizers who inherit it",
        "blocks": [
          "With **747** passing tests and live public and organizer workspaces already proven during Hacktoberfest, the technical foundation is ready ahead of SpartaHack 12's event-day rehearsal.",
          "Just as important for a student-run event, the repository treats architecture, authorization, and incident runbooks as part of the build so next year's directors can trace every state transition when something breaks on event weekend."
        ]
      }
    ]
  },
  "msu-isa-platform": {
    projectDate: "2026-09-29",
    published: "2026-10-29",
    "headline": "The attendance rule that reshaped our student organization’s software",
    "subtitle": "Row-level locks, multi-layer co-host boundaries, DST-safe digests, and one PostgreSQL platform for MSU ISA.",
    "opening": [
      "An early ISA meeting exposed a flaw in the portal I was building. To decide whether a missed meeting should put an affiliate organization's funding on hold, the software first needed to know which affiliates had been expected to attend. Recording who showed up only answered half the question.",
      "As ISA's Director of Technical Affairs, I led and built [msuisa.org](https://msuisa.org) on Next.js and Supabase PostgreSQL. Students see a fast public site to discover and register for events without creating an account, while ISA staff and affiliate representatives work inside an invite-only portal handling meetings, collaborations, funding, and check-in."
    ],
    "chapters": [
      {
        "title": "Take a snapshot before the meeting starts",
        "blocks": [
          "Creating a required meeting now snapshots every currently active affiliate so later membership changes cannot rewrite history. Once the meeting ends, staff get a one-hour grace period to fix mistakes before unrecorded affiliates become audited `ABSENT` rows and automatically flip `ACTIVE` funding eligibility to `ON_HOLD` (while `EXCUSED` absences leave eligibility untouched).",
          "Fixing an attendance error afterward does not silently unlock funding. An unconflicted ISA Admin has to explicitly reactivate the affiliate with a written reason, giving both Finance and the student organization an audit trail they can actually trace months later."
        ]
      },
      {
        "title": "One transaction from proposal to public event",
        "blocks": [
          "Affiliate collaboration and funding sit side by side without conflating one approval with the other. Collaborations have their own review; funding routes requests at a **$500** threshold between small and large paths, keeps **Approved amount (USD)** separate from the affiliate's original request, and gives Finance private internal notes that applicants never see.",
          {
            kind: "flow",
            caption: "How an approved affiliate proposal becomes a safe public draft",
            steps: [
              { title: "Affiliate proposal", detail: "Organization submits collaboration details and internal answers." },
              { title: "Events review", detail: "Staff approve or give feedback independently of any funding request." },
              { title: "Atomic SQL handoff", detail: "Transaction locks, creates/links one draft, and strips private answers." }
            ]
          },
          "Converting an approved proposal into an event draft runs inside a single PostgreSQL RPC. Retrying the request returns the same draft instead of creating duplicates, and only the title copies over so private answers and reviewer feedback never leak onto a public event page."
        ]
      },
      {
        "title": "Row locks, soft overflow, and database boundaries",
        "blocks": [
          "Event registration taught me to protect both concurrency and existing commitments. Staff can set an optional soft capacity (`1` to `100,000`) where submissions serialize on a row lock in PostgreSQL before counting completed registrations, preventing two simultaneous clicks from claiming the last standard seat. Later signups stay open as `Overflow`, duplicate retries preserve their original slot, and raising or lowering capacity never reclassifies people already on the roster.",
          {
            kind: "table",
            caption: "Permissions enforced across UI, Server Actions, and PostgreSQL",
            columns: ["Role", "Allowed scope", "Hard boundary"],
            rows: [
              ["Public attendee", "Event registration & QR check-in", "Event-scoped record only; never gets portal Auth"],
              ["Affiliate Co-host", "Assigned event roster & exports", "Cannot cancel event or assign global staff roles"],
              ["Finance / Events", "Reviews, walk-ins, private Finance notes", "Blocked on any disclosed conflict of interest"],
              ["System Admin", "Full inherited admin & audit authority", "Requires explicit DB-boundary inheritance checks"]
            ]
          },
          {
            kind: "callout",
            text: "Because server service clients bypass Supabase RLS, hiding a button in React wasn't security. When an overly strict SQL check blocked System Admins from confirming payments and creating meetings, the fix had to happen inside the database RPC itself."
          }
        ]
      },
      {
        "title": "Queues that respect daylight saving time and inboxes",
        "blocks": [
          "Instead of firing an email blast every time an event toggles live, an outbox schedules at most one **Upcoming events at ISA** digest around noon Eastern (sending full copy for one event or summaries for several, and skipping empty days), tested across daylight saving transitions and duplicate sends. Individual Resend calls share a `4/sec` throttle, and invite/recovery links render a human-confirmation step before exchanging one-time tokens so automated mail scanners cannot burn invitations.",
          "On event day, walk-in check-in lets staff add attendees right at the door (marking them `Walk-in` or jumping straight to their existing registration without turning them into portal users), with manager-only undo reasons and optional academic-level capture for CSV exports."
        ]
      },
      {
        "title": "Shipped for changing leadership",
        "blocks": [
          "Today [msuisa.org](https://msuisa.org) runs on automated CI/CD that applies PostgreSQL migrations before deploying prebuilt Vercel artifacts, backed by **443** application tests, **25** database test suites, and **41** browser authorization checks.",
          "Building for a student organization means your users turn over every year. The rules that stick are the ones encoded into database constraints, audit logs, and clear workflows rather than tribal knowledge."
        ]
      }
    ]
  },
  "farmx": {
    projectDate: "2024-10-01",
    published: "2026-10-29",
    "headline": "Getting a soil model out of a notebook in 24 hours",
    "subtitle": "At MHacks 2024, pivoting to Streamlit let us turn two Random Forest models into a live sustainability tool before the clock ran out.",
    "opening": [
      "Fertilizer overuse wastes money and hurts surrounding ecosystems, yet smaller or first-time farmers rarely have quick tools to sanity-check nitrogen or yield tradeoffs. At MHacks 2024, our team had **24 hours** to take soil and crop datasets out of static notebooks and put an interactive prediction tool in front of judges.",
      "I worked on the machine learning integration and Streamlit frontend, wiring saved `scikit-learn` models straight into a live app that won **Best Sustainability Track**."
    ],
    "chapters": [
      {
        "title": "Keep Python close to the page",
        "blocks": [
          "We started by testing a KivyMD app before realizing we were wasting precious hackathon hours maintaining a separate UI layer. Since all of our Pandas, NumPy, and `scikit-learn` pipelines already lived in Python, pivoting to **Streamlit** let us wire `pickle`-cached Random Forest models directly to interactive sliders and forms.",
          {
            kind: "flow",
            caption: "Two prediction paths inside the Streamlit app",
            steps: [
              { title: "Nitrogen model", detail: "Takes temperature, humidity, soil pH, and rainfall to estimate optimal N." },
              { title: "Yield projection", detail: "Compares output from crop type, weight, moisture, and harvested area." },
              { title: "Context & links", detail: "Pairs scatter and actual-vs-predicted plots with USDA soil resources." }
            ]
          },
          "For yield projection, we built a custom crop-moisture dataset alongside public NPK/soil data so visitors could compare how changing moisture or acreage shifted expected output right at the demo table."
        ]
      },
      {
        "title": "Give hackathon numbers honest context",
        "blocks": [
          "Rather than hiding behind single-number outputs, we surfaced scatterplots and actual-versus-predicted charts alongside links to USDA and soil-health guides so users could inspect model spread directly.",
          {
            kind: "callout",
            text: "A 24-hour prototype built on benchmark datasets is great for exploring sensitivity, not for prescribing real-world fertilizer without field validation, geographic soil maps, or sensor inputs."
          },
          "Winning Best Sustainability Track proved how much value comes from choosing a stack that gets working ML out of a notebook fast. I later followed up with dependency maintenance (upgrading Pillow and Streamlit and adding `6` rendering/smoke checks) to keep the [live demo](https://farmxneo.streamlit.app) healthy."
        ]
      }
    ]
  },
  "micro-foods-market": {
    projectDate: "2025-04-22",
    published: "2026-10-29",
    updated: "2026-11-05",
    "headline": "Learning service boundaries through a five-service marketplace",
    "subtitle": "Five Flask containers, three SQLite databases, JWT checks, and why localhost lies inside Docker Compose.",
    "opening": [
      "Micro Foods Market started as a CSE 380 backend assignment with no frontend to hide behind. The entire product lived inside HTTP requests, response contracts, and whichever service owned which piece of state.",
      "I built **five Flask microservices** connected through Docker Compose: `user`, `products`, `search`, `orders`, and `logs`. Tracing a single customer action from start to finish made distributed boundaries concrete in a way a monolith never did."
    ],
    "chapters": [
      {
        "title": "Five services, three databases",
        "blocks": [
          "Splitting responsibilities meant deciding which services owned persistent state and which ones only composed answers from neighbors. Giving `search` and `orders` their own duplicate product tables would defeat the point of separating services.",
          {
            kind: "table",
            caption: "Ownership and persistence across the five Flask services",
            columns: ["Service", "Responsibility", "Persistence"],
            rows: [
              ["`user`", "Registration, login, JWT verification", "SQLite"],
              ["`products`", "Catalog CRUD and pricing (employee-gated)", "SQLite"],
              ["`logs`", "Action audit trail and last-modified lookups", "SQLite"],
              ["`search`", "Catalog queries enriched with mod history", "Stateless (composes HTTP)"],
              ["`orders`", "Cart validation and total price calculation", "Stateless (composes HTTP)"]
            ]
          }
        ]
      },
      {
        "title": "Follow one search and one order across the wire",
        "blocks": [
          "Every request stitches multiple services together. When a customer searches for an item, `search` cannot answer alone; it fans out across three neighbors before replying.",
          {
            kind: "flow",
            caption: "How a single search request fans out across containers",
            steps: [
              { title: "1. Verify JWT", detail: "`search` asks `user` to validate the caller token." },
              { title: "2. Query catalog", detail: "Fetches matching items from `products` by name or category." },
              { title: "3. Enrich & log", detail: "Pulls last-modified history from `logs` and records the search." }
            ]
          },
          "Ordering exposes even tighter integration details. The `/order` endpoint verifies the caller, parses a JSON-encoded item list stored inside a form-data field (rather than a raw JSON request body), fetches live prices from `products`, logs the purchase, and returns the total formatted to two decimal places.",
          "Identity and permission also stay distinct: holding a valid JWT from `user` proves who you are, while creating or editing catalog rows requires an employee role check."
        ]
      },
      {
        "title": "Why localhost lies inside Docker Compose",
        "blocks": [
          "Running five containers on a shared Compose network makes internal vs. external addressing impossible to ignore. Inside the network, `search` calls `http://products` or `http://user` by service name; pointing at `localhost` only loops back into the same container. Exposed host ports exist strictly for external callers and test scripts.",
          "Adding reset endpoints let request-driven tests seed users, create products, search, place orders, and inspect logs from a clean baseline on every run.",
          {
            kind: "callout",
            text: "Every service boundary adds another response shape to unwrap, another network dependency, and another partial-failure path to guard against. That lesson carried straight into later multi-role platforms."
          }
        ]
      }
    ]
  },
  "celebrity-face-recognition": {
    projectDate: "2025-12-08",
    published: "2026-10-29",
    updated: "2026-11-05",
    "headline": "Learning to look beyond a classifier’s accuracy",
    "subtitle": "Fine-tuning AlexNet across 1,700 celebrity photos, 10-fold validation spread, and keeping claims tied to the saved code.",
    "opening": [
      "How far does a pretrained ImageNet model get when you ask it to tell **17** celebrity identities apart across only **1,700** photos? For CSE 402, I fine-tuned **AlexNet** in PyTorch instead of training a vision backbone from scratch.",
      "The saved run averaged **57.35%** accuracy. With nearly half of held-out predictions missing the mark, inspecting the variance across splits and reading what the saved notebook actually executed mattered just as much as training the network."
    ],
    stats: [
      { label: "Celebrity classes", value: "17" },
      { label: "Total dataset", value: "1,700 images" },
      { label: "10-fold mean accuracy", value: "57.35%" }
    ],
    "chapters": [
      {
        "title": "Give AlexNet a 17-way question",
        "blocks": [
          "I loaded AlexNet with pretrained ImageNet weights and swapped its final linear head for a 17-output classifier. Rather than freezing the early layers, the `Adam` optimizer (`lr = 0.0001`, batch size `16`, cross-entropy loss, `3` epochs per fold) updates all parameters so the representation adapts to faces.",
          {
            kind: "flow",
            caption: "Per-fold transfer-learning and evaluation loop",
            steps: [
              { title: "Preprocess", detail: "Resize to 224 × 224 and normalize with ImageNet channel statistics." },
              { title: "Fine-tune", detail: "Reset a fresh pretrained AlexNet per fold and train all weights for 3 epochs." },
              { title: "Evaluate", detail: "Run `eval()` without gradients on 170 held-out images and log confusion." }
            ]
          }
        ]
      },
      {
        "title": "Why one split would have lied",
        "blocks": [
          "Using shuffled 10-fold cross-validation (`KFold` with a fixed seed) trained each fold on `1,530` images and tested on `170`, collecting predictions across every fold into one confusion matrix.",
          {
            kind: "table",
            caption: "Saved 10-fold run metrics vs. single-fold training fit",
            columns: ["Measure", "Observed result"],
            rows: [
              ["10-fold mean accuracy", "**57.35%**"],
              ["Fold accuracy spread", "50.6% to 63.5%"],
              ["Fold 1 train loss", "2.31 -> 0.68 over 3 epochs"],
              ["Fold 1 held-out accuracy", "58.2%"]
            ]
          },
          "A single lucky split (`63.5%`) would have made the model look noticeably stronger than the full `50.6%` to `63.5%` spread, while Fold 1's falling training loss showed how quickly a fine-tuned network memorizes small classes without lifting generalization equally."
        ]
      },
      {
        "title": "Keep the report tied to the executable notebook",
        "blocks": [
          "Inspecting the repository closely surfaced two important boundaries: the notebook's print statement labels the run `LOOCV` even though the code executes 10-fold `KFold` without explicit stratification, and while the README discusses random flips, rotations, and color jitter, the saved executable notebook only runs resize, tensor conversion, and normalization.",
          {
            kind: "callout",
            text: "This is a closed-set 17-class classifier, not a general face-verification system. Keeping the documented claims tied to what the saved code actually ran mattered as much as the confusion matrix."
          }
        ]
      }
    ]
  }
};

export function getReadingMinutes(study: CaseStudy): number {
  const blocks = [...study.opening, ...study.chapters.flatMap((chapter) => "blocks" in chapter ? chapter.blocks : chapter.paragraphs)];
  const text = blocks.map((block) => {
    if (typeof block === "string") return block.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
    switch (block.kind) {
      case "callout": return block.text;
      case "code": return block.caption;
      case "flow": return [block.caption, ...block.steps.map(({ title, detail }) => `${title} ${detail}`)].join(" ");
      case "table": return [block.caption, ...block.columns, ...block.rows.flat()].join(" ");
    }
  }).join(" ");
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 220));
}

export function formatStudyDate(date: string): string {
  const monthOnly = date.length === 7;
  return new Intl.DateTimeFormat("en-US", { month: "short", ...(monthOnly ? {} : { day: "numeric" as const }), year: "numeric", timeZone: "UTC" }).format(new Date(`${date}${monthOnly ? "-01" : ""}T00:00:00Z`));
}
