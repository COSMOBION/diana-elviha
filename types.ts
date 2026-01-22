export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface InfoCardData {
  title: string;
  icon: string;
  content: (string | { text: string; hideIcon?: boolean })[];
  subtext?: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  hours: { day: string; time: string }[];
}