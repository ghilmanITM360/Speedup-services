import React from 'react';
import { 
  Users, 
  TrendingUp, 
  ShieldCheck, 
  Handshake, 
  Rocket, 
  Heart, 
  Building2, 
  Factory, 
  Construction, 
  Warehouse, 
  Hospital, 
  GraduationCap, 
  Home, 
  ShoppingBag, 
  Award, 
  Zap, 
  Scale, 
  Eye, 
  Tag, 
  Clock, 
  RotateCcw, 
  CheckCircle, 
  Shield, 
  ClipboardCheck, 
  FileText, 
  Network, 
  UserCheck, 
  Settings, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter, 
  Megaphone, 
  Palette, 
  Globe, 
  Truck, 
  Building,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  ChevronRight,
  Info,
  Loader2,
  AlertCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { IconName } from '../types';

const iconMap: Record<string, React.ElementType> = {
  Users,
  TrendingUp,
  ShieldCheck,
  Handshake,
  Rocket,
  Heart,
  Building2,
  Factory,
  Construction,
  Warehouse,
  Hospital,
  GraduationCap,
  Home,
  ShoppingBag,
  Award,
  Zap,
  Scale,
  Eye,
  Tag,
  Clock,
  RotateCcw,
  CheckCircle,
  Shield,
  ClipboardCheck,
  FileText,
  Network,
  UserCheck,
  Settings,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Megaphone,
  Palette,
  Globe,
  Truck,
  Building,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  ChevronRight,
  Info,
  Loader2,
  AlertCircle,
  ChevronDown,
  ChevronUp
};

interface LucideIconProps extends Omit<React.SVGProps<SVGSVGElement>, 'ref'> {
  name: IconName;
  size?: number | string;
  color?: string;
  strokeWidth?: number | string;
}

const LucideIcon: React.FC<LucideIconProps> = ({ 
  name, 
  size = 24, 
  color = 'currentColor', 
  strokeWidth = 2,
  ...props 
}) => {
  const IconComponent = iconMap[name];

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in local iconMap. Please add it to LucideIcon.tsx`);
    return null;
  }

  return <IconComponent size={size} color={color} strokeWidth={strokeWidth} {...props} />;
};

export default React.memo(LucideIcon);
