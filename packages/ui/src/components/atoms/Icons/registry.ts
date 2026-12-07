import type { ComponentType, SVGProps } from 'react';
import * as material from './material';
import * as social from './social';
import * as specialty from './specialty';

export const ICONS = {
  add: material.AddIcon,
  'arrow-forward': material.ArrowForwardIcon,
  bookmark: material.BookmarkIcon,
  check: material.CheckIcon,
  'check-circle': material.CheckCircleIcon,
  'chevron-left': material.ChevronLeftIcon,
  'chevron-right': material.ChevronRightIcon,
  close: material.CloseIcon,
  dentistry: material.DentistryIcon,
  document: material.DocumentIcon,
  download: material.DownloadIcon,
  'expand-more': material.ExpandMoreIcon,
  family: material.FamilyIcon,
  favorite: material.FavoriteIcon,
  fingerprint: material.FingerprintIcon,
  info: material.InfoIcon,
  language: material.LanguageIcon,
  lock: material.LockIcon,
  mail: material.MailIcon,
  medication: material.MedicationIcon,
  menu: material.MenuIcon,
  'menu-two-lines': material.MenuTwoLinesIcon,
  pause: material.PauseIcon,
  person: material.PersonIcon,
  'play-arrow': material.PlayArrowIcon,
  prescription: material.PrescriptionIcon,
  'scan-qr': material.ScanQrIcon,
  search: material.SearchIcon,
  share: material.ShareIcon,
  shield: material.ShieldIcon,
  study: material.StudyIcon,
  warning: material.WarningIcon,
  'general-practice': specialty.GeneralPracticeIcon,
  cardiology: specialty.CardiologyIcon,
  pediatrics: specialty.PediatricsIcon,
  gynecology: specialty.GynecologyIcon,
  urology: specialty.UrologyIcon,
  vaccines: specialty.VaccinesIcon,
  allergies: specialty.AllergiesIcon,
  facebook: social.FacebookIcon,
  github: social.GitHubIcon,
  instagram: social.InstagramIcon,
  linkedin: social.LinkedInIcon,
  pinterest: social.PinterestIcon,
  tiktok: social.TikTokIcon,
  whatsapp: social.WhatsAppIcon,
  x: social.XIcon,
  youtube: social.YouTubeIcon,
} satisfies Record<string, ComponentType<SVGProps<SVGSVGElement>>>;

export type IconName = keyof typeof ICONS;

export const ICON_NAMES = Object.keys(ICONS) as IconName[];
