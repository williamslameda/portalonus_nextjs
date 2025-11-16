import { useState } from "react";
import { Navbar } from "flowbite-react";
import { IconChevronDown } from "@tabler/icons-react";
import ChildComponent from "./ChildComponent";
import { Icon } from "@iconify/react";
import Menuitems from "../MenuData";
import { usePathname } from "next/navigation";
import Link from "next/link";

const Navigation = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [active, setActive] = useState(Menuitems[0].id);
  const pathname = usePathname();

  const handleDropdownEnter = (itemId: any) => {
    setActiveDropdown(itemId);
    setActive(itemId);
  };

  const handleDropdownLeave = () => {
    setActiveDropdown(null);
  };

  const handleChildClick = (parentId: any) => {
    setActive(parentId);
  };

  // Función helper para chequear si item o sus children match pathname (recursiva)
  const isItemActive = (item: any): boolean => {
    if (item.href === pathname) return true;
    if (item.children) {
      return item.children.some((child: any) => isItemActive(child));
    }
    return false;
  };

  return (
    <Navbar fluid rounded className="horizontal-nav bg-transparent dark:bg-transparent sm:px-0 xl:py-4 py-0">
      <Navbar.Collapse className="xl:block">
        <ul className="flex items-center space-x-3">
          {Menuitems.map((item) => {
            const isActive = isItemActive(item);
            return (
              <li key={item.id} className="relative group">
                {item.children ? (
                  <div
                    className="relative group"
                    onMouseEnter={() => handleDropdownEnter(item.id)}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <p
                      className={`w-full py-2 px-3 rounded-md flex gap-3 items-center text-ld ${
                        isActive
                          ? "bg-primary text-white shadow-md"
                          : "hover:bg-primary/10 hover:text-primary"
                      }`}
                    >
                      <span className="flex gap-2 items-center w-full">
                        <Icon icon={item.icon} height={18} />
                        <span>{item.title}</span> {/* Asumiendo no i18n aquí, agrégalo si quieres */}
                        {item.children && <IconChevronDown size={18} className="ms-auto" />}
                      </span>
                    </p>
                    {activeDropdown === item.id && (
                      <div
                        className={`absolute left-0 rtl:right-0 top-full mt-2 bg-white dark:bg-dark rounded-md shadow-lg z-10 ${
                          item.column === 4 ? "w-screen max-w-[800px]" : "w-52"
                        }`}
                      >
                        <ul
                          className={`p-3 text-sm gap-2 ${
                            item.column === 4 ? "grid grid-cols-4" : "flex flex-col"
                          }`}
                        >
                          {item.children.map((child) => (
                            <li key={child.id} className={item.column === 4 ? "mb-2" : ""}>
                              <ChildComponent
                                item={child}
                                title={item.title}
                                isActive={activeDropdown === item.id}
                                handleMouseEnter={() => handleDropdownEnter(item.id)}
                                handleMouseLeave={handleDropdownLeave}
                                onClick={() => handleChildClick(item.id)}
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link href={item.href}>
                    <p
                      className={`py-2 px-3 rounded-md flex gap-3 items-center ${
                        isActive ? "bg-primary text-white" : "hover:bg-primary/10 hover:text-primary"
                      }`}
                    >
                      <Icon icon={item.icon} height={18} />
                      <span>{item.title}</span>
                    </p>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </Navbar.Collapse>
    </Navbar>
  );
};

export default Navigation;