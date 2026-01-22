"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Search, Sun, Moon, Menu, X, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Header() {
  const router = useRouter()
  const [isDark, setIsDark] = React.useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [searchResults, setSearchResults] = React.useState<any[]>([])
  const [categories, setCategories] = React.useState<string[]>([])
  const [showResults, setShowResults] = React.useState(false)
  const searchRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  React.useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  // Fetch products and categories
  React.useEffect(() => {
    fetch("https://docs.google.com/spreadsheets/d/e/2PACX-1vSn9v2PxPHa7QZM8oDj3YLFQr3yRcn5msOayIF0xJF13CkJtNZVYV5hCEGNfwlTij0o1ltC6xqB1lL6/pub?output=csv")
      .then((r) => r.text())
      .then((text) => {
        const rows = text.split("\n").slice(1)
        const data = rows.map((l) => l.split(","))
        setSearchResults(data)
        
        // Extract unique categories
        const uniqueCategories = [...new Set(data.map((r) => r[1]))]
        setCategories(uniqueCategories)
      })
  }, [])

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const toggleDarkMode = () => setIsDark(!isDark)

  // Filter results based on search query
  const filteredProducts = React.useMemo(() => {
    if (!searchQuery.trim()) return []
    const query = searchQuery.toLowerCase()
    return searchResults
      .filter((r) => 
        r[0]?.toLowerCase().includes(query) || // Device
        r[1]?.toLowerCase().includes(query) || // Category
        r[2]?.toLowerCase().includes(query) || // Part Type
        r[3]?.toLowerCase().includes(query)    // Part Number
      )
      .slice(0, 5) // Show max 5 products
  }, [searchQuery, searchResults])

  const filteredCategories = React.useMemo(() => {
    if (!searchQuery.trim()) return []
    const query = searchQuery.toLowerCase()
    return categories
      .filter((cat) => cat.toLowerCase().includes(query))
      .slice(0, 3) // Show max 3 categories
  }, [searchQuery, categories])

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    setShowResults(value.trim().length > 0)
  }

  const handleProductClick = (partNumber: string) => {
    setShowResults(false)
    setSearchQuery("")
    router.push(`/product/${partNumber}`)
  }

  const handleCategoryClick = (category: string) => {
    setShowResults(false)
    setSearchQuery("")
    router.push(`/category/${category.toLowerCase().replace(/\s+/g, "-")}`)
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-background/70 backdrop-blur-xl shadow-lg shadow-foreground/5"
          : "bg-background/50 backdrop-blur-md"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Left: Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 text-xl font-bold text-foreground transition-colors hover:text-foreground/80"
          >
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-primary-foreground">PF</span>
            </div>
            <span className="hidden sm:inline">PartsFinder</span>
          </Link>

          {/* Center: Search Bar */}
          <div className="hidden flex-1 max-w-md mx-4 md:block" ref={searchRef}>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="What's broken?"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                onFocus={() => searchQuery.trim() && setShowResults(true)}
                className="h-10 w-full rounded-full border border-border/50 bg-muted/50 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground transition-all focus:border-primary/50 focus:bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              
              {/* Search Results Dropdown */}
              {showResults && (filteredProducts.length > 0 || filteredCategories.length > 0) && (
                <div className="absolute top-full mt-2 w-full bg-background border border-border rounded-lg shadow-lg max-h-96 overflow-y-auto">
                  {/* Categories Section */}
                  {filteredCategories.length > 0 && (
                    <div className="p-2">
                      <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase">Categories</div>
                      {filteredCategories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => handleCategoryClick(cat)}
                          className="w-full text-left px-3 py-2 rounded-md hover:bg-muted transition-colors flex items-center gap-2"
                        >
                          <div className="flex-1">
                            <div className="font-medium text-foreground">{cat}</div>
                            <div className="text-xs text-muted-foreground">Browse all {cat} parts</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Products Section */}
                  {filteredProducts.length > 0 && (
                    <div className="p-2 border-t border-border">
                      <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase">Products</div>
                      {filteredProducts.map((product, idx) => {
                        const [device, category, partType, partNumber, price] = product
                        return (
                          <button
                            key={idx}
                            onClick={() => handleProductClick(partNumber)}
                            className="w-full text-left px-3 py-2 rounded-md hover:bg-muted transition-colors"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex-1 min-w-0">
                                <div className="font-medium text-foreground truncate">
                                  {device} {partType}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  Part #{partNumber}
                                </div>
                              </div>
                              <div className="text-sm font-semibold text-foreground">
                                ${price}
                              </div>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            {/* Dark Mode Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              className="rounded-full"
              aria-label="Toggle dark mode"
            >
              {isDark ? (
                <Sun className="size-5 text-foreground" />
              ) : (
                <Moon className="size-5 text-foreground" />
              )}
            </Button>

            {/* Cart Icon */}
            <Button
              variant="ghost"
              size="icon"
              className="relative rounded-full"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="size-5 text-foreground" />
              <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                0
              </span>
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="size-5 text-foreground" />
              ) : (
                <Menu className="size-5 text-foreground" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="border-t border-border/50 py-4 md:hidden">
            {/* Mobile Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="What's broken?"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="h-10 w-full rounded-full border border-border/50 bg-muted/50 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground transition-all focus:border-primary/50 focus:bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              
              {/* Mobile Search Results */}
              {showResults && (filteredProducts.length > 0 || filteredCategories.length > 0) && (
                <div className="mt-2 bg-background border border-border rounded-lg shadow-lg max-h-64 overflow-y-auto">
                  {/* Categories Section */}
                  {filteredCategories.length > 0 && (
                    <div className="p-2">
                      <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase">Categories</div>
                      {filteredCategories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            handleCategoryClick(cat)
                            setIsMobileMenuOpen(false)
                          }}
                          className="w-full text-left px-3 py-2 rounded-md hover:bg-muted transition-colors"
                        >
                          <div className="font-medium text-foreground">{cat}</div>
                          <div className="text-xs text-muted-foreground">Browse all {cat} parts</div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Products Section */}
                  {filteredProducts.length > 0 && (
                    <div className="p-2 border-t border-border">
                      <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase">Products</div>
                      {filteredProducts.map((product, idx) => {
                        const [device, category, partType, partNumber, price] = product
                        return (
                          <button
                            key={idx}
                            onClick={() => {
                              handleProductClick(partNumber)
                              setIsMobileMenuOpen(false)
                            }}
                            className="w-full text-left px-3 py-2 rounded-md hover:bg-muted transition-colors"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex-1 min-w-0">
                                <div className="font-medium text-foreground truncate">
                                  {device} {partType}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  Part #{partNumber}
                                </div>
                              </div>
                              <div className="text-sm font-semibold text-foreground">
                                ${price}
                              </div>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
