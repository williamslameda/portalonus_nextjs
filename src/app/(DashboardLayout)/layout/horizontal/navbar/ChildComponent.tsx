import { useState } from "react";
import { IconChevronDown } from "@tabler/icons-react";
import { Icon } from "@iconify/react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ChildComponent = ({
  item,
  isActive,
  handleMouseEnter,
  handleMouseLeave,
  onClick,
  title,
}: any) => {
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useTranslation();

  const toggleSubMenu = () => setIsSubMenuOpen(!isSubMenuOpen);

  return (
    <div
      className="relative group"
      onMouseEnter={() => setIsSubMenuOpen(true)}
      onMouseLeave={() => setIsSubMenuOpen(false)}
      onClick={onClick}
    >
      <Link href={item.href}>
        <p
          className={`w-full py-1 px-3 rounded-md flex gap-3 items-center text-ld ${
            item.href === pathname
              ? "bg-primary text-white"
              : "hover:bg-primary/10 hover:text-primary"
          }`}
        >
          <span className="flex gap-3 items-center w-full">
            <Icon icon={item.icon} height={18} />
            <span className="line-clamp-1 max-w-24 overflow-hidden">
              {t(item.title)}
            </span>
            {item.children && <IconChevronDown size={18} className="ms-auto" />}
          </span>
        </p>
      </Link>
      {isSubMenuOpen && item.children && (
        <div
          className={`absolute top-full mt-2 w-56 bg-white dark:bg-dark rounded-md shadow-lg z-10 ${
            title === "Tables" ? "left-0" : "left-full rtl:right-full"
          } md:block hidden`} // Hidden en móvil, usa click si necesitas
        >
          <ul className="p-3 flex flex-col gap-2">
            {item.children.map((child: any) => (
              <li key={child.id}>
                {child.children ? (
                  <ChildComponent
                    item={child}
                    isActive={isActive}
                    handleMouseEnter={handleMouseEnter}
                    handleMouseLeave={handleMouseLeave}
                  />
                ) : (
                  <Link href={child.href}>
                    <p
                      className={`py-1 px-3 rounded-md flex gap-2 items-center text-ld opacity-80 hover:bg-primary/10 hover:text-primary ${
                        child.href === pathname ? "bg-primary text-white" : ""
                      }`}
                    >
                      <span
                        className={`rounded-md mx-1.5 h-[6px] w-[6px] ${
                          child.href === pathname ? "bg-white" : "bg-dark dark:bg-white"
                        } hover:bg-primary`}
                      ></span>
                      {t(child.title)}
                    </p>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
       
      {item.children && (
        <button onClick={toggleSubMenu} className="md:hidden">
          <IconChevronDown size={18} />
        </button>
      )}
    </div>
  );
};

export default ChildComponent;