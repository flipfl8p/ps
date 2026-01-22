"use client"

import { X, ShoppingCart, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"

interface BottomSheetProps {
  isOpen: boolean
  onClose: () => void
}

export function BottomSheet({ isOpen, onClose }: BottomSheetProps) {
  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-foreground/40 z-40 animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Sheet */}
      <div className="fixed inset-x-0 bottom-0 z-50 bg-card rounded-t-3xl border-t border-border shadow-2xl animate-in slide-in-from-bottom duration-300">
        <div className="p-6">
          {/* Handle */}
          <div className="w-12 h-1.5 bg-muted-foreground/30 rounded-full mx-auto mb-6" />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors"
            aria-label="Close"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
          
          {/* Content */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-card-foreground mb-1">
                iPhone 14 Screen
              </h3>
              <p className="text-sm text-muted-foreground">
                OEM Quality • Ships in 24h
              </p>
            </div>
            
            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-card-foreground">$89</span>
              <span className="text-lg text-muted-foreground line-through">$149</span>
              <span className="text-sm font-medium text-accent ml-2">40% off</span>
            </div>
            
            {/* Buttons */}
            <div className="space-y-3 pt-2">
              <Button 
                className="w-full h-14 text-base font-semibold bg-amazon-orange hover:bg-amazon-orange/90 text-primary-foreground"
                asChild
              >
                <a 
                  href="https://amazon.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="h-5 w-5" />
                  Buy on Amazon
                </a>
              </Button>
              
              <Button 
                variant="secondary"
                className="w-full h-14 text-base font-medium"
              >
                <Wrench className="h-5 w-5 mr-2" />
                Fix-it for me
              </Button>
            </div>
            
            {/* Trust badges */}
            <div className="flex items-center justify-center gap-6 pt-2 text-xs text-muted-foreground">
              <span>Free Returns</span>
              <span className="w-1 h-1 rounded-full bg-muted-foreground" />
              <span>1 Year Warranty</span>
              <span className="w-1 h-1 rounded-full bg-muted-foreground" />
              <span>Verified Seller</span>
            </div>
          </div>
        </div>
        
        {/* Safe area padding for iOS */}
        <div className="h-safe pb-6" />
      </div>
    </>
  )
}
