export const LEVELS = [
  { id: 'simple', label: 'Simple' },
  { id: 'moderate', label: 'Moderate' },
  { id: 'standard', label: 'Standard' },
];

// Icon descriptor array.  Each item is one of:
//   string          → <path d="..."/>
//   { C: [cx,cy,r]} → <circle> (stroked, fill none)
//   { c: [cx,cy,r]} → <circle> (filled, no stroke) — use for dot markers
//   { R: [x,y,w,h,rx]} → <rect>
// Rendered by GuideIcon in SelfLearn.jsx and Guides.jsx (28 × 28, viewBox 0 0 24 24).

export const GUIDES = [
  {
    id: 'what-is-a-period',
    title: 'What is a period?',
    icon: [
      'M12 2C8.5 7.5 6 11.5 6 15a6 6 0 0 0 12 0C18 11.5 15.5 7.5 12 2z',
    ],
    levels: {
      simple: [
        'A period is when blood comes from the body.',
        'It happens about once a month.',
        'It is normal. It is not an illness.',
      ],
      moderate: [
        'A period is a monthly bleed. It comes from the womb and leaves the body through the vagina.',
        'It usually lasts 3 to 7 days.',
        'It is a normal part of growing up.',
      ],
      standard: [
        'A period is the monthly shedding of the lining of the womb. Most people bleed for 3 to 7 days, and cycles usually come every 21 to 35 days.',
        'Cycles can be irregular in the first few years. Tracking the dates can help you spot patterns and prepare.',
      ],
    },
  },
  {
    id: 'period-pain',
    title: 'Helping with period pain',
    icon: [
      'M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26A4.5 4.5 0 1 0 14 14.76z',
    ],
    levels: {
      simple: [
        'Some people have a sore tummy in their period.',
        'A warm water bottle can help. Make it warm, not hot.',
        'Rest and a drink can help too.',
        'Tell a trusted adult if it hurts a lot.',
      ],
      moderate: [
        'Period pain is common. It is often felt in the tummy or back.',
        'A warm (not hot) water bottle, rest, and drinking water can help.',
        'Only give pain medicine if a doctor or pharmacist has said it is right for them.',
        'Get help if the pain is very bad or does not get better.',
      ],
      standard: [
        'Period cramps are common. Gentle heat, rest, light movement and fluids often help.',
        'Check heat packs on the skin to avoid burns. Give pain medicine only as advised by a doctor or pharmacist.',
        'Seek medical advice if pain is severe, suddenly worse, comes with fainting or a fever, or if bleeding is very heavy, such as soaking a pad every hour.',
      ],
    },
  },
  {
    id: 'changing-products',
    title: 'Changing a pad or period underwear',
    icon: [
      'M17 1l4 4-4 4',
      'M3 11V9a4 4 0 0 1 4-4h14',
      'M7 23l-4-4 4-4',
      'M21 13v2a4 4 0 0 1-4 4H3',
    ],
    levels: {
      simple: [
        'Wash your hands first.',
        'Take off the used pad.',
        'Wrap it up and put it in the bin.',
        'Put on a clean pad.',
        'Wash your hands again.',
      ],
      moderate: [
        'Wash your hands. Go somewhere private.',
        'Remove the used pad and wrap it in paper or the new pad wrapper. Put it in the bin, not the toilet.',
        'Stick a clean pad in the middle of your underwear.',
        'Wash your hands. Change every few hours, or when it feels wet.',
      ],
      standard: [
        'Wash your hands, then remove the used product in a private place. Wrap pads and put them in a bin; do not flush them.',
        'Place a clean pad centred in the underwear with the adhesive side down, or pull on a fresh pair of period underwear. Rinse used period underwear in cold water before washing.',
        'Change pads every 4 to 6 hours or sooner if full. Offer help in a respectful way and respect privacy.',
      ],
    },
  },
  {
    id: 'body-changing',
    title: 'My body is changing',
    icon: [
      { C: [12, 12, 4] },
      'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41',
    ],
    levels: {
      simple: [
        'My body is growing and changing.',
        'I might notice hair in new places.',
        'My breasts may start to grow.',
        'One day my period may start.',
        'These changes are normal and healthy.',
      ],
      moderate: [
        'During puberty, the body changes in many ways.',
        'You may notice hair growing on your body and underarms.',
        'Breasts may start to grow gradually.',
        'Periods usually start around age 12, but anywhere from about 8 to 16 can be normal.',
        'These changes happen at different times for different people, and that is okay.',
      ],
      standard: [
        'Puberty involves physical changes including body hair, breast development, widening hips and the start of menstruation.',
        'Periods usually begin around age 12, though anywhere from about 8 to 16 can be normal.',
        'Talking about these changes in advance helps the person feel prepared rather than startled. Use simple, clear language and answer questions honestly.',
      ],
    },
  },
  {
    id: 'period-kit',
    title: 'Getting ready for my period',
    icon: [
      'M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z',
      'M3 6h18',
      'M16 10a4 4 0 0 1-8 0',
    ],
    levels: {
      simple: [
        'A period kit helps me stay ready.',
        'I keep pads in my bag.',
        'Spare underwear is good to have.',
        'Wipes in a small bag help too.',
        'My helper can help me pack it.',
      ],
      moderate: [
        'A small bag can hold everything needed for a period.',
        'Put in some pads, a spare pair of underwear, and some wipes.',
        'Keep the bag in your school bag or handbag.',
        'Check the bag before going out and top it up when it is low.',
        'A helper can show you how to pack it.',
      ],
      standard: [
        'Keeping a small period kit in a bag reduces anxiety about unexpected periods.',
        'A basic kit might include two or three pads, a spare pair of underwear, wipes (used ones go in the bin, not the toilet), and a small disposable bag.',
        'Involve the person in choosing and packing the kit so it feels familiar and they know what everything is for.',
        'Review and restock the kit together regularly.',
      ],
    },
  },
  {
    id: 'staying-clean',
    title: 'Staying clean during my period',
    icon: [
      'M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5S13.5 5.5 13 3c-.5 2.5-2 4.9-4 6.5C7 11.1 5 13 5 15a7 7 0 0 0 7 7z',
      'M9 15.5l2 2 4-4',
    ],
    levels: {
      simple: [
        'I wash my hands before and after.',
        'I change my pad every few hours.',
        'I wash gently with warm water each day.',
        'Warm water is all I need.',
        'Staying clean helps me feel comfortable.',
      ],
      moderate: [
        'Change your pad every 4 to 6 hours, or sooner if it feels wet.',
        'Wash your hands before and after changing.',
        'Clean the area gently with warm water each day.',
        'You do not need soaps or sprays in that area.',
        'Wearing comfortable, clean underwear helps too.',
      ],
      standard: [
        'Good hygiene during a period involves changing pads every 4 to 6 hours or when full.',
        'Gentle cleansing with warm water is recommended; strong soaps and scented products are not needed and may cause irritation.',
        'Support the person to wash their hands before and after pad changes, and to change into clean underwear daily.',
        'Prompt pad changes help prevent discomfort and skin irritation.',
      ],
    },
  },
  {
    id: 'tracking',
    title: 'Tracking my period',
    icon: [
      { R: [3, 4, 18, 18, 2] },
      'M16 2v4M8 2v4M3 10h18',
      { c: [8, 15, 1] },
      { c: [12, 15, 1] },
      { c: [16, 15, 1] },
    ],
    levels: {
      simple: [
        'I can mark my period on a calendar.',
        'I note the day it starts.',
        'I note the day it stops.',
        'This helps me know when it comes.',
        'My helper can show me how.',
      ],
      moderate: [
        'Keeping track of your period helps you know when to expect it.',
        'On the first day of your period, mark it on a calendar or app.',
        'Note the last day too.',
        'After a few months you will start to see a pattern.',
        'Sharing your calendar with a trusted person can help them support you.',
      ],
      standard: [
        'Tracking periods helps identify cycle length and notice changes over time.',
        'A simple calendar, paper chart or app can be used to record start and end dates.',
        'Most cycles are 21 to 35 days. Irregular cycles in the first few years are common.',
        'Sharing a tracking chart with a doctor or nurse can be useful at appointments.',
      ],
    },
  },
  {
    id: 'feelings',
    title: 'Feelings during my period',
    icon: [
      { C: [12, 12, 10] },
      'M8 14s1.5 2 4 2 4-2 4-2',
      { c: [9, 9, 1.5] },
      { c: [15, 9, 1.5] },
    ],
    levels: {
      simple: [
        'I might feel tired during my period.',
        'I might feel sad or cross.',
        'These feelings are normal. They pass.',
        'Rest and calm things help me.',
        'I can tell someone how I feel.',
      ],
      moderate: [
        'It is common to feel tired, sad or irritable before or during a period.',
        'These feelings are caused by changes in the body and are normal.',
        'Resting, gentle movement and doing something calming can help.',
        'Eating regular meals and drinking water can help too.',
        'Tell a trusted person if the feelings are very strong or upsetting.',
      ],
      standard: [
        'Premenstrual and menstrual symptoms can include mood changes, fatigue, irritability and low mood.',
        'Simple strategies such as rest, hydration, light exercise and regular meals often help.',
        'If mood changes are severe, prolonged or affecting daily life, speak to a doctor.',
        'Validating the person\'s feelings and helping them name emotions can reduce distress.',
      ],
    },
  },
  {
    id: 'telling-someone',
    title: 'Telling someone how I feel',
    icon: [
      'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z',
    ],
    levels: {
      simple: [
        'I can tell someone when I hurt.',
        'I choose a person I trust.',
        'I say where it hurts.',
        'I say how much it hurts.',
        'It is always okay to ask for help.',
      ],
      moderate: [
        'When something hurts or feels wrong, it is important to tell a trusted person.',
        'You can use words, pictures or pointing to show where the pain is.',
        'Tell them if the pain is a little, medium or a lot.',
        'It is always okay to ask for help.',
        'Your feelings matter and people want to help you.',
      ],
      standard: [
        'People with intellectual disabilities may find it harder to describe pain clearly.',
        'Using a simple pain scale, body outline pictures and consistent vocabulary can help.',
        'Encourage the person to identify two or three trusted adults they can go to.',
        'Remind them regularly that asking for help is the right thing to do.',
      ],
    },
  },
  {
    id: 'going-to-doctor',
    title: 'Going to the doctor',
    icon: [
      { R: [3, 3, 18, 18, 3] },
      'M12 8v8M8 12h8',
    ],
    levels: {
      simple: [
        'The doctor wants to help me.',
        'I can bring someone I trust.',
        'The doctor may ask me questions.',
        'I can say if something hurts.',
        'I am safe at the doctor.',
      ],
      moderate: [
        'A doctor\'s visit can feel worrying. That is normal.',
        'You can bring a trusted person with you.',
        'The doctor will ask questions about how you feel.',
        'You can say "stop" or "I am uncomfortable" at any time.',
        'The doctor is there to help.',
      ],
      standard: [
        'Preparing the person for a doctor\'s visit reduces anxiety.',
        'It helps to explain who will be in the room, that the doctor may ask about pain or periods, and that they can speak up if uncomfortable.',
        'Using visual supports, social stories or role-play beforehand can be effective.',
        'The person should know they can always have a trusted support person with them.',
      ],
    },
  },
  {
    id: 'when-to-get-help',
    title: 'When to get help',
    icon: [
      'M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z',
      'M12 9v4',
      { c: [12, 17, 1] },
    ],
    levels: {
      simple: [
        'Some signs mean I need help quickly.',
        'Very bad pain is a sign.',
        'Very heavy bleeding is a sign.',
        'Feeling faint or sick is a sign.',
        'Tell a trusted adult straight away.',
      ],
      moderate: [
        'Most period symptoms are normal, but some signs need attention.',
        'Get help if the pain is very bad and does not get better.',
        'Get help if you are bleeding very heavily, such as soaking a pad in one hour.',
        'Get help if you feel faint, have a fever, or your period stops for several months.',
        'Tell a trusted adult or see a doctor if you notice these signs.',
      ],
      standard: [
        'Seek prompt medical attention if pain is severe and unresponsive to usual comfort measures, or if bleeding is very heavy (soaking a pad within an hour).',
        'Other symptoms warranting medical review include fainting, fever, periods stopping for three months or more, and any sudden changes in cycle or pain level.',
        'Never give medicines without medical advice.',
        'Carers should know the person\'s normal pattern so they can notice when something is different.',
      ],
    },
  },
];
