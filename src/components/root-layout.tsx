import { useEffect, useRef } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router";
import { motion, MotionConfig } from "motion/react";
import RouteMeta from "./route-meta";
import Header from "./header";
import Footer from "./footer";

export default function RootLayout() {
  const { hash, pathname } = useLocation();
  // Fade between pages, but never on first load: the first paint must show
  // content straight away (it's what Largest Contentful Paint measures).
  const firstPath = useRef(pathname);
  const isFirst = firstPath.current === pathname;

  // Scroll to in-page anchors such as /#pricing after client-side navigation.
  useEffect(() => {
    if (!hash) return;
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
      behavior: "smooth",
    });
  }, [hash, pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <RouteMeta />
      <ScrollRestoration />
      <div className="flex flex-col min-h-screen w-full">
        <Header />
        <motion.main
          key={pathname}
          className="flex-1"
          initial={isFirst ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <Outlet />
        </motion.main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
