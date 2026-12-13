import WifiIcon from "@mui/icons-material/Wifi";
import BathtubIcon from "@mui/icons-material/Bathtub";
import LocalCafeIcon from "@mui/icons-material/LocalCafe";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import BalconyIcon from "@mui/icons-material/Balcony";
import TvIcon from "@mui/icons-material/Tv";
import LandscapeIcon from "@mui/icons-material/Landscape";
import ParkIcon from "@mui/icons-material/Park";
import type SvgIcon from "@mui/material/SvgIcon";
import type { Amenity } from "@/types/room";

type SvgIconComponent = typeof SvgIcon;

export const AMENITIES: Record<Amenity, { label: string; Icon: SvgIconComponent }> = {
  wifi: { label: "Free Wi-Fi", Icon: WifiIcon },
  bathtub: { label: "Bathtub", Icon: BathtubIcon },
  coffee: { label: "Coffee machine", Icon: LocalCafeIcon },
  ac: { label: "Air conditioning", Icon: AcUnitIcon },
  balcony: { label: "Balcony", Icon: BalconyIcon },
  tv: { label: "Smart TV", Icon: TvIcon },
  view: { label: "Sea view", Icon: LandscapeIcon },
  garden: { label: "Garden access", Icon: ParkIcon },
};
