"use client"

import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface NavItem {
  name: string
  url: string
  icon: LucideIcon
}

interface NavBarProps {
  items: NavItem[]
  className?: string
}

export function NavBar({ items, className }: NavBarProps) {
  const [activeTab, setActiveTab] = useState(items[0].name)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    let ticking = false

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollPosition = window.scrollY + 100 // Adding offset for better accuracy

          // Get all sections that match the nav items
          const sections = items.map(item => {
            const element = document.getElementById(item.url.substring(1))
            return {
              name: item.name,
              element: element,
              position: element ? element.offsetTop : 0,
              height: element ? element.offsetHeight : 0
            }
          }).filter(section => section.element) // Filter out any null elements

          // Find the current active section based on scroll position
          let currentSection = sections[0]?.name || ''

          for (const section of sections) {
            if (section.position <= scrollPosition &&
                section.position + section.height > scrollPosition) {
              currentSection = section.name
              break
            }
          }

          // Special handling: Keep navbar on "Projects" tab when in "all-projects" section
          const featuredProjectsElement = document.getElementById('featured-projects')
          const allProjectsElement = document.getElementById('all-projects')

          if (featuredProjectsElement && allProjectsElement) {
            const featuredProjectsPosition = featuredProjectsElement.offsetTop
            const featuredProjectsHeight = featuredProjectsElement.offsetHeight
            const allProjectsPosition = allProjectsElement.offsetTop
            const allProjectsHeight = allProjectsElement.offsetHeight

            // Check if we're in either projects section
            const inFeaturedProjects = featuredProjectsPosition <= scrollPosition &&
                                     featuredProjectsPosition + featuredProjectsHeight > scrollPosition
            const inAllProjects = allProjectsPosition <= scrollPosition &&
                                allProjectsPosition + allProjectsHeight > scrollPosition

            if (inFeaturedProjects || inAllProjects) {
              currentSection = 'Projects'
            }
          }

          setActiveTab(currentSection || items[0]?.name)
          ticking = false
        })
        ticking = true
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    window.addEventListener("scroll", handleScroll, { passive: true })
    
    // Initial check in case page loads with a hash
    if (window.location.hash) {
      const hash = window.location.hash.substring(1)
      const item = items.find(item => item.url === `#${hash}`)
      if (item) {
        setActiveTab(item.name)
      }
    } else {
      // Initial check on page load
      handleScroll()
    }

    return () => {
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [items])

  const handleClick = (item: NavItem) => {
    setActiveTab(item.name)
    
    // Handle smooth scrolling for anchor links
    if (item.url.startsWith('#')) {
      const element = document.getElementById(item.url.substring(1))
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <div
      className={cn(
        "fixed top-6 right-6 z-50",
        className,
      )}
    >
      <div className="flex items-center gap-3 bg-background/5 border border-border backdrop-blur-lg py-1 px-1 rounded-full shadow-lg">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.name

          return (
            <button
              key={item.name}
              onClick={() => handleClick(item)}
              className={cn(
                "relative cursor-pointer text-sm font-semibold px-6 py-2 rounded-full transition-colors",
                "text-foreground/80 hover:text-primary",
                isActive && "bg-muted text-primary",
              )}
            >
              <span className="hidden md:inline">{item.name}</span>
              <span className="md:hidden">
                <Icon size={18} strokeWidth={2.5} />
              </span>
              {isActive && (
                <motion.div
                  layoutId="lamp"
                  className="absolute inset-0 w-full bg-primary/5 rounded-full -z-10"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                >
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-t-full">
                    <div className="absolute w-12 h-6 bg-primary/20 rounded-full blur-md -top-2 -left-2" />
                    <div className="absolute w-8 h-6 bg-primary/20 rounded-full blur-md -top-1" />
                    <div className="absolute w-4 h-4 bg-primary/20 rounded-full blur-sm top-0 left-2" />
                  </div>
                </motion.div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
