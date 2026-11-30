"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useCallback, useState, type ReactNode } from "react";
import { copy as t } from "@/lib/copy";
import { mainNav } from "@/lib/site";
import { useCart, useStore, useWishlist } from "@/lib/store";
import { openCart, useUI } from "@/lib/ui-store";
import { Drawer } from "../ui/drawer";
import { Bag, Heart, Menu, Search, User } from "../ui/icons";
import { CurrencySwitcher } from "./currency-switcher";
import { SearchBox } from "./search-box";

const ease = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const pathname = usePathname();
  const { count } = useCart();
  const wishCount = useWishlist().length;
  const account = useStore((s) => s.account);
  const cartOpen = useUI((s) => s.cartOpen);
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 400 && y > prev && !searchOpen && !cartOpen);
  });

  const isActive = (href: string) => !href.includes("?") && pathname === href;

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease }}
        className="sticky top-0 z-50"
      >
        <div
          className={`transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
            scrolled ? "bg-bone/85 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-xl" : "bg-bone"
          }`}
        >
          <nav aria-label={t.nav.main} className="container-x flex h-16 items-center gap-4 md:h-20 xl:gap-8">
            <div className="flex items-center gap-2">
              <button
                className="-ml-2 grid size-11 place-items-center rounded-full xl:hidden"
                aria-label={t.nav.openMenu}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
              >
                <Menu />
              </button>
              <Link href="/" className="font-display text-[1.9rem] leading-none tracking-tight" aria-label={t.nav.homeLabel}>
                STRIDE<span className="text-ember">.</span>
              </Link>
            </div>

            <ul className="hidden shrink-0 items-center xl:flex">
              {mainNav.map((l) => (
                <li key={l.key}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className="group relative px-3.5 py-2 text-sm font-medium"
                  >
                    {t.nav[l.key] as string}
                    <span
                      className={`absolute inset-x-3.5 bottom-1 h-px origin-left bg-ink transition-transform duration-300 group-hover:scale-x-100 ${
                        isActive(l.href) ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-1 sm:gap-1.5">
              {/* Desktop search lives in the free space between the links and the
                  currency toggle, so when it grows leftwards it can never cover the menu. */}
              <div className="mr-1 hidden min-w-0 flex-1 justify-end xl:flex">
                <ExpandingSearch open={searchOpen} onOpen={() => setSearchOpen(true)} onClose={closeSearch} />
              </div>
              <CurrencySwitcher className="mr-1" />
              <IconLink href="/account" label={account ? t.nav.account(account.name) : t.nav.signIn}>
                <User />
              </IconLink>
              <IconLink href="/wishlist" label={t.nav.wishlist} badge={wishCount} className="max-sm:hidden">
                <Heart />
              </IconLink>
              <IconButton label={t.nav.openBag(count)} badge={count} dark onClick={openCart}>
                <Bag />
              </IconButton>
            </div>
          </nav>

          {/* Mobile & tablet: a regular, always-visible search field. */}
          <div className="container-x pb-3 xl:hidden">
            <SearchBox inputClassName="py-2.5" />
          </div>
        </div>
      </motion.header>

      <Drawer open={menuOpen} onClose={closeMenu} title={t.nav.menu} side="left" hideTitle>
        <ul className="flex flex-col px-6 pt-2 pb-6">
          {mainNav.map((l) => (
            <li key={l.key}>
              <Link
                href={l.href}
                onClick={closeMenu}
                className="font-display block py-2 text-4xl uppercase transition-colors hover:text-ember"
              >
                {t.nav[l.key] as string}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mx-6 grid gap-1 border-t border-ink/10 py-6 text-sm font-medium">
          <Link href="/account" onClick={closeMenu} className="w-fit py-2 transition-colors hover:text-ember">
            {account ? t.nav.myAccount(account.name) : t.nav.signInRegister}
          </Link>
          <Link href="/wishlist" onClick={closeMenu} className="w-fit py-2 transition-colors hover:text-ember">
            {t.nav.wishlist} {wishCount > 0 && `(${wishCount})`}
          </Link>
          <Link href="/help/faq" onClick={closeMenu} className="w-fit py-2 transition-colors hover:text-ember">
            {t.nav.helpFaq}
          </Link>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-ink/55">{t.common.currency}</span>
            <CurrencySwitcher />
          </div>
        </div>
      </Drawer>
    </>
  );
}

/**
 * Desktop search: one pill that grows leftwards from the magnifier (which never
 * moves) into the free space before the menu, capped at 420px. Press the icon
 * with an empty field, Escape, or click away to close.
 */
function ExpandingSearch({
  open,
  onOpen,
  onClose,
}: {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  return (
    <motion.div
      className={`relative h-11 max-w-[420px] rounded-full border transition-[background-color,border-color] duration-300 ${
        open ? "border-ink/10 bg-white/70" : "border-transparent hover:bg-ink/5"
      }`}
      initial={false}
      animate={{ width: open ? "100%" : 44 }}
      transition={{ type: "spring", stiffness: 210, damping: 28, mass: 0.9 }}
    >
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="field"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.12, duration: 0.3 } }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
          >
            <SearchBox
              autoFocus
              className="h-full"
              fieldClassName="flex h-11 items-center pl-5 text-sm"
              leading={null}
              onNavigate={onClose}
              onEscape={onClose}
              onEmptySubmit={onClose}
              onLeave={(empty) => empty && onClose()}
              trailing={
                <button
                  type="submit"
                  aria-label={t.nav.search}
                  className="size-11 shrink-0 rounded-full"
                />
              }
            />
          </motion.div>
        )}
      </AnimatePresence>
      {!open && (
        <button
          onClick={onOpen}
          aria-label={t.nav.search}
          aria-expanded={false}
          className="absolute inset-y-0 right-0 w-11 rounded-full"
        />
      )}
      {/* The magnifier is its own layer so it stays put while the pill morphs. */}
      <span className="pointer-events-none absolute inset-y-0 right-0 grid w-11 place-items-center">
        <Search width={18} height={18} />
      </span>
    </motion.div>
  );
}

const iconClass = (dark: boolean) =>
  `relative grid size-11 place-items-center rounded-full transition-colors ${
    dark ? "bg-ink text-bone hover:bg-ember" : "hover:bg-ink/5"
  }`;

function Badge({ n }: { n: number }) {
  return (
    <AnimatePresence>
      {n > 0 && (
        <motion.span
          key={n}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 18 }}
          aria-hidden
          className="absolute -top-0.5 -right-0.5 grid min-w-5 place-items-center rounded-full bg-ember px-1 text-[10px] leading-5 font-bold text-white"
        >
          {n}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

function IconButton({
  children,
  label,
  badge = 0,
  dark = false,
  onClick,
}: {
  children: ReactNode;
  label: string;
  badge?: number;
  dark?: boolean;
  onClick: () => void;
}) {
  return (
    <button aria-label={label} onClick={onClick} className={iconClass(dark)}>
      {children}
      <Badge n={badge} />
    </button>
  );
}

function IconLink({
  children,
  label,
  href,
  badge = 0,
  className = "",
}: {
  children: ReactNode;
  label: string;
  href: string;
  badge?: number;
  className?: string;
}) {
  return (
    <Link href={href} aria-label={label} className={`${iconClass(false)} ${className}`}>
      {children}
      <Badge n={badge} />
    </Link>
  );
}
