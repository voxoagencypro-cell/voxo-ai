import type { LucideIcon } from "lucide-react";
import {
  Ban,
  Building2,
  CalendarCheck,
  Clock,
  Facebook,
  Globe,
  Instagram,
  Mail,
  Megaphone,
  MessageCircle,
  MessageSquare,
  Phone,
  Plus,
  RefreshCw,
  User,
  UserPlus,
  Users,
  UsersRound,
} from "lucide-react";
import type { ChannelOption, EmployeeRange, PriorityOption } from "@/lib/prospect-intake-types";

export const PRIORITY_CHIP_ICONS: Record<PriorityOption, LucideIcon> = {
  acquisition: UserPlus,
  ads: Megaphone,
  messages: MessageCircle,
  calls: Phone,
  appointments: CalendarCheck,
  followup: RefreshCw,
  organization: Clock,
  other: Plus,
};

export const CHANNEL_CHIP_ICONS: Record<ChannelOption, LucideIcon> = {
  phone: Phone,
  whatsapp: MessageCircle,
  instagram: Instagram,
  facebook: Facebook,
  sms: MessageSquare,
  email: Mail,
  website: Globe,
  other: Plus,
  none_yet: Ban,
};

export const EMPLOYEE_CHIP_ICONS: Record<EmployeeRange, LucideIcon> = {
  solo: User,
  "2-5": UserPlus,
  "6-10": Users,
  "11-50": UsersRound,
  "51-200": Building2,
  "200+": Building2,
};