import { LogoMark } from "./Logo";

export function AnnouncementBar() {
  return (
    <a
      href="#contact"
      className="group flex h-[42px] items-center justify-center gap-2 bg-bar-bg px-4 text-[14px] text-bar-fg"
    >
      <LogoMark className="h-[15px] w-[15px]" />
      <span className="truncate">
        Mark is now taking freelance technology assignments
      </span>
      <span className="transition-transform duration-200 group-hover:translate-x-0.5">
        &rarr;
      </span>
    </a>
  );
}
