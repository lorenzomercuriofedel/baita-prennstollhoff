/**
 * Icon library — wrapper su @tabler/icons-react (MIT).
 * I componenti preservano la vecchia API: prop `className`,
 * stroke uniforme 1.5 per look line-icon coerente con il sito.
 */

import {
  IconMountain,
  IconBed,
  IconUsers,
  IconWifi,
  IconDeviceTv,
  IconSteam,
  IconCar,
  IconParking,
  IconHorse,
  IconFlame,
  IconToolsKitchen2,
  IconWashMachine,
  IconBath,
  IconTrees,
  IconSnowflake,
  IconStar,
  IconMapPin,
  IconPhone,
  IconClock,
  IconMail,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconMenu2,
  IconX,
  IconMassage,
  IconChefHat,
  IconBrandFacebook,
  IconBrandInstagram,
  IconWorld,
  IconSun,
  IconCheck,
} from '@tabler/icons-react';

const wrap = (Cmp, defaultClass = 'w-6 h-6') => {
  const Icon = ({ className = defaultClass, ...rest }) => (
    <Cmp className={className} stroke={1.5} {...rest} />
  );
  Icon.displayName = Cmp.displayName || Cmp.name || 'Icon';
  return Icon;
};

export const Mountain = wrap(IconMountain);
export const Bed = wrap(IconBed);
export const Users = wrap(IconUsers);
export const Wifi = wrap(IconWifi);
export const Tv = wrap(IconDeviceTv);
export const Sauna = wrap(IconSteam);
export const Car = wrap(IconCar);
export const Parking = wrap(IconParking);
export const Horse = wrap(IconHorse);
export const Fire = wrap(IconFlame);
export const Kitchen = wrap(IconToolsKitchen2);
export const WashMachine = wrap(IconWashMachine);
export const Shower = wrap(IconBath);
export const Tree = wrap(IconTrees);
export const Snowflake = wrap(IconSnowflake);
export const Star = wrap(IconStar, 'w-5 h-5');
export const MapPin = wrap(IconMapPin);
export const Phone = wrap(IconPhone, 'w-5 h-5');
export const Clock = wrap(IconClock);
export const Mail = wrap(IconMail, 'w-5 h-5');
export const ChevronDown = wrap(IconChevronDown);
export const Menu = wrap(IconMenu2);
export const Close = wrap(IconX);
export const ChevronLeft = wrap(IconChevronLeft, 'w-8 h-8');
export const ChevronRight = wrap(IconChevronRight, 'w-8 h-8');
export const Massage = wrap(IconMassage);
export const ChefHat = wrap(IconChefHat);
export const Facebook = wrap(IconBrandFacebook, 'w-5 h-5');
export const Instagram = wrap(IconBrandInstagram, 'w-5 h-5');
export const Globe = wrap(IconWorld, 'w-5 h-5');
export const Sun = wrap(IconSun, 'w-4 h-4');
export const Check = wrap(IconCheck);

// Map icon name → component (usato da AMENITIES in lib/data.js)
export const ICON_MAP = {
  wifi: Wifi,
  tv: Tv,
  kitchen: Kitchen,
  washMachine: WashMachine,
  parking: Parking,
  car: Car,
  sauna: Sauna,
  horse: Horse,
  shower: Shower,
  fire: Fire,
  bed: Bed,
  users: Users,
  tree: Tree,
  snowflake: Snowflake,
};
