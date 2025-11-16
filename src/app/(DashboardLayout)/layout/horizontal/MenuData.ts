import { uniqueId } from "lodash";

const Menuitems = [
  {
    id: uniqueId(),
    title: "Dashboard",
    icon: "solar:layers-line-duotone",
    href: "/dashboards", 
    column: 1,
    children: [
      {
        id: uniqueId(),
        title: "Sample Page 1",
        icon: "solar:home-angle-outline",
        href: "/",
      },
      {
        id: uniqueId(),
        title: "Sample Page 2",
        icon: "solar:settings-minimalistic-line-duotone",
        href: "/dashboards/analytics",
      },
    ],
  },
 
  {
    id: uniqueId(),
    title: "Tables",
    icon: "solar:table-line-duotone",
    href: "/tables",
    column: 4, 
    children: [
      
    ],
  },
];

export default Menuitems;