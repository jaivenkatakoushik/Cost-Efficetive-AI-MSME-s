
import { FC } from "react";
import { Home, Store, Hotel, Laptop, Building, BookOpen, Heart, Users, Truck, User } from "lucide-react";

type MSMECategory = {
  name: string;
  icon: JSX.Element;
  description: string;
};

const icons: { [key: string]: JSX.Element } = {
  Hotels: <Hotel size={36} className="text-primary" />,
  "Software Services": <Laptop size={36} className="text-primary" />,
  "Food Delivery": <Truck size={36} className="text-accent" />,
  "Healthcare Clinics": <Heart size={36} className="text-accent" />,
  "Book Stores": <BookOpen size={36} className="text-primary" />,
  "Beauty & Salons": <User size={36} className="text-accent" />,
  "Fitness Centers": <Users size={36} className="text-primary" />,
  "Pet Stores": <Store size={36} className="text-accent" />,
  "Educational Services": <Building size={36} className="text-primary" />,
  "Clothing Boutiques": <Store size={36} className="text-accent" />,
};

export const MSMECategoryCard: FC<MSMECategory> = ({ name, icon, description }) => (
  <div className="glass-card p-6 transition-transform hover:scale-105 duration-150 cursor-pointer flex flex-col items-center justify-between shadow-card fade-in">
    <div className="mb-3">{icon}</div>
    <div className="font-semibold text-lg text-gray-800">{name}</div>
    <div className="text-sm text-gray-600 mt-1 text-center">{description}</div>
  </div>
);

export const MSMECATEGORIES: MSMECategory[] = [
  {
    name: "Hotels",
    icon: icons["Hotels"],
    description: "Boost bookings & reputation with review insights.",
  },
  {
    name: "Software Services",
    icon: icons["Software Services"],
    description: "Automated feedback & engagement for software firms.",
  },
  {
    name: "Food Delivery",
    icon: icons["Food Delivery"],
    description: "Better delivery experience with AI review mining.",
  },
  {
    name: "Healthcare Clinics",
    icon: icons["Healthcare Clinics"],
    description: "Improve patient trust & loyalty via AI reviews.",
  },
  {
    name: "Book Stores",
    icon: icons["Book Stores"],
    description: "Analyze customer tastes. Promote bestsellers.",
  },
  {
    name: "Beauty & Salons",
    icon: icons["Beauty & Salons"],
    description: "Attract clients with AI-powered testimonials.",
  },
  {
    name: "Fitness Centers",
    icon: icons["Fitness Centers"],
    description: "Increase retention with member sentiment analytics.",
  },
  {
    name: "Pet Stores",
    icon: icons["Pet Stores"],
    description: "Enhance service based on customer feedback.",
  },
  {
    name: "Educational Services",
    icon: icons["Educational Services"],
    description: "Highlight teaching quality & get real insights.",
  },
  {
    name: "Clothing Boutiques",
    icon: icons["Clothing Boutiques"],
    description: "Drive sales with curated customer reviews.",
  },
];
