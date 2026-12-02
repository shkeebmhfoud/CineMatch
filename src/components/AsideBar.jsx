import React, { useContext } from "react";
import { NavLink, useLocation } from "react-router";
import { routes } from "../config/routes";
import { UserContext, WatchlistContext } from "../app/providers";

const AsideBar = ({ closeSidebar }) => {
  const location = useLocation();
  const { user } = useContext(UserContext);
  const { numberOfWatchedMovies, numberOfMarkedMovies } =
    useContext(WatchlistContext);

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="fixed z-[100] w-[320px] max-w-[85vw] h-full bg-surface-container-lowest border-r border-outline-variant/40 shadow-2xl flex flex-col justify-between overflow-y-auto scrollbar-none transform transition-transform duration-300 translate-x-0">
      <div className="flex flex-col">
        <div className="p-space-md flex items-center justify-between border-b border-outline-variant/30 bg-surface-container-low/90">
          <div className="flex items-center gap-2">
            <span className="font-headline-sm text-headline-sm tracking-tight text-on-surface">
              Cine<span className="text-primary-container">Match</span>
            </span>
          </div>
          <button
            aria-label="Close Drawer"
            className="w-8 h-8 rounded-lg bg-surface-container-high/80 hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors cursor-pointer"
            onClick={() => closeSidebar(true)}
            type="button">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        <div className="p-space-md border-b border-outline-variant/30 bg-surface-container/40">
          <div className="flex items-center gap-space-sm">
            <div className="relative flex-shrink-0">
              <div className="p-0.5 rounded-full ring-2 ring-primary-container shadow-[0_0_14px_rgba(56,189,248,0.4)]">
                <img
                  alt="Alex Rivera"
                  className="w-12 h-12 rounded-full object-cover"
                  src={user.image}
                />
              </div>
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-primary-container rounded-full border-2 border-surface-container-lowest flex items-center justify-center text-[8px] text-on-primary-container font-bold">
                ✓
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="font-headline-sm text-on-surface truncate text-[16px]">
                  {user.name}
                </h3>
                {user.pro && (
                  <span className="px-1.5 py-0.2 rounded bg-primary-container/20 border border-primary/30 text-primary font-metric-badge text-[10px] uppercase tracking-wide">
                    PRO
                  </span>
                )}
              </div>
              <p className="font-body-sm text-[12px] text-outline truncate">
                {user.email}
              </p>
            </div>
          </div>
          <div className="mt-space-sm flex items-center gap-2 pt-2">
            <div className="flex-1 px-2.5 py-1.5 rounded-lg bg-surface-container-high/60 border border-outline-variant/20 flex items-center justify-center gap-1.5">
              <span className="material-symbols-outlined text-[14px] text-primary">
                movie
              </span>
              <span className="font-label-sm text-[11px] text-on-surface">
                <strong>{numberOfWatchedMovies()}</strong> Films Seen
              </span>
            </div>
            <div className="flex-1 px-2.5 py-1.5 rounded-lg bg-surface-container-high/60 border border-outline-variant/20 flex items-center justify-center gap-1.5">
              <span className="material-symbols-outlined text-[14px] text-secondary">
                bookmark
              </span>
              <span className="font-label-sm text-[11px] text-on-surface">
                <strong>{numberOfMarkedMovies()}</strong> Watchlist
              </span>
            </div>
          </div>
        </div>
        <nav className="px-space-sm py-space-sm space-y-1">
          {routes.map((route) => (
            <NavLink
              key={route.name}
              className={`flex items-center justify-between px-space-md py-2.5 rounded-xl ${isActive(route.path) ? "bg-primary-container/15 text-primary border border-primary/30 shadow-[0_0_16px_rgba(56,189,248,0.2)]" : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/70"} font-label-md transition-all relative overflow-hidden`}
              to={route.path}>
              <div className="flex items-center gap-space-sm">
                <span
                  className={`material-symbols-outlined text-[20px] ${isActive(route.path) ? "text-primary-container" : ""}`}>
                  {route.icon}
                </span>

                <span className="font-semibold">{route.name}</span>

                {isActive(route.path) && (
                  <span className="w-2 h-2 rounded-full bg-primary-container shadow-[0_0_8px_rgba(56,189,248,0.8)]"></span>
                )}
              </div>
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="p-space-md border-t border-outline-variant/30 bg-surface-container-lowest">
        <button
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-error-container/20 hover:bg-error-container/40 text-error border border-error/20 font-label-md text-label-md transition-all cursor-pointer"
          type="button">
          <span className="material-symbols-outlined text-[18px]">logout</span>
          <span>Sign Out</span>
        </button>
        <div className="mt-space-sm text-center font-body-sm text-[11px] text-outline">
          CineMatch v2.4 Mobile Pro • Build 489
        </div>
      </div>
    </aside>
  );
};

export default AsideBar;
