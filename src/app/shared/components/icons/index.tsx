import dynamic from "next/dynamic";

type SvgProps = React.SVGProps<SVGSVGElement>;

const icons = {
  Home: dynamic<SvgProps>(() => import("./Home")),
  Wallet: dynamic<SvgProps>(() => import("./Wallet")),
  Services: dynamic<SvgProps>(() => import("./Services")),
  Orders: dynamic<SvgProps>(() => import("./Orders")),
  Ticket: dynamic<SvgProps>(() => import("./Ticket")),
  Currency: dynamic<SvgProps>(() => import("./Currency")),
  Profile: dynamic<SvgProps>(() => import("./Profile")),
  Search:dynamic<SvgProps>(() => import("./Search")),
  Bell:dynamic<SvgProps>(() => import("./Bell")),
  Question:dynamic<SvgProps>(() => import("./Question")),
  LeftArrow:dynamic<SvgProps>(() => import("./LeftArrow")),
};

export default icons;
