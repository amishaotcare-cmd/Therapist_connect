export const shortName = "Dr. Amisha";
export const fullName = `${shortName} Meshram`;
export const email = "amisha.otcare@gmail.com";
export const instagramHandle = "occupique";
export const instagramUrl = `https://www.instagram.com/${instagramHandle}/`;
export const homeVisitCity = "Nagpur";
export const languages = "Hindi, Marathi, and English";
export const sessionOptions = {
  home: `Home visit in ${homeVisitCity}`,
  online: "Online therapy",
};
const bookingMessage = `Hi ${shortName}, I'm interested in a consultation`;
export const whatsappBookingUrl = `https://wa.me/919372603538?text=${encodeURIComponent(bookingMessage)}`;

export const serviceGroups = [
  {
    id: "children",
    title: "Children",
    summary: "Getting dressed, holding a pencil, joining in play, and feeling more comfortable in busy places.",
    goals: [
      {
        title: "Handwriting and school activities",
        text: "We explore ways to make writing, drawing and classroom activities easier through meaningful tasks that develop hand skills, coordination and confidence.",
      },
      {
        title: "Sensory experiences and play",
        text: "We explore how sounds, textures, movement and different environments affect your child’s everyday experiences, and find ways to make play, transitions and daily activities more comfortable.",
      },
      {
        title: "Everyday self-care",
        text: "We break down activities like dressing, fastening buttons, eating and brushing teeth into manageable steps your child can practise and gradually become more independent with.",
      },
    ],
  },
  {
    id: "teens",
    title: "Adolescents",
    summary: "Planning schoolwork, navigating friendships, managing strong emotions, and building independent routines.",
    goals: [
      {
        title: "Attention and planning",
        text: "We explore strategies to organise assignments, break down projects, manage time and get started on tasks.",
      },
      {
        title: "Friendships and emotions",
        text: "We work on navigating social situations, recognising emotions and signs of overwhelm, and finding ways to communicate needs, take breaks and seek support.",
      },
      {
        title: "Independence and daily routines",
        text: "We build routines around goals that matter to you, whether that’s managing mornings, organising personal belongings or taking on more responsibilities at home.",
      },
    ],
  },
  {
    id: "adults",
    title: "Adults",
    summary: "Making everyday movements easier, supporting mental health, managing energy, and returning to work and other roles.",
    goals: [
      {
        title: "Movement and everyday activities",
        text: "We work on movement, strength, coordination and using everyday objects, with a focus on making activities like dressing, cooking and managing things around the home easier.",
      },
      {
        title: "Mental health and daily well-being",
        text: "We explore how stress, low mood, anxiety, overwhelm and changes in mental health affect everyday life. Together, we work on routines, coping strategies and reconnecting with activities that feel meaningful.",
      },
      {
        title: "Routines, energy and independence",
        text: "We look at everyday patterns, managing energy, planning activities and finding a balance between responsibilities, rest and things you enjoy.",
      },
      {
        title: "Returning to work and other roles",
        text: "Whether you’re recovering from an injury or navigating changes in your mental health, we explore ways to manage work, adapt tasks and gradually return to roles that matter to you.",
      },
    ],
  },
] as const;

export const approachIntro =
  "We choose an activity that matters to you or your child, work out which parts feel difficult, and practise together. As your needs change, we review what’s working and adjust the plan.";
