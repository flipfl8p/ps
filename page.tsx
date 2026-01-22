"use client";

import { useEffect, useState } from "react";
import { HeroImage } from "@/components/hero-image";
import { TrustBadges } from "@/components/trust-badges";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ProductPage({ params }: { params: { sku?: string } }) {
  const sku = params?.sku || "661-41478";
  const [row, setRow] = useState<any>(null);

  useEffect(() => {
    fetch(
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSn9v2PxPHa7QZM8oDj3YLFQr3yRcn5msOayIF0xJF13CkJtNZVYV5hCEGNfwlTij0o1ltC6xqB1lL6/pub?output=csv"
    )
      .then((r) => r.text())
      .then((text) => {
        console.log("CSV text:", text);
        const lines = text.split("\n").slice(1); // skip header
        const found = lines
          .map((l) => l.split(","))
          .find((arr) => arr[2] === sku);
        setRow(found || null);
      });
  }, [sku]);

  if (!row)
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Loading...
          </h1>
          <div className="animate-pulse text-muted-foreground">
            Fetching product details
          </div>
        </div>
      </main>
    );

  const [device, partName, , price, amazonUrl] = row;

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 md:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Hero Image Section */}
          <div className="order-1">
            <HeroImage />
          </div>

          {/* Product Info Section */}
          <div className="order-2 space-y-8">
            <div className="space-y-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
                {device} {partName}
              </h1>
              <p className="text-muted-foreground text-lg">
                Premium quality OLED display with easy installation. Compatible
                with all {device} models.
              </p>
            </div>

            {/* Price Card */}
            <Card className="border-border bg-card">
              <CardContent className="p-6 space-y-6">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground uppercase tracking-wide">
                    Starting at
                  </p>
                  <p className="text-4xl md:text-5xl font-bold text-foreground">
                    From ${price}
                  </p>
                </div>

                <div className="space-y-3">
                  <Button
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-semibold h-14"
                    onClick={() => window.open(amazonUrl, "_blank")}
                  >
                    Buy on Amazon
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full h-12"
                    onClick={() =>
                      window.open("https://forms.google.com/YOUR-FORM", "_blank")
                    }
                  >
                    Fix-it for me
                  </Button>
                </div>
              </CardContent>
            </Card>

            <TrustBadges />
          </div>
        </div>
      </div>
    </main>
  );
}
