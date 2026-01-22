'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { FileText, Settings } from 'lucide-react'

interface ProductAccordionProps {
  details: string
  specs: Record<string, string>
}

export function ProductAccordion({ details, specs }: ProductAccordionProps) {
  return (
    <section className="rounded-xl bg-background/80 backdrop-blur-xl border border-border/40 shadow-sm">
      <Accordion type="single" collapsible defaultValue="details" className="w-full">
        <AccordionItem value="details" className="border-b-0 px-6">
          <AccordionTrigger className="text-sm font-medium py-4 hover:no-underline">
            <span className="flex items-center gap-2.5">
              <FileText className="size-4 text-muted-foreground" />
              Product Details
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-5">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {details}
            </p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="specs" className="border-b-0 px-6">
          <AccordionTrigger className="text-sm font-medium py-4 hover:no-underline">
            <span className="flex items-center gap-2.5">
              <Settings className="size-4 text-muted-foreground" />
              Technical Specifications
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-5">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {Object.entries(specs).map(([key, value]) => (
                <div key={key} className="flex justify-between sm:flex-col gap-1 py-2 border-b border-border/50 sm:border-0">
                  <dt className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{key}</dt>
                  <dd className="text-sm text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  )
}
