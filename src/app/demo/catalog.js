import SeatAtlas from "../../components/interactive/SeatAtlas";
import PennySplit from "../../components/interactive/PennySplit";
import ShadowBench from "../../components/interactive/ShadowBench";
import FocusDial from "../../components/interactive/FocusDial";
import MeridianBoard from "../../components/interactive/MeridianBoard";

export const demos = [
  {
    slug: "seat-atlas",
    name: "SeatAtlas",
    description: "Elige localidades en un plano de sala.",
    Component: SeatAtlas,
  },
  {
    slug: "penny-split",
    name: "PennySplit",
    description: "Reparte una cuenta hasta el último céntimo.",
    Component: PennySplit,
  },
  {
    slug: "shadow-bench",
    name: "ShadowBench",
    description: "Diseña una sombra y llévate su CSS.",
    Component: ShadowBench,
  },
  {
    slug: "focus-dial",
    name: "FocusDial",
    description: "Inicia, pausa y retoma una sesión de enfoque.",
    Component: FocusDial,
  },
  {
    slug: "meridian-board",
    name: "MeridianBoard",
    description: "Encuentra la hora local de una reunión en varias ciudades.",
    Component: MeridianBoard,
  },
];
