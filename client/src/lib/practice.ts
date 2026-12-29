export const shortName = "Dr. Amisha";
export const fullName = `${shortName} Meshram`;
export const email = "amisha.otcare@gmail.com";
export const homeVisitCity = "Nagpur";
export const languages = "Hindi, Marathi, and English";
export const onlineServices =
  "Assessments, therapy sessions, parent and caregiver coaching, and follow-ups";
const bookingMessage = `Hi ${shortName}, I'm interested in a consultation`;
export const whatsappBookingUrl = `https://wa.me/919372603538?text=${encodeURIComponent(bookingMessage)}`;

export const serviceGroups = [
  {
    id: "children",
    title: "Children",
    summary: "Getting dressed, holding a pencil, joining in play, and feeling more comfortable in busy places.",
    goals: [
      { title: "Handwriting and school tasks", text: "We practise using pencils, scissors, and other classroom tools through activities that build hand strength and coordination." },
      { title: "Sensory needs and play", text: "We look at how sounds, textures, and movement affect your child and find ways to make play and transitions easier." },
      { title: "Everyday self-care", text: "We break tasks like fastening buttons, eating with a spoon, or brushing teeth into steps your child can practise at home." },
    ],
  },
  {
    id: "teens",
    title: "Teens",
    summary: "Planning schoolwork, navigating friendships, managing strong emotions, and building independent routines.",
    goals: [
      { title: "Attention and planning", text: "We try ways to keep track of assignments, break down projects, and get started on tasks." },
      { title: "Friendships and emotions", text: "We practise joining conversations, recognising signs of overwhelm, and choosing a way to take a break or ask for help." },
      { title: "Independence at home", text: "We build routines around goals you choose, such as packing for school or managing your morning with fewer reminders." },
    ],
  },
  {
    id: "adults",
    title: "Adults",
    summary: "Using your hands after an injury, managing personal care, and getting back to household tasks and work.",
    goals: [
      { title: "Hand and arm coordination", text: "We work on reaching, gripping, and handling everyday objects, from holding a cup to turning a key." },
      { title: "Personal care and home tasks", text: "We practise tasks like dressing or preparing a meal and explore ways to make them easier in your own space." },
      { title: "Returning to work", text: "We look at your work tasks and try adjustments to your workspace, posture, and daily schedule." },
    ],
  },
] as const;

export const approachIntro =
  "We choose an activity that matters to you or your child, work out which parts feel difficult, and practise together. As your needs change, we review what’s working and adjust the plan.";
