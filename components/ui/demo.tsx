"use client";

import * as React from "react";
import { Home, Atom } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Badge, BadgeAnchor } from "@/components/ui/heroui-badge";
import { motion } from "framer-motion";
import { useLucideDrawerAnimation } from "@/hooks/use-lucide-drawer-animation";
import dynamic from "next/dynamic";
import { createPortal } from "react-dom";

import { 
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "@/components/ui/breadcrumb";

const NeuralBackground = dynamic(() => import("@/components/ui/flow-field-background"), { ssr: false });

export default function DemoOne() {
  const pathname = usePathname();
  const router = useRouter();
  const [showBadge, setShowBadge] = React.useState(false);
  
  const atomRef = useLucideDrawerAnimation(showBadge);
  
  // Split path into segments: e.g. "/hub/home" -> ["hub", "home"]
  const segments = pathname ? pathname.split("/").filter(Boolean) : [];

  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const [phase, setPhase] = React.useState<"idle" | "loading" | "sweeping">("idle");
  const [progress, setProgress] = React.useState(0);
  const intervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

  const handleZoneTransition = (e: React.MouseEvent) => {
    e.preventDefault();
    if (phase !== "idle") return;
    setPhase("loading");
    setProgress(0);

    let prog = 0;
    intervalRef.current = setInterval(() => {
      prog += 1.8;
      setProgress(Math.min(prog, 100));
      if (prog >= 100) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setTimeout(() => {
          setPhase("sweeping");
          setTimeout(() => {
            router.push("/zone");
          }, 850);
        }, 150);
      }
    }, 35);
  };

  React.useEffect(() => {
    if (phase === "sweeping" && pathname === "/zone") {
      const timer = setTimeout(() => {
        setPhase("idle");
        setProgress(0);
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [pathname, phase]);

  React.useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const isLightPage = pathname === "/hub";

  const linkClass = isLightPage
    ? "flex items-center gap-1 text-foreground hover:text-muted-foreground transition-colors"
    : "flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors";

  const pageClass = isLightPage
    ? "capitalize text-muted-foreground font-normal"
    : "capitalize text-foreground font-normal";

  return (
    <>
      <Breadcrumb className="bg-transparent flex items-center justify-center">
        <BreadcrumbList className={isLightPage ? "text-foreground" : ""}>
          {/* Always show Home */}
          <BreadcrumbItem>
            {segments.length === 0 ? (
              <BreadcrumbPage className={cn("flex items-center gap-1", isLightPage ? "text-muted-foreground" : "text-zinc-400")}>
                <BadgeAnchor>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowBadge(!showBadge);
                    }}
                    className="focus:outline-none flex items-center justify-center p-0.5 rounded-full hover:bg-white/10 transition-colors"
                  >
                    <Home className="h-4 w-4" />
                  </button>
                  {phase === "loading" && (
                    <div
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[80px] z-[200] pointer-events-none"
                      style={{
                        opacity: phase === "loading" ? 1 : 0,
                        transition: "opacity 0.4s ease",
                      }}
                    >
                      <div className="w-full" style={{ height: "1px", background: "rgba(255,255,255,0.15)" }}>
                        <div
                          style={{
                            height: "1px",
                            background: "rgba(255,255,255,0.8)",
                            width: `${progress}%`,
                            transition: "width 35ms linear",
                          }}
                        />
                      </div>
                    </div>
                  )}
                  {showBadge && (
                    <motion.div
                      initial={{ scale: 0, y: 4 }}
                      animate={{ 
                        scale: 1, 
                        y: 0,
                        transition: {
                          type: "spring",
                          stiffness: 600,
                          damping: 15
                        }
                      }}
                      className="absolute bottom-[calc(100%+30px)] left-0 right-0 mx-auto w-max -ml-[8px] z-[160]"
                    >
                      <Badge
                        color="accent"
                        placement="top-right"
                        className="p-[7px] cursor-pointer !static !translate-x-0 !translate-y-0 !rounded-full flex items-center justify-center shadow-lg !bg-[#78350F]"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowBadge(false);
                          handleZoneTransition(e);
                        }}
                      >
                        <div ref={atomRef} className="flex items-center justify-center">
                          <Atom className="w-[22px] h-[22px] text-white" />
                        </div>
                      </Badge>
                    </motion.div>
                  )}
                </BadgeAnchor>
              </BreadcrumbPage>
            ) : (
              <BreadcrumbLink asChild>
                <Link href="/" className={linkClass}>
                  <Home className="h-4 w-4" />
                  Home
                </Link>
              </BreadcrumbLink>
            )}
          </BreadcrumbItem>

          {segments.map((segment, index) => {
            const isLast = index === segments.length - 1;
            
            // Reconstruct href for this segment, e.g. "/hub" or "/hub/home"
            const href = "/" + segments.slice(0, index + 1).join("/");
            
            // Format segment names for presentation
            let displayName = segment;
            if (segment === "v-vault") {
              displayName = "vault"; // Convert route "v-vault" to "vault" for presentation
            }

            return (
              <React.Fragment key={href}>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage className={pageClass}>{displayName}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink asChild>
                      <Link href={href} className={isLightPage ? "capitalize text-foreground hover:text-muted-foreground transition-colors" : "capitalize text-muted-foreground hover:text-foreground transition-colors"}>{displayName}</Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
              </React.Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>

      {mounted && createPortal(
        <>
          {/* Neural flow overlay — appears during loading */}
          <div
            className="fixed inset-0 z-[190] bg-transparent pointer-events-none"
            style={{
              opacity: phase === "loading" ? 0.35 : 0,
              visibility: phase === "loading" ? "visible" : "hidden",
              transition: "opacity 0.6s ease, visibility 0.6s ease",
            }}
          >
            {phase !== "idle" && (
              <NeuralBackground
                color="#ffffff"
                trailOpacity={0.04}
                particleCount={350}
                speed={1.1}
                className="bg-transparent w-full h-full"
              />
            )}
          </div>



          {/* Black sweep panel */}
          <div
            className={cn(
              "fixed inset-0 z-[210] bg-black transition-transform",
              phase === "sweeping" ? "pointer-events-auto" : "pointer-events-none"
            )}
            style={{
              transform: phase === "sweeping" ? "translateX(0)" : "translateX(-100%)",
              transition: phase === "sweeping"
                ? "transform 0.85s cubic-bezier(0.76, 0, 0.24, 1)"
                : "none",
            }}
          />
        </>,
        document.body
      )}
    </>
  );
}
