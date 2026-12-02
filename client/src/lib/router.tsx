import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from "react";

const NAV_EVENT = "app:navigate";

function subscribe(cb: () => void) {
  window.addEventListener("popstate", cb);
  window.addEventListener(NAV_EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(NAV_EVENT, cb);
  };
}

const getPath = () => window.location.pathname.replace(/\/+$/, "") || "/";

export function usePathname() {
  return useSyncExternalStore(subscribe, getPath, () => "/");
}

export function navigate(to: string, { replace = false, scroll = true } = {}) {
  if (to === window.location.pathname + window.location.search) return;
  window.history[replace ? "replaceState" : "pushState"](null, "", to);
  window.dispatchEvent(new Event(NAV_EVENT));
  if (scroll) window.scrollTo({ top: 0 });
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  replace?: boolean;
  scroll?: boolean;
};

/** Client-side link: plain <a> for SEO / new-tab, intercepted for in-app navigation. */
export function Link({ href, replace, scroll, onClick, ...rest }: LinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey || e.ctrlKey || e.shiftKey || e.altKey ||
      rest.target === "_blank" ||
      !href.startsWith("/")
    ) {
      return;
    }
    e.preventDefault();
    navigate(href, { replace, scroll });
  };
  return <a href={href} onClick={handleClick} {...rest} />;
}
